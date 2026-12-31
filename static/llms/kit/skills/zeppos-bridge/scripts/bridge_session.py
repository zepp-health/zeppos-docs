#!/usr/bin/env python3
"""Run one public `zeus bridge` session inside a POSIX PTY for Simulator or Zepp App."""

import argparse
from datetime import datetime
import errno
import hashlib
import io
import json
import os
from pathlib import Path
import re
import shutil
import sys
import time
import zipfile

if os.name == 'nt':
    pty = None
    select = None
    termios = None
    tty = None
else:
    import pty
    import select
    import termios
    import tty

ANSI_RE = re.compile(rb'\x1b\[[0-?]*[ -/]*[@-~]')
APP_INSTALLED_RE = re.compile(rb'\bappInstalled appId=(\d+)\b')
INSTALL_RESULT_RE = re.compile(rb'Install lite app result:[ \t]*(\w+)', re.IGNORECASE)
SCREENSHOT_PATH_RE = re.compile(r'screenShot path:([^\r\n]+)')


def fresh_package(dist_dir, before_names, app_id):
    created = sorted(p for p in dist_dir.glob('*.zab') if p.name not in before_names)
    if len(created) != 1:
        return None
    pkg_path = created[0]
    try:
        with pkg_path.open('rb') as source, zipfile.ZipFile(source) as bundle:
            zpks = [n for n in bundle.namelist() if n.endswith('.zpk')]
            if len(zpks) != 1:
                return None
            with zipfile.ZipFile(io.BytesIO(bundle.read(zpks[0]))) as zpk:
                with zipfile.ZipFile(io.BytesIO(zpk.read('device.zip'))) as dev:
                    embedded = json.loads(dev.read('app.json'))['app']['appId']
            if embedded != app_id:
                return None
            source.seek(0)
            digest = hashlib.sha256()
            for chunk in iter(lambda: source.read(65536), b''):
                digest.update(chunk)
        return {'path': str(pkg_path.resolve()), 'sha256': digest.hexdigest(), 'appId': embedded}
    except (OSError, ValueError, KeyError, TypeError, RuntimeError, zipfile.BadZipFile):
        return None


def read_receipt(log_path, app_id, start, dist_dir=None, before_names=()):
    evidence = {}
    installed_ids = set()
    results = []
    packages = 0
    starts = 0
    build_errors = 0
    offset = start
    with log_path.open('rb') as fh:
        snapshot = log_path.stat().st_size
        fh.seek(start)
        while offset < snapshot:
            raw = fh.readline(snapshot - offset)
            if not raw or not raw.endswith(b'\n'):
                break
            line = ANSI_RE.sub(b'', raw).strip()
            cli = line.removeprefix(b'bridge$').strip().removeprefix('[ℹ]'.encode('utf-8')).strip()
            if cli == b'getting package...':
                packages += 1
                evidence['package_ready'] = offset
            if cli == b'Start install lite app':
                evidence['install_started'] = offset
                starts += 1
            notice = APP_INSTALLED_RE.search(line)
            if notice and starts:
                seen_id = int(notice.group(1))
                installed_ids.add(seen_id)
                if seen_id == app_id:
                    evidence['app_installed'] = offset
            res = INSTALL_RESULT_RE.fullmatch(cli.removesuffix(b'.'))
            if res and starts:
                evidence['install_result'] = offset
                results.append(res.group(1).decode('ascii').lower())
            if not starts and (line.startswith(b'InternalError:') or b'Compile failed' in line or line.startswith(b'error:')):
                evidence['build_error'] = offset
                build_errors += 1
            offset += len(raw)

    if starts > 1 or len(results) > 1 or (installed_ids - {app_id}):
        status, reason = 'unknown', 'mixed_attempts_or_apps'
    elif starts == 1 and results == ['success'] and installed_ids == {app_id}:
        status, reason = 'installed', 'matching_app_and_install_result'
    elif (
        starts == 1
        and results == ['success']
        and not installed_ids
        and not build_errors
        and packages == 1
        and evidence.get('package_ready', 1) < evidence.get('install_started', 0)
        and dist_dir is not None
    ):
        pkg = fresh_package(dist_dir, set(before_names), app_id)
        if pkg:
            evidence['package'] = pkg
            status, reason = 'installed', 'fresh_package_and_install_result'
        else:
            status, reason = 'unknown', 'incomplete_receipt'
    elif results and results[0] in {'fail', 'failed', 'failure', 'error'}:
        status, reason = 'failed', 'explicit_install_failure'
    elif build_errors and 'package_ready' not in evidence and not starts:
        status, reason = 'failed', 'build_error'
    else:
        status, reason = 'unknown', 'incomplete_receipt'
    return {
        'status': status,
        'reason': reason,
        'appId': app_id,
        'log': str(log_path.resolve()),
        'start': start,
        'end': offset,
        'evidence': evidence,
    }


def run_session(args, zeus_bin, app_id):
    log_path = args.out / 'bridge.log'
    receipt_path = args.out / 'install.json'
    metadata = {
        'project': str(args.project),
        'appId': app_id,
        'client': args.client,
        'model': args.model,
        'startedAt': datetime.now().astimezone().isoformat(),
    }
    with log_path.open('xb', buffering=0) as log_fh, receipt_path.open('x', encoding='utf-8') as rec_fh:
        pid, master = pty.fork()
        if pid == 0:
            os.chdir(args.project)
            os.execv(zeus_bin, [zeus_bin, 'bridge'])

        terminal = sys.stdin.fileno() if sys.stdin.isatty() and not args.once else None
        original = termios.tcgetattr(terminal) if terminal is not None else None
        readers = [master] if terminal is None else [master, terminal]
        deadline = time.monotonic() + args.timeout
        phase = 'bridge'
        window = b''
        start_off = 0
        before_zabs = set()
        install_record = None
        screenshot_path = None
        close_deadline = None

        def send(data, next_phase):
            nonlocal phase, window
            os.write(master, data)
            phase, window = next_phase, b''

        def record_install(result):
            nonlocal install_record
            install_record = {**metadata, 'log': str(log_path), 'start': start_off, 'end': log_fh.tell(), **result}
            if screenshot_path:
                install_record['screenshot'] = screenshot_path
            rec_fh.seek(0)
            rec_fh.truncate()
            rec_fh.write(json.dumps(install_record, ensure_ascii=False) + '\n')
            rec_fh.flush()

        try:
            if terminal is not None:
                tty.setraw(terminal)
            while True:
                if args.once and phase == 'done':
                    if close_deadline is None:
                        os.write(master, b'exit\r')
                        close_deadline = time.monotonic() + 2
                    elif time.monotonic() >= close_deadline:
                        break
                active, _, _ = select.select(readers, [], [], 0.25)
                if master in active:
                    try:
                        chunk = os.read(master, 8192)
                    except OSError as exc:
                        if exc.errno != errno.EIO:
                            raise
                        chunk = b''
                    if not chunk:
                        break
                    log_fh.write(chunk)
                    if not args.once:
                        sys.stdout.buffer.write(chunk)
                        sys.stdout.buffer.flush()
                    if phase != 'done':
                        window = (window + chunk)[-65536:]

                if terminal in active:
                    keys = os.read(terminal, 4096)
                    if not keys:
                        break
                    if phase != 'done':
                        record_install({'status': 'unknown', 'reason': 'manual_input'})
                        phase = 'done'
                    os.write(master, keys)

                if phase == 'done':
                    continue
                visible = ANSI_RE.sub(b'', window).decode('utf-8', errors='replace')
                if time.monotonic() >= deadline:
                    if phase == 'screenshot' and install_record is not None:
                        record_install({**install_record, 'screenshotError': 'timeout'})
                    else:
                        record_install({'status': 'unknown', 'reason': 'timeout', 'phase': phase})
                    phase = 'done'
                elif phase == 'bridge' and 'bridge$' in visible:
                    send(b'connect\r', 'connect')
                elif phase == 'connect':
                    match = re.search(r'successfully connected to ([^\r\n]+)\.[ \t]*[\r\n]', visible)
                    if match and match.group(1) == args.client:
                        dist = args.project / 'dist'
                        before_zabs = {p.name for p in dist.glob('*.zab')} if dist.is_dir() else set()
                        start_off = log_fh.tell()
                        send(b'install\r', 'model')
                    elif 'Client already bound' in visible:
                        record_install({'status': 'unknown', 'reason': 'client_already_bound', 'phase': phase})
                        phase = 'done'
                    elif match or 'Which online target' in visible or 'No connectable online' in visible:
                        record_install({'status': 'unknown', 'reason': 'confirm_client_manually'})
                        phase = 'done'
                elif phase == 'model' and 'Which device would you like to preview?' in visible:
                    highlighted = re.findall(r'❯\s*([^\r\n]+)[\r\n]', visible)
                    if highlighted and highlighted[-1].strip() == args.model:
                        send(b'\r', 'receipt')
                    elif highlighted:
                        record_install({'status': 'unknown', 'reason': 'select_confirmed_model_manually'})
                        phase = 'done'
                elif phase == 'receipt' and any(
                    marker in visible for marker in ('Install lite app result:', 'InternalError:', 'Compile failed', 'error:')
                ):
                    result = read_receipt(log_path, app_id, start_off, args.project / 'dist', before_zabs)
                    if result['status'] != 'unknown' or result['reason'] == 'mixed_attempts_or_apps':
                        record_install(result)
                        if result['status'] == 'installed' and args.screenshot:
                            send(b'screenshot\r', 'screenshot')
                        else:
                            phase = 'done'
                elif phase == 'screenshot':
                    shot_match = SCREENSHOT_PATH_RE.search(visible)
                    if shot_match:
                        src = Path(shot_match.group(1).strip()).expanduser()
                        dest = args.out / 'screenshot.png'
                        if src.is_file():
                            shutil.copy2(src, dest)
                            screenshot_path = str(dest.resolve())
                        record_install({**(install_record or {}), 'screenshot': screenshot_path or str(src)})
                        phase = 'done'
        finally:
            if install_record is None:
                record_install({'status': 'unknown', 'reason': 'bridge_closed', 'phase': phase})
            if terminal is not None:
                termios.tcsetattr(terminal, termios.TCSANOW, original)
            os.close(master)
            os.waitpid(pid, 0)

    if args.once:
        print(json.dumps(install_record, ensure_ascii=False))
    status = (install_record or {}).get('status')
    return 0 if status == 'installed' else 1 if status == 'failed' else 2


def main():
    if os.name == 'nt':
        print(json.dumps({
            'ok': False,
            'platform': 'windows',
            'status': 'unsupported_pty',
            'message': 'Windows does not support POSIX pty.fork(). Run `zeus dev` or `zeus bridge` in an interactive terminal and verify install receipts with `node scripts/install_receipt.mjs`.',
        }, ensure_ascii=False))
        return 2
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project', type=Path, required=True)
    parser.add_argument('--out', type=Path, required=True, help='New session evidence directory')
    parser.add_argument('--client', required=True, help='Exact online target name (Simulator or Zepp App)')
    parser.add_argument('--model', required=True, help='Exact device model name shown by zeus install')
    parser.add_argument('--timeout', type=int, default=90)
    parser.add_argument('--screenshot', action='store_true', help='Capture OS 2.0+ screenshot after install')
    parser.add_argument('--once', action='store_true', help='Emit one JSON receipt and exit bridge')
    args = parser.parse_args()
    args.project = args.project.resolve()
    args.out = args.out.resolve()
    if not args.once and not sys.stdin.isatty():
        parser.error('Use --once for non-interactive calls.')
    if not 1 <= args.timeout <= 600:
        parser.error('Timeout must be between 1 and 600 seconds.')
    zeus_bin = shutil.which('zeus')
    if not zeus_bin:
        parser.error('`zeus` executable not found on PATH. Install @zeppos/zeus-cli via npm first.')
    app_id = int(json.loads((args.project / 'app.json').read_text(encoding='utf-8'))['app']['appId'])
    if app_id <= 0:
        parser.error('app.json app.appId must be a positive integer.')
    args.out.mkdir(parents=True)
    return run_session(args, str(Path(zeus_bin).resolve()), app_id)


if __name__ == '__main__':
    raise SystemExit(main())

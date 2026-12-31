#!/usr/bin/env node
// Zero-dependency install receipt verifier for public `zeus bridge` logs (Node.js >= 18).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const ANSI_RE = /\x1b\[[0-?]*[ -/]*[@-~]/g;
const APP_INSTALLED_RE = /\bappInstalled appId=(\d+)\b/;
const INSTALL_RESULT_RE = /^Install lite app result:[ \t]*(\w+)$/i;

function readZipEntries(buf) {
  let eocd = -1;
  const minPos = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= minPos; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('missing EOCD');
  const count = buf.readUInt16LE(eocd + 10);
  let offset = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let i = 0; i < count; i++) {
    if (offset + 46 > buf.length || buf.readUInt32LE(offset) !== 0x02014b50) {
      throw new Error('corrupt central directory');
    }
    const method = buf.readUInt16LE(offset + 10);
    const compSize = buf.readUInt32LE(offset + 20);
    const nameLen = buf.readUInt16LE(offset + 28);
    const extraLen = buf.readUInt16LE(offset + 30);
    const commentLen = buf.readUInt16LE(offset + 32);
    const localOff = buf.readUInt32LE(offset + 42);
    const name = buf.subarray(offset + 46, offset + 46 + nameLen).toString('utf8');
    entries.push({ name, method, compSize, localOff });
    offset += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

function extractZipEntry(buf, entry) {
  if (entry.localOff + 30 > buf.length || buf.readUInt32LE(entry.localOff) !== 0x04034b50) {
    throw new Error('corrupt local header');
  }
  const nameLen = buf.readUInt16LE(entry.localOff + 26);
  const extraLen = buf.readUInt16LE(entry.localOff + 28);
  const start = entry.localOff + 30 + nameLen + extraLen;
  const slice = buf.subarray(start, start + entry.compSize);
  if (entry.method === 0) return slice;
  if (entry.method === 8) return zlib.inflateRawSync(slice);
  throw new Error(`unsupported compression method ${entry.method}`);
}

export function inspectFreshPackage(distDir, beforeSet, appId) {
  if (!distDir || !fs.existsSync(distDir) || !fs.statSync(distDir).isDirectory()) return null;
  const created = fs.readdirSync(distDir).filter((n) => n.endsWith('.zab') && !beforeSet.has(n));
  if (created.length !== 1) return null;
  const pkgPath = path.join(distDir, created[0]);
  try {
    const raw = fs.readFileSync(pkgPath);
    const zabEntries = readZipEntries(raw);
    const zpks = zabEntries.filter((e) => e.name.endsWith('.zpk'));
    if (zpks.length !== 1) return null;
    const zpkBuf = extractZipEntry(raw, zpks[0]);
    const zpkEntries = readZipEntries(zpkBuf);
    const devEntry = zpkEntries.find((e) => e.name === 'device.zip');
    if (!devEntry) return null;
    const devBuf = extractZipEntry(zpkBuf, devEntry);
    const devEntries = readZipEntries(devBuf);
    const appJsonEntry = devEntries.find((e) => e.name === 'app.json');
    if (!appJsonEntry) return null;
    const embedded = JSON.parse(extractZipEntry(devBuf, appJsonEntry).toString('utf8'))?.app?.appId;
    if (embedded !== appId) return null;
    return {
      path: path.resolve(pkgPath),
      sha256: crypto.createHash('sha256').update(raw).digest('hex'),
      appId: embedded,
    };
  } catch {
    return null;
  }
}

export function readReceipt(logPath, appId, start, end = null, build = null) {
  const absLog = path.resolve(logPath);
  const full = fs.readFileSync(absLog);
  const snapshot = end == null ? full.length : end;
  if (!(0 <= start && start <= snapshot && snapshot <= full.length)) {
    throw new Error('Byte range falls outside the log.');
  }
  const evidence = {};
  const installedIds = new Set();
  const results = [];
  let packages = 0;
  let starts = 0;
  let buildErrors = 0;
  let offset = start;

  while (offset < snapshot) {
    const nl = full.indexOf(0x0a, offset);
    if (nl < 0 || nl >= snapshot) break;
    const rawLine = full.subarray(offset, nl + 1);
    const clean = rawLine.toString('utf8').replace(ANSI_RE, '').trim();
    const cli = clean.replace(/^bridge\$/, '').trim().replace(/^\[ℹ\]/, '').trim();
    if (cli === 'getting package...') {
      packages += 1;
      evidence.package_ready = offset;
    }
    if (cli === 'Start install lite app') {
      evidence.install_started = offset;
      starts += 1;
    }
    const notice = APP_INSTALLED_RE.exec(clean);
    if (notice && starts > 0) {
      const seenId = Number(notice[1]);
      installedIds.add(seenId);
      if (seenId === appId) evidence.app_installed = offset;
    }
    const resMatch = INSTALL_RESULT_RE.exec(cli.replace(/\.$/, ''));
    if (resMatch && starts > 0) {
      evidence.install_result = offset;
      results.push(resMatch[1].toLowerCase());
    }
    if (starts === 0 && (clean.startsWith('InternalError:') || clean.includes('Compile failed') || clean.startsWith('error:'))) {
      evidence.build_error = offset;
      buildErrors += 1;
    }
    offset = nl + 1;
  }

  let status = 'unknown';
  let reason = 'incomplete_receipt';
  const foreignIds = [...installedIds].filter((id) => id !== appId);
  if (starts > 1 || results.length > 1 || foreignIds.length > 0) {
    status = 'unknown';
    reason = 'mixed_attempts_or_apps';
  } else if (starts === 1 && results.length === 1 && results[0] === 'success' && installedIds.size === 1 && installedIds.has(appId)) {
    status = 'installed';
    reason = 'matching_app_and_install_result';
  } else if (
    starts === 1 &&
    results.length === 1 &&
    results[0] === 'success' &&
    installedIds.size === 0 &&
    buildErrors === 0 &&
    packages === 1 &&
    evidence.package_ready < evidence.install_started &&
    build
  ) {
    const pkg = inspectFreshPackage(build.distDir, build.beforeSet, appId);
    if (pkg) {
      evidence.package = pkg;
      status = 'installed';
      reason = 'fresh_package_and_install_result';
    }
  } else if (results.length > 0 && ['fail', 'failed', 'failure', 'error'].includes(results[0])) {
    status = 'failed';
    reason = 'explicit_install_failure';
  } else if (buildErrors > 0 && evidence.package_ready == null && starts === 0) {
    status = 'failed';
    reason = 'build_error';
  }
  return { status, reason, appId, log: absLog, start, end: offset, evidence };
}

function main() {
  const args = process.argv.slice(2);
  if (!args.length || args.includes('--help') || args.includes('-h')) {
    console.log('Usage: install_receipt.mjs <bridge.log> [--begin-project <dir> | --window <file> | --app-id <id> --start <n> [--end <n>]]');
    process.exit(args.length ? 0 : 2);
  }
  const logArg = args[0];
  let beginProject = null;
  let windowFile = null;
  let appId = null;
  let start = null;
  let end = null;
  for (let i = 1; i < args.length; i++) {
    const a = args[i];
    if (a === '--begin-project') beginProject = args[++i];
    else if (a === '--window') windowFile = args[++i];
    else if (a === '--app-id') appId = Number(args[++i]);
    else if (a === '--start') start = Number(args[++i]);
    else if (a === '--end') end = Number(args[++i]);
    else throw new Error(`Unknown option: ${a}`);
  }
  const absLog = path.resolve(logArg);
  const st = fs.statSync(absLog);
  const identity = [st.dev, st.ino];
  if (beginProject) {
    const proj = path.resolve(beginProject);
    const parsedAppId = Number(JSON.parse(fs.readFileSync(path.join(proj, 'app.json'), 'utf8')).app.appId);
    const dist = path.join(proj, 'dist');
    const archives = fs.existsSync(dist) ? fs.readdirSync(dist).filter((n) => n.endsWith('.zab')).sort() : [];
    console.log(JSON.stringify({ log: absLog, identity, start: st.size, appId: parsedAppId, project: proj, archives }));
    return;
  }
  let build = null;
  if (windowFile) {
    const win = JSON.parse(fs.readFileSync(windowFile, 'utf8'));
    if (win.log !== absLog || String(win.identity) !== String(identity)) {
      throw new Error('The recorded window belongs to a different log file.');
    }
    build = { distDir: path.join(win.project, 'dist'), beforeSet: new Set(win.archives || []) };
    appId = Number(win.appId);
    start = Number(win.start);
  }
  if (!Number.isInteger(appId) || appId <= 0 || !Number.isInteger(start) || start < 0) {
    throw new Error('Supply --app-id and --start or a recorded --window.');
  }
  const res = readReceipt(absLog, appId, start, end, build);
  console.log(JSON.stringify(res));
  process.exit(res.status === 'installed' ? 0 : res.status === 'failed' ? 1 : 2);
}

function isMainModule(metaUrl) {
  if (!process.argv[1]) return false;
  try {
    return fs.realpathSync(fileURLToPath(metaUrl)) === fs.realpathSync(process.argv[1]);
  } catch {
    return false;
  }
}

if (isMainModule(import.meta.url)) {
  try {
    main();
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(2);
  }
}

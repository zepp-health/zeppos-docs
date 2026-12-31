---
name: zeppos-bridge
description: Run, install, capture screenshots, record live PTY logs, and verify deterministic install receipts with public @zeppos/zeus-cli (zeus dev, zeus preview, zeus bridge) on Zepp OS Simulator or retail Zepp App. 使用 zeus dev/preview/bridge 连接模拟器或零售手表、持续落盘日志、截图并核验安装回执。
---

# Zepp OS Bridge (Public `@zeppos/zeus-cli`)

Deterministic runtime verification loop for **both Zepp OS Simulator and retail watches paired with Zepp App Developer Mode**. No special hardware or debug firmware is required.

## 1. Prerequisites

1. Verify `node -v` (`>= 18.0.0` LTS) and `zeus --version`. If missing:
   ```sh
   npm view @zeppos/zeus-cli engines --json
   npm install -g @zeppos/zeus-cli
   zeus --help
   ```
   (Use `--prefix <user-dir>` if the global npm directory is not writable.)
2. Run `zeus login` interactively **before** recording `bridge.log` so credentials never appear in logs.
3. For real watches, enable Developer Bridge Mode in the Zepp App: https://docs.zepp.com/docs/guides/faq/developer-bridge-mode/.

## 2. Choose the Right Zeus Command

| Goal | Command |
| :--- | :--- |
| Local simulator live-reload | `zeus dev` (or `zeus dev -t "<device name>"`) |
| Real-device QR install | `zeus preview` |
| Production `.zab` package | `zeus build` |
| Interactive runtime, install, uninstall, OS 2.0+ screenshot & live `logPush` | `zeus bridge` |

## 3. Deterministic `zeus bridge` Session & Install Receipt

Never assume returning to `bridge$`, exit code `0`, or upload progress means the new build is actually installed.

1. Record every `bridge` session into a fresh, non-overwriting `bridge.log` (see [references/logging-and-troubleshooting.md](references/logging-and-troubleshooting.md)).
2. **POSIX automated single-install driver** (macOS / Linux, Python 3 stdlib; works with **either** Zepp OS Simulator or Zepp App):
   ```sh
   python3 scripts/bridge_session.py      --project /path/to/app      --out /path/to/new-session-dir      --client "<exact online target name>"      --model "<exact CLI device model name>"      --screenshot --once
   ```
   (Omit `--once` on an interactive TTY to keep streaming `logPush` output. On Windows, `bridge_session.py` prints a JSON fallback notice — use an interactive terminal with `zeus dev` / `zeus bridge` and verify with `install_receipt.mjs`.)
3. **Cross-platform receipt verification** (Node.js >= 18, zero dependencies):
   ```sh
   # Save pre-install window in an existing session:
   node scripts/install_receipt.mjs /path/to/bridge.log --begin-project /path/to/app > window.json
   # After running `install` once in `bridge$`:
   node scripts/install_receipt.mjs /path/to/bridge.log --window window.json
   ```
   Exit codes: `0` (`installed`), `1` (`failed`), `2` (`unknown` — inspect evidence offsets before retrying; never blindly spam `install`).

## 4. Built-in OS 2.0+ Screenshot

Inside an active `bridge$` session connected to Simulator or a retail OS 2.0+ watch via Zepp App, type `screenshot`. Public `zeus-cli` writes `screenShot.png` to your desktop and logs `screenShot path:<path>`.

## 5. High-Signal Debugging

Read [references/logging-and-troubleshooting.md](references/logging-and-troubleshooting.md) for cross-platform PTY capture, byte-window log search, and the 4 distilled real-device failure patterns (`--target common`, teardown async races, `TransferFile` missing watch paths, and `app-service` callback ordering).

# Bridge Logging & Troubleshooting

## 1. Cross-Platform Log Capture

Create a fresh session directory per run (never overwrite prior logs) and finish `zeus login` before starting capture.

- **macOS** (interactive PTY):
  ```sh
  script -q -F "$BRIDGE_LOG" zeus bridge
  ```
- **Linux** (`util-linux` `script`):
  ```sh
  script -q -f -e -c 'zeus bridge' "$BRIDGE_LOG"
  ```
- **Windows / Non-TTY Agents**:
  - For macOS/Linux non-TTY agent runs, use `scripts/bridge_session.py` (uses `pty.fork()` directly; BSD `script` fails when `stdin` is not a TTY).
  - On Windows, run `zeus dev` or `zeus bridge` in an interactive terminal session, save terminal output to `bridge.log`, and validate receipts with `node scripts/install_receipt.mjs`.

## 2. Byte-Window Log Search

Before running `install` or reproducing a bug, record the byte size of `bridge.log`. After the step completes, search only that range plus nearby context:

```sh
rg --text -n -C 4 '<appId>|<tag>|Error|Exception' "$BRIDGE_LOG"
```

Terminal logs may include ANSI escape codes and prompt redraws; strip ANSI codes into a separate read-only copy when needed and keep the original `bridge.log` intact.

## 3. Receipt Classification Rules (`install_receipt.mjs`)

| Status | Meaning |
| :--- | :--- |
| `installed` (exit `0`) | Single install window with `Install lite app result: success` attributed by matching `appInstalled appId=<id>` OR a single newly created `dist/*.zab` whose nested `*.zpk -> device.zip -> app.json` matches `appId` (SHA-256 recorded). |
| `failed` (exit `1`) | Explicit `Install lite app result: failed/error` or pre-install compile error (`InternalError:`, `Compile failed`, `error:`). |
| `unknown` (exit `2`) | Missing receipt, upload-only output, stale/multiple `.zab` files, conflicting `appId`s, or timeout. Diagnose the recorded offsets before retrying. |

## 4. Four Distilled Real-Device Troubleshooting Rules

1. **`--target common` fails as invalid target**: `common` is an `app.json` configuration key, not a Zeus CLI device name. Either run `install` interactively and confirm the highlighted model name, or pass the exact model name shown in the CLI prompt.
2. **Cancelled request on page exit renders as network error**: Track an active/destroyed flag inside `onDestroy()` and ignore late async callbacks once the page has torn down; keep surfacing real errors while the page is still active.
3. **`TransferFile` stays stuck on `transferring`**: Verify the watch-side source file actually exists on device storage or inside packaged assets before calling enqueue; for downloaded images, inspect phone conversion, watch inbox delivery, and display path separately.
4. **`app-service` displays generic completion instead of actual payload**: Observe callback ordering between the service reply and command completion handler. Preserve specific service replies if they already arrived, and verify the app's background execution permission toggle in watch settings.

## 5. Official Links

- Developer Bridge Mode: https://docs.zepp.com/docs/guides/faq/developer-bridge-mode/
- Zeus CLI reference: https://docs.zepp.com/docs/guides/tools/cli/
- Developer account onboarding: https://docs.zepp.com/docs/guides/become-developer/

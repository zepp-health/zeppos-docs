---
name: zeppos-workout-extension
description: Build and pre-publish check Zepp OS Workout Extensions (data-widget, API_LEVEL >= 3.6), plus pointers for Custom Keyboard (4.2) and Negative Screen Shortcut Card (AppWidget). 开发、脚手架与预检 Zepp OS 运动扩展（data-widget、3.6+ 物理隔离）。
---

# Zepp OS Workout Extension

Physically isolated track for embedded workout data pages (`targets[].module["data-widget"]`).

## 1. Hard Constraints

- **Minimum `API_LEVEL`**: **`3.6`** (`minVersion: "3.6.0"`, `target: "3.6.0"` or higher), with `200+` `getSportData` metrics. Supported standalone or inside standard Mini Programs (`module.page` + `data-widget`; note this in the store description). Verify compatible devices in https://docs.zepp.com/devices.json.
- **Entry Constructor**: `DataWidget({ ... })` inside `data-widget/`, or `DataWidget(BasePage({ ... }))` when wrapping with `@zeppos/zml` for active-page Companion Side Service (`app-side`) RPC.
- **Imports**: modular `@zos/*` only. **Never import `@zos/router`** (no standalone page navigation stack inside workout screens), never use DOM/Node APIs, and never call Web `fetch` from the watch.
- **No legacy globals**: do not mix `hmUI`/`hmSensor` globals, alias `@zos/ui` as `hmUI`, or call `WatchFace()` inside `data-widget/`.
- **Lifecycle & Companion Scope**: destroyed when leaving/swiping away from the workout extension page (`onDestroy`). Cannot run persistent background workout listeners or device `app-service`. Supports Companion Side Service (`app-side`, e.g. `@zeppos/zml`) plus optional `setting` (`AppSettingsPage`) and companion `page` modules **while the extension page is active/displayed** — add `.catch()` on `this.request(...)`, reply only to owned `req.method` cases (ignore unknown methods so built-in ZML plugins like `http.request`, `file-pipeline`, and `kpay` handle theirs), `typeof res.body === 'string'` on `fetch` responses, and a destroyed-flag guard inside `onDestroy()`.
- **Resource teardown & layout**: unregister every sensor/timer/transfer listener in `onDestroy()` (for `LocalTransferFile`, attach listeners before init/enqueue), wrap `openSync`/`closeSync({ fd })` in `try / finally`, scale coordinates/fonts with `px()`, and avoid high-frequency widget recreation during active workouts.

## 2. Scaffold & Patch Flow

1. Run non-interactively (lowercase `--apptype workout_extension` plus `--template Empty` avoids interactive prompts):
   ```sh
   zeus create my-workout-ext --apilevel 3.5 --apptype workout_extension --template Empty
   ```
2. Check `app.json` immediately after scaffolding:
   - Confirm `targets.<target>.module["data-widget"]` points to existing source files.
   - If you want maximum `3.6+` device reach, patch `runtime.apiVersion.minVersion` and `target` to `"3.6.0"` (and verify every used API supports `3.6`).
3. Fetch [references/workout-recipes.md](references/workout-recipes.md) for the exact `app.json` shape, `DataWidget(BasePage)` + `setting` skeleton, official `zeppos-samples` directories, and related system extension pointers (Custom Keyboard and Negative Screen `AppWidget`).

## 3. Build, Verify & Pre-Publish

1. Run the zero-dependency 4-level check (enforces `minVersion >= 3.6`, missing entry check, `@zos/router` ban, and unknown `@zos/*` import guard):
   ```sh
   node scripts/pre_publish_check.mjs . --strict --pack-out ./pre-publish-pack
   ```
2. Run `zeus build`. Review https://docs.zepp.com/docs/distribute/review-guidelines/ before uploading (category/icon badge consistency and `"defaultLanguage": "en-US"` for global distribution). Use `zeppos-bridge` for simulator/device installation and live `bridge.log` verification.

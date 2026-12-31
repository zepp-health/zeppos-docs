---
name: zeppos-watchface-code
description: Route visual watchfaces to Watchface Maker, or build and validate pure JS code watchfaces (WatchFace, hmUI watchface widgets, 3-state AOD show_level, TIME sensor). 表盘开发：视觉表盘优先推荐 Watchface Maker，纯代码表盘遵循 WatchFace()、show_level AOD 与 TIME 传感器节能规范。
---

# Zepp OS Watchface

Keep watchfaces physically isolated from Mini Program code.

## 1. Visual First: Route to Watchface Maker

If the user wants a **visual, drag-and-drop, image-based, or no-code watchface**, direct them to the official online editor first instead of generating raw JS:

- **Watchface Maker**: https://watchface.zepp.com/
- Quick Start guide: https://docs.zepp.com/docs/watchface/watchface-quick-start/

Proceed with JS code generation **only** when the user explicitly requests a code watchface or is editing an existing watchface codebase with `appType: "watchface"`.

## 2. Verified Pure-Code Watchface Rules

- **Constructor**: use `WatchFace({ init_view() { ... } })` (or `build()`) with `hmUI` watchface widgets (`hmUI.widget.IMG_TIME`, `TIME_POINTER`, `IMG`, `IMG_GROUP`, `IMG_FILL`, `LINE_PROGRESS`, `TEXT_IMG`, `WIDGET_DELEGATE`).
- **Never mix Mini-Program-only modules**: do not import `@zos/router`, `@zos/app-service`, `@zos/alarm`, `@zos/notification`, `@zos/ble`, or Mini-Program dialogs inside `watchface/`.
- **3-State AOD (`show_level`)**: explicitly set `show_level` (`hmUI.show_level.ONLY_NORMAL | hmUI.show_level.ONLY_AOD | hmUI.show_level.ONAL_AOD`) on every widget and keep AOD minimal/static.
- **Battery rule — prefer `TIME` sensor over timers**: use `hmSensor.createSensor(hmSensor.id.TIME)` listeners instead of `createTimer` or `setInterval` polling.
- **Teardown**: remove sensor listeners cleanly and align coordinates to target screen shapes in https://docs.zepp.com/devices.json.

## 3. Workflow & Pre-Publish Check

1. Check [references/watchface-checklist.md](references/watchface-checklist.md) for preview images, editable `edit_type`, `WIDGET_DELEGATE`, multi-locale metadata, and the official watchface samples (`timer`, `colorWorld`, `basketball`).
2. In non-TTY agent environments, generate `app.json` (`appType: "watchface"`) + `watchface/index.js` directly for the target `deviceSource`/resolution from https://docs.zepp.com/devices.json (`zeus create` prompts interactively for watchface templates). Interactive terminals can run `zeus create my-watchface --apilevel 2.0 --apptype watchface`.
3. Run the local 4-level check (validates `show_level`, `TIME` sensor rule, missing icon/entries, and `.zab` archive health):
   ```sh
   node scripts/pre_publish_check.mjs . --strict --pack-out ./pre-publish-pack
   ```
4. Hand off build/preview/screenshot verification to `zeppos-bridge`.

# Workout Extension Recipes & System Extension Index

## Primary Docs

- Workout Extension guide: https://docs.zepp.com/llms/guides-workout-extension.md
- App Review Guidelines (Mini Program & Workout Extension): https://docs.zepp.com/docs/distribute/review-guidelines/
- Golden Sample Guides (Mini Program & Workout Extension): https://docs.zepp.com/llms/samples-golden-projects.md
- Custom Keyboard (`API_LEVEL 4.2`): https://docs.zepp.com/llms/guides-custom-keyboard.md
- `app.json` manifest guide: https://docs.zepp.com/llms/app-json.md
- Manifest JSON Schema: https://docs.zepp.com/schemas/app.schema.json
- Device compatibility (`API_LEVEL` truth): https://docs.zepp.com/devices.json
- Sport/sensor references: https://docs.zepp.com/llms/@zos-sensor.md and https://docs.zepp.com/llms/@zos-app-access.md

## System Extension Scenario Mini-Projects

Official samples index: https://docs.zepp.com/docs/samples/

| Scenario | Guide (`docs.zepp.com`) | Sample Path (`zeppos-samples`) | Architecture & DX Notes |
| :--- | :--- | :--- | :--- |
| Workout Extension (`data-widget` + companion) | [Workout Extension Quick Start](https://docs.zepp.com/docs/guides/workout-extension/quick-start/) | `workout-extensions/3.5/running-data-assistant`, `workout-extensions/3.5/running-pace-master-with-side-service` | `DataWidget(BasePage)` + `app-side` (`@zeppos/zml`) + `setting` (`AppSettingsPage`); `.catch()` on `this.request()`, reply only to owned `req.method` cases (ignore unknown methods for built-in ZML plugins `http.request`/`file-pipeline`/`kpay`), `typeof res.body === 'string'`, `try / finally` `closeSync`, `px()` |
| Negative Screen Shortcut Card (`AppWidget`) | [Shortcut Cards Design Guide](https://docs.zepp.com/docs/designs/customization/shortcut-cards/) | Framework/design guide (`AppWidget`; no standalone `main` sample folder) | `getAppWidgetSize`/`setAppWidgetSize`, no `GROUP`, no BLE, shared `LocalStorage`, `push` to host page (`SecondaryWidget` support varies by model — check `device-list.mdx`) |
| Custom Keyboard (`4.2`) | [Custom Keyboard Quick Start](https://docs.zepp.com/docs/guides/keyboard/quick-start/) | `application/4.2/t9-keyboard`, `application/4.2/simple-keyboard` | `device:os.input.method` + `data-widget` + public `keyboard` methods (`inputText`/`backspace`/`sendFnKey`), zero BLE/scroll |

## Minimal `DataWidget` Pattern

Wrap with `BasePage` from `@zeppos/zml/base-page` (`DataWidget(BasePage({ ... }))`) when exchanging RPC with `app-side/` + `setting/` (`AppSettingsPage`). If using `LocalTransferFile`, attach listeners **before** init/enqueue and detach them with `off(...)` in `onDestroy()`.

```js
import { createWidget, widget, align, text_style } from '@zos/ui'
import { px } from '@zos/utils'

DataWidget({
  state: { label: null },
  build() {
    this.state.label = createWidget(widget.TEXT, {
      x: px(40),
      y: px(160),
      w: px(400),
      h: px(60),
      color: 0xffffff,
      text_size: px(36),
      align_h: align.CENTER_H,
      text_style: text_style.NONE,
      text: 'Ready',
    })
  },
  onDestroy() {
    // Release any registered sensors, timers, or listeners here.
  },
})
```

## Pre-Publish Checklist

- `runtime.apiVersion.minVersion` is `>= 3.6.0`.
- Every `data-widget.widgets[].path` exists on disk.
- Zero `@zos/router` imports inside `data-widget/`.
- Pair `openSync`/`closeSync({ fd })` in `try / finally`, detach listeners/timers in `onDestroy()`, and guard `typeof res.body === 'string'` on `app-side` `fetch`.
- Scale UI layout and typography with `px()`, and test on both round and square target screens where supported.
- Review https://docs.zepp.com/docs/distribute/review-guidelines/ (Workout Extension category/icon badge consistency and `"defaultLanguage": "en-US"` for global distribution).
- Upload `.zab` manually at https://console.zepp.com.

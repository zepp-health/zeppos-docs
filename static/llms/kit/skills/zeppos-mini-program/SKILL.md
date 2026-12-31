---
name: zeppos-mini-program
description: Build, scaffold, fix, and pre-publish check Zepp OS Mini Programs across API_LEVEL 1.0 to 5.2 (device pages, app-service, phone app-side, setting UI, @zeppos/zml). 开发、创建、排障与预检 Zepp OS 小程序（1.0~5.2 全代际兼容、三端隔离、ZML 通信与 0→Demo）。
---

# Zepp OS Mini Program

Thin, deterministic workflow for Zepp OS Mini Programs. Always treat **`API_LEVEL`** (not marketing OS version) as the technical source of truth.

## 1. Six-Step Routing (Run Before Editing Code)

1. **Inspect `app.json`**: read `app.appType`, `configVersion`, `runtime.apiVersion.{minVersion,target,compatible}`, `targets[].module`, `designWidth`, and `permissions`.
2. **Isolate non-Mini-Program tracks**:
   - If `appType === "watchface"` -> switch to `zeppos-watchface-code`.
   - If `targets[].module` contains `"data-widget"` -> switch to `zeppos-workout-extension`.
3. **Resolve target device `API_LEVEL`** from `https://docs.zepp.com/devices.json` (fallback: `https://docs.zepp.com/llms/device-list.md`).
4. **Select API tier**:
   - `API_LEVEL 1.0`: legacy `hm*` globals (`hmUI`, `hmSensor`, `hmApp`, `hmFS`, `hmSetting`, `hmBle`). **Never import `@zos/*`**, even when `configVersion` is `"v2"`.
   - `API_LEVEL 2.0 / 2.1`: modular `@zos/*` ESM APIs (no `App Service` or `configVersion: "v3"` `st`/`sr` screen adaptation).
   - `API_LEVEL 3.0 – 3.5`: modular `@zos/*` ES imports + `App Service` (`device:os.bg_service`) + `configVersion: "v3"` `st`/`sr` adaptation (`minVersion: "3.0.0"` sweet spot for standalone apps).
   - `API_LEVEL 3.6+` (incl. `4.x / 5.0 / 5.2`): `@zos/*` + `@zeppos/zml` (`0.0.50`+, `npm i @zeppos/zml@latest`; `minVersion: "3.6.0"` for standard entries).
5. **Lock 3-end runtime boundaries**:
   - `page/` & `app-widget/`: Wearable JS engine / RTOS (`@zos/*` on `2.0+`, legacy `hm*` globals on `1.0`). No DOM, Node APIs, or Web `fetch`.
   - `app-service/`: Headless background JS engine (`AppService`). No UI widgets.
   - `app-side/` & `setting/`: Phone runtime (`BaseSideService`, `fetch`, `settingsStorage`, `messaging`, `fs` `3.0+`, `Logger`, `TransferFile` `3.0+`, `localTransferFile` `5.0+`, `AppSettingsPage`). **Never import `@zos/*` or device `hm*` globals here.**
6. **Check contracts before calling APIs**: fetch only the needed module slice from [references/routing-and-contracts.md](references/routing-and-contracts.md).

## 2. RTOS Memory, Battery & Paired Cleanup Rules

- Pair every `sensor.onChange(cb)` / `sensor.start()` with `sensor.offChange(cb)` / `sensor.stop()` in `onDestroy()`.
- Wrap every `const fd = openSync(...)` with `closeSync({ fd })` inside `try / finally`.
- Clear timers (`stopTimer`), BLE listeners, and event listeners on teardown.
- For `app-side/` `fetch` responses, check `typeof res.body === 'string'` before `JSON.parse`, validate HTTP `status`, and never swallow errors with empty `.catch(() => {})` or unguarded `res.body.data` destructuring.
- For `TransferFile` / `LocalTransferFile`, attach event listeners **before** init/enqueue, handle `'transferred'`, `'error'`, and `'canceled'` terminal states (never rely on `progress === 100` alone), and detach via `off(...)` on teardown.
- Mutate existing widgets via `widget.setProperty(...)` instead of recreating per tick.
- Scale coordinates and font sizes with `px(n)` from `@zos/utils` against `designWidth`.
- For `3.0+`, never mix legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals or alias `@zos/ui` as `hmUI`.
- **`@zeppos/zml` (`0.0.50`+)**: `npm i @zeppos/zml@latest` (`minVersion: "3.6.0"` for standard entries). The watch MUST initiate the first `this.request()`/`this.call()` on connect/reconnect; AI agents can run `npx @zeppos/zml --skill` and check `zml.d.ts` (`httpRequest` default timeout `10000ms`; `offFile(cb)` detaches `cb` cleanly in `0.0.44+`, published on npm from `0.0.50`).
- **App Settings (`setting/`)**: `AppSettingsPage({ state, build(props) })` — `build(props)` receives `{ settingsStorage }` only and MUST synchronously return a `RenderNode` tree (`View`/`Section`), never `() => View(...)`; only `View`, `Section`, `Text`, and `Link` accept child arrays (`Auth` is a leaf); `View`/`Section`/`Text`/`Button`/`Image` accept camelCase CSS `style`, `Select` uses composite `style` (`{ title, label, select, option }`), and `TextInput` uses `labelStyle`/`subStyle` (wrap `Toggle`/`Slider`/`Link`/`Auth`/`TextImageRow` in `View({ style })`).
- **`@zos/notification` `notify` (`5.2`)**: `vibrate: false` (custom vibration) & `silence: true` (silent Notification Center storage).
- **Physical keys, digital crown & button mode (`0–5` keys)**: `getSystemMode().button` System Button Mode exists ONLY on 2/3-key crown watches (e.g. Balance 2, `keyType` in `sport_21`/`sport_31`), remapping `KEY_HOME`/`KEY_SHORTCUT` to `KEY_SELECT`/`KEY_BACK` and converting crown rotation into `KEY_UP`/`KEY_DOWN` clicks instead of `onDigitalCrown`. Native 4/5-key watches (`sport_40`/`sport_51`, `KEY_MIDDLE` on `API_LEVEL 5.0+`) have **no System Button Mode setting** — check `getDeviceInfo().keyType`. Always return `false` for unhandled keys (preserving `KEY_BACK` navigation) and call `offKey()`/`offDigitalCrown()` in `onDestroy()`.
- See official Mini Program samples in [references/routing-and-contracts.md](references/routing-and-contracts.md) (`https://docs.zepp.com/docs/samples/` and `https://docs.zepp.com/llms/samples-golden-projects.md`).

## 3. Zero-to-Demo Scaffold (`0 -> Demo`)

1. Verify `node -v` (`>= 18.0.0` LTS) and `zeus --version` (`npm i -g @zeppos/zeus-cli` if missing).
2. Scaffold non-interactively (example for `3.6+` cross-end app; `zeus create` requires lowercase `--apptype` in `["app", "workout_extension", "watchface"]` and prompts interactively if `--template` is omitted):
   ```sh
   zeus create my-app --apilevel 4.0 --apptype app --template Empty --withappside --withsettings
   ```
   Supported `--apilevel` values: `1.0`, `2.0`, `3.0`, `3.5`, `4.0`. Adjust `runtime.apiVersion.minVersion` to `"3.0.0"` (standalone) or `"3.6.0"` (companion) as needed.
3. Drop a compact `<= 4KB` `AGENTS.md` in the project root stating `API_LEVEL` tier, 3-end rules, paired cleanup rules, and canonical imports.
4. Build with `zeus build`. For simulator/device install, live logs, and screenshots, hand off to `zeppos-bridge`.

## 4. Local Pre-Publish Gate (Before Console Upload)

Run the zero-dependency 4-level checker (`hard_block`, `policy_block`, `warning`, `manual_review`):

```sh
node scripts/pre_publish_check.mjs . --strict --pack-out ./pre-publish-pack
```

Resolve all `hard_block` and `policy_block` items before uploading `.zab` to https://console.zepp.com. Before submission, review https://docs.zepp.com/docs/distribute/review-guidelines/ (global distribution `"defaultLanguage": "en-US"`, circular icons, no `Zepp`/`Amazfit` in third-party app names, HTTPS endpoints, no hardcoded secrets, and accurate payment disclosure). For developer account registration or certification, consult https://docs.zepp.com/docs/guides/become-developer/.

# Routing, Contracts & Module Index

Always prefer fetching only the single Markdown slice you need instead of loading the entire site.

## Single-Source Machine Contracts

| Asset | URL |
| :--- | :--- |
| Device matrix (`API_LEVEL` truth) | https://docs.zepp.com/devices.json |
| Human device table | https://docs.zepp.com/llms/device-list.md |
| `app.json` JSON Schema | https://docs.zepp.com/schemas/app.schema.json |
| `app.json` guide | https://docs.zepp.com/llms/app-json.md |
| Phone `app-side` TypeScript typings | https://docs.zepp.com/typings/app-side.d.ts |
| Phone `setting` TypeScript typings | https://docs.zepp.com/typings/setting.d.ts |
| Side Service reference | https://docs.zepp.com/llms/side-service-api.md |
| Settings UI reference | https://docs.zepp.com/llms/app-settings-api.md |
| Full AI index | https://docs.zepp.com/llms.txt |
| Aggregated `v3+ @zos/*` bundle | https://docs.zepp.com/llms-full.txt |

## Guides

| Topic | URL |
| :--- | :--- |
| Onboarding & Quick Start | https://docs.zepp.com/llms/guides-onboarding-quickstart.md |
| Become a Zepp OS Developer | https://docs.zepp.com/docs/guides/become-developer/ |
| Architecture & `@zeppos/zml` | https://docs.zepp.com/llms/guides-architecture-zml.md |
| Physical Keys, Digital Crown & Button Mode | https://docs.zepp.com/docs/guides/framework/device/physical-keys-and-button-mode/ |
| Physical Keys & `keyType` Reference (`0–5` Keys) | https://docs.zepp.com/docs/reference/related-resources/physical-keys/ |
| Official Samples Index | https://docs.zepp.com/docs/samples/ |
| Golden Sample Guides (Mini Program & Workout Extension) | https://docs.zepp.com/llms/samples-golden-projects.md |
| Settings OAuth 2.0 (`Auth` component; Redirect URI `https://zepp-os.zepp.com/app-settings/redirect.html`) | https://docs.zepp.com/docs/reference/app-settings-api/ui/auth/ |
| Distribution & Review | https://docs.zepp.com/llms/guides-distribute.md |
| App Review Guidelines (Mini Program & Workout Extension) | https://docs.zepp.com/docs/distribute/review-guidelines/ |
| Zeus CLI | https://docs.zepp.com/docs/guides/tools/cli/ |
| Quick Start (Web) | https://docs.zepp.com/docs/guides/quick-start/ |

## Official Sample Projects

| Scenario | Guide (`docs.zepp.com`) | Sample Path (`zeppos-samples`) | Key DX Guardrails |
| :--- | :--- | :--- | :--- |
| Calories | [calories](https://docs.zepp.com/docs/samples/app/calories/) | `application/3.0/calories`, `application/4.0/calories` | Modular `@zos/*` UI/sensor usage, `px()` scaling |
| ToDoList | [toDoList](https://docs.zepp.com/docs/samples/app/toDoList/) | `application/3.0/todo-list`, `application/4.0/todo-list` | `settingsStorage` <-> `localStorage`, `defaultLanguage: "en-US"`, paired timers |
| FetchAPI | [fetchAPI](https://docs.zepp.com/docs/samples/app/fetchAPI/) | `application/3.0/fetch-api`, `application/4.0/fetch-api` | `@zeppos/zml`, `typeof res.body === 'string'`, HTTP `status` check, no silent `.catch(() => {})` |
| Showcase | [showcase](https://docs.zepp.com/docs/samples/app/showcase/) | `application/3.0/3.0-feature`, `application/4.0/4.0-feature` | Core `API_LEVEL 3.0 / 4.0` feature walkthroughs |
| Custom Keyboards (`4.2`) | [Custom Keyboard](https://docs.zepp.com/docs/guides/keyboard/quick-start/) | `application/4.2/t9-keyboard`, `application/4.2/simple-keyboard` | `device:os.input.method`, `data-widget`, public `keyboard` API, zero BLE/scroll |
| Workout Extensions (`3.6+`) | [Workout Extension](https://docs.zepp.com/docs/guides/workout-extension/quick-start/) | `workout-extensions/3.5/running-pace-master-with-side-service` | Isolated track — see `zeppos-workout-extension` (`DataWidget(BasePage)` + `setting`) |
| Negative Screen Shortcut Card (`AppWidget`) | [Shortcut Cards Design Guide](https://docs.zepp.com/docs/designs/customization/shortcut-cards/) | Framework/design guide (`AppWidget`; no standalone `main` sample folder) | `getAppWidgetSize`/`setAppWidgetSize`, no `GROUP`, no BLE, shared `LocalStorage` (`SecondaryWidget` support varies by model — check `device-list.mdx`) |
| Code Watchface (`3.0`) | [timer](https://docs.zepp.com/docs/samples/watchface/timer/) | `watchface/3.0/timer` | Isolated `WatchFace()` track — see `zeppos-watchface-code` (`ONLY_NORMAL`/`ONLY_AOD`/`ONLY_EDIT`) |

## Official Public `@zos/*` Modules (`API_LEVEL 2.0+`)

Fetch `https://docs.zepp.com/llms/@zos-<module>.md`:

- **UI & Page**: `ui` (also `ui-widget-basic`, `ui-widget-form`, `ui-widget-layout`, `ui-methods`, `ui-animations`), `page`, `router`, `interaction`, `display`, `i18n`
- **Sensors & Device**: `sensor`, `device`, `settings`, `user`, `notification`, `alarm`, `media`, `crypto`
- **Storage & Files**: `fs`, `storage`, `share-storage`
- **Connectivity & Lifecycle**: `ble` (incl. `@zos/ble/TransferFile`), `transfer-file`, `app`, `app-access`, `app-service`, `timer`, `utils`, `global`

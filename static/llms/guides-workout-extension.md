> **[Context]** Runtime: Workout Extension (`data-widget`) | App Kind: Mini Program (Workout Extension) | Min API_LEVEL: 3.6 | Permission: Declared in `app.json` | Anti-Hallucination: Configure `targets[].module['data-widget']` and respect workout extension lifecycle constraints.

# Workout Extension Guides

## How to submit an App

_Source: `docs/guides/workout-extension/distribute.mdx`_

## Intro

This article will introduce how to upload and publish Workout Extension applications in the Zepp Developer Console.

> **ℹ️ Info**
>
>
> Workout Extension is a type of Zepp OS application, and its release process is basically the same as that of Zepp OS application, with the following differences
>
> 1. There is a difference in the design of the application icon
> 2. No need to manually select the application category; all apps are assigned to the "Workout Extension" category.
>

## Operation Process

[Image: app_process]

## App Registration

> **ℹ️ Info**
>
> Before registering a Workout Extension, complete account setup and developer onboarding in [Become a Zepp OS Developer](https://docs.zepp.com/docs/guides/become-developer/). Before submitting for review, review the [App Review Guidelines](https://docs.zepp.com/docs/distribute/review-guidelines/).

- On the application list page, select **Create App**, enter the application name, and select **Submit**.

  [Image: app_register]

- Once the registration is completed, you can view the registered application information in the application list.
- During the application development, you need to configure the `appId` of registered application in the application `app.json`.

  ```json
  {
    "app": {
      "appId": appId
    }
  }
  ```

## Prerequisites For Publishing App

- You have prepared the application for the ZAB package that meets the following requirements.
  - The application name is not occupied by other applications developed by oneself, and the Workout Extension cannot have the same name as the Mini Program. For example, if the developer already has a Mini Program named "Go Pro", the name of the Workout Extension application cannot be "Go Pro". We suggest naming it "Go Pro Extension".
  - The appId in the package must be the same as the appId specified in the application release.
- You will need to prepare the following information in advance.

  | Preparation Items  | Description                                                                                                                                                                                                                                 |
  | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Country and region | You need to determine in advance the country and region where the application will be published.                                                                                                                                            |
  | Privacy Statement  | Providing the text content of this application's privacy policy helps users understand how you handle sensitive user data and device data. The privacy policy must fully describe how your application collects, uses and shares user data. |

## Configure Basic Application Information

- After completing the application registration and preparing the application ZAB package, you can select the application you want to publish and **Submit** it for review.

  [Image: app_submit]

- Enter the application release page, fill in the basic information of the application, including country, application category, application package, supported devices, version number, application language, application icon, privacy statement, call permission, whether the installer contains SDK.

  [Image: app_infomation]

### AppId

The appId is a unique identifier for the application, which is automatically assigned at the time of application registration.

### Country

Please select the country where you want your app to be listed.

[Image: app_country]

### Service Category

- **Normal**: No attachment required.
- **Medical**: Approval certificate of a medical institution is required.
- **Insurance**: Relevant insurance license attachments are required (legal entity license, insurance business license, insurance brokerage license, insurance loss adjustment license, or insurance agency license).
- **General Merchandise Sales**: ICP license (Telecommunications and Information Services Business License) and EDI license (Value-Added Telecommunications Business License) attachments are required.
- **Food, Drug, Health Products, and Medical Devices Sales**: Relevant qualification attachments are required (food business license, internet drug information service qualification certificate, health food approval certificate, Class I medical device production filing voucher, medical device production license, and business license).

### App Classification

No manual category selection is required. Workout Extensions are automatically assigned to the Workout Extension category.

### Developer

Display your account nickname, the entrance of nickname modification is Account Center->Account Information->Nickname. After the nickname modification, if you launch any review again and the review is passed, the nickname will be updated in the app store.

### Application Package

Upload of the application ZAB package, the appId in the package should be the same as the appId of the current page.

### Support Devices

After uploading the application ZAB package, the name of the supported devices will be automatically recognized and filled in.

If the platform subsequently detects that the developer's Mini Program has a new device that can be supported, the platform will take the initiative to adapt and distribute the developer's Mini Program to the new device.

### Version

After uploading the application ZAB package, the version number of the current package will be automatically recognized and filled in.

### Language

Select the languages supported by your app and fill in the app name, app profile, app details, app profile preview image.

[Image: app_language]

### App Introduction Screenshots

Requirements:

- The output size: 360×360px, format: PNG
- Use authentic screenshots of the actual app interface in the submitted version.
- For circular screens, keep the background transparent with a circular silhouette. For rectangular/square screens, provide a valid 360×360px PNG (the App Store handles display framing; centering the full interface cleanly is recommended).
- 3 or more screenshots are recommended.

For full screenshot requirements, see [App Review Guidelines — Store Preview Screenshots](https://docs.zepp.com/docs/distribute/review-guidelines/#screenshots).

App Introduction Screenshots (Circular screen devices)

[Image: app_preview_round]

- ① Screenshot of the application interface
- ② 360×360px square transparent background
- ③ App introduction screenshot: place the screenshot of the application interface in the middle of the square transparent background with no margins around

App Introduction Screenshots (Rectangular Screen Devices)

[Image: app_preview_square]

- ① Screenshot of the application interface
- ② 360×360px PNG canvas (display framing is handled by the App Store; centering the full interface cleanly is recommended)

### App icon

The App Store automatically adds a Workout Extension badge to the top of the icon you upload, which may obscure that area. Keep important visual elements away from the top edge.

[Image: icon_standard]

- ① Application icon, format: PNG
- ② Square transparent background of 240 × 240 px size
- ③ The application icon is placed in the middle of a square transparent background, with no margin up, down, left, right
- ④ After the application icon is uploaded to the App Store, the Workout Extension badge is automatically added to the top of the icon

[Image: icon_standard]

- ① Example of how the icon with the Workout Extension badge appears in the App Store

### Privacy Statement

Please provide the text content of this application's privacy policy, which can help users understand how you handle sensitive user data and device data. The privacy policy must fully describe how your application collects, uses and shares user data.

### Calling Permissions

Check the data permissions that the application needs to call, or "None" if none.

### Whether the installation package includes an SDK

If an SDK is included, please describe the name of the SDK and its purpose.

## Submit For Review

- Once all information is confirmed, click the **Submit for Approval** button to initiate the review.

  [Image: app_submit_audit]

- After successful submission, you can check the review status of the app in the app list. The review time is generally 1~5 working days; please wait patiently.

  [Image: app_audit_status]

- If the review does not pass, you can check the reason or select **Edit** to revise and resubmit.

  [Image: app_unapproved]

- Approved applications can also be updated with new features or fixes by selecting **Version Upgrade** and updating the version.

  [Image: app_approved]

---

## intro

_Source: `docs/guides/workout-extension/intro.mdx`_

# Intro

"Workout Extension" is a system extension capability starting from **`API_LEVEL 3.6`** that extends the functionality of the "Workout" system application in the form of a plug-in, aiming to enhance the user experience in workouts.

This feature allows developers to use the Zepp OS JS API to create "Workout Extension" plugins, providing users with more features in "Workout" system applications, including but not limited to workout data, workout charts, Compass, GoPro, and other applications.

> **ℹ️ Info**
>
> "Workout Extension" is supported on Zepp OS devices with **`API_LEVEL 3.6` or above** (for example, Amazfit Balance, Amazfit Balance 2, Amazfit T-Rex 3, Amazfit Cheetah Pro, Amazfit Cheetah (Round), Amazfit Cheetah Square, Amazfit T-Rex Ultra, Amazfit Falcon, Amazfit Active 2, and Amazfit Bip 6). See the [device list](https://docs.zepp.com/docs/reference/related-resources/device-list/) for exact `API_LEVEL` values per model.

## Core Capabilities

### Customizable Workout Pages

- **Custom UI layout**: Use Zepp OS widgets to build tailored workout data screens and controls.
- **Focused metric combinations**: Combine the specific metrics needed for a given sport instead of relying only on default system pages.
- **Independent updates**: Install and update Workout Extensions as standalone apps without waiting for a system firmware update.

### Real-Time Workout Data

- **Live metric access**: Render system metrics with the `SPORT_DATA` widget or query 200+ real-time metrics such as heart rate, speed, and distance via `getSportData`.
- **Derived on-device calculations**: Compute custom pace deltas, zone prompts, or sport-specific summaries directly on the watch.

### Peripheral and Network Integration

- **Bluetooth peripherals**: Connect to external sensors such as cadence sensors, power meters, or heart-rate straps.
- **3-end architecture (`DataWidget(BasePage) + BaseSideService + AppSettingsPage`)**: While the Workout Extension page is active in the foreground, it supports communicating with both the **Companion Side Service (`app-side`)** and a **Settings App (`setting`)** via `props.settingsStorage` (for example, configuring target HR/pace zones and alert toggles on the phone before a run). When you leave or swipe away from the extension page, the instance is destroyed (`onDestroy`), and persistent device background services (`app-service`) are not supported.

## Experience Workout Extension

### 1. Download the "Workout Extension" app from the app store

[Image: download_zepp]

### 2. Add "Workout Extension" to Workout app

Enable any workout in the "Workout" system application, follow the instructions to add "Workout Extensions". The configuration page here is multi-select, and multiple "Workout Extensions" can be run at the same time.

[Image: download_zepp]

Successfully added "Workout Extension", the entire interface is drawn by JS API, which can display real-time workout data.

[Image: download_zepp]

---

## quick-start

_Source: `docs/guides/workout-extension/quick-start.mdx`_

# Quick Start

## Intro

This article will demonstrate how to create, develop, and test a Zepp OS Workout Extension application through a complete example.

Before we begin, here are a few key notes:

> **ℹ️ Info**
>
>
> - Workout Extension requires a device with `API_LEVEL 3.6` or above
> - Workout Extension supports standard Zepp OS Mini Program JS APIs, with specific limits on layout, routing, and background execution. See [API restrictions](#api-restrictions) for details
> - Workout Extension is an independent application with its own `appId` and must be created, submitted, and approved in the Zepp Developer Console before publishing to the App Store
> - Users can enable multiple Workout Extensions simultaneously
>

## Basic process

### 1. Environment preparation

The development workflow for Workout Extensions is the same as for Zepp OS Mini Programs and uses the same required development tools. Please refer to [Environment Preparation](https://docs.zepp.com/docs/guides/quick-start/environment/) to set up your environment.

### 2. Create project

In the process of creating a project, we directly use the `zeus create workout-sample` command of the [Zeus CLI](https://docs.zepp.com/docs/guides/tools/cli/) tool to create a "Workout Extension" template project. Select the project type as `WORKOUT_EXTENSION`.

> **📝 Note**
>
> Please install the latest version of Zeus CLI using `npm i @zeppos/zeus-cli -g` before executing the command.
>
> Using an AI coding agent (such as Claude Code or Codex)? You can also install the official Workout Extension skill via `npx skills add zepp-health/zeppos-skills --skill zeppos-workout-extension` ([GitHub](https://github.com/zepp-health/zeppos-skills)).

### 3. Run in simulator

This step-by-step process is consistent with the Zepp OS Mini Program. Refer to [Running Simulator](https://docs.zepp.com/docs/guides/quick-start/simulator-dev/) to complete the installation and operation of the emulator.

Use a terminal to enter the newly created Workout Extension directory and run `zeus dev` to compile and preview the app in the Simulator.

[Image: download_zepp]

> **ℹ️ Info**
>
> For convenience during development, Workout Extensions appear in the app list in the Simulator. On a physical watch, add the extension inside the Workout app (it does not appear in the watch app list).

### 4. Preview on a Watch

This process is consistent with Zepp OS Mini Programs. Refer to [Preview on a Watch](https://docs.zepp.com/docs/guides/quick-start/preview/) to preview on a physical watch.

## Relevant points

### "Workout Extension" related APIs

- [DataWidget Construction function](https://docs.zepp.com/docs/reference/device-app-api/newAPI/global/DataWidget/)
- [SPORT_DATA widget](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/widget/SPORT_DATA/)
  - The SPORT_DATA widget is an API specially designed for "Workout Extension", with rich data item display types, which can achieve real-time display of sports data
- [getSportData](https://docs.zepp.com/docs/reference/device-app-api/newAPI/app-access/getSportData/)
  - The `getSportData` interface can obtain real-time data of sports applications, and developers can process and record the data

### app.json

Please refer to [Mini Program Configuration](https://docs.zepp.com/docs/reference/app-json/) for `app.json`.

The difference between Workout Extension is the `app.extType` field and the `module["data-widget"]` configuration.

> **ℹ️ Info**
>
> "Workout Extension" can only be used on devices with API_LEVEL `3.6` or above, and `minVersion` needs to be configured to `3.6`. If your extension calls `getSportData` or `Workout`, declare `"data:user.hd.workout"` in `permissions`.

The `widgets` array currently supports at most `1` entry, so a single Workout Extension app (`appId`) can include only `1` extension page.

```json
{
  "configVersion": "v3",
  "app": {
    "appId": 1000000,
    "appName": "Workout Extension Demo",
    "appType": "app",
    "extType": "workout",
    "version": {
      "code": 1,
      "name": "1.0.0"
    },
    "icon": "icon.png",
    "vender": "example-dev",
    "description": "Custom workout data page"
  },
  "permissions": ["data:user.hd.workout"],
  "runtime": {
    "apiVersion": {
      "compatible": "3.6",
      "target": "3.6",
      "minVersion": "3.6"
    }
  },
  "targets": {
    "common": {
      "module": {
        "data-widget": {
          "widgets": [
            {
              "path": "data-widget/common/index",
              "name": "Workout Extension Demo",
              "icon": "icon.png",
              "window": {
                "isPinned": 1
              },
              "runtime": {
                "ability": [
                  {
                    "type": 1,
                    "subType": [1, 2, 3]
                  }
                ]
              }
            }
          ]
        },
        "app-side": {
          "path": "app-side/index"
        },
        "setting": {
          "path": "setting/index"
        }
      },
      "platforms": [
        {
          "st": "r"
        }
      ],
      "designWidth": 480
    }
  }
}
```

> **Optional companion `app-side` & `setting` modules and `module.page`**
>
> - Standalone Workout Extensions can declare `"app-side"` and `"setting"` directly alongside `"data-widget"` without adding `"page"`. When exposing a phone Settings UI without `module.page`, verify how the Settings entry appears inside the Zepp App on a physical watch before release.
> - Standard Mini Programs (`module.page`) can also include `"data-widget"` as a Workout Extension component. When shipping a Mini Program that includes a Workout Extension component, state this clearly in the App Store description so users know how to add it in the Workout app.

| Properties      | Type            | Description                                                                                                                                                                                       |
| --------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app.extType`   | `string`        | Set to `"workout"` (required so Developer Console automatically recognizes the `.zab` package as a Workout Extension).                                                                            |
| `window.isPinned` | `number`      | Controls the floating battery and time bar at the top: `0` shows the floating bar; `1` hides it so the extension gets the full-screen drawing area.                                               |
| `type`          | `number`        | Currently, only `1` can be filled in, representing the "Workout Extension" type                                                                                                                   |
| `subType`       | `Array<number>` | Supported sports types, an empty array `[]` represents support for all sports types, for the meanings of other sports types, please refer to the `subType` sports types at the end of the article |

The following pictures show the interface of the circular and square screen watches when they are turned on for workout. When `isPinned: 0` is set, you can see the floating battery and time bars at the top.

[Image: download_zepp]

[Image: download_zepp]

Under the circular screen of `480px`, the height of the floating bar is `68px`. Under the circular screen of `454 px`, the height of the floating bar is scaled proportionally `Math.ceil (454/480 * 68) = 64 px`.

On a square screen with a height of `390px`, the height of the floating bar is `60px`.

### Life Cycle

Workout Extension requires **`API_LEVEL >= 3.6`**. When the user swipes to or activates the Workout Extension page during a workout, `app.js` runs `onCreate`, followed by the extension's `onInit`, `build`, and `onResume` lifecycles.

- **Use `build()`, not `init()`**: `DataWidget` only hooks `onInit`, `onResume`, `build`, `onPause`, and `onDestroy`. An `init()` method is ignored and never runs—always create widgets inside `build()`.
- **Pause in `onPause()`, full teardown in `onDestroy()`**: Pause timers, polling, and high-frequency UI updates inside `onPause()` (and restart them in `onResume()`). When the user leaves or swipes away from the extension page (or ends the workout), `onDestroy()` runs: permanently clear timers, detach listeners, stop active vibrations, and set `destroyed = true` so in-flight async callbacks exit safely.
- **`DataWidget(BasePage({ ... }))` requirement**: When pairing `DataWidget` with `@zeppos/zml`'s `BasePage`, `app.js` **must** use `App(BaseApp({ ... }))` so `globalData.messaging` and `globalData.fileTransferLib` are initialized before `BasePage` evaluates.

> **Companion Side Service (`app-side`) & Settings (`setting`) boundary**
>
> While the Workout Extension page is active in the foreground, it **supports communicating with `app-side` (`BaseSideService`)** and reading user configuration saved by **`setting` (`AppSettingsPage` + `props.settingsStorage`)**. Persistent device background services (`app-service`) and background workout state/event listeners after leaving the page are **not** supported.

### API restrictions

"Workout Extension" has the following runtime and UI interaction limits:

- Drawing area is limited to the screen boundaries (for example, 454 x 454 px on Amazfit T-Rex Ultra).
- Single-page display only; long-page scrolling is not supported.
- Sliding containers such as `SCROLL_LIST`, `VIEW_CONTAINER`, `PAGE_INDICATOR`, and `SCROLL_BAR` are not supported.
- Multi-page navigation (`@zos/router`) is not supported.
- Device background services (`app-service`) and persistent background workout listeners are not supported.
- Gesture monitoring and physical button response are not supported.
- Widget `CLICK` events inside the single-screen viewport **are** supported.

### Scenario Code Examples

#### Example 1: On-Device Real-Time Metric & Derived Calculation

Use `SPORT_DATA` for system-rendered metrics alongside `getSportData` for custom derived values, scale layout coordinates with `px()`, pause polling in `onPause()`, and clear the timer in `onDestroy()`.

```js
import { createWidget, edit_widget_group_type, prop, sport_data, widget } from '@zos/ui'
import { getSportData } from '@zos/app-access'
import { px } from '@zos/utils'

let destroyed = false
let refreshTimer = null
let derivedText = null

function updateDerived() {
  getSportData({ type: 'distance' }, ({ code, data }) => {
    if (destroyed || !derivedText || code !== 0 || !data) return
    try {
      const items = JSON.parse(data)
      if (!Array.isArray(items) || items.length === 0) return
      const value = items[0].distance
      const unit = items[0].unit || ''
      derivedText.setProperty(prop.TEXT, `Distance: ${value}${unit}`)
    } catch {
      // Ignore malformed workout data payload
    }
  })
}

function stopTimer() {
  if (refreshTimer !== null) {
    clearInterval(refreshTimer)
    refreshTimer = null
  }
}

DataWidget({
  build() {
    destroyed = false

    createWidget(widget.SPORT_DATA, {
      x: px(40),
      y: px(120),
      w: px(400),
      h: px(96),
      edit_id: 1,
      category: edit_widget_group_type.SPORTS,
      default_type: sport_data.HR,
      text_size: px(48),
      text_color: 0xffffff,
    })

    derivedText = createWidget(widget.TEXT, {
      x: px(40),
      y: px(250),
      w: px(400),
      h: px(64),
      text: 'Distance: --',
      text_size: px(32),
      color: 0x00e676,
    })

    updateDerived()
    refreshTimer = setInterval(updateDerived, 1000)
  },

  onPause() {
    stopTimer()
  },

  onResume() {
    if (destroyed || refreshTimer !== null) return
    updateDerived()
    refreshTimer = setInterval(updateDerived, 1000)
  },

  onDestroy() {
    destroyed = true
    stopTimer()
    derivedText = null
  },
})
```

#### Example 2: 3-End `DataWidget(BasePage) + BaseSideService + AppSettingsPage`

Always wrap `app.js` with `App(BaseApp({ ... }))`, check `this.state.destroyed` inside async callbacks, and include a `default:` branch calling `res(...)` inside `onRequest`.

```js
// app.js
import { BaseApp } from '@zeppos/zml/base-app'

App(
  BaseApp({
    globalData: {},
  }),
)
```

```js
// data-widget/common/index.js
import { BasePage } from '@zeppos/zml/base-page'
import { createWidget, widget, prop } from '@zos/ui'
import { px } from '@zos/utils'

DataWidget(
  BasePage({
    state: {
      destroyed: false,
      label: null,
    },

    build() {
      this.state.destroyed = false
      this.state.label = createWidget(widget.TEXT, {
        x: px(40),
        y: px(200),
        w: px(400),
        h: px(80),
        text: 'Syncing...',
        text_size: px(32),
        color: 0xffffff,
      })

      this.request({ method: 'SYNC_METRIC' })
        .then((res) => {
          if (this.state.destroyed || !this.state.label) return
          const text = res && res.message ? res.message : 'OK'
          this.state.label.setProperty(prop.TEXT, text)
        })
        .catch(() => {
          if (this.state.destroyed || !this.state.label) return
          this.state.label.setProperty(prop.TEXT, 'Offline')
        })
    },

    onDestroy() {
      this.state.destroyed = true
      this.state.label = null
    },
  }),
)
```

```js
// app-side/index.js
import { BaseSideService } from '@zeppos/zml/base-side'

AppSideService(
  BaseSideService({
    onSettingsChange() {},

    onRequest(req, res) {
      switch (req.method) {
        case 'SYNC_METRIC': {
          const targetPace = settings.settingsStorage.getItem('targetPace') || '4:50'
          res(null, { message: `Target: ${targetPace}/km` })
          break
        }
        default:
          res(null, { ok: false, error: `Unknown method: ${req.method}` })
          break
      }
    },
  }),
)
```

```js
// setting/index.js
AppSettingsPage({
  build(props) {
    const targetPace = props.settingsStorage.getItem('targetPace') || '4:50'
    return Section({ title: 'Pace Target' }, [
      TextInput({
        label: 'Target Pace (min/km)',
        value: targetPace,
        onChange: (val) => {
          props.settingsStorage.setItem('targetPace', val.trim() || '4:50')
        },
      }),
    ])
  },
})
```

### Workout Extension i18n configuration

```json
{
  "i18n": {
    "ar-EG": {
      "data-widget": {
        "widgets": [
          {
            "name": "Running Pace Master"
          }
        ]
      }
    },
    "ca-ES": {
      "data-widget": {
        "widgets": [
          {
            "name": "Running Pace Master"
          }
        ]
      }
    }
  }
}
```

## Full Example

Browse the [workout-extensions](https://github.com/zepp-health/zeppos-samples/tree/main/workout-extensions) sample directory on GitHub.

[Image: download_zepp]

Three examples are provided in total

- Running Data Assistant (left side of the image above)
- Running Pace Master (right side of the image above)
- Running Pace Master With Side Service (demonstrates Companion Side Service usage)

## Appendix

### `SubType` workout type value

> **Multiple compatible subType IDs**
>
> Some workout types map to multiple compatible `subType` IDs across devices. When restricting `subType` (instead of using `[]`), include the paired IDs together: Tennis `[17, 199]`, Soccer `[18, 191]`, Surfing `[62, 201]`, Fishing `[64, 193]`, and Kitesurfing `[106, 202]`.

| `subType` value | Workout Type                         |
| --------------- | ------------------------------------ |
| `1`             | Outdoor Running                      |
| `2`             | Treadmill (Indoor Running)           |
| `3`             | Walking                              |
| `4`             | Outdoor Cycling                      |
| `5`             | Free Training                        |
| `6`             | Pool Swimming                        |
| `7`             | Open Water Swimming                  |
| `8`             | Indoor Riding                        |
| `9`             | Elliptical Machine                   |
| `10`            | Mountaineering                       |
| `11`            | Cross Country Running                |
| `12`            | Skiing                               |
| `15`            | Outdoor Hiking                       |
| `17`            | Tennis                               |
| `18`            | Soccer / Football                    |
| `19`            | Triathlon                            |
| `20`            | Multisport                           |
| `21`            | Jump Rope                            |
| `23`            | Rowing Machine                       |
| `24`            | Indoor Fitness                       |
| `40`            | Indoor Walking                       |
| `41`            | Curling                              |
| `42`            | Snowboarding                         |
| `43`            | Alpine Skiing                        |
| `44`            | Outdoor Skating                      |
| `45`            | Indoor Skating                       |
| `46`            | Cross-Country Skiing                 |
| `47`            | Mountain Cycling                     |
| `48`            | BMX                                  |
| `49`            | High Intensity Interval Training     |
| `50`            | Core Training                        |
| `51`            | Mixed Aerobic                        |
| `52`            | Strength Training                    |
| `53`            | Stretching                           |
| `54`            | Climber                              |
| `55`            | Flexibility Training                 |
| `57`            | Step Training                        |
| `58`            | Stepper                              |
| `59`            | Gymnastics                           |
| `60`            | Yoga                                 |
| `61`            | Pilates                              |
| `62`            | Surfing                              |
| `63`            | Hunting                              |
| `64`            | Fishing                              |
| `65`            | Sailing                              |
| `66`            | Outdoor Boating                      |
| `67`            | Skateboard                           |
| `68`            | Paddleboarding                       |
| `69`            | Roller Skating                       |
| `70`            | Rock Climbing                        |
| `71`            | Ballet                               |
| `72`            | Belly Dance                          |
| `73`            | Square Dance                         |
| `74`            | Street Dance                         |
| `75`            | Ballroom Dance                       |
| `76`            | Dance                                |
| `77`            | Zumba                                |
| `78`            | Cricket                              |
| `79`            | Baseball                             |
| `80`            | Bowling                              |
| `81`            | Squash                               |
| `82`            | Rugby                                |
| `83`            | Golf                                 |
| `84`            | Golf swing                           |
| `85`            | Basketball                           |
| `86`            | Softball                             |
| `87`            | Gateball                             |
| `88`            | Volleyball                           |
| `89`            | Ping Pong                            |
| `90`            | Hockey                               |
| `91`            | Handball                             |
| `92`            | Badminton                            |
| `93`            | Archery                              |
| `94`            | Equestrian Sports                    |
| `95`            | Swordsmanship                        |
| `96`            | Karate                               |
| `97`            | Boxing                               |
| `98`            | Judo                                 |
| `99`            | Wrestling                            |
| `100`           | Tai Chi                              |
| `101`           | Muay Thai                            |
| `102`           | Taekwondo                            |
| `103`           | Martial Arts                         |
| `104`           | Free Fighting                        |
| `105`           | Skiing (Double-board)                |
| `106`           | Kitesurfing                          |
| `108`           | Stair Climbing                       |
| `109`           | Fitness                              |
| `110`           | Orienteering                         |
| `111`           | Group Exercise                       |
| `112`           | Latin Dance                          |
| `113`           | Jazz Dance                           |
| `114`           | Combat Exercise                      |
| `115`           | Hula hoop                            |
| `116`           | Frisbee                              |
| `117`           | Dart                                 |
| `118`           | Flying a Kite                        |
| `119`           | Tug-of-war                           |
| `120`           | Kicking shuttlecock                  |
| `121`           | Beach Football                       |
| `122`           | Beach Volleyball                     |
| `123`           | Rafting                              |
| `124`           | Motorboat                            |
| `125`           | Bobsleigh                            |
| `126`           | Sled                                 |
| `127`           | Ski Orienteering                     |
| `128`           | Winter Biathlon                      |
| `129`           | Parkour                              |
| `130`           | Cross-training                       |
| `131`           | Race Walking                         |
| `132`           | Driving                              |
| `133`           | Paragliding                          |
| `134`           | One minute sit-ups                   |
| `135`           | One minute skipping rope             |
| `136`           | Snowmobile                           |
| `137`           | Off-Road Motorcycle                  |
| `138`           | Dragon Boat                          |
| `139`           | Water Ski                            |
| `140`           | Kayaking                             |
| `141`           | Rowing                               |
| `142`           | Polo                                 |
| `143`           | Spinning Bike                        |
| `144`           | Walking Machine                      |
| `145`           | Racquetball                          |
| `146`           | Folk Dance                           |
| `147`           | Jiu-Jitsu                            |
| `148`           | Fencing                              |
| `149`           | Horizontal Bar                       |
| `150`           | Parallel bars                        |
| `151`           | Billiards                            |
| `152`           | Sepak takraw                         |
| `153`           | Dodgeball                            |
| `154`           | Water Polo                           |
| `155`           | Fin swimming                         |
| `156`           | Synchronized Swimming                |
| `157`           | Snorkeling                           |
| `158`           | Ice Hockey                           |
| `159`           | Swing                                |
| `160`           | Shuffleboard                         |
| `161`           | Table Football                       |
| `162`           | Shuttlecock                          |
| `163`           | Motion-Sensing Games                 |
| `164`           | Indoor Football                      |
| `165`           | Hip Hop Dance                        |
| `166`           | Pole Dance                           |
| `167`           | Battle Rope                          |
| `168`           | Break Dance                          |
| `169`           | Sandbag Ball                         |
| `170`           | Bocce                                |
| `171`           | Jai Alai                             |
| `172`           | Indoor Surfing                       |
| `173`           | Chess                                |
| `174`           | Checkers                             |
| `175`           | Go                                   |
| `176`           | Bridge                               |
| `177`           | Board Game                           |
| `178`           | Snowshoe Hiking                      |
| `179`           | Shooting                             |
| `180`           | Skydiving                            |
| `181`           | Downhill                             |
| `182`           | Bungee Jumping                       |
| `183`           | Trampoline                           |
| `184`           | Bouldering                           |
| `185`           | Modern Dance                         |
| `186`           | Disco                                |
| `187`           | Tap Dance                            |
| `188`           | Floor ball                           |
| `189`           | Electronic Sports                    |
| `190`           | ATV                                  |
| `191`           | Soccer (compatible ID; recommend configuring together with `18`)        |
| `192`           | Playground Running                                     |
| `193`           | Fishing (compatible ID; recommend configuring together with `64`)       |
| `194`           | Indoor Rock Climbing                                   |
| `195`           | Mountaineering and Skiing                              |
| `196`           | Outdoor Freediving                                     |
| `197`           | Indoor Freediving                                      |
| `198`           | Fishing and Hunting                                    |
| `199`           | Tennis (compatible ID; recommend configuring together with `17`)        |
| `200`           | Wake Surfing                                           |
| `201`           | Surfing (compatible ID; recommend configuring together with `62`)       |
| `202`           | Kitesurfing (compatible ID; recommend configuring together with `106`)  |
| `203`           | Ultra Marathon                                         |

---

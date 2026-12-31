> **[Context]** Runtime: Best Practices & Related Resources | App Kind: Mini Program | Min API_LEVEL: 1.0 (3.0+ for `@zos/*`, 3.6+ for `@zeppos/zml`) | Permission: None | Anti-Hallucination: Prefer `@zos/*` and `@zeppos/zml` for v3+ Mini Programs; treat legacy 1.0 notes as migration reference only.

# Best Practices & Related Resources

## Construction of basic environment

_Source: `docs/guides/best-practice/Basic-environment-construction.mdx`_

> **Page Moved**
>
> This legacy setup page has been superseded. Follow [1. Environmental Preparation](https://docs.zepp.com/docs/guides/quick-start/environment/) to install Node.js (LTS) and Zeus CLI.

---

## Bluetooth Communication (@zeppos/zml & MessageBuilder)

_Source: `docs/guides/best-practice/bluetooth-communication.mdx`_

> **Recommended for API_LEVEL 3.0+ / 3.6+**
>
> For new projects, use the official [`@zeppos/zml`](https://github.com/zepp-health/zml) package (`BaseApp`, `BasePage`, and `BaseSideService`, recommended for `API_LEVEL >= 3.6`) instead of manually copying `/shared/message.js` and `device-polyfill`. The `MessageBuilder` walkthrough below is kept for low-level encapsulation reference or maintaining existing projects.

## Recommended Quick Start: `@zeppos/zml` (`API_LEVEL 3.6+`)

Install `@zeppos/zml` (`npm i @zeppos/zml`) and wire the three entry points:

```js title=app.js
import { BaseApp } from '@zeppos/zml/base-app'

App(
  BaseApp({
    globalData: {},
  }),
)
```

```js title=page/index.js
import { BasePage } from '@zeppos/zml/base-page'

Page(
  BasePage({
    state: { destroyed: false },
    build() {
      this.state.destroyed = false
      if (!this.connectStatus()) return

      this.request({ method: 'GET_STATUS' })
        .then((res) => {
          if (this.state.destroyed) return
          console.log('status', res)
        })
        .catch((err) => {
          if (this.state.destroyed) return
          console.log('request failed', err)
        })
    },
    onDestroy() {
      this.state.destroyed = true
    },
  }),
)
```

```js title=app-side/index.js
import { BaseSideService } from '@zeppos/zml/base-side'

AppSideService(
  BaseSideService({
    onRequest(req, res) {
      switch (req.method) {
        case 'GET_STATUS':
          res(null, { ok: true })
          break
        default:
          // Ignore unknown methods so built-in plugins (http.request, file-pipeline, kpay) handle theirs.
          break
      }
    },
  }),
)
```

> **Key `@zeppos/zml` runtime notes**
>
> - **Only reply to owned methods in `onRequest(req, res)`**: Built-in `@zeppos/zml` plugins (`http.request`, `file-pipeline`, `kpay`) handle their own methods first (`registerRequestMethod`). Always call `res(...)` inside every branch for methods you own so requests do not hang until timeout (`60000ms`), and ignore unknown methods for forward compatibility with built-in plugins. Use `this.call(...)` for fire-and-forget messages.
> - **`httpRequest` timeout**: `@zeppos/zml`'s `httpRequest` overrides `fetch`'s default timeout from `60000ms` to **`10000ms`**. Slim payloads in `app-side` before replying over BLE (`3518` bytes/chunk).
> - **Listener cleanup (`offFile`)**: In `@zeppos/zml` `0.0.44+` (published on npm from `0.0.50`), `offFile(cb)` detaches only the specified callback `cb` (calling `offFile()` with no arguments clears all listeners), and `BasePage` automatically detaches `onReceivedFile` when the page is destroyed. Pass the exact callback reference when detaching manual listeners.
> - See samples: [FetchAPI](https://docs.zepp.com/docs/samples/app/fetchAPI/) and [ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/).
> - To connect the watch directly to external BLE peripherals as a Central, see [BLE Central](https://docs.zepp.com/docs/guides/framework/device/ble-central/).

## Legacy Reference: `MessageBuilder`

First, let's review the [Overall Architecture](https://docs.zepp.com/docs/guides/architecture/arc/) of the Zepp OS Mini Program.

Communication between "Device App" and "Side Service" is carried out via Bluetooth.

The "Device App" uses Bluetooth capabilities through the [`ble` API](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/send/) and the "Side Service" uses Bluetooth capabilities through the `Messaging API`, both of which can currently only manipulate binary data and are cumbersome for developers to organize data structures.

Refer to the example [ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/), where `/shared/message.js` previously encapsulated the Bluetooth communication process, making it easier for developers to develop applications.

This article shares the experience of using `MessageBuilder`, i.e. `message.js`, to complete the communication between "Device App" and "Side Service"

> **💡 Tip**
>
> The communication library that Device Application relies on is `/shared/message.js`.
>
> The communication library that the Side Service depends on is `/shared/message-side.js`.

## Usage

### 1. Environmental Preparation

`/shared/message.js` relies on a lot of methods that the host environment does not have, so you need to polyfill the environment. All the files in the `/shared` directory will be used, and are imported in app.js

```js title=app.js
import './shared/device-polyfill'
```

### 2. Establish connection

Instantiate `MessageBuilder` in `Device App` and `Side Service` respectively, and perform Bluetooth channel connection establishment in their respective lifecycles.

> **⚠️ Caution**
>
> In the `onDestroy` lifecycle of "Device App", connection destruction is required to prevent memory leaks.

```js title=app.js
import './shared/device-polyfill'
import { MessageBuilder } from './shared/message'
import { getPackageInfo } from '@zos/app'
import * as ble from '@zos/ble'

App({
  globalData: {
    messageBuilder: null
  },
  onCreate(options) {
    console.log('app on create invoke')
    // establish connection
    const { appId } = getPackageInfo()
    const messageBuilder = new MessageBuilder({ appId, appDevicePort: 20, appSidePort: 0, ble })
    this.globalData.messageBuilder = messageBuilder
    messageBuilder.connect()
  },
  onDestroy(options) {
    console.log('app on destroy invoke')
    this.globalData.messageBuilder && this.globalData.messageBuilder.disConnect()
  }
})
```

```js title=app-side/index.js
import { MessageBuilder } from '../shared/message-side'

const messageBuilder = new MessageBuilder()

AppSideService({
  onInit() {
    // establish connection
    messageBuilder.listen(() => {})
  },
})
```

### 3. Event-based communication

After the connection is established, subsequent communication is based on the event mechanism, with listening and dispatching methods on both ends, just refer to the code example.

```js title=page.js
import { log } from '@zos/utils'

const { messageBuilder } = getApp()._options.globalData
const logger = log.getLogger('demo')

Page({
  build() {
    // receive a message from the Side Service
    messageBuilder.on('call', ({ payload: buf }) => {
      // call the messageBuilder.buf2Json method to convert the buffer to a JS JSON object
      const data = messageBuilder.buf2Json(buf)
      logger.log('data', data)
    })

    // send a message to Side Service
    messageBuilder.request({
      method: 'GET',
      params: {
        index: 0
      }
    }).then(data => {
      // process Side Service responses
      const { result } = data
      logger.log(result)
    })
  }
})
```

```js title=app-side/index.js
import { MessageBuilder } from '../shared/message-side'

const messageBuilder = new MessageBuilder()

AppSideService({
  onInit() {
    messageBuilder.listen(() => {})

    // send a message to Device App
    messageBuilder.call({ text: 'Hello Zepp OS' })

    // receive a message from Device App
    messageBuilder.on('request', (ctx) => {
      const payload = messageBuilder.buf2Json(ctx.request.payload)
      const { method, params } = payload

      if (method === 'GET') {
        ctx.response({
          data: { result : 0 }
        })
      }
    })
  },
})
```

---

## Code adaptations for more Zepp OS devices

_Source: `docs/guides/best-practice/code-adaptations-for-new-devices.mdx`_

> **Recommended for v3+ (configVersion: v3)**
>
> For new projects targeting `API_LEVEL 3.0+`, follow the [Screen Adaptation Specification (`st` / `sr`)](https://docs.zepp.com/docs/guides/framework/device/screen-adaption/) and [Flex Layout](https://docs.zepp.com/docs/guides/framework/device/layout/) (`API_LEVEL 4.0+`). The per-device `targets` configuration guide below applies to `v2` configs or per-model overrides.

If you have already built a Mini Program for one device, how can you run it on more Zepp OS devices?

This article explains how to adapt existing Mini Program code to additional Zepp OS devices (modern `API_LEVEL 3.0+` projects should prefer `configVersion: "v3"` with `st`/`sr` and `480×480` round / `390×450` square baselines).

Zepp OS Mini Programs are designed with compatibility in mind, so there is no need for developers to adjust the code too much.

- `app.json` configuration
- Screen differences
- Physical keys, crown differences

## `app.json` configuration

With the `targets` field in [app.json - Mini Program Configuration](https://docs.zepp.com/docs/reference/app-json/), you can pass in different build configurations for different devices.

The key name of each `target` can be named arbitrarily, it is recommended to use the device name to do the naming, this name corresponds to the Mini Program resource file `/assets` directory subdirectory, you can refer to the [Folder Structure](https://docs.zepp.com/docs/guides/architecture/folder-structure/).

Look at an example that lists some of the configuration in `app.json`.

```json title="app.json"
{
  // ...
  "targets": {
    "gtr-3-pro": {
      "module": {
        // ···
      },
      "platforms": [
        {
          "name": "gtr-3-pro",
          "deviceSource": 229
        },
        {
          "name": "gtr-3-prow",
          "deviceSource": 230
        }
      ],
      "designWidth": 480
    }
  }
}
```

Part of the directory structure of this Mini Program.

```txt
.
├── app.js
├── app.json
├── assets
│   ├── gtr-3-pro
│   │   ├── icon.png
│   │   └── image
│   │       └── logo.png
...
```

In this `targets` configuration, `gtr-3-pro` is used as the key name of a build configuration, named after the device name, corresponding to the `/assets` resource directory, and the resource files associated with this device are placed in the `gtr-3-pro` directory.

For example, `src: 'image/logo.png'` in the parameters of the `IMG` widget, the corresponding image path in this target configuration is `/assets/gtr-3-pro/image/logo.png`.

Some watch models have multiple `deviceSource` IDs (for example, regional or SKU variants). Include all matching `deviceSource` IDs listed in [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/).

The following is a practical exercise to adapt this GTR3 PRO-only Mini Program to GTR3 models.

1. First add the target configuration for GTR3, fill in the relevant configuration

```json title="app.json"
{
  // ...
  "targets": {
    "gtr-3-pro": {
      "module": {
        // ···
      },
      "platforms": [
        {
          "name": "gtr-3-pro",
          "deviceSource": 229
        },
        {
          "name": "gtr-3-prow",
          "deviceSource": 230
        }
      ],
      "designWidth": 480
    },
    "gtr-3": {
      "module": {
        // ···
      },
      "platforms": [
        {
          "name": "gtr-3",
          "deviceSource": 226
        },
        {
          "name": "gtr-3w",
          "deviceSource": 227
        }
      ],
      "designWidth": 480
    }
  }
}
```

2. Create a folder under the `/assets` directory with the targets key name and place the resource files in it

> **⚠️ Caution**
>
> Suggestion: the image resource file needs to be scaled according to the screen ratio, which can have a better adaptation effect

```txt
.
├── app.js
├── app.json
├── assets
│   ├── gtr-3
│   │   ├── icon.png
│   │   └── image
│   │       └── logo.png
│   └── gtr-3-pro
│       ├── icon.png
│       └── image
│           └── logo.png
...
```

## Different screen adaptations

You can refer to [Screen Adaptation](https://docs.zepp.com/docs/guides/best-practice/multi-screen-adaption/) for more information about adapting the Mini Program to different screens.

## Physical keys, crown logic adaptation

Products with Zepp OS ship with 0 to 5 physical keys depending on the model, and some models include a rotatable digital crown. See [Physical keys](https://docs.zepp.com/docs/reference/related-resources/physical-keys/) for the `0–5` key layout diagrams and `keyType` encoding table, and read [Physical Keys, Digital Crown, and Button Mode](https://docs.zepp.com/docs/guides/framework/device/physical-keys-and-button-mode/) for event-handling details and code examples.

When adapting a Mini Program across watch tiers, check these three points:

1. **System Button Mode (2/3-key crown watches)**: Only supported two-key/three-key watches with a digital crown (such as Amazfit Balance, Balance 2, and GTR 4) provide this toggle in watch settings; check `getSystemMode().button` or `getDeviceInfo().keyType.indexOf('sport') !== -1`. When enabled, `KEY_HOME` / `KEY_SHORTCUT` remap to `KEY_SELECT` / `KEY_BACK`, and crown rotation emits `KEY_UP` / `KEY_DOWN` clicks instead of `onDigitalCrown`.
2. **Native four-key watches (`sport_40`)**: No digital crown and **no System Button Mode setting**—watches ship with dedicated `KEY_UP`, `KEY_DOWN`, `KEY_SELECT`, and `KEY_BACK` physical keys. Return `false` for unhandled keys so `KEY_BACK` retains default back navigation.
3. **Native five-key watches (`sport_51`, `API_LEVEL 5.0+`)**: **No System Button Mode setting**; adds `KEY_MIDDLE` on the left side and pairs it with a pressable `SELECT` digital crown (pressing reports `KEY_SELECT`).

---

## Code Organization

_Source: `docs/guides/best-practice/code-organization.mdx`_

In order to improve development efficiency and project maintainability, a better way of organizing code is needed, and this article only provides an idea.

## Principles

**Separation of structure, style and behavior, each in its own way**

Take a functional page `page.js` as an example, we can completely put the UI structure, style description, and behavior (JS logic) of the page in one file, and a simple page may only have one or two hundred lines without much problem.

When it comes to complex UI or complex logic, stacking all three together will result in too many lines of code, poor readability, and poor maintainability with a mix of relatively independent logic.

It is recommended to continue to do some fine-grained splitting of a `page.js`, splitting style descriptions into `page.styles.js`, organizing highly coupled variables and logic into `class.js` using object-oriented forms, and `page.js` only doing UI rendering and event dispatching.

## How to improve development efficiency

Under the existing development workflow, previewing every change in the simulator or on a real device takes time. However, pure JavaScript logic inside a Mini Program does not depend on the watch runtime environment and can be tested directly with a framework such as [Jest](https://jestjs.io/).

The `class.js` logic classes and utility functions under `/utils` can run in a test framework, saving significant time compared to running every change on a simulator or real device.

While the test framework brings convenience, it also places higher requirements on the "testability" of our code, such as using as many "pure functions" as possible for tool functions.

## Example

A complete look at an example

```js title="page.js"
import { createWidget, widget } from '@zos/ui'
import { TEXT_STYLE } from './page.styles.js'
import TextClass from './text.class.js'

Page({
  state: {
    textInstance: null
  },
  build() {
    this.state.textInstance = new TextClass()
    this.buildUI()
  },
  buildUI() {
    createWidget(widget.TEXT, {
      attr: {
        text: this.state.textInstance.getText()
      },
      styles: TEXT_STYLE
    })
  }
})
```

```js title="class.js"
export default class TextClass {
  constructor() {
    this.text = 'Hello World'
  }
  getText() {
    return this.text
  }
}
```

```js title="page.styles.js"
import { align, text_style } from '@zos/ui'
import { px } from '@zos/utils'

export const TEXT_STYLE = {
  x: px(96),
  y: px(40),
  w: px(288),
  h: px(46),
  color: 0xffffff,
  text_size: px(36),
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  text_style: text_style.WRAP
}
```

---

## Cross-Page Communications

_Source: `docs/guides/best-practice/cross-page-communications.mdx`_

When a Mini Program has more than one page, how should the pages communicate with each other?

This article gives some solution ideas for some common scenarios.

- Page jumping
- Communication through the global `app` object
- Via the storage module's [`sessionStorage`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/storage/sessionStorage/) API

## Page Jumping

When navigating from `pageA.js` to `pageB.js`, use the [`push`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/push/) API to pass parameters to `pageB.js` via the `params` option (`string | object`).

```js title=pageA.js
import { push } from '@zos/router'

push({
  url: 'path/to/pageB',
  params: {
    id: '0',
    type: 'normal'
  }
})
```

```js title=pageB.js
Page({
  onInit(params) {
    const paramsObj = JSON.parse(params)
    const { id, type } = paramsObj
    console.log(id === '0') // true
    console.log(type === 'normal') // true
  }
})
```

This solution can only be used for one-way passing of page jumps, if you do some operations in `pageB.js` and then return to the `pageA.js` page, calling the [`back`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/back/) API does not support parameter passing, in this case you need to use the global `app` object to communicate.

## Communicating through the global `app` object

In the `app.js` constructor parameter, pass in the `globalData` object

```js title=app.js
App({
  globalData: {
    type: 'normal'
  }
})
```

```js title=pageA.js
Page({
  build() {
    console.log(getApp()._options.globalData.type)
  }
})
```

```js title=pageB.js
import { back } from '@zos/router'

// ...
getApp()._options.globalData.type = 'classic'

back()
```

Our page jump is still from `PageA.js` to `PageB.js`

The `globalData` object mounted on the global `app` object is modified in `pageB.js`, and when we call `back` to return from the `pageB.js` page to the `pageA.js` page, we can get the modified `type` value

## Via [sessionStorage API](https://docs.zepp.com/docs/reference/device-app-api/newAPI/storage/sessionStorage/)

`sessionStorage` provides key-value pair storage, similar to the way global `app` objects communicate, with the difference that the data is mounted to the `sessionStorage` object.

```js title=pageA.js
import { sessionStorage } from '@zos/storage'

sessionStorage.setItem('test', 'test value')
```

```js title=pageB.js
import { sessionStorage } from '@zos/storage'

sessionStorage.getItem('test')
```

---

## Debug Mini Program

_Source: `docs/guides/best-practice/debug.mdx`_

## Introduction

At this stage Zepp OS development tools do not support breakpoint debugging code, adding logging is the best debugging tool.

This article will cover the following.

- Adding logs in the Mini Program
- Viewing logs in the Simulator
- Viewing real device logs

## Add logs in the Mini Program

As described in [Overall Architecture](https://docs.zepp.com/docs/guides/architecture/arc/), a complete Zepp OS Mini Program consists of the Device App, Settings App, and Side Service.

They have a slightly different way of adding logs to the code.

For "Device App" it is recommended to use the [`log`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/utils/log/) function of the `@zos/utils` module.

And you can print different levels of logs by different methods to facilitate filtering logs.

```js
import { log } from '@zos/utils'

const pageLogger = log.getLogger('page')

pageLogger.log('page created')
pageLogger.error('page error')
```

For "Settings App" and "Side Service", you can use `console.log` to print the logs as described in the framework interface.

## View Simulator Log

Take the effect of the [TodoList](https://docs.zepp.com/docs/samples/app/toDoList/) Mini Program running on the simulator as an example.

[Image: desk.png]

### Device App Log

In the main screen of the simulator, click the `Console` button on the left side to see the "Device App" log.

[Image: device_log]

Different levels of logs are displayed with clear color distinction, the upper right corner can be quickly filtered according to the log level, and a string filtering rule function is also provided.

### Settings App Log

The console next to the "Settings App" simulator makes it easy to see the relevant logs, which also provide filtering capabilities.

[Image: settings_log]

### Side Service Log

The Side Service log window is launched along with the Device Simulator and also has a log filtering function.

[Image: side_service_log]

## Real Device Log

Real device logs can be viewed using Developer Mode in the Zepp App:

- [Open Zepp App Developer Mode](https://docs.zepp.com/docs/guides/tools/zepp-app/#developer-mode-opening-method)
- [View real device logs in Zepp App](https://docs.zepp.com/docs/guides/tools/zepp-app/#view-real-machine-logs)

---

## Error Capture

_Source: `docs/guides/best-practice/error-catch.mdx`_

## Introduction

During Mini Program development, runtime errors in the simulator or on a real device can be hard to diagnose when log output is truncated and no source maps are available.

The device app framework is currently unable to capture errors in the lifecycle, and this article provides some ideas for developers to follow.

## Thinking

Add `try....catch` statements to the lifecycle to catch errors.

A simple example.

```js title="page.js"
Page({
  build() {
    const a = undefined
    const b = () => {
      a()
    }
    const c = () => {
      b()
    }
    c()
  }
})
```

Running on the simulator, the following error message is obtained.

[Image: error-log]

Some stack information is missing due to truncated log length limit.

We add a `try...catch` statement to the `build` lifecycle code to print the error log by line and get a more complete error message.

```js
Page({
  build() {
    try {
      const a = undefined
      const b = () => {
        a()
      }
      const c = () => {
        b()
      }
      c()
    } catch (e) {
      console.log('LifeCycle Error', e)
      e && e.stack && e.stack.split(/\n/).forEach((i) => console.log('error stack', i))
    }
  }
})
```

[Image: error-log]

This allows us to see a more complete error message.

It is tedious to catch errors manually in the lifecycle of each page, but you can also wrap constructors like `Page`, `App` directly, see [showcase - PageAdvanced](https://github.com/zepp-health/zeppos-samples/blob/main/application/2.0/showcase/utils/template/PageAdvanced.js) for ideas.

---

## i18n

_Source: `docs/guides/best-practice/i18n.mdx`_

## Intro

This article shares some experience in internationalization during the development of Zepp OS.

## Design Specifications

The Zepp OS design team has provided a very complete Internationalization design specification. For details, please refer to [Design Specifications - Internationalization](https://docs.zepp.com/docs/designs/internationalization/).

## Widget Text i18n Usage

Internationalization support for text in UI widgets is the most common requirement. We can use the [`getText`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/i18n/getText/) method under the `@zos/i18n` module to achieve this.

First, we need to create a `page/i18n` directory in the Mini Program directory, and create a file named `${key}.po` in it. The `key` in it is the abbreviation of the country code. Please refer to [Multilingual Mapping](https://docs.zepp.com/docs/reference/related-resources/language-list/) for the mapping relationship between country codes and countries.

For more information on the directory structure organization of multilingual files, please refer to [Folder Structure](https://docs.zepp.com/docs/guides/architecture/folder-structure/).

Take [Calories](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/calories/page/i18n) Mini Program as an example. Show the structure of the `en-US.po` and `zh-CN.po` files.

```txt
// en-US.po

msgid "unit"
msgstr "KCAL"

msgid "cake"
msgstr "Cake"

msgid "coffee"
msgstr "Coffee"

msgid "calories"
msgstr "Calories"

msgid "beer"
msgstr "Beer"

msgid "iceCream"
msgstr "Ice cream"

msgid "equivalent"
msgstr "Equivalent to"

msgid "hamburger"
msgstr "Hamburger"

msgid "pizza"
msgstr "Pizza"

msgid "chocolate"
msgstr "Chocolate"

msgid "consumption"
msgstr "Consumption Today"

msgid "sausage"
msgstr "Sausage"

msgid "ham"
msgstr "Ham"

msgid "cookie"
msgstr "Cookie"
```

```txt
// zh-CN.po

msgid "unit"
msgstr "KCAL"

msgid "cake"
msgstr "蛋糕"

msgid "coffee"
msgstr "咖啡"

msgid "calories"
msgstr "卡路里"

msgid "beer"
msgstr "啤酒"

msgid "iceCream"
msgstr "冰淇淋"

msgid "equivalent"
msgstr "相当于"

msgid "hamburger"
msgstr "汉堡包"

msgid "pizza"
msgstr "披萨"

msgid "chocolate"
msgstr "巧克力"

msgid "consumption"
msgstr "今日消耗"

msgid "sausage"
msgstr "香肠"

msgid "ham"
msgstr "火腿"

msgid "cookie"
msgstr "曲奇饼"
```

Each `.po` file needs to be organized in this format. In the Mini Program, you can use the `getText()` method to obtain the string in the current system language.

```js
// page.js
import { getText } from '@zos/i18n'

console.log(getText('cake'))
```

## Configuration Internationalization

In addition to the implementation of the Mini Program internal page, the title of the Mini Program in the application list also needs to support Internationalization. This type of Internationalization configuration refers to the Internationalization configuration in [app.json](https://docs.zepp.com/docs/reference/app-json/).

## Implementation of RTL

In some regions, RTL effects need to be implemented. Zepp OS provides the [relayoutRtl](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/relayoutRtl/) API, which supports flipping widget layouts for RTL locales.

---

## Screen Adaptation

_Source: `docs/guides/best-practice/multi-screen-adaption.mdx`_

> **Recommended for v3+ (configVersion: v3)**
>
> For new projects targeting `API_LEVEL 3.0+`, follow the [Screen Adaptation Specification (`st` / `sr`)](https://docs.zepp.com/docs/guides/framework/device/screen-adaption/) and [Flex Layout](https://docs.zepp.com/docs/guides/framework/device/layout/) (`API_LEVEL 4.0+`). The per-device `targets` and `px()` guide below applies to `v2` configs or per-model overrides.

## Introduction to different screens

The screen shape and size of each device can be found in the [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/).

The entire area of the round screen is available for developers to draw, while **a status bar** is pre-drawn on square screen devices for application uniformity, as shown in the following image.

[Image: square screen]

The height of the status bar is 64 px, the text is displayed on the left and the current time is displayed on the right. The text defaults to the `appName` field in `app.json`, and if the `appName` field is configured in `i18n`, the configuration in `i18n` is used first.

There are the following APIs related to the status bar

- [setStatusBarVisible](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/setStatusBarVisible/)
  - Can be used to control the hiding and displaying of the status bar
- [updateStatusBarTitle](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/updateStatusBarTitle/)
  - Can be used to set the text to be displayed on the left side of the status bar

For visual and layout guidelines across screen shapes, see [Interface Framework](https://docs.zepp.com/docs/designs/structure/interface-framework/), [Status Bars](https://docs.zepp.com/docs/designs/elements/status-bars/), and [Title Bar](https://docs.zepp.com/docs/designs/elements/title-bar/).

## Adaptation scheme

> **💡 Tip**
>
> If the app.json of the Mini Program uses v3 and above, refer to [Screen Adaptation Specification](https://docs.zepp.com/docs/guides/framework/device/screen-adaption/).

For developers who want a single piece of code that can run on every device, at this stage we have given two options:

- `px` functions: use the `px` functions to scale the screen to the same shape
- Style code is organized by shape: different screen shapes are suggested to be organized separately by screen shape, and the screen shape is judged at runtime to read the corresponding style

## `px` global functions

Implemented a utility function in the `utils` module [utils - `px`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/utils/px/).

The `designWidth` of each model in the `targets` object in the [Mini Program Configuration](https://docs.zepp.com/docs/reference/app-json/) is used as the base for scaling.

As an example, the `targets` in the `app.json` of an application are configured as follows.

```js
{
  ...
  "targets": {
    "gtr-3-pro": {
      "designWidth": 480
    },
    "gtr-3": {
      "designWidth": 480
    },
  }
}
```

As we can see above, the width of the GTR 3 PRO model is `480` and the width of the GTR 3 model is `454`.

In the following, we use `DEVICE_WIDTH` to refer to the real size of the device, so the result of the `px(x)` function is `Math.ceil(x / designWidth * DEVICE_WIDTH)`

On GTR 3 PRO, the value of `designWidth` is configured in `app.json` as `480`, and the size of the model above this document is queried to find the `DEVICE_WIDTH` value of `480`, the result of `px(100)` is `Math.ceil(100 / 480 * 480) = 100`

On GTR 3, the value of `designWidth` is configured in `app.json` as `480`, and the model size above this document is queried to find the `DEVICE_WIDTH` value of `454`, and the result of `px(100)` is `Math.ceil(100 / 480 * 454) = 95`

```js
import { px } from '@zos/utils'

// in GTR 3 PRO
console.log(px(100)) // 100

// in GTR 3
console.log(px(100)) // 95
```

It is recommended to use `480px` as the design baseline for round screens (for example, `480×480` on Amazfit Balance 3 / Balance 2 / T-Rex 3), `390×450` for square screens (for example, Amazfit Active 2 (Square)), and `194×368` for band screens so devices of the same shape scale cleanly.

At the coding level, you only need to configure the scaling reference `designWidth` field in `app.json` and wrap the `px` function in an appropriate place in the code to achieve layout adaption.

```js
import { createWidget, widget, text_style, align } from '@zos/ui'
import { px } from '@zos/utils'

const textStyle = {
  x: px(96),
  y: px(40),
  w: px(288),
  h: px(46),
  color: 0xffffff,
  text_size: px(36),
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  text_style: text_style.WRAP
}

const text = createWidget(widget.TEXT, textStyle)
```

## Organizing style code by screen shape

Compared with a round screen, a square screen provides more rectangular space for UI layout, allowing an application's UI to adapt partially between square and round screens.

The core idea is to separate style definitions from page logic in a dedicated `styles.js` file, query the device shape and size at runtime, and export the corresponding styles.

Get screen-related information through the [`getDeviceInfo`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/device/getDeviceInfo/) API.

```js title="index.style.js"
import { getDeviceInfo, SCREEN_SHAPE_SQUARE, SCREEN_SHAPE_ROUND } from '@zos/device'
import { align, text_style } from '@zos/ui'
import { px } from '@zos/utils'

const deviceInfo = getDeviceInfo()
const { width, height, screenShape } = deviceInfo

const processStyles = (styleObj = {}) => {
  return styleObj[screenShape]
}

const HOME_TITLE = {
  [SCREEN_SHAPE_ROUND]: {
    attrs: {
      text: 'Hello World Round'
    },
    x: px(96),
    y: px(40),
    w: px(288),
    h: px(46),
    color: 0xffffff,
    text_size: px(36),
    align_h: align.CENTER_H,
    align_v: align.CENTER_V,
    text_style: text_style.WRAP
  },
  [SCREEN_SHAPE_SQUARE]: {
    attrs: {
      text: 'Hello World Square',
      x: 32,
      y: 11,
      w: 232,
      h: 42,
      color: 0x666666,
      text_size: 32,
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE
    }
  }
}

export default {
  HOME_TITLE: processStyles(HOME_TITLE)
}
```

---

## Data Persistence

_Source: `docs/guides/best-practice/persistence-storage.mdx`_

## Introduction

In some cases, we want to persist part of a Mini Program's state across launches.

In simple terms, persistence means saving data to a storage device that can be saved permanently. Take a look at a practical Mini Program with an example.

The sample Mini Program [calories](https://docs.zepp.com/docs/samples/app/calories/) reads the consumption of the day and calculates the relationship between the calorie value and different foods, providing 10 foods for the user to choose from, with chocolate as the default. If the user wants to change to a burger, he needs to go to the selection page. Assuming that the program is not persistent, when the user exits the Mini Program and enters the Mini Program again, the food selected will still be chocolate. If persistence is done, then each time the Mini Program is entered, the previously saved application state is fetched and the selected food becomes a burger.

## Thinking

Data persistence in Mini Programs can be achieved with file-system APIs ([`@zos/fs`](https://docs.zepp.com/docs/guides/framework/device/fs/), e.g. `readFileSync` / `writeFileSync` under `data://`) for structured or larger files. For lightweight key-value state, use [`LocalStorage`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/storage/localStorage/) from `@zos/storage`:

```js title="page.js"
import { LocalStorage } from '@zos/storage'

const localStorage = new LocalStorage()

Page({
  state: {
    data: null,
    storage: localStorage
  },
  build() {
    this.state.data = localStorage.getItem('state')
    // ...
  },
  onDestroy() {
    localStorage.setItem('state', this.state.data)
  }
})
```

---

## Widgets Management by Group

_Source: `docs/guides/best-practice/widget-group.mdx`_

This article introduces the use of `GROUP` widget to group and manage a series of widgets in some suitable scenarios for a more elegant code implementation.

Examples are given for the following scenarios, and we look forward to more scenarios from the community

- Scenario 1: Uniformly control the widgets in a rectangular area to show/hide, modify the position, etc.
- Scenario 2: Registering the same click events for widgets in a rectangular area and expanding the click area for user interaction

## Scenario 1: Uniformly control the widgets in a rectangular area to show/hide, modify the position, etc.

The following screenshot shows the "Holiday Calendar" Mini Program running in the simulator.

[Image: holidays screenshot]

Take a part of the interface as an example.

[Image: holidays screenshot]

This part of the screen includes two `IMG` widgets and a `TEXT` widget. If I wanted to hide this whole area, how would the code do it?

```js
import { createWidget, widget, prop } from '@zos/ui'

const img_icon_widget = createWidget(widget.IMG, {
  // ...
})

const img_arrow_widget = createWidget(widget.IMG, {
  // ...
})

const text_name_widget = createWidget(widget.TEXT, {
  // ...
})

img_icon_widget.setProperty(prop.VISIBLE, false)
img_arrow_widget.setProperty(prop.VISIBLE, false)
text_name_widget.setProperty(prop.VISIBLE, false)
```

Setting `prop.VISIBLE` separately on every widget in this area is tedious and hard to maintain. Refactor it with a `GROUP` widget:

```js
import { createWidget, widget, prop } from '@zos/ui'

const group_widget = createWidget(widget.GROUP , {
  // ...
})

const img_icon_widget = group_widget.createWidget(widget.IMG, {
  // ...
})

const img_arrow_widget = group_widget.createWidget(widget.IMG, {
  // ...
})

const text_name_widget = group_widget.createWidget(widget.TEXT, {
  // ...
})

group_widget.setProperty(prop.VISIBLE, false)
```

As you can see, all widgets created with `GROUP` are managed with `GROUP`, and the code is streamlined by unifying the control of showing and hiding with `GROUP` widget.

> **⚠️ Caution**
>
> Note that widgets created with `group.createWidget` are laid out using relative coordinates, with the origin of the layout coordinate system located in the upper-left corner of the `group` widget.

## Scenario 2: Register the same click events for controls in a rectangular area and expand the click area for user interaction

[Image: holidays screenshot]

Again, using this interface as an example, we want to trigger the function `callback` for each widget clicked in this area, and we usually implement the code like this

```js
import { createWidget, widget, event } from '@zos/ui'

const callback = () => {
  console.log('callback')
}

const img_icon_widget = createWidget(widget.IMG, {
  // ...
})

img_icon_widget.addEventListener(event.CLICK_DOWN, callback)

const img_arrow_widget = createWidget(widget.IMG, {
  // ...
})

img_arrow_widget.addEventListener(event.CLICK_DOWN, callback)

const text_name_widget = createWidget(widget.TEXT, {
  // ...
})

text_name_widget.addEventListener(event.CLICK_DOWN, callback)
```

The purpose is achieved by registering the same event for each widget. The areas marked in the figure below indicate the interactable areas that can trigger click events.

[Image: holidays screenshot]

As you can observe, the interactable area is too narrow and hard to click on the watch device, resulting in a poor user experience, so the code is modified using the `GROUP` widget.

```js
import { createWidget, widget, event } from '@zos/ui'

const callback = () => {
  console.log('callback')
}

const group_widget = createWidget(widget.GROUP , {
  // ...
})

const img_icon_widget = group_widget.createWidget(widget.IMG, {
  // ...
})

const img_arrow_widget = group_widget.createWidget(widget.IMG, {
  // ...
})

const text_name_widget = group_widget.createWidget(widget.TEXT, {
  // ...
})

group_widget.addEventListener(event.CLICK_DOWN, callback)
```

[Image: holidays screenshot]

You only need to register the event once, and the clickable area is noticeably larger and easier to tap.

---

## Multilingual Mapping

_Source: `docs/reference/related-resources/language-list.mdx`_

The value in the first column here is the return value of `@zos/settings getLanguage`.

The abbreviation of the code here is [Mini Program Configuration](https://docs.zepp.com/docs/reference/app-json/). The key in the `i18n` field in `app.json`.

| Value | Code Abbreviation | Language / Country                  |
| ----- | ----------------- | ----------------------------------- |
| 0     | zh-CN             | Simplified Chinese                  |
| 1     | zh-TW             | Traditional Chinese (Taiwan, China) |
| 2     | en-US             | English (USA)                       |
| 3     | es-ES             | Spanish (Spain)                     |
| 4     | ru-RU             | Russian (Russia)                    |
| 5     | ko-KR             | Korean (Korea)                      |
| 6     | fr-FR             | French (France)                     |
| 7     | de-DE             | German (Germany)                    |
| 8     | id-ID             | Indonesian                          |
| 9     | pl-PL             | Polish (Poland)                     |
| 10    | it-IT             | Italian (Italy)                     |
| 11    | ja-JP             | Japanese (Japan)                    |
| 12    | th-TH             | Thai                                |
| 13    | ar-EG             | Arabic (Egypt)                      |
| 14    | vi-VN             | Vietnamese                          |
| 15    | pt-PT             | Portuguese (Portugal)               |
| 16    | nl-NL             | Dutch                               |
| 17    | tr-TR             | Turkish (Turkey)                    |
| 18    | uk-UA             | Ukrainian                           |
| 19    | iw-IL             | Hebrew (Israel)                     |
| 20    | pt-BR             | Portuguese (Brazil)                 |
| 21    | ro-RO             | Romanian                            |
| 22    | cs-CZ             | Czech                               |
| 23    | el-GR             | Greek                               |
| 24    | sr-RS             | Serbian (Latin)                     |
| 25    | ca-ES             | Catalan                             |
| 26    | fi-FI             | Finnish                             |
| 27    | nb-NO             | Norwegian                           |
| 28    | da-DK             | Danish                              |
| 29    | sv-SE             | Swedish                             |
| 30    | hu-HU             | Hungarian                           |
| 31    | ms-MY             | Malay                               |
| 32    | sk-SK             | Slovakian                           |
| 33    | hi-IN             | Hindi                               |

---

## Physical keys

_Source: `docs/reference/related-resources/physical-keys.mdx`_

Zepp OS wearable devices ship with 0 to 5 physical keys depending on the model, and some models include a rotatable digital crown. This reference lists key layouts, `@zos/interaction` key constants, digital crown hardware presence, and `getDeviceInfo().keyType` encodings.

> **Event handling & Button Mode guide**
>
> For the 1–5 key visual overview diagram, the distinction between System Button Mode (`getSystemMode().button`, 2/3-key crown watches only) and native 4/5-key watches (no System Button Mode setting), key event timing definitions, and `@zos/*` code examples, see [Physical Keys, Digital Crown, and Button Mode](https://docs.zepp.com/docs/guides/framework/device/physical-keys-and-button-mode/).

## Keyless Devices (`keyNumber: 0`)

Band-style devices (for example, Amazfit Band 7) have no physical side keys and rely on touchscreen gestures. Keep primary navigation and confirmation flows accessible via touch.

## Single Key (`keyNumber: 1`)

[Image: 1 key]

| Location | Name / Constant | Digital Crown | Representative Models & Notes |
| --- | --- | --- | --- |
| 1 | `HOME` (`KEY_HOME`) | See models on the right | **With crown (`normal_11`)**: Amazfit GTS 4. **Standard key (`normal_10`)**: Amazfit Bip 5, Amazfit Bip 5 Unity, Amazfit GTS 4 mini, Amazfit Active, Amazfit GTR Mini. |

## Double Key (`keyNumber: 2`)

[Image: 2 key]

| Location | Name / Constant | Digital Crown | Representative Models & Notes |
| --- | --- | --- | --- |
| 1 | `HOME` (`KEY_HOME`) | See models on the right | **With crown (`normal_21` / `sport_21`)**: Amazfit GTR 4, Amazfit Balance, Amazfit Balance 2, Amazfit Cheetah (Round), Amazfit Cheetah Pro. Remapped to `KEY_SELECT` when System Button Mode is enabled. **Standard key (`normal_20`)**: Amazfit Active 2 (Round), Amazfit Active 2 (Square), Amazfit Bip 6. |
| 2 | `SHORTCUT` (`KEY_SHORTCUT`) | No | Remapped to `KEY_BACK` when System Button Mode is enabled on supported crown models. |

## Three Key (`keyNumber: 3`)

[Image: 3 key]

Representative model: Amazfit Cheetah (Square) (`normal_31` / `sport_31`). All three keys are on the right side from top to bottom.

| Location | Name / Constant | Digital Crown | Notes |
| --- | --- | --- | --- |
| 1 | Workout shortcut key | No | Handled globally by the system to launch workouts; does not dispatch an independent key constant to Mini Program `onKey`. |
| 2 | `HOME` (`KEY_HOME`) | Yes | Press or rotate. Remapped to `KEY_SELECT` when System Button Mode is enabled. |
| 3 | `SHORTCUT` (`KEY_SHORTCUT`) | No | Remapped to `KEY_BACK` when System Button Mode is enabled. |

## Four Key (`keyNumber: 4`)

[Image: 4 key]

Representative models: Amazfit T-Rex 2, Amazfit T-Rex Ultra, Amazfit T-Rex 3, Amazfit T-Rex 3 Pro (44mm), Amazfit T-Rex 3 Pro (48mm), Amazfit T-Rex Ultra 2, Amazfit Falcon, Amazfit Active Edge, Active 3 Premium, Cheetah 2 Pro, Amazfit Cheetah 2 Ultra (`sport_40`).

| Location | Name / Constant | Digital Crown | Notes |
| --- | --- | --- | --- |
| 1 | `UP` (`KEY_UP`) | No | Upper-left key. |
| 2 | `DOWN` (`KEY_DOWN`) | No | Lower-left key. |
| 3 | `SELECT` (`KEY_SELECT`) | No | Upper-right key. |
| 4 | `BACK` (`KEY_BACK`) | No | Lower-right key. |

## Five Key (`keyNumber: 5`, `API_LEVEL 5.0+`)

[Image: 5 key]

Representative models: Amazfit Balance 3, Amazfit Balance Ultra (`sport_51`). Three keys sit on the left side and two sit on the right side.

| Location | Name / Constant | Digital Crown | Notes |
| --- | --- | --- | --- |
| 1 | `UP` (`KEY_UP`) | No | Upper-left key. |
| 2 | `MIDDLE` (`KEY_MIDDLE`) | No | Left-middle key (9 o'clock position). Added in `API_LEVEL 5.0`; system default is quick launch (1 s long press locks/unlocks the device). |
| 3 | `DOWN` (`KEY_DOWN`) | No | Lower-left key. |
| 4 | `SELECT` (`KEY_SELECT`) | Yes | Upper-right rotatable crown and pressable button. Pressing emits `KEY_SELECT` in `onKey`. |
| 5 | `BACK` (`KEY_BACK`) | No | Lower-right key. |

## `keyType` Encoding Reference

`getDeviceInfo()` (from `@zos/device`, requires `data:os.device.info` permission) returns both `keyNumber` and `keyType`. The `keyType` string follows the format:

```text
{mode}_{keyNumber}{hasCrown}
```

- `mode`: `normal` (standard layout) or `sport` (sport / full-key navigation prefix: native four-key/five-key watches have no System Button Mode toggle and report `sport_` out of the box; only supported two-key/three-key crown watches such as Balance 2 and GTR 4 switch from `normal_` to `sport_` when System Button Mode is enabled)
- `keyNumber`: number of physical keys (`1`, `2`, `3`, `4`, or `5`; keyless bands report `keyNumber: 0`)
- `hasCrown`: `1` (equipped with a digital crown) or `0` (no digital crown)

| `keyType` | Key Count | Digital Crown | Mode | Notes |
| --- | --- | --- | --- | --- |
| `normal_10` | 1 | No | Standard | Single-key watch without crown |
| `normal_11` | 1 | Yes | Standard | Single-key watch with digital crown |
| `normal_20` | 2 | No | Standard | Two-key watch without crown |
| `normal_21` | 2 | Yes | Standard | Two-key crown watch with System Button Mode off |
| `sport_20` | 2 | No | Sport prefix | Two-key watch without crown (legacy `sport` prefix) |
| `sport_21` | 2 | Yes | System Button Mode ON | Two-key crown watch (e.g., Balance 2, GTR 4) with System Button Mode enabled |
| `normal_31` | 3 | Yes | Standard | Three-key crown watch with System Button Mode off |
| `sport_31` | 3 | Yes | System Button Mode ON | Three-key crown watch with System Button Mode enabled |
| `sport_40` | 4 | No | Native full-key (`sport`) | Four-key watch (native full four-key layout, no System Button Mode setting) |
| `sport_51` | 5 | Yes | Native full-key (`sport`) | Five-key watch (native full five-key layout, no System Button Mode setting; includes `KEY_MIDDLE` and `SELECT` digital crown, `API_LEVEL 5.0+`) |

## Related Documentation

- [Physical Keys, Digital Crown, and Button Mode](https://docs.zepp.com/docs/guides/framework/device/physical-keys-and-button-mode/)
- [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/)
- [`onKey`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/interaction/onKey/)
- [`onDigitalCrown`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/interaction/onDigitalCrown/)
- [`getDeviceInfo`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/device/getDeviceInfo/)
- [`getSystemMode`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/settings/getSystemMode/)

---

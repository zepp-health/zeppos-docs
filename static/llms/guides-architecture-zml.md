> **[Context]** Runtime: Architecture & Companion Framework (`@zeppos/zml` recommended for API_LEVEL 3.6+) | App Kind: Mini Program | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: Device, Side Service, and Settings App run in separate sandboxes; bridge via `messaging`/`transferFile` or `@zeppos/zml`.

# Architecture, Device & Companion Framework (ZML)

## Overall Architecture

_Source: `docs/guides/architecture/arc.mdx`_

```mermaid
flowchart LR
  Watch["Zepp OS Watch (Device App / Workout Extension)"] <-->|"BLE / @zeppos/zml / TransferFile"| Side["Zepp App (Side Service)"]
  Side -->|"LocalTransferFile (5.0+ one-way)"| Watch
  Side <-->|"Settings Storage"| Settings["Zepp App (Settings App)"]
  Side -->|"Fetch API / Downloader"| Server["Third-Party Service"]
```

The complete Mini Program includes Device App, Settings App and Side Service.

- Device App
  - The Device App runs on a watch device
  - The operating system of the watch device is Zepp OS
  - The Device App can call the widget API to draw UI and call a series of sensors to obtain data
- Settings App(optional)
  - Settings App runs in the Zepp App on mobile devices
  - Settings App draws UI by calling render function
- Side Service(optional)
  - Side Service runs in the Zepp App on mobile devices
  - Side Service can communicate with external servers through Fetch API

## Communication Relationships

### BLE

BLE is used for communication between Device App and Side Service. The underlying BLE API is not user-friendly, so we provide the [ZML](https://github.com/zepp-health/zml) tool library, which has a more complete implementation of the communication process and exposes the easy-to-use API.

[Image: arc]

- Use `this.request` method to send messages in Device App and `onRequest` to receive messages in Side Service
- Use `this.call` method to send messages in Side Service and `onCall` to receive messages in Device App

> **ℹ️ Info**
>
> For more information about ZML, please refer to [ZML - GitHub](https://github.com/zepp-health/zml)

### Settings Storage

Communication between Settings App and Side Service relies on Settings Storage API.

[Image: arc]

> **ℹ️ Info**
>
> To facilitate the display of data relationships, two Settings Storage are drawn in the figure, which are actually the same thing.

[Settings Storage](https://docs.zepp.com/docs/reference/side-service-api/settings-storage/) use `setItem` to set the data and use `getItem` to get the value.

- Settings App -> Side Service (the red line)
  - Use `addListener` API in Side Service to register callback function to listen to data changes in Settings Storage
  - Use `setItem` to change data in the Settings App and trigger the registered callback function
  - When use `setItem` to set data in the Side Service, automatically call Settings App `build` lifecycle, redraw UI.
- Side Service -> Settings App (the blue line)
  - Use setItem to change data in the Side Service
  - Settings Storage detects that data has changed, automatically triggers the re-rendering of the Settings App, and executes the `build` lifecycle

### Side Service communicates with third-party Service using Fetch API

Usage reference [Fetch API](https://docs.zepp.com/docs/reference/side-service-api/fetch/)

### File Transfer (`TransferFile` & `LocalTransferFile`)

- Use [`TransferFile`](https://docs.zepp.com/docs/reference/side-service-api/transfer-file/) (`API_LEVEL 3.0+`) for small-to-medium bidirectional files between Watch and Side Service.
- Use [`LocalTransferFile`](https://docs.zepp.com/docs/reference/side-service-api/local-transfer-file/) (`API_LEVEL 5.0+`) for large one-way transfers from Side Service to Watch.

## More Info

> **⚠️ Caution**
>
> Direct communication between "Device App" and "Settings App" is not possible and requires a "Side Service". For Workout Extensions (`API_LEVEL 3.6+`), wrap `DataWidget(BasePage({ ... }))` with `App(BaseApp({ ... }))` to share the same `BaseSideService` + `AppSettingsPage` architecture.

> **Official Samples**
>
> - [ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/) — Device App, Side Service, and Settings App communication sample
> - [FetchAPI](https://docs.zepp.com/docs/samples/app/fetchAPI/) — Side Service network request sample
> - [`zepp-health/zeppos-samples`](https://github.com/zepp-health/zeppos-samples) — public sample projects repository

---

## Folder Structure

_Source: `docs/guides/architecture/folder-structure.mdx`_

Take the directory structure of the sample Mini Program [Calories](https://docs.zepp.com/docs/samples/app/calories/) as an example:

```tree
.
├── app-side // Side Service Directory
│   └── index.js // Side Service logic as an entry file (path can be configured in app.json)
├── setting // Settings App Directory
│   ├── i18n // Settings App i18n Directory
│   │   └── en-US.po
│   └── index.js // Settings App logic as an entry file (path can be configured in app.json)
├── app-widget // Shortcut Card widget Directory
│   └── index.js // Shortcut Card logic as an entry file (path can be configured in app.json)
├── secondary-widget // SecondaryWidget Directory
│   └── index.js // SecondaryWidget logic as an entry file (path can be configured in app.json)
├── app.js // Mini Program logic
├── app.json // Mini Program configuration
├── assets // Resource file storage directory, differentiated by different screen types, subdirectory named after the key of the targets object in app.json
│   ├── gt.r
│   │   ├── icon.png
│   │   ├── fonts
│   │   │   └── custom.ttf
│   │   └── image
│   │       └── logo.png
│   └── gt.s
│       ├── icon.png
│       ├── fonts
│       │   └── custom.ttf
│       └── image
│           └── logo.png
├── page // Device application page
│   ├── home // device application home directory (one directory for one page is recommended)
│   │   ├── index.page.js // page logic
│   │   └── index.layout.js // page style
│   └── i18n // Device application multilingual directory
│       └── en-US.po
└── utils // Tools and functions directory
    ├── constants.js
    ├── fs.js
    └── index.js
```

## Separate style files

It is recommended to follow the principle of separating "style" and "behavior" in the organization of the page code, so that the style configuration can be separated into a separate `layout.js` file to reduce the code of the page logic, and it is convenient to do the [screen adaptation](https://docs.zepp.com/docs/guides/framework/device/screen-adaption/) work in `layout.js`.

## i18n Multilingual

Files in the `/i18n` directory must meet the file naming convention of `${key}.po`, where `key` is the country code abbreviation.

Please refer to [Multilingual Mapping](https://docs.zepp.com/docs/reference/related-resources/language-list/) for the multilingual-country reference relationship.

---

## App Service

_Source: `docs/guides/framework/device/app-service.md`_

## Introduction

Before API_LEVEL 3.0, when a user exits the Mini Program's "Device App" page on the watch, the entire Mini Program is destroyed, losing the opportunity to invoke Zepp OS's open capabilities.

Starting from API_LEVEL 3.0, Zepp OS provides "App Service".

An "App Service" runs without a UI and can continue running after the user exits the Mini Program page.

Due to system resource constraints and the lack of a UI, some APIs have restrictions inside an "App Service", as detailed in [Limitations](#limitation) below.

There are two execution modes for "App Service": "Single Execution" and "Continuous Running".

### 1. Single Execution

When an "App Service" is invoked in any of the following ways, it runs under the "Single Execution" policy:

- [`@zos/alarm`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/alarm/set/) Alarm API
- [`@zos/notification`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/notification/notify/) Notification API
- [System Events](https://docs.zepp.com/docs/guides/framework/device/system-event/)

"Single Execution" exits the "App Service" immediately after the callback finishes (within the 600ms execution limit).

> **💡 Tip**
>
> "Single Execution" consumes fewer system resources and is recommended whenever persistent execution is not required.

### 2. Continuous Running

You can start a persistent "App Service" from the Device App using [`@zos/app-service start`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/app-service/start/).

> **ℹ️ Info**
>
> After starting an "App Service" with [`@zos/app-service start`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/app-service/start/), it remains active even after the user exits the Device App UI. If the device reboots while the service is running, the system restarts it automatically.
>
> The "App Service" stops only when the stop/exit API is called explicitly or when system restrictions stop it.

## Using the "App Service"

### Configuring "App Service"

In [app.json](https://docs.zepp.com/docs/reference/app-json/), a Mini Program can be configured with multiple "App Service".

```json
{
  "module": {
    "app-service": {
      "services": ["app-service/demo_service"]
    }
  }
}
```

If you need to run the "App Service" continuously, you need to call the methods under the `@zos/app-service` module, such as `start`, which depend on the `device:os.bg_service` permission, and you need to configure the permission information in the `permissions` field.

```json
{
  "permissions": ["device:os.bg_service"],
  "module": {
    "app-service": {
      "services": ["app-service/demo_service"]
    }
  }
}
```

### Register for "App Service"

Use the [`AppService`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/global/AppService/) constructor to register the "App Service".

Look at a code example that uses [`Time`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/sensor/Time/) sensor in the "App Service". The sensor prints the current time every minute.

```js
import { log } from '@zos/utils'
import { Time } from '@zos/sensor'

const moduleName = 'Time Service'
const logger = log.getLogger('time.service')
const timeSensor = new Time()

AppService({
  onInit(e) {
    logger.log(`service onInit(${e})`)

    timeSensor.onPerMinute(() => {
      logger.log(
        `${moduleName} time report: ${timeSensor.getHours()}:${timeSensor.getMinutes()}:${timeSensor.getSeconds()}`
      )
    })
  },
  onDestroy() {
    logger.log('service on destroy invoke')
  }
})
```

### "App Service" Implementation Strategy

#### Invoking single execution "App Service"

The following mechanisms trigger a single execution of an "App Service":

- [`@zos/alarm`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/alarm/set/) Alarm API
- [`@zos/notification`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/notification/notify/) Notification API
- [System Events](https://docs.zepp.com/docs/guides/framework/device/system-event/) (configured via `module["app-event"]` in `app.json`)

For example, a minimal system-event handler service receives the event payload in `onInit(e)` and exits once finished:

```js
import { log } from '@zos/utils'

const logger = log.getLogger('system_event_service')

AppService({
  onInit(e) {
    logger.log(`system event received: ${e}`)
  },
  onDestroy() {
    logger.log('service destroyed')
  }
})
```

#### Managing Continuously Running "App Service"

Manage a continuously running "App Service" from the Device App using [`start`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/app-service/start/), [`stop`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/app-service/stop/), and [`getAllAppServices`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/app-service/getAllAppServices/) from `@zos/app-service`, and request `device:os.bg_service` via `@zos/app` first:

```js
import { queryPermission, requestPermission } from '@zos/app'
import * as appService from '@zos/app-service'

const serviceFile = 'app-service/demo_service'
const permissions = ['device:os.bg_service']

function startService() {
  appService.start({
    url: serviceFile,
    param: `service=${serviceFile}&action=start`,
    complete_func: (info) => {
      console.log('start result:', info.result)
    }
  })
}

function ensureAndStart() {
  const [status] = queryPermission({ permissions })
  if (status === 2) {
    startService()
  } else if (status === 0) {
    requestPermission({
      permissions,
      callback([nextStatus]) {
        if (nextStatus === 2) {
          startService()
        }
      }
    })
  }
}

function stopService() {
  appService.stop({
    url: serviceFile,
    param: `service=${serviceFile}&action=stop`,
    complete_func: (info) => {
      console.log('stop result:', info.result)
    }
  })
}
```

Inside the "App Service" itself, call [`@zos/app-service exit`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/app-service/exit/) to terminate the service.

### System API Capabilities and Limitations

The "App Service" has no UI interface and has more limitations on the use of system API capabilities. The following table lists the availability of APIs, and `*` represents the entire module.

| API Module        | API Description                                                           | Availability | Description                                     |
| ----------------- | ------------------------------------------------------------------------- | ------------ | ----------------------------------------------- |
| global            | Timer related interfaces such as `setTimeout`                             | NO           | Timer-related interfaces are not available      |
| @zos/ui           | \*                                                                        | NO           | No UI for "Device App"                          |
| @zos/sensor       | High-power sensors, including `Accelerometer`, `Geolocation`, `Gyroscope` | NO           | Unable to use high power consumption interfaces |
| @zos/sensor       | Sensors other than high power sensors, such as `HeartRate`.               | YES          | -                                               |
| @zos/app-service  | \*                                                                        | YES          | -                                               |
| @zos/notification | \*                                                                        | YES          | -                                               |
| @zos/app          | APIs whose names start with `get`, such as `getPackageInfo`               | YES          | -                                               |
| @zos/settings     | APIs whose names start with `get`, such as `getSystemInfo`                | YES          | -                                               |
| @zos/display      | APIs whose names start with `get`, such as `getSettings`                  | YES          | -                                               |
| @zos/device       | APIs whose names start with `get`, such as `getDeviceInfo`                | YES          | -                                               |
| @zos/user         | APIs whose names start with `get`, such as `getProfile`                   | YES          | -                                               |
| @zos/media        | Audio Playback Related APIs                                               | YES          | -                                               |
| @zos/ble          | Except for APIs whose names begin with `mst`, such as `send`              | YES          | -                                               |
| @zos/fs           | File writing related APIs can only be used when the screen is off or in AOD display mode | YES          | -                          |

> **ℹ️ Info**
>
> The "App Service" has no UI and the only way to interact with the user's view is the `@zos/notification` System Notification API.

## Limitation

### Permission

There is no permission limit for waking up a single execution of "App Service".

In addition to registering the permissions field in `app.json`, a continuously running app service also needs to request permission from the user, using `queryPermission` under the `@zos/app` module to query for permissions and `requestPermission` to request permissions from the user. If the user denies the permission, the "App Service" will not be able to run continuously.

[Image: enable_service.jpg]

### System Limitation

The system limits the execution time for a single execution of the "App Service" to 600ms.

For a continuously running "App Service", the system ensures that only one instance of the "App Service" can run at a time. If there is a conflict between multiple services, an interactive interface will be displayed for the user to choose which "App Service" to run.

[Image: service_manage.jpg]

## Full Example

- A continuous background service demo is also available in the GitHub samples repository; see [3.0-feature](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/3.0-feature).

---

## Register for the Mini Program

_Source: `docs/guides/framework/device/app.md`_

Each Mini Program needs to register the Mini Program instance in `app.js` using the [`App` constructor](https://docs.zepp.com/docs/reference/device-app-api/newAPI/global/App/), bind the lifecycle callback function and mount the properties on the instance.

Use the [`getApp` method](https://docs.zepp.com/docs/reference/device-app-api/newAPI/global/getApp/) to get an `app` instance.

```js
App({
  globalData: {
    text: 'Hello Zepp OS'
  },
  onCreate() {
    console.log('onCreate')
    console.log(this.globalData.text)
  },
  onDestroy() {
    console.log('onDestroy')
  }
})

const app = getApp()
console.log(app._options.globalData.text)
```

---

## BLE Central

_Source: `docs/guides/framework/device/ble-central.md`_

## Introduction

Prior to `API_LEVEL 3.0`, watch Mini Programs used `@zos/ble` (available since `API_LEVEL 2.0`) only as a BLE Peripheral communicating with the companion phone.

Starting from `API_LEVEL 3.0`, `@zos/ble` adds BLE Central (`mst*`) APIs so a watch Mini Program can scan for, connect to, and exchange GATT data directly with external BLE peripherals. Calling `@zos/ble` Central APIs does not require declaring extra permissions in `app.json`.

## BLE Overview

Before calling the `@zos/ble` Central (`mst*`) APIs, it helps to understand BLE roles and the GATT data hierarchy.

### Roles and Connection

At the GAP (Generic Access Profile) layer, BLE devices operate in two primary roles:

- **Central (Master)**: Scans for peripherals and initiates connections. When a watch Mini Program calls `@zos/ble` `mst*` APIs, the watch acts as the Central.
- **Peripheral (Slave)**: Broadcasts advertising packets while unconnected (optionally including device name, Service UUIDs, or service data) and accepts incoming connections.

Once connected, the two devices exchange data over **GATT (Generic Attribute Profile)**. In typical Central scenarios, the watch acts as the **GATT Client** to read, write, and subscribe to data, while the external device (such as a heart rate strap, cadence sensor, or action camera) acts as the **GATT Server**.

### GATT Hierarchy and UUIDs

GATT organizes a peripheral's data into a three-level hierarchy, where every entry is identified by a **UUID**:

- **Service**: A functional group of related data. A peripheral can expose multiple Services, such as Heart Rate Service (`0x180D`) or Battery Service (`0x180F`).
- **Characteristic**: The primary data item inside a Service, such as Heart Rate Measurement (`0x2A37`). Depending on the peripheral's protocol, a Characteristic supports:
  - **Read / Write**: Client-initiated reads and writes.
  - **Notify**: Server-initiated push updates without client acknowledgment, delivered to `mstOnCharaNotification`.
  - **Indicate**: Server-initiated push updates with client acknowledgment.
- **Descriptor**: Metadata or configuration attached to a Characteristic. The most frequently used Descriptor in Central apps is the **CCCD (Client Characteristic Configuration Descriptor, `0x2902`)**: write little-endian `[0x01, 0x00]` to enable Notifications, `[0x02, 0x00]` to enable Indications, or `[0x00, 0x00]` to disable both.
- **Profile and `mstBuildProfile`**: In Bluetooth specifications, a Profile is a logical grouping of Services rather than a separate attribute stored on the peripheral. In Zepp OS, a Mini Program declares the target Services, Characteristics, and Descriptors in a local Profile object passed to `mstBuildProfile`, allowing the system to resolve and bind their attribute handles during preparation.

Standard Bluetooth SIG 16-bit UUIDs (such as `0x180D`, `0x2A37`, and `0x2902`) expand to 128-bit form via the Bluetooth Base UUID `0000xxxx-0000-1000-8000-00805f9b34fb`; vendor-specific services use custom 128-bit UUIDs. Use full 128-bit UUID strings consistently with `@zos/ble` APIs and compare UUIDs case-insensitively in callbacks.

The diagram below maps the GATT hierarchy to a local `mstBuildProfile` declaration using a Heart Rate peripheral as an example:

```mermaid
flowchart TD
  Profile["Profile<br/>Local mstBuildProfile declaration"] --> Svc["Service<br/>Heart Rate (0x180D)"]
  Svc --> CharMeas["Characteristic<br/>Heart Rate Measurement (0x2A37 · Notify)"]
  Svc --> CharCtrl["Characteristic<br/>Control Point (0x2A39 · Write)"]
  CharMeas --> DescCCCD["Descriptor<br/>CCCD (0x2902 · write 0x01, 0x00 for Notify)"]
```

> **ℹ️ Info**
>
> Service, Characteristic, and Descriptor UUIDs and payload formats are defined by each peripheral vendor. Consult the hardware vendor's BLE protocol documentation—for example, [Open GoPro Documentation](https://gopro.github.io/OpenGoPro/) for GoPro cameras.

## BLE Central vs Companion Peripheral Mode

Choose the BLE mode that matches the peer device:

| Dimension | BLE Central (Master) | Companion Peripheral Mode |
| :--- | :--- | :--- |
| **Peer device** | External BLE hardware (heart rate strap, cadence sensor, camera, etc.) | Phone Zepp App (`app-side` Side Service) |
| **Connection initiator** | Watch scans (`mstStartScan`) and calls `mstConnect` | Phone maintains the link; watch calls `createConnect` |
| **Device API (`@zos/ble`)** | `mstStartScan`, `mstStopScan`, `mstConnect`, `mstOnPrepare`, `mstOnCharaNotification`, `mstBuildProfile`, `mstGetProfileInstance`, `mstWriteDescriptor`, `mstReadCharacteristic`, `mstWriteCharacteristic`, `mstDestroyProfileInstance`, `mstDisconnect`, `mstOffAllCb` | `createConnect`, `send`, `connectStatus`, `addListener`, `removeListener`, `disConnect` |
| **Side Service counterpart** | None (direct watch-to-peripheral GATT link) | `messaging.peerSocket` (or `@zeppos/zml` `BaseSideService` for JSON RPC) |
| **Typical payload** | Standard or vendor GATT Services, Characteristics, and Descriptors | Framed binary packets (`ArrayBuffer` / `DataView`) or `@zeppos/zml` RPC |
| **Min `API_LEVEL`** | `3.0` | `2.0` (raw `@zos/ble`); `3.6` for the latest `@zeppos/zml` (`3.0` with versioned plugins) |

## GATT Central State Machine and Workflow

A BLE Central session follows the lifecycle order below so callbacks are received reliably and native handles are released on teardown:

```mermaid
flowchart TD
  Idle["1. Idle"] --> Scan["2. Scan for peripherals<br/>mstStartScan (UUID filter + timeout)"]
  Scan -->|"target dev_addr found"| Connect["3. Stop scan & connect<br/>mstStopScan → mstConnect"]
  Connect -->|"connected === 0"| Register["4. Register Central callbacks<br/>mstOnPrepare / mstOnCharaNotification<br/>mstOnDescWriteComplete"]
  Register --> Build["5. Build & prepare Profile<br/>mstBuildProfile (auto-prepares)<br/>→ mstGetProfileInstance"]
  Build -->|"mstOnPrepare status === 0"| GattOps["6. GATT operations<br/>Write CCCD 0x2902 (0x01, 0x00)<br/>or read / write characteristics"]
  GattOps -->|"notification or read/write callbacks"| GattOps
  GattOps -->|"page exit or disconnect"| Cleanup["7. 4-step cleanup<br/>mstStopScan → mstOffAllCb<br/>→ mstDestroyProfileInstance → mstDisconnect"]
```

### 1. Register callbacks before `mstBuildProfile`

Register `mstOnPrepare`, `mstOnCharaNotification`, and `mstOnDescWriteComplete` **before** calling `mstBuildProfile`. `mstBuildProfile` automatically initiates GATT preparation and reports readiness through `mstOnPrepare(profile, status)`. Caching the handle via `mstGetProfileInstance` right after `mstBuildProfile` ensures the Profile can still be released if the page exits before `mstOnPrepare` fires:

```js
import {
  mstStartScan,
  mstStopScan,
  mstConnect,
  mstBuildProfile,
  mstGetProfileInstance,
  mstWriteDescriptor,
  mstOnPrepare,
  mstOnCharaNotification,
  mstOnDescWriteComplete,
  mstOffAllCb,
  mstDestroyProfileInstance,
  mstDisconnect,
} from '@zos/ble'

const HR_SERVICE = '0000180d-0000-1000-8000-00805f9b34fb'
const HR_MEAS_CHAR = '00002a37-0000-1000-8000-00805f9b34fb'
const CCCD_UUID = '00002902-0000-1000-8000-00805f9b34fb'
const PROFILE_NAME = 'hr_profile'

Page({
  state: {
    scanning: false,
    connectId: null,
    profilePtr: null,
    bpm: 0,
  },

  registerGattCallbacks() {
    mstOnPrepare((profile, status) => {
      if (status !== 0) {
        console.log('profile prepare failed, status:', status)
        return
      }
      this.state.profilePtr = profile
      // Write little-endian [0x01, 0x00] to CCCD (0x2902) to enable notifications
      const enableNotify = new Uint8Array([0x01, 0x00])
      mstWriteDescriptor(
        profile,
        HR_MEAS_CHAR,
        CCCD_UUID,
        enableNotify.buffer,
        enableNotify.byteLength,
      )
    })

    mstOnDescWriteComplete((profile, uuid, descUuid, status) => {
      console.log('CCCD write complete:', uuid, descUuid, 'status:', status)
    })

    mstOnCharaNotification((profile, uuid, data, length) => {
      if (String(uuid).toLowerCase() !== HR_MEAS_CHAR) return
      const validLength = Math.min(length, data.byteLength)
      if (validLength < 2) return
      const bytes = new Uint8Array(data, 0, validLength)
      const isUint16 = (bytes[0] & 0x01) !== 0
      this.state.bpm =
        isUint16 && validLength >= 3 ? bytes[1] | (bytes[2] << 8) : bytes[1]
      console.log('HR BPM:', this.state.bpm)
    })
  },

  startHeartRateScan() {
    this.state.scanning = mstStartScan(
      (result) => {
        if (!this.state.scanning) return
        mstStopScan()
        this.state.scanning = false
        const addrCopy = new Uint8Array(result.dev_addr).slice().buffer
        this.connectPeripheral(addrCopy)
      },
      { service_uuid: HR_SERVICE },
      {
        duration: 12,
        on_timeout: () => {
          this.state.scanning = false
          console.log('scan timeout')
        },
      },
    )
  },

  connectPeripheral(devAddr) {
    mstConnect(devAddr, (result) => {
      if (result.connected === 0) {
        this.state.connectId = result.connect_id
        this.registerGattCallbacks()
        const built = mstBuildProfile({
          pair: false,
          id: result.connect_id,
          profile: PROFILE_NAME,
          dev: devAddr,
          len: 1,
          list: [
            {
              len: 1,
              list: [
                {
                  uuid: HR_SERVICE,
                  permission: 0, // GATT attribute permission control (0 = default), not app.json permission
                  len1: 1, // ServiceObj uses len1 for its characteristic array length
                  list: [
                    {
                      uuid: HR_MEAS_CHAR,
                      permission: 0,
                      len: 1,
                      list: [{ uuid: CCCD_UUID, permission: 0 }],
                    },
                  ],
                },
              ],
            },
          ],
        })
        if (built) {
          const ptr = mstGetProfileInstance(PROFILE_NAME, result.connect_id)
          if (typeof ptr === 'number') {
            this.state.profilePtr = ptr
          }
        }
      } else if (result.connected === 1 || result.connected === 2) {
        if (typeof this.state.profilePtr === 'number') {
          mstDestroyProfileInstance(this.state.profilePtr)
          this.state.profilePtr = null
        }
        this.state.connectId = null
      }
    })
  },

  onDestroy() {
    // 4-step cleanup: stop scan -> remove callbacks -> destroy profile -> disconnect
    if (this.state.scanning) {
      mstStopScan()
      this.state.scanning = false
    }
    mstOffAllCb()
    if (typeof this.state.profilePtr === 'number') {
      mstDestroyProfileInstance(this.state.profilePtr)
      this.state.profilePtr = null
    }
    if (typeof this.state.connectId === 'number') {
      mstDisconnect(this.state.connectId)
      this.state.connectId = null
    }
  },
})
```

### 2. Resource cleanup order in `onDestroy`

Release BLE Central resources in the following order when leaving the page:

1. **`mstStopScan()`**: Stops active radio scanning so scan callbacks stop firing and battery is conserved.
2. **`mstOffAllCb()`**: Unregisters all BLE Central callbacks (scan, connection, and GATT) before tearing down handles so stale closures do not access destroyed page state.
3. **`mstDestroyProfileInstance(profilePtr)`**: Releases the native GATT Profile instance created by `mstBuildProfile`.
4. **`mstDisconnect(connectId)`**: Closes the BLE link so the peripheral can resume advertising for subsequent connections.

## API Reference

- [`@zos/ble` `mstStartScan`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstStartScan/) / [`mstStopScan`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstStopScan/)
- [`@zos/ble` `mstConnect`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstConnect/) / [`mstDisconnect`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstDisconnect/)
- [`@zos/ble` `mstBuildProfile`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstBuildProfile/) / [`mstGetProfileInstance`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstGetProfileInstance/) / [`mstDestroyProfileInstance`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstDestroyProfileInstance/)
- [`@zos/ble` `mstOnPrepare`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstOnPrepare/) / [`mstOnCharaNotification`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstOnCharaNotification/) / [`mstWriteDescriptor`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstWriteDescriptor/) / [`mstOffAllCb`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstOffAllCb/)

---

## API_LEVEL Compatibility

_Source: `docs/guides/framework/device/compatibility.md`_

## Introduction

Zepp OS's open capabilities (JS API) are constantly being expanded and enhanced, but these new open capabilities are not immediately updated on some older firmware versions, which can lead to incompatibility between the API and the firmware version.

It is the goal of the Zepp OS team to make the program compatible with as many firmware versions as possible and to simplify the adaptation work for developers.

In Zepp OS 2.0, we introduced the concept of `API_LEVEL`, a complete JS API compatibility scheme.

### What is `API_LEVEL`?

`API_LEVEL` represents the guarantee of JS API availability for a given firmware version and takes the value `[primary version]. [secondary version]` as a string such as `2.0`.

The following section will cover the case of `API_LEVEL` version comparison, so here is a brief description of the API_LEVEL version comparison rules.

> **ℹ️ Info**
>
> Compare the magnitude of the values of the primary and secondary version numbers from left to right
>
> For example `3.1` > `3.0` > `2.98` > `2.1` > `2.0`

Starting with Zepp OS 2.0, all JS APIs are marked with `API_LEVEL` at the top of the document, such as the [`showToast`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/interaction/showToast/) method.

[Image: showToast]

`API_LEVEL` can be supported to specific parameters or fields, such as API [`push`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/push/) with parameters marked with version fields

[Image: push]

For example, the GTR4 device is upgraded with firmware version `3.10.11`, the `API_LEVEL` of this firmware version is `2.0`, which means that JS APIs with `API_LEVEL` less than or equal to `2.0` can be used on this firmware.

> **💡 Tip**
>
> The biggest advantage of `API_LEVEL` for developers is that they don't need to care about firmware version number or Zepp OS version number, but only need to make compatibility adaptations to `API_LEVEL`, which greatly simplifies the workload of compatibility adaptations.

### How to specify the minimum supported `API_LEVEL` for a Mini Program

Configure the `minVersion` property in the `apiVersion` field in [Mini Program Configuration](https://docs.zepp.com/docs/reference/app-json/), which is the minimum supported `API_LEVEL` for the Mini Program.

Specifying that the `minVersion` of a Mini Program is `2.0` means that the Mini Program can run on firmware versions with `API_LEVEL` greater than or equal to `2.0`.

### How to check the `API_LEVEL` of the current firmware version

To check the Zepp OS version and `API_LEVEL` of each device, refer to [List of devices with Zepp OS](https://docs.zepp.com/docs/reference/related-resources/device-list/). At runtime, you can read the device's `API_LEVEL` via `@zos/device` (`getSystemInfo()` on `API_LEVEL 3.0+`).

To query a real device's `API_LEVEL` directly in the Zepp App, see [Query the device API LEVEL](https://docs.zepp.com/docs/guides/tools/zepp-app/#query-the-device-api-level).

> **⚠️ Caution**
>
> Devices running Zepp OS 1.0 do not support `API_LEVEL`. To develop a Mini Program for Zepp OS 1.0 devices, switch the documentation version switcher to `1.0`.

### Compatibility Guarantee

Since the release of the modular Zepp OS JS API (`API_LEVEL 2.0+`, currently spanning `2.0 ~ 5.2+`), Zepp OS 1.0 JS API (`hm*`) has entered maintenance mode and receives only critical bug fixes.

Mini Programs developed using the Zepp OS 1.0 JS API continue to run on newer firmware versions that maintain backward compatibility.

> **💡 Tip**
>
> If a future Zepp OS release introduces any incompatibility with Zepp OS 1.0 JS APIs, developers will be notified in advance.
>
> We recommend migrating from `1.0` / `2.0` to `API_LEVEL 3.0+` to take advantage of modern Zepp OS capabilities. See [Migration Guide](https://docs.zepp.com/docs/guides/version-info/migration-guide/) for details.

> **⚠️ Caution**
>
> Because Zepp OS 1.0 firmware does not support `API_LEVEL`, Mini Programs built with `API_LEVEL 2.0+` modular `@zos/*` APIs cannot run on Zepp OS 1.0 devices, and the App Store will not distribute them to 1.0 devices.

Every firmware release with `API_LEVEL` support (`2.0 ~ 5.2+`) maintains backward compatibility: newer `API_LEVEL` versions remain compatible with Mini Programs targeting lower `API_LEVEL` versions.

---

## File System

_Source: `docs/guides/framework/device/fs.md`_

## Introduction

The Zepp OS Mini Program file system directory is divided into two parts, the `/assets` resource directory and the `/data` data directory.

The `/assets` directory holds the Mini Program's resources, and only readable operations can be performed in this directory.

> **ℹ️ Info**
>
> The `statAssetsSync` and `openAssetsSync` APIs use the `/assets` resource directory as the root directory.

Each Mini Program has its own `/data` data directory, which can be read and written to, and each Mini Program will be isolated from each other.

> **ℹ️ Info**
>
> Except for the `statAssetsSync` and `openAssetsSync` APIs, the rest of the file system operations APIs use `/data` as the root directory.

## `/assets` resource directory

There are two `/assets` directory concepts that need to be clarified here.

- The `/assets` directory in the directory structure for Mini Program development
- Mini Program file system `/assets` directory

The two are very closely related, see an example.

The following figure shows the `/assets` directory in the directory structure for Mini Program development.

```tree
.
assets
├── gtr-3
│   ├── icon.png
│   └── image
│       └── logo.png
├── gtr-3-pro
│   ├── icon.png
│   └── image
│       └── logo.png
└── gts-3
│   ├── icon.png
│   └── image
│       └── logo.png
└── raw
    └── data.txt
```

After the Mini Program is compiled and built, the Mini Program file system `/assets` directory corresponds to the following.

```tree
.
assets
├── icon.png
└── image
│   └── logo.png
└── raw
    └── data.txt
```

For example, you need to access `raw/data.txt`.

```js title="page.js"
import { openAssetsSync, closeSync, O_RDONLY } from '@zos/fs'

const fd = openAssetsSync({
  path: 'raw/data.txt',
  flag: O_RDONLY
})

closeSync({ fd })
```

> **💡 Tip**
>
> `/raw` is an agreed directory name, the `/raw` directory will be copied to the Mini Program `/assets` directory during compilation and packaging.

## Zepp OS 3.0 path specification

After Zepp OS 3.0, the paths in the API support absolute path writing, and support using the `assets://` prefix to access the resource `/assets` directory, and `data://` to access the Mini Program data `/data` directory.

See an example:

```tree
.
assets
└── image
    └── hello.png

.
data
└── download
    └── world.png
```

| Resource Directory | Prefix | Readonly | Example |
| --- | --- | --- | --- |
| `/assets` | `assets://` | YES | `assets://image/hello.png` |
| `/data` | `data://` | NO | `data://download/world.png` |

> **💡 Tip**
>
> For `configVersion: "v3"` projects (`API_LEVEL 3.0+`), place screen-type resources under `assets/common.r/`, `assets/common.s/`, or `assets/common.b/` (and shared raw assets under `assets/raw/`) instead of legacy per-model directories.

---

## Introduction

_Source: `docs/guides/framework/device/intro.md`_

Zepp OS Mini Program provide developers with a JavaScript runtime environment to implement various capabilities such as UI interactions and sensor calls.

## Mini Program Form

The operating scenarios of the Mini Program are

- Mini Program
- SecondaryWidget
- Shortcut Cards

SecondaryWidget and Shortcut Cards refer to [Register SecondaryWidget and Shortcut Cards](https://docs.zepp.com/docs/guides/framework/device/secondary-widget/).

## Zepp OS Open Capabilities

> **⚠️ Caution**
>
> Mini Programs developed with modular `@zos/*` APIs (`API_LEVEL 2.0+`) will not run on `API_LEVEL 1.0` devices.
>
> To develop a Mini Program for `API_LEVEL 1.0` devices, click the version switcher in the top-left corner of the documentation site and switch to `1.0`.
>
> - To check the `API_LEVEL` of each device, please refer to [List of Devices with Zepp OS](https://docs.zepp.com/docs/reference/related-resources/device-list/)
> - Please refer to [API_LEVEL Compatibility](https://docs.zepp.com/docs/guides/framework/device/compatibility/) for more information about compatibility

The Zepp OS 2.0 API provides a more granular view of the system's open capabilities, breaking down the API into more than a dozen modules.

- UI
- Frame Interface
- Sensor
- Mini Program related
- Page related
- Router
- Interaction
- System Settings
- Display
- Device
- User
- File System
- Storage
- I18n
- Utils
- BLE

On the device side, developers use the open capabilities of Zepp OS by calling these APIs.

The `UI` module provides a very rich set of UI widgets that can be created by calling the `createWidget` API. In addition, the UI widgets include a full set of events for developers to handle the interaction logic.

Zepp OS is a health management system for smart wearable devices. Vital signs related movement data is opened through sensor modules to maximize support for developers to create health value for users.

The Router module allows for multi-page interaction and is the basis for complex functionality of the Mini Program.

Please refer to the detailed [API documentation](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/widget/TEXT/) for more capabilities.

---

## JavaScript Support

_Source: `docs/guides/framework/device/js-support.md`_

## Running restrictions

For security reasons, dynamic execution of JS code is not allowed in Mini Programs, i.e.

- JS code execution using `eval` is not supported
- The use of `new Function` to create functions is not supported
  - except for `new Function('return this')`.

## ECMAScript Support

ES6 language features are supported, the following features are not supported:

- Promise
- Generator functions
- Timers

---

## Widget Layout Properties for Flex Layout

_Source: `docs/guides/framework/device/layout.md`_

In Zepp OS, API_LEVEL 4.0 introduced support for Flex layout, allowing developers to build smartwatch application interfaces in a way similar to web development, greatly improving layout flexibility and development efficiency.

[Image: layout_effect]

Flex (Flexible Box) is a layout mode in CSS3 specifically designed for creating flexible one-dimensional layouts (rows or columns). Flex layout can simplify the implementation of complex layouts and is particularly suitable for responsive design. To learn more about Flex layout concepts and usage, you can refer to the following documentation:

- [MDN Web Docs: Basic Concepts of Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox)

> **Design Specifications (Zepp OS 6.0)**
>
> When designing page spacing, lists, and cards with Flex layout, refer to [Content Layout](https://docs.zepp.com/docs/designs/template/content-layout/), [Lists](https://docs.zepp.com/docs/designs/template/list/), and [Cards](https://docs.zepp.com/docs/designs/template/cards/).

Implementing Flex layout in Zepp OS mainly consists of the following parts:

1. Added `VIRTUAL_CONTAINER` widget as Flex layout container
2. Added layout properties to widgets, accepting CSS-like properties
3. Widget node operation APIs for manipulating the widget node tree like DOM tree operations

## VIRTUAL_CONTAINER Widget

`VIRTUAL_CONTAINER` is a special container widget that specifies the current container as the root node of Flex layout. Widgets within this container will be arranged and rendered according to Flex layout rules.

## Layout Properties

### Length Units

In Flex layout (`layout` property), the `px` unit (as well as unitless numbers, which default to `px`) scales proportionally based on the `designWidth` configured in `app.json`—matching the behavior of `px()` from `@zos/utils`, for example: `"width":"20px"`.

When you need **true unscaled physical pixels** that do not scale with screen resolution, use the `unscaled(...)` expression or `tags: "unscaled"`:

- Unscaled single property: `"width": "unscaled(20)"`
- Unscaled lengths for an entire widget/container: `"tags": "unscaled"`
- Note: scaling tags (`unscaled`, `scale-with-dpi` / `swdpi`, `scale-with-width` / `sww`, `scale-with-height` / `swh`) are mutually exclusive and cannot be combined on the same node.

`layout` also supports the following relative length units:

| Unit | Description | Example |
| ---- | ----------- | ------- |
| % | Percentage relative to parent element's size; for root container, screen size is used as reference | `"width":"20%"` |
| vw | 1% of viewport width, supports floating-point values | `"width":"20vw"` |
| vh | 1% of viewport height, supports floating-point values | `"width":"20vh"` |
| vmin | 1% of the smaller dimension of the viewport, supports floating-point values | `"width":"20vmin"` |
| vmax | 1% of the larger dimension of the viewport, supports floating-point values | `"width":"20vmax"` |

Note: Units vw, vh, vmin, vmax support floating-point values with precision up to 0.001, for example: "top" : "-3.549vmin".

### Configuration Options

The layout property supports the following configuration options, very similar to CSS:

| Property Name | Description | Values and Units |
| ------------- | ----------- | --------------- |
| width | Container width | Length value, supports all units; `auto`: automatically calculate actual width (for widgets containing text) |
| height | Container height | Length value, supports all units; `auto`: automatically calculate actual height (for widgets containing text) |
| min-width | Container minimum width; when width is set, works with max-width to limit width range | Length value, supports all units |
| max-width | Container maximum width; when width is set, works with min-width to limit width range | Length value, supports all units |
| min-height | Container minimum height; when height is set, works with max-height to limit height range | Length value, supports all units |
| max-height | Container maximum height; when height is set, works with min-height to limit height range | Length value, supports all units |
| padding-top | Container top padding | Length value, supports all units except % (supports padding shorthand) |
| padding-bottom | Container bottom padding | Length value, supports all units except % (supports padding shorthand) |
| padding-left | Container left padding | Length value, supports all units except % (supports padding shorthand) |
| padding-right | Container right padding | Length value, supports all units except % (supports padding shorthand) |
| row-gap | Container row gap | Length value, supports all units except % (supports gap shorthand) |
| column-gap | Container column gap | Length value, supports all units except % (supports gap shorthand) |
| left | Container left offset, mainly used for relative positioning | Length value, supports all units except % |
| top | Container top offset, mainly used for relative positioning | Length value, supports all units except % |
| right | Container right offset, mainly used for relative positioning | Length value, supports all units except % |
| bottom | Container bottom offset, mainly used for relative positioning | Length value, supports all units except % |
| align | Describes how the container aligns within its parent container's content area | - `left` horizontal left align - `center` horizontal center align - `right` horizontal right align - `top` vertical top align - `middle` vertical center align - `bottom` vertical bottom align Example: `"align": "center bottom"` sets container to horizontal center and vertical bottom align |
| display | Layout type | - `flex` - `grid` (not supported yet) |
| flex-flow | Combination of flex-direction and flex-wrap properties, describes direction and wrapping of flexbox layout | - `row` (default) - `row-reverse` - `column` - `column-reverse` - `nowrap` - `wrap` - `wrap-reverse` |
| justify-content | Describes alignment of flex items along the main axis | - `flex-start` or `start` (default) - `flex-end` or `end` - `center` - `space-between` items evenly distributed: first item at start, last item at end - `space-around` items evenly distributed with equal space around - `space-evenly` equal spacing between any two items (and edges) |
| align-items | Describes alignment of flex items along the cross axis | Same as justify-content (default is `center`) |
| align-content | When there is extra space on cross axis, describes alignment of all tracks content on cross axis | - `flex-start` or `start` - `flex-end` or `end` - `center` (default) |
| flex-grow | Ability of flex item to grow when necessary | 16-bit positive integer |
| tags | Used to enable or disable (default) extended or debugging features; objects can have multiple tags separated by spaces | - `update` - `unscaled` - `scale-with-dpi` (shorthand swdpi) - `scale-with-width` (shorthand sww) - `scale-with-height` (shorthand swh) - `ignore-layout` - `newtrack` |
| font-size | Indicates object's text size; if applied to render object, only affects that render; if applied to control object, affects all text type render objects under that control | Length value, supports all units except % |
| corner-radius | Indicates object's corner radius; includes rw and rh values, rw before rh separated by space, e.g.: `corner-radius="33 20"`; if rw and rh are equal, can use single value, e.g.: `corner-radius="33"` | Length value, supports all units except % |
| line-clamp | Limits maximum number of lines for text; if text doesn't exceed limit, uses actual line count | 16-bit positive integer |

## Widget Node Operation APIs

To help developers manage the widget tree structure, Zepp OS provides a series of widget node operation APIs. Here are the detailed explanations:

### [createWidget(type, props)](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/createWidget/)

When creating a widget, a new `parent` property is added to specify the current widget's parent node.

### [setLayoutParent(parent)](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/setLayoutParent/)

Sets the parent node of the current node.

**Parameters**

- `parent`: Widget instance participating in layout

**Example**

```js
import { createWidget, widget, align } from '@zos/ui'

const container = createWidget(widget.VIRTUAL_CONTAINER, {
  layout: {
    x: '0',
    y: '0',
    width: '100%',
    height: '100%',
    display: 'flex',
    'justify-content': 'center',
    'align-items': 'center',
  },
})

const text = createWidget(widget.TEXT, {
  text: 'Hello Zepp OS',
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  layout:{
    width:'200',
    height:'100',
  }
})

// Set text widget as child node of container
text.setLayoutParent(container)
```

### [addLayoutChild(child, index)](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/addLayoutChild/)

Adds a child node to the current node.

**Parameters**

- `child`: Child widget instance to add
- `index`: Optional, specifies insertion position index, defaults to end

**Example**

```js
const container = createWidget(widget.VIRTUAL_CONTAINER)
const button = createWidget(widget.BUTTON)

// Add button as first child node of container
container.addLayoutChild(button, 0)
```

### [removeLayoutChild(child)](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/removeLayoutChild/)

Removes specified child node from current node.

**Parameters**

- `child`: Child widget instance to remove

**Example**

```js
// Remove child widget from parent container
container.removeLayoutChild(button)
```

### [updateLayoutStyle(style)](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/updateLayoutStyle/)

Updates the node's layout style.

### [openInspector()](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/openInspector/)

Used in simulator to draw boundary rectangles for all widgets participating in layout, helping developers debug layout issues. This method should be called after the `build()` lifecycle.

**Parameters**

- `style`: Object containing layout properties

**Example**

```js
// Update widget's layout style
widget.updateLayoutStyle({
  display: 'flex',
  'flex-flow': 'column',
  'justify-content': 'center',
  'align-items': 'center',
  width: '100%',
  height: 'auto'
})
```

### [updateLayout()](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/updateLayout/)

After modifying the widget tree, this method is needed to re-render the view.

### Widget Support

The following widgets support the `layout` property for Flex layout:

**Container Widgets**

- SCROLL_LIST (Scrolling List)
- VIEW_CONTAINER (View Container)
- GROUP (Group Container)

**Input Widgets**

- CHECK_GROUP (Checkbox Group)
- SLIDE_SWITCH (Slide Switch)
- KEYBOARD (Keyboard)
- RADIO_GROUP (Radio Group)

**Graphics Drawing Widgets**

- CANVAS (Canvas)
- CIRCLE (Circle)
- ARC (Arc)
- FILL_RECT (Filled Rectangle)
- STROKE_RECT (Stroke Rectangle)

**List Controls**

- CYCLE_LIST
- CYCLE_IMAGE_TEXT_LIST

**Basic Controls**

- BUTTON
- TEXT
- STATE_BUTTON
- IMG
- IMG_ANIM

**Other Controls**

- WIDGET_PICKER
- HISTOGRAM
- PAGE_INDICATOR

**Note**: Each control may support specific `layout` properties. Please refer to the detailed documentation for each control.

## Complete Example

Let's demonstrate how to use Flex layout to create a 3x3 grid layout through a complete example. This layout consists of three horizontally arranged containers, each containing three vertically arranged elements, with event registration and control style modification implemented.

[Image: layout_effect]

The above image shows a 3x3 layout:

- The entire layout consists of a root container and three column containers (`VIRTUAL_CONTAINER` for root container creation, child nodes created with specified parent container)
- Three column containers are arranged horizontally with even distribution (layout properties implement Flex layout)
- Each column container has three elements arranged vertically: text, circular control, and button
- Clicking the circular control changes its color and size (modifying element properties)
- Clicking the button deletes the current text control; clicking the button again recreates the text control and inserts it into the control node tree (delete control node, add new control node, and re-render the view)

### Layout Principle Analysis

1. **Root Container**: Uses `flex-flow: 'row'` for horizontal layout and `justify-content: 'space-between'` to evenly distribute the three column containers.

2. **Column Containers**: Uses `flex-flow: 'column'` for vertical layout, `width: '33%'` to control width, and `justify-content: 'space-between'` to evenly distribute internal elements.

3. **Interactive Elements**:
   - Circular control supports click events, changing color and size when clicked
   - Button supports click events, toggling text control visibility when clicked
   - Uses `updateLayout()` function to refresh the interface after dynamically modifying layout properties or the control tree

### Complete Code

```js
import {
  createWidget,
  widget,
  align,
  event,
  updateLayout,
  deleteWidget,
  openInspector
} from '@zos/ui'

Page({
  build() {
    // Create root container - 1 row 3 columns layout
    const rootContainer = createWidget(widget.VIRTUAL_CONTAINER, {
      layout: {
        display: 'flex',
        x: '100px',
        y: '100px',
        width: '60vw',
        height: '60vh',
        'justify-content': 'space-between',
        'align-items': 'center'
      }
    })

    // Helper function to create column containers
    const createColumnContainer = () => {
      return createWidget(widget.VIRTUAL_CONTAINER, {
        parent: rootContainer,
        layout: {
          display: 'flex',
          'flex-flow': 'column',
          width: '33%',
          height: '100%',
          'justify-content': 'space-between'
        }
      })
    }

    // Create three column containers
    const column1 = createColumnContainer()
    const column2 = createColumnContainer()
    const column3 = createColumnContainer()

    // Helper function to create child elements
    const createElements = (parent, label) => {
      // First element: Text
      let text = createWidget(widget.TEXT, {
        parent: parent,
        layout: {
          width: '80%',
          height: '20%'
        },
        text: label,
        color: 0xffffff,
        text_size: 36,
        align_h: align.CENTER_H
      })

      // Second element: Circle widget
      const circle = createWidget(widget.CIRCLE, {
        parent: parent,
        layout: {
          width: '80%',
          height: '33%'
        },
        color: 0x0986d4
      })

      // Register event listener for the widget
      circle.addEventListener(event.CLICK_DOWN, function (info) {
        console.log('Circle widget clicked')
        // Toggle between two colors when clicked
        if (circle.color === 0x0986d4) {
          circle.color = 0xff0000

          circle.updateLayoutStyle({
            width: '30%'
          })
          updateLayout()
        } else {
          circle.color = 0x0986d4

          circle.updateLayoutStyle({
            width: '80%'
          })
          updateLayout()
        }
      })

      // Third element: Button
      const button = createWidget(widget.BUTTON, {
        parent: parent,
        layout: {
          width: '90%',
          height: '33%'
        },
        text: 'Button' + label,
        color: 0x000000,
        normal_color: 0x0986d4,
        press_color: 0x055e8b,
        click_func: () => {
          console.log('Button' + label + 'clicked')

          if (text) {
            // Delete text widget
            parent.removeLayoutChild(text)
            deleteWidget(text)
            text = null
          } else {
            text = createWidget(widget.TEXT, {
              parent: parent,
              layout: {
                width: '80%',
                height: '20%'
              },
              text: label,
              color: 0xffffff,
              text_size: 36,
              align_h: align.CENTER_H
            })

            parent.addLayoutChild(text, 0)
          }

          // Manual layout update required after modifying widget tree
          updateLayout()
        }
      })
    }

    // Create child elements for each column container
    createElements(column1, 'A')
    createElements(column2, 'B')
    createElements(column3, 'C')

    // View widget layout boundaries for debugging
    // setTimeout(() => {
    //   openInspector().draw({
    //     line_color: 0xff0000,
    //     line_width: 1,
    //     border_mode: 1,
    //   });
    // }, 200);
  }
})
```

### Code Analysis

1. **Import Required Modules**

First, we import the necessary UI modules, including functions for creating widgets, widget types, alignment, event handling, layout updates, and widget deletion:

```js
import {
  createWidget,
  widget,
  align,
  event,
  updateLayout,
  deleteWidget,
  openInspector
} from '@zos/ui'
```

2. **Create Root Container**

We create a root container with Flex layout, specifying its position, size, and child element arrangement:

```js
const rootContainer = createWidget(widget.VIRTUAL_CONTAINER, {
  layout: {
    display: 'flex',
    x: '100px',
    y: '100px',
    width: '60vw',
    height: '60vh',
    'justify-content': 'space-between',
    'align-items': 'center'
  }
})
```

Note that we use relative units `vw` and `vh` here to make the layout adaptable to different screen sizes.

3. **Create Column Containers**

We define a helper function to create column containers, where each column container is a vertical Flex layout:

```js
const createColumnContainer = () => {
  return createWidget(widget.VIRTUAL_CONTAINER, {
    parent: rootContainer,
    layout: {
      display: 'flex',
      'flex-flow': 'column',
      width: '33%',
      height: '100%',
      'justify-content': 'space-between'
    }
  })
}
```

Here we use the `parent` property to directly specify the parent container, which is more concise than using `setLayoutParent`.

4. **Create Interactive Elements**

We define a helper function to create child elements for each column container, including text, circular widgets, and buttons:

```js
const createElements = (parent, label) => {
  // Create text, circular widget, and button
  // ...
}
```

5. **Implement Interactivity**

We add a click event to the circular widget that changes its color and size when clicked:

```js
circle.addEventListener(event.CLICK_DOWN, function (info) {
  // Toggle between two colors when clicked
  if (circle.color === 0x0986d4) {
    circle.color = 0xff0000
    circle.updateLayoutStyle({
      width: '30%'
    })
    updateLayout()
  } else {
    // ...
  }
})
```

We add a click event to the button that deletes the text widget and recreates it, inserting it into the widget tree

> **⚠️ Warning**
>
> Note that when deleting a widget, you need to both use `parent.removeLayoutChild` to remove the node and `deleteWidget` to delete the widget instance.

```js
click_func: () => {
  if (text) {
    // Delete text widget
    parent.removeLayoutChild(text)
    deleteWidget(text)
    text = null
  } else {
    // Recreate text widget
    // ...
    parent.addLayoutChild(text, 0)
  }

  // Manual layout update required after modifying widget tree
  updateLayout()
}
```

6. **Debugging Tools**

The code includes a commented-out `openInspector` call that can be used to view widget layout boundaries:

[Image: layout_debug]

```js
setTimeout(() => {
  openInspector().draw({
    line_color: 0xff0000,
    line_width: 1,
    border_mode: 1
  })
}, 200)
```

This tool is very useful during development, helping us verify if widget positions and sizes meet our expectations.

### Layout Tips Summary

1. **Use Relative Units**: Using `vw`, `vh`, and percentage units creates responsive layouts that adapt to different screen sizes.

2. **Nested Flex Layouts**: Complex interface structures can be created through nested Flex layouts, combining horizontal and vertical layouts.

3. **Dynamic Layout Updates**: Use the `updateLayoutStyle` method to dynamically modify widget layout styles, along with the `updateLayout` function to refresh the interface.

4. **Widget Tree Operations**: Use `addLayoutChild` and `removeLayoutChild` methods to dynamically add and remove widgets, creating richer interactive effects.

5. **Event Handling**: Add event listeners to widgets to respond to user interactions, creating dynamic interface effects.

Through this complete example, we've demonstrated how to create a responsive interactive interface using Flex layout. This layout approach not only makes the code more concise but also makes the interface more flexible, adapting to different screen sizes and interaction scenarios.

---

## Life Cycle

_Source: `docs/guides/framework/device/life-cycle.md`_

As shown in the picture:

```mermaid
flowchart TD
  A["app.js: onCreate(params)"] --> P1_init["Page 1: onInit(params)"]
  P1_init --> P1_build["Page 1: build()"]
  P1_build --> P1_destroy["Page 1: onDestroy()"]
  P1_destroy --> PN_init["Page N: onInit(params)"]
  PN_init --> PN_build["Page N: build()"]
  PN_build --> PN_destroy["Page N: onDestroy()"]
  PN_destroy --> Z["app.js: onDestroy()"]
```

## Description

- App onCreate
  - Initialize the app global data for use by all pages. (Note: You can't draw the UI here, you haven't loaded the page yet)
  - Function signature `(params: string) => void`, where `params` is passed by the `params` parameter in [`launchApp`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/launchApp/)
- Page onInit
  - Page initialization
  - Function signature `(params?: string | object) => void`, where `params` is passed from [`push`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/push/) or [`replace`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/replace/)
- Page build
  - Drawing UI
  - Function signature `() => void`
- Page onDestroy
  - Destroy page
  - Function signature `() => void`
- App onDestroy
  - Destroy app
  - Function signature `() => void`

> **ℹ️ Info**
>
> The life cycle of SecondaryWidget and Shortcut Cards is extended with `onResume` and `onPause` based on Page, see [Register SecondaryWidget and Shortcut Cards](https://docs.zepp.com/docs/guides/framework/device/secondary-widget/)

---

## Register Page and draw widgets

_Source: `docs/guides/framework/device/page.mdx`_

## Register Page

For each page in the Mini Program, you need to use [`Page` constructor](https://docs.zepp.com/docs/reference/device-app-api/newAPI/global/Page/) in the corresponding js file of the page to register the page instance, specify the page lifecycle callbacks, event handling functions, and can mount properties on the page instance.

> **⚠️ Caution**
>
> For each page in the Mini Program, you need to configure the path in the `targets` object of `app.json`.

> **Design Specifications (Zepp OS 6.0)**
>
> For standard page layouts, hierarchy, and empty states, see [Usage Specifications](https://docs.zepp.com/docs/designs/structure/usage-specifications/), [Page Types](https://docs.zepp.com/docs/designs/structure/page-types/), and [Empty Pages](https://docs.zepp.com/docs/designs/template/empty-pages/).

Use the [`getCurrentPage` method](https://docs.zepp.com/docs/reference/device-app-api/newAPI/global/getCurrentPage/) to get the `page` instance.

```js title="page.js"
Page({
  state: {
    text: 'Hello Zepp OS'
  },
  onInit() {
    console.log('onInit')
  },
  build() {
    console.log('build')
    console.log(this.state.text)
  }
})

const page = getCurrentPage()
console.log(page._options.state.text)
```

## Draw widgets

Zepp OS provides rich UI widgets.

The entire widget layout uses absolute coordinates, and most widgets have the following properties.

| Property | Description     |
| ---- | -------- |
| x    | X coordinate   |
| y    | Y coordinate   |
| w    | Widget width |
| h    | Widget height |

The following figure shows the starting point and forward direction of the coordinate axis of the round screen device. Taking the `IMG` image widget as an example, The annotations in the figure indicate the `x`, `y` ,`w`, and `h` properties of the widget.

[Image: round]

The following figure shows the starting point and positive direction of the coordinate axis of the square screen device.

[Image: square]

The coordinates of the widgets in the document are absolute coordinates starting from the screen axis unless otherwise specified. Taking the `pos_x` and `pos_y` properties of the IMG image widget as an example, the document indicates that they are relative coordinates, which start from the upper left corner of the widget. Refer to the figure below.

[Image: figure]

---

## API Permission Control

_Source: `docs/guides/framework/device/permission.md`_

## Introduction

Zepp OS always puts the protection of user information and private data in the first place while maintaining an open attitude.

Zepp OS 2.0 introduces the API permission control function. If the Mini Program uses some APIs that require authorization, a dialog box will pop up when the user installs the Mini Program to request the user's consent, and the Mini Program will be installed successfully only after the user agrees.

> **ℹ️ Info**
>
> Since Zepp OS 3.0+, runtime permission authorization is supported for permissions such as `device:os.bg_service`. In addition to declaring the permission in `app.json`, use `queryPermission` and `requestPermission` from `@zos/app` at runtime before calling those APIs.

## How to use the Authorization Required API

All APIs that require authorization are documented with the required permissions, e.g. [getProfile](https://docs.zepp.com/docs/reference/device-app-api/newAPI/user/getProfile/):

[Image: getProfile]

The diagram is marked with the permission code `data:user.info`.

Run the following code snippet in the Mini Program.

```js title="page.js"
import { getProfile } from '@zos/user'

Page({
  build() {
    const { age } = getProfile()
    console.log(age)
  }
})
```

You will get the error as shown below, indicating that the relevant authorization has not been obtained and giving the permission code of the API that needs to be authorized.

[Image: permission_error]

You need to add the corresponding permissions code `data:user.info` to the `permissions` permissions array in [Mini Program Configuration app.json](https://docs.zepp.com/docs/reference/app-json/).

```json title="app.json"
{
  "permissions": ["data:user.info"]
}
```

After updating `permissions` in `app.json`, static declaration is complete. For permissions that also require runtime user consent (such as `device:os.bg_service`), check and request authorization using `queryPermission` and `requestPermission` from `@zos/app`.

---

## Physical Keys, Digital Crown, and Button Mode

_Source: `docs/guides/framework/device/physical-keys-and-button-mode.md`_

This guide describes physical key layouts across Zepp OS devices (0–5 keys), `keyType` field encoding, **the distinction between System Button Mode on supported two-key/three-key crown watches and native full-key four-key/five-key watches (no System Button Mode setting)**, key event definitions and timing, and `@zos/interaction` integration examples.

This guide applies to Mini Programs targeting `API_LEVEL 3.0+` using modular `@zos/*` APIs. For per-layout diagrams and the full `keyType` table, see [Physical keys](https://docs.zepp.com/docs/reference/related-resources/physical-keys/).

## 1. Hardware Key Matrix & Runtime Detection

Inspect the current device at runtime using `getDeviceInfo()` (`@zos/device`, requires `data:os.device.info` in `app.json`) and `getSystemMode()` (`@zos/settings`, `API_LEVEL 3.0+`).

[Image: Overview of 1- to 5-key watch layouts, constants, and Button Mode support]

| Key Count | Pin Numbers & Constants (See Diagram) | Digital Crown | Button Mode / Interaction | Representative Models | Typical `keyType` |
| --- | --- | --- | --- | --- | --- |
| `0` | Touch gestures only | No | Standard touch (no Button Mode) | Amazfit Band 7 | `—` |
| `1` | `① KEY_HOME` | See models on the right | Standard interaction (no Button Mode) | Amazfit GTS 4 (crown); Amazfit Bip 5, Amazfit Bip 5 Unity, Amazfit GTS 4 mini, Amazfit Active, Amazfit GTR Mini (standard key) | `normal_11`, `normal_10` |
| `2` | `① KEY_HOME`, `② KEY_SHORTCUT` | See models on the right | Crown models **provide System Button Mode toggle**; non-crown models stay standard | Amazfit GTR 4, Amazfit Balance, Amazfit Balance 2, Amazfit Cheetah (Round), Amazfit Cheetah Pro (crown); Amazfit Active 2 (Round), Amazfit Active 2 (Square), Amazfit Bip 6 (standard key) | `normal_21` / `sport_21`, `normal_20` |
| `3` | `①` system workout shortcut (not dispatched to `onKey`), `② KEY_HOME` (crown), `③ KEY_SHORTCUT` | Yes (`②`) | **Provides System Button Mode toggle** | Amazfit Cheetah (Square) | `normal_31` / `sport_31` |
| `4` | `① KEY_UP`, `② KEY_DOWN`, `③ KEY_SELECT`, `④ KEY_BACK` | No | **Native 4-key (no System Button Mode setting)** | Amazfit T-Rex 2, Amazfit T-Rex Ultra, Amazfit T-Rex 3, Amazfit T-Rex 3 Pro (44mm), Amazfit T-Rex 3 Pro (48mm), Amazfit T-Rex Ultra 2, Amazfit Falcon, Amazfit Active Edge, Active 3 Premium, Cheetah 2 Pro, Amazfit Cheetah 2 Ultra | `sport_40` |
| `5` | `① KEY_UP`, `② KEY_MIDDLE` (`5.0+`), `③ KEY_DOWN`, `④ KEY_SELECT` (crown), `⑤ KEY_BACK` | Yes (`④`) | **Native 5-key (no System Button Mode setting)** | Amazfit Balance 3, Amazfit Balance Ultra | `sport_51` |

> **No System Button Mode Setting on 4-Key / 5-Key Watches**
>
> The **Button Mode** toggle in watch system settings exists only on legacy/existing two-key and three-key watches equipped with a digital crown (such as Amazfit Balance, Balance 2, and GTR 4), where it remaps keys to emulate four-key navigation. Newer four-key (`sport_40`) and five-key (`sport_51`) watches include full dedicated directional, confirm, and back keys natively, report the `sport_` prefix out of the box, and therefore do **not** have a System Button Mode setting.

To detect whether full four-way key navigation (`UP` / `DOWN` / `SELECT` / `BACK`) is active—covering both **native four-key/five-key watches** (`sport_40` / `sport_51`, no system toggle) and **two-key/three-key crown watches with System Button Mode enabled** (`sport_21` / `sport_31`, `getSystemMode().button === true`):

```js
import { getDeviceInfo } from '@zos/device'
import { getSystemMode } from '@zos/settings'

export function isFullKeyNavigationActive() {
  const { keyType = '' } = getDeviceInfo()
  const { button = false } = getSystemMode()
  return (
    ['sport_21', 'sport_31', 'sport_40', 'sport_51'].indexOf(keyType) !== -1 ||
    button === true
  )
}
```

## 2. System Button Mode vs Native 4/5-Key Watches

In practice there are three distinct configurations. Only supported **two-key/three-key crown watches** expose a System Button Mode toggle in watch settings; native four-key and five-key watches ship with full physical keys and have no such toggle.

| Dimension | Layout A: 2/3-Key Crown (System Button Mode) | Layout B: Native 4-Key Watch (`sport_40`) | Layout C: Native 5-Key Watch (`sport_51`) |
| --- | --- | --- | --- |
| **Target devices** | Supported two-key / three-key watches with a digital crown (e.g., Amazfit Balance, Amazfit Balance 2, Amazfit GTR 4, Amazfit Cheetah (Round); `normal_21` ↔ `sport_21`, `normal_31` ↔ `sport_31`) | Native four-key sport watches (e.g., Amazfit T-Rex 3, Amazfit T-Rex 3 Pro; `sport_40`) | Native five-key watches with a digital crown (e.g., Amazfit Balance 3, Amazfit Balance Ultra; `sport_51`, `API_LEVEL 5.0+`) |
| **Control** | User setting in **Settings → Preferences → Button Mode** | No System Button Mode setting (native four-key hardware) | No System Button Mode setting (native five-key hardware) |
| **Detection / API** | `getSystemMode().button` (`true` = enabled) and `keyType` prefix changes from `normal_` to `sport_` | `keyType` is fixed to `sport_40` (no crown) | `keyType` is fixed to `sport_51`, adds `KEY_MIDDLE` (`API_LEVEL 5.0+`) |
| **Key remapping** | When enabled: `KEY_HOME` → **`KEY_SELECT`**; `KEY_SHORTCUT` → **`KEY_BACK`** | None (physical `UP` / `DOWN` / `SELECT` / `BACK`) | None (`UP` / `MIDDLE` / `DOWN` / `SELECT` / `BACK` keep their names) |
| **Crown rotation** | When enabled: emits `KEY_UP` / `KEY_DOWN` `KEY_EVENT_CLICK`; `onDigitalCrown` does not fire | No digital crown | Uses standard crown / key listeners (`onDigitalCrown` channel key is `KEY_HOME`) |
| **Crown press** | When enabled: emits `KEY_SELECT` (instead of `KEY_HOME`) | No digital crown (pressing `SELECT` emits `KEY_SELECT`) | Emits **`KEY_SELECT`** in `onKey` |

```mermaid
flowchart TD
  A["Crown or key input"] --> B{"Watch type & active mode"}
  B -->|"2/3-key crown, System Button Mode OFF"| C["Keys: KEY_HOME / KEY_SHORTCUT; Crown spin: onDigitalCrown(KEY_HOME, degree)"]
  B -->|"2/3-key crown, System Button Mode ON (getSystemMode().button === true)"| D["Remapped keys: KEY_SELECT / KEY_BACK; Crown spin: onKey(KEY_UP / KEY_DOWN, KEY_EVENT_CLICK)"]
  B -->|"Native 4-key (sport_40, no crown, no Button Mode setting)"| E["Physical keys: KEY_UP / KEY_DOWN / KEY_SELECT / KEY_BACK"]
  B -->|"Native 5-key (sport_51, no Button Mode setting)"| F["Physical keys: KEY_UP / KEY_MIDDLE / KEY_DOWN / KEY_SELECT / KEY_BACK"]
```

### Behavior Notes

1. **Key remapping under System Button Mode**: On two-key/three-key crown watches, enabling System Button Mode remaps the crown press from `KEY_HOME` to `KEY_SELECT` and the lower key from `KEY_SHORTCUT` to `KEY_BACK`. Handle both `KEY_SELECT` and `KEY_HOME` for confirmation actions, and return `false` for `KEY_BACK` when default back navigation is intended.
2. **Crown rotation routing under System Button Mode**: When System Button Mode is enabled on supported two-key/three-key crown watches, `onDigitalCrown` does not fire; crown rotation emits `KEY_UP` / `KEY_DOWN` through `onKey`. Register both listeners when supporting continuous crown input across modes.
3. **First argument of `onDigitalCrown` on five-key watches**: Pressing the upper-right crown on a five-key watch reports `KEY_SELECT` in `onKey`. When listening on `onDigitalCrown(key, degree)`, the first argument `key` still passes `KEY_HOME` to identify the crown channel (`degree` is positive for counterclockwise rotation and negative for clockwise rotation; faster turns produce larger absolute values).

## 3. Key Event Definitions, Timing & System Boundaries

### `@zos/interaction` Key Event Constants

| Constant | Trigger Condition & Threshold | Sequence & Timing |
| --- | --- | --- |
| `KEY_EVENT_PRESS` | Physical key is pressed | Fires immediately on press (always emitted). |
| `KEY_EVENT_RELEASE` | Physical key is released | Fires immediately on release (always emitted, arriving before resolved events such as `KEY_EVENT_CLICK`). |
| `KEY_EVENT_CLICK` | Key is pressed and released within **800 ms** | Short press sequence: `KEY_EVENT_PRESS` → `KEY_EVENT_RELEASE` → `KEY_EVENT_CLICK`. On keys with double-click detection enabled in firmware, `CLICK` is delayed until the double-click window closes (approximately 100–150 ms after release). |
| `KEY_EVENT_LONG_PRESS` | Key is held for **800 ms** | Fires immediately at **800 ms** without waiting for release. Releasing afterward fires `KEY_EVENT_RELEASE` and does not fire `KEY_EVENT_CLICK`. |
| `KEY_EVENT_DOUBLE_CLICK` | Two consecutive presses in a short interval | Supported only on devices and firmware with double-click detection enabled. For cross-device double-click detection, measure the interval between two consecutive `KEY_EVENT_CLICK` events. |

### Listener Lifecycle & System Boundaries

- **Single active listener**: Calling `onKey` or `onDigitalCrown` replaces any previously registered listener. Call `offKey()` and `offDigitalCrown()` in `onDestroy()`.
- **Unhandled keys**: Returning `true` consumes the key event and suppresses default system behavior. Return `false` at the end of the `onKey` callback so unhandled keys such as `KEY_BACK` retain default navigation.
- **Screen-off / AOD wake**: On screen-off or watchface AOD states, the first short press wakes the screen and is not forwarded to Mini Programs.
- **Non-interceptable system actions**: The firmware reserves **5000 ms (5 s) long press** (power off / restart menu), **8000 ms (8 s) Back long press** (background RTC time save), **12000 ms (12 s) long press** (hardware forced reboot), and system screen lock. Mini Programs cannot intercept these events. On five-key watches, `KEY_MIDDLE` defaults at the system level to quick launch (and 1 s long press locks/unlocks the device); foreground pages may handle `KEY_MIDDLE` `KEY_EVENT_CLICK` when targeting `API_LEVEL 5.0+` (guard with `typeof KEY_MIDDLE === 'number'` if sharing code with older builds).
- **Digital crown wake debounce**: After the crown remains idle for more than 1 s, firmware starts dispatching scroll movement after 20 consecutive reporting cycles (16 ms per cycle).
- **Workout Extension (`data-widget`) isolation**: Inside [Workout Extensions](https://docs.zepp.com/docs/guides/workout-extension/intro/), physical keys are managed by the system workout app (pause, lap, page switch). Custom key listening or interception is not supported inside `data-widget`.

## 4. Code Examples

### Example 1: Cross-Device `onKey` Handler (2/3-Key Button Mode, 4-Key, and 5-Key)

This example handles `KEY_UP` / `KEY_DOWN`, `KEY_SELECT` / `KEY_HOME`, optional five-key `KEY_MIDDLE`, and returns `false` for unhandled keys such as `KEY_BACK`.

```js
import { createWidget, widget, prop, align, text_style } from '@zos/ui'
import {
  onKey,
  offKey,
  KEY_UP,
  KEY_DOWN,
  KEY_SELECT,
  KEY_HOME,
  KEY_MIDDLE,
  KEY_EVENT_CLICK,
} from '@zos/interaction'
import { px } from '@zos/utils'

const OPTIONS = ['Metric', 'Imperial', 'Auto']

Page({
  state: {
    selectedIndex: 0,
    labelWidget: null,
  },
  onInit() {
    onKey({
      callback: (key, keyEvent) => {
        if (keyEvent !== KEY_EVENT_CLICK) {
          return false
        }
        if (key === KEY_UP) {
          this.moveSelection(-1)
          return true
        }
        if (key === KEY_DOWN) {
          this.moveSelection(1)
          return true
        }
        if (key === KEY_SELECT || key === KEY_HOME) {
          console.log('confirmed:', OPTIONS[this.state.selectedIndex])
          return true
        }
        if (typeof KEY_MIDDLE === 'number' && key === KEY_MIDDLE) {
          this.state.selectedIndex = 0
          this.updateLabel()
          return true
        }
        // Return false so KEY_BACK and other unhandled keys keep system defaults
        return false
      },
    })
  },
  build() {
    this.state.labelWidget = createWidget(widget.TEXT, {
      x: px(40),
      y: px(190),
      w: px(400),
      h: px(100),
      color: 0xffffff,
      text_size: px(40),
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      text: OPTIONS[this.state.selectedIndex],
    })
  },
  moveSelection(delta) {
    const count = OPTIONS.length
    this.state.selectedIndex = (this.state.selectedIndex + delta + count) % count
    this.updateLabel()
  },
  updateLabel() {
    if (this.state.labelWidget) {
      this.state.labelWidget.setProperty(prop.MORE, {
        text: OPTIONS[this.state.selectedIndex],
      })
    }
  },
  onDestroy() {
    offKey()
    this.state.labelWidget = null
  },
})
```

### Example 2: Continuous Crown Angles with `KEY_UP` / `KEY_DOWN` Fallback

For controls such as dials, zoom views, timers, or sliders that read angle deltas from `onDigitalCrown` while also handling four-key watches and two/three-key crown watches with System Button Mode enabled, register both channels and unregister both in `onDestroy()`.

```js
import { createWidget, widget, prop, align, text_style } from '@zos/ui'
import {
  onDigitalCrown,
  offDigitalCrown,
  onKey,
  offKey,
  KEY_HOME,
  KEY_UP,
  KEY_DOWN,
  KEY_EVENT_CLICK,
} from '@zos/interaction'
import { px } from '@zos/utils'

const MIN_VALUE = 0
const MAX_VALUE = 100

Page({
  state: {
    value: 50,
    valueText: null,
  },
  onInit() {
    onDigitalCrown({
      callback: (key, degree) => {
        if (key === KEY_HOME) {
          // Negative degree = clockwise (increment); positive = counterclockwise (decrement)
          const step = Math.round(-degree / 15)
          if (step !== 0) {
            this.adjustValue(step)
          }
        }
      },
    })

    // Fallback for four-key watches and 2/3-key watches with System Button Mode enabled
    onKey({
      callback: (key, keyEvent) => {
        if (keyEvent !== KEY_EVENT_CLICK) {
          return false
        }
        if (key === KEY_UP) {
          this.adjustValue(5)
          return true
        }
        if (key === KEY_DOWN) {
          this.adjustValue(-5)
          return true
        }
        return false
      },
    })
  },
  build() {
    this.state.valueText = createWidget(widget.TEXT, {
      x: px(60),
      y: px(190),
      w: px(360),
      h: px(100),
      color: 0xffffff,
      text_size: px(56),
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      text: `${this.state.value}%`,
    })
  },
  adjustValue(delta) {
    const next = Math.max(MIN_VALUE, Math.min(MAX_VALUE, this.state.value + delta))
    if (next === this.state.value) {
      return
    }
    this.state.value = next
    if (this.state.valueText) {
      this.state.valueText.setProperty(prop.MORE, {
        text: `${this.state.value}%`,
      })
    }
  },
  onDestroy() {
    offDigitalCrown()
    offKey()
    this.state.valueText = null
  },
})
```

## 5. Wearing Wrist & Button Side (`API_LEVEL 5.2+`)

Starting from `API_LEVEL 5.2`, `@zos/settings` exposes two helpers for watches that support inverted wearing orientation:

- [`getWearWrist()`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/settings/getWearWrist/): returns `0` (left wrist), `1` (right wrist), or `null` (unsupported).
- [`getWearDirection()`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/settings/getWearDirection/): returns `0` (buttons / crown on the left side), `1` (buttons / crown on the right side), or `null` (unsupported).

When the user flips the watch orientation, firmware automatically mirrors screen rendering and crown rotation direction—do not negate `degree`. Use `getWearDirection()` when drawing on-screen labels anchored next to a physical button edge.

```js
import { getWearDirection } from '@zos/settings'

const side = getWearDirection()
if (side === 0) {
  console.log('Place key hint badges near the left edge')
} else if (side === 1) {
  console.log('Place key hint badges near the right edge')
} else {
  console.log('Wear direction setting is not supported on this device')
}
```

## Related Documentation

- [Physical keys & `keyType` Reference](https://docs.zepp.com/docs/reference/related-resources/physical-keys/)
- [`onKey`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/interaction/onKey/) / [`offKey`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/interaction/offKey/)
- [`onDigitalCrown`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/interaction/onDigitalCrown/) / [`offDigitalCrown`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/interaction/offDigitalCrown/)
- [`getDeviceInfo`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/device/getDeviceInfo/)
- [`getSystemMode`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/settings/getSystemMode/)
- [Simulator Keyboard Simulation](https://docs.zepp.com/docs/guides/tools/simulator/#use-the-keyboard-to-simulate-the-physical-keys-of-the-real-device)

---

## Routing

_Source: `docs/guides/framework/device/router.md`_

The routing function can be implemented through the [Routing Module API](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/push/), mainly by the following methods.

- [`push`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/push/)
- [`back`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/back/)
- [`exit`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/exit/)
- [`replace`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/replace/)
- [`home`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/home/)

> **Design Specifications (Zepp OS 6.0)**
>
> For navigation hierarchy, swipe-back rules, and page transitions, see [Switching Pages](https://docs.zepp.com/docs/designs/structure/switching-pages/).

## Example

There are two pages `pageA` and `pageB`.

Currently at `pageA`, the `push` API is called and goes to `pageB`, at which point the page lifecycle is executed in the following order.

- pageA `onDestroy`
- pageB `onInit`
- pageB `build`

At this point, it stays on the `pageB` page, calls the `back` API, and returns to `pageA`, with the following lifecycle execution sequence.

- pageB `onDestroy`
- pageA `onInit`
- pageA `build`

---

## Screen adaptation Specification

_Source: `docs/guides/framework/device/screen-adaption.md`_

## Introduction

Starting from API_LEVEL 3.0, Zepp OS provides a screen adaptation scheme that abstracts screen features into square, round and band screens.

By coding according to the screen adaptation specification and maintaining a resource file for each screen type, the code can run on all devices with the same type of screen without having to be adapted individually for a particular device.

> **ℹ️ Info**
>
> This screen specification only applies to [Mini Program configuration app.json](https://docs.zepp.com/docs/reference/app-json/) v3 and above.

## UI Design Benchmark

We recommend that developers refer to benchmark sizes for UI design on different types of screens.

1. Round screen design benchmark: 480 x 480 px
2. Square screen design benchmark: 390 x 450 px
3. Band screen design benchmark: 194 x 368 px

> **Design Specifications (Zepp OS 6.0)**
>
> For screen margins, safe areas, page structures, and status bars across round and rectangular screens, see [Interface Framework](https://docs.zepp.com/docs/designs/structure/interface-framework/), [Page Types](https://docs.zepp.com/docs/designs/structure/page-types/), and [Status Bars](https://docs.zepp.com/docs/designs/elements/status-bars/).

## Screen Adaptation Specification

The full adaptation specification consists of four parts

- Mini Program Configuration app.json
- Resource file directory specification
- px utility function
- Layout file distribution (optional)

### Mini Program Configuration app.json

In the V3 version of the Mini Program configuration `app.json` file, a separate build target `target` is added.

The `platforms` of this `target` contains an array of screen feature configurations.

An example:

```json
{
  "platforms": [
    {
      "st": "r"
    },
    {
      "st": "s"
    },
    {
      "st": "b"
    },
    {
      "st": "s",
      "sr": "w320"
    }
  ]
}
```

`st` stands for Screen Type.

| `st` Value | Description          |
| ---------- | -------------------- |
| r          | Round screen         |
| s          | Square screen        |
| b          | Band screen |

`sr` stands for Screen Resolution in the format `w<width>`, where `width` is the screen width in pixels (e.g. `w480`).

Back to the case, this configuration means that the Mini Program is adapted for 4 screen characteristics: round screen, square screen, band screen, and square screen devices with a screen width of 320px.

### Resource file directory specification

Each screen feature corresponds to a separate resource file directory.

Using the `index.js` file as an example, the layout file for this page needs to be qualified with the configuration qualifier `config-qualifier`, and the resource file directory needs to be qualified with `config-qualifier` as well.

As an example, suppose the value of the `target` field in `app.json` is `common`.

- Page Logic
  - index.js
- Page Layout
  - index.r.layout.js
    - Directory of corresponding resource files `assets/common.r`
  - index.s.layout.js
    - Directory of corresponding resource files `assets/common.s`
  - index.b.layout.js
    - Directory of corresponding resource files `assets/common.b`
  - index.w320-s.layout.js
    - Directory of corresponding resource files `assets/common.w320-s`

After completing the `app.json` configuration and resource file directory configuration, when the Mini Program is built, the image resources will be automatically scaled based on the `designWidth` configured in `app.json`.

To illustrate the scaling strategy for images, suppose `designWidth` is configured to `480` and the image size of `test.png` in the resource directory is `50 x 50 px`, the Mini Program builds to a round device with a screen width of `416 px` and scales the width of this image to `Math.ceil(50 x 416 / 480 ) = 43` px, and the aspect ratio stays the same, the scaled size is `43 x 43 px`.

> **ℹ️ Info**
>
> If `designWidth` is not configured, the baseline defaults to `480` for round screens, `390` for square screens, and `194` for band screens.

### `px` utility function

The `utils` module implements a utility function [utils - `px`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/utils/px/).

> **⚠️ Caution**
>
> Requires developers to do adaptive calculations at the coding level for position and size properties such as coordinates, width and height, fonts, etc. for all widgets, using the `px` function to wrap the baseline values from the design draft.

An example:

```js
import { createWidget, widget, text_style, align } from '@zos/ui'
import { px } from '@zos/utils'

const textStyle = {
  x: px(96),
  y: px(40),
  w: px(288),
  h: px(48),
  color: 0xffffff,
  text_size: px(36),
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  text_style: text_style.WRAP,
  text: 'HELLO, Zepp OS'
}

const text = createWidget(widget.TEXT, textStyle)
```

We designed the line with a font height of `48px` on a design with a baseline of `480px`, and after wrapping it with the `px` function, the actual height of the font on a device with a width of `454px` is `Math.ceil(48 / 480 * 454) = 46`.

> **ℹ️ Info**
>
> There are some dimensions that are not based on baseline values and do not need to be wrapped by the `px` function. For example, the `width` and `height` attributes obtained by `@zos/device` module `getDeviceInfo` method are the actual dimensions of the current device, for this part of the value, we need to avoid wrapping by `px` function, it will be calculated again, which will lead to inaccurate results. If you need to mix the design base value with the actual size of the model, it is recommended to use this, `w: width + px(20)`.

### Layout file specification (optional)

Organize the code according to the layout file specification, no need to judge the screen shape and size in the code, automatically refer to the layout file corresponding to the screen characteristics when the application is built.

Each screen feature configuration in `app.json` `target` requires a separate layout file corresponding to it, with the naming convention `[name].[config-qualifier].layout.js`, with the filename suffix convention `layout.js`.

| Symbol           | Description             |
| ---------------- | ----------------------- |
| name             | File name               |
| config-qualifier | Configuration qualifier |

> **ℹ️ Info**
>
> Naming convention for `config-qualifier`.
>
> The value of `sr` comes first, followed by the value of `st`, separated by `-` if both `st` and `sr` are configured.

Again, assuming the name of the page is `index.js`, as in the example above.

| Configuration         | Config-qualifier Value | Layout File Name         | Description                                                                     |
| --------------------- | ---------------------- | ------------------------ | ------------------------------------------------------------------------------- |
| `{st: "r"}`             | `r`                    | `index.r.layout.js`      | This layout file applies to round screen devices.                               |
| `{st: "s"}`             | `s`                    | `index.s.layout.js`      | This layout file applies to square screen devices.                              |
| `{st: "b"}`             | `b`                    | `index.b.layout.js`      | This layout file applies to band screen devices.                       |
| `{st: "s", sr: "w320"}` | `w320-s`              | `index.w320-s.layout.js` | This layout file applies to square screen devices with a screen width of 320 px. |

In `index.js`, the convention is to use the `zosLoader:` prefix to introduce layout files.

```js
// index.js
import { layout } from 'zosLoader:./[name].[pf].layout.js'
```

This statement is used to build the Mini Program to automatically import the layout file based on the screen characteristics of the model.

For example, if the Mini Program is built on a square screen device, this statement will be parsed as `import { layout } from 'index.s.layout.js'`. This eliminates the need for the developer to determine the shape and size of the screen and organizes the files according to the convention and uses `zosLoader:`.

> **💡 Tip**
>
> The layout file directory corresponding to the page file is the same as the directory where the page file is stored.

## Full Example

For a full example, see Mini Program [calories](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/calories)

## Amazfit Bip Max Screen Adaptation Special Case

Amazfit Bip Max has some special behavior compared with common square screen devices.

If you do not adapt this device separately, the `@zos/device` module `getDeviceInfo` returns `390 x 450`, the Mini Program drawing area is `390 x 450`, and it is centered horizontally and vertically on the screen.

If you need to adapt it separately, we recommend the following:

- Set `"_pikeCompatibled": 1` under `app` in `app.json`
- Set the following values in `app.json`:

  ```json
  {
    "st": "s",
    "sr": "w432",
    "dw": 432
  }
  ```

- Create a `*.w432-s.layout.js` file in the same directory as every `*.s.layout.js` file, and keep its content the same as the corresponding `*.s.layout.js` file
- Under `assets`, use `s` as the baseline and add a `w450-s` resource directory; the resource contents can be shared with `s`
- Adjust `x` and `y` according to the design draft, and adjust image `w` and `h` as needed

After this configuration is applied, `getDeviceInfo` returns the actual value `432 x 514`.

---

## Register SecondaryWidget and Shortcut Cards

_Source: `docs/guides/framework/device/secondary-widget.md`_

## Introduction of Widget and Shortcut cards

The following diagram, taken from the Zepp OS system design specification, shows some of the main Zepp OS interfaces, and the logic for switching between them.

[Image: Design]

### Widget

Swipe left from the Watchface page, go to Widget 1 page, the whole Widget 1 page is a "Widget", swipe left from Widget 1 page, go to Widget 2 page, Widget 2 page is also a "Widget", and so on.

The following GIF shows the effect of the "Widget"

[Image: widget]

In the system settings, you can add, delete, sort and so on the "Widget", the specific operation path is

> **ℹ️ Info**
>
> Settings => Preferences => Widget => Add icon at the bottom of the interface

> **⚠️ Caution**
>
> Negative Screen Shortcut Cards (`AppWidget` / `app-widget`) work across modern watches, whereas full-screen `SecondaryWidget` is supported on selected watch models. Check [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/) — newer models such as `Balance 3`, `T-Rex 3`, and `Active 3` report `NO`.

### Shortcut Cards

Swipe right on the Watchface page to enter the "Negative Screen" page, which is a long vertical list containing a series of "Shortcut Cards".

The following GIF shows the effect of the "Shortcut Cards"

[Image: cards]

In the Negative Screen settings, you can add, delete, sort and so on the "Shortcut Cards", the specific operation path is

> **ℹ️ Info**
>
> Negative Screen page scrolls down to the bottom => Click on the settings icon => Add icon at the bottom of the interface

### Comparison

- Widget
  - More focus on "information display", can carry more information
  - More suitable for graphical presentations
- Shortcut Cards
  - More focus on quick access, for quickly starting mini programs
  - The drawing area is more compact and can only hold core information

## Zepp OS 2.0 Open Related JS API

This interface framework has been continued since the beginning of Zepp OS, Widget and Shortcut cards are fast and beautiful characteristics of the majority of users.

In Zepp OS 2.0, we extended the boundaries of the system's open capabilities to include Widget and Shortcut cards, which can be developed quickly through the JS API.

In the next part, we will do a quick start to create a simple Widget.

Before we start, let me introduce some relevant background.

> **ℹ️ Info**
>
>
> - Widget and Shortcut card are part of the Mini Programs, similar to Settings App, and they are optional. A Mini Program can contain multiple independent Widget or Shortcut cards, up to a total of 5
> - Widget and Shortcut cards are only available on devices that support API_LEVEL 2.0 and above
> - The drawing area of the Widget and Shortcut cards has a boundary restriction, and you can only draw UI widgets within the given boundary. Specific restrictions are described below
> - It can not respond to swipe, gesture events, key events, only respond to click events, usually a simple click will jump to the corresponding main application, for example, Clicking the weather widget will jump to the weather application
> - Any UI widgets that involve scrolling, sliding, and layer stacking, such as SCROLL_LIST, VIEW_CONTAINER, can not be used here
> - The GROUP widget is not available for Shortcut cards

The constructor for "Widget" is `SecondaryWidget`, constructor for "Shortcut Cards" is`AppWidget`. If `SecondaryWidget` appears in the following text, it stands for "Widget" and `AppWidget` stands for "Shortcut Cards".

## Quick start: Create a Widget

1. Using the Zeus CLI tool to create a template project

```sh
zeus create widget-demo
```

Choose to use the OS 2.0 API, and select Empty for the template.

[Image: cards]

2. Creating the directory and files related to Widget.

```tree
.
├── app-side
│   ├── i18n
│   │   └── en-US.po
│   └── index.js
├── app.js
├── app.json
├── assets
│   └── 466x466-gtr-4
│       └── icon.png
├── global.d.ts
├── jsconfig.json
├── package-lock.json
├── package.json
├── page
│   ├── i18n
│   │   └── en-US.po
│   └── index.js
├── secondary-widget // new directory
│   └── index.js
└── setting
    ├── i18n
    │   └── en-US.po
    └── index.js
```

The contents of the index.js file can be found below.

```js
// index.js
import { createWidget, widget, align, text_style } from '@zos/ui'

SecondaryWidget({
  build() {
    const text = createWidget(widget.TEXT, {
      x: 96,
      y: 120,
      w: 288,
      h: 46,
      color: 0xffffff,
      text_size: 36,
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      text: 'HELLO, Zepp OS'
    })
  }
})
```

3. Add Widget related configuration in app.json.

```json
"targets": {
    "466x466-gtr-4": {
      "module": {
        "page": {
          "pages": [
            "page/index"
          ]
        },
        "app-side": {
          "path": "app-side/index"
        },
        "setting": {
          "path": "setting/index"
        },
        // widget related configuration
        "secondary-widget": {
          "widgets": [
            {
              // widget file path
              "path": "secondary-widget/index",
              "icon": "icon.png",
              "name": "widget-demo",
              "runtime": {
                "type": "js"
              }
            }
          ]
        }
      },
```

4. Open the simulator and run the zeus dev command from the project root directory

In the settings of the simulator, you can find the Widget named widget-demo, click to add it, return to the Watchface page, and swipe left to see the effect.

[Image: widget]

[Image: widget]

At this point, the Widget is created, and except for some of the restrictions mentioned in the article, the rest of the API can be used normally, and you can freely use your imagination.

## Best Practice

### Drawing area

The drawing area of Widget and Shortcut cards has a boundary restriction. UI widgets can only be drawn within the given boundary, and UI widgets outside the boundary will not be rendered.

- Widget
  - The boundary of the drawing area is aligned with the screen boundary of the current device
  - For example, the Amazfit GTR 4 has a screen resolution of 466 x 466, and the drawing area of the Widget is 466 x 466, occupying the entire screen, which can be compared to the Watchface, which also has a drawing area of 466 x 466
- Shortcut Cards
  - The boundary of the drawing area is consistent with the size of the Shortcut card. The area marked in red in the figure below is the drawing area boundary.
  - The size of the Shortcut card is device-dependent and is obtained through the [getAppWidgetSize()](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/getAppWidgetSize/) API to get the width, rounded corners, and height information.
  - The size of the Shortcut cards can be set via the [setAppWidgetSize()](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/setAppWidgetSize/) API, but only the height can be set, the default height of the card is 50% of the device height, and can be set in the range of 20% - 60% of the device height.
  - The layout of the UI widgets in Shortcut cards uses relative coordinates, which are calculated relative to the upper left corner of the card

[Image: widget]

### Life Cycle

With the addition of Widget and Shortcut cards, the lifecycle of the Mini Program has changed a bit.

Before introducing the lifecycle, let's introduce a concept called "Pause" state, in which the code's contextual information is preserved, but it can not respond to the registered callback functions and the registered timers are suspended.

The onCreate lifecycle of app.js is triggered when you return to the Watchface after adding the Widget in the settings, or when you return to the negative screen page after adding the Shortcut cards in the negative screen settings.

Then the onInit and build lifecycle of the Widget or Shortcut cards is executed. After that, app.js goes into a "Pause" state until the Mini Program page opens or until the Widget or Shortcut cards get focused.

The Widget and Shortcut cards have the feature of gaining focus. When the page focuses on the Widget or Shortcut cards, it will trigger the onResume lifecycle, and when the page loses focus, it will trigger the onPause lifecycle.

> **ℹ️ Info**
>
> When the Widget and Shortcut cards lose focus, they will enter the "Pause" state.

Let's see a complete example

[Image: widget]

### Jump to main program

As mentioned above, Widget and Shortcut cards can only respond to click events, and usually jump to the corresponding main application after clicking, which can be done directly using the [`@zos/router push`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/router/push/) method with optional navigation parameters.

### Debugging Tips

It is recommended to add `try catch` statements to the life cycle of Widget and Shortcut cards to catch errors and avoid the simulator from getting stuck due to JS errors during debugging code.

Reference [Error Capture](https://docs.zepp.com/docs/guides/best-practice/error-catch/)

### Communication with Mini Program pages

Referring to the best practices, the mentioned methods are applicable to the communication between Widget, Shortcut cards and Mini Program pages.

Reference [Cross Page Communication](https://docs.zepp.com/docs/guides/best-practice/cross-page-communications/)

- The @zos/router push method jumps pages and carries parameters
- Communicating through the global app object
- With the help of @zos/storage sessionStorage
- Persistent data storage with @zos/storage localStorage or @zos/fs file system module

Refer to the data flow diagram below

[Image: widget]

> **⚠️ Caution**
>
> At present, the Widget and Shortcut cards cannot display some real-time data through Bluetooth connection, so we need to initialize the BLE-related connection such as MessageBuilder in Page.

### i18n and image resources

i18n is used in the same way as the Mini Program page, and the i18n files are stored together in the /page/i18n directory.

The image resource path is also consistent with the Mini Program page.

#### Name Internationalization

The names of the SecondaryWidget and the Shortcut cards are configured in multiple languages in app.json, here's the example.

The name of SecondaryWidget is configured in the `secondary-widget` field.

```json
"secondary-widget": {
  "widgets": [
    {
      "path": "secondary-widget/index",
      "runtime": {
        "type": "js"
      },
      "name": "App Name",
      "i18n": {
        "en-US": {
          "name": "App Name"
        },
        "zh-CN": {
          "name": "应用名称"
        }
      }
    }
  ]
},
```

The name of Shortcut Cards is configured in the root `i18n` field.

```json
{
  "i18n": {
    "en-US": {
      "appName": "Calories"
    },
    "zh-CN": {
      "app-widget": {
        "widgets":[{
          "name": "卡路里"
        }]
      }
    }
  },
  "defaultLanguage": "en-US"
}
```

#### Preview Image Internationalization

When the `API_LEVEL` of Mini Program is greater than `3.0`, a preview image needs to be passed in, and the size requirements of the preview image refer to the design specifications at the end of the article.

Configure the path of the preview image in `app.json`. The preview image also needs to support internationalization. You need to prepare `preview_en-US.png` and `preview_zh-CN.png` images.

```json
"secondary-widget": {
  "widgets": [
    {
      "path": "secondary-widget/index",
      "runtime": {
        "type": "js"
      },
      "preview": "preview.png",
      "i18n": {
        "en-US": {
          "name": "App Name"
        },
        "zh-CN": {
          "name": "应用名称"
        }
      }
    }
  ]
},
```

## Full example

- You can also inspect the legacy `calories` sample on GitHub: [Calories](https://docs.zepp.com/docs/samples/app/calories/).

[Image: widget]

[Image: widget]

## Design Specifications

- [Widget Design Specifications](https://docs.zepp.com/docs/designs/v5/customization/widget/)
- [Shortcut Cards Design Specifications](https://docs.zepp.com/docs/designs/v5/customization/shortcut-cards/)

---

## System Events

_Source: `docs/guides/framework/device/system-event.md`_

## Introduction

Starting from API_LEVEL 3.0, system-level state changes, health sensor alerts, and other events are delivered as **System Events** to an [App Service](https://docs.zepp.com/docs/guides/framework/device/app-service/).

## System Event Definitions

| System Event | Scenario | Other Params | API_LEVEL |
| --- | --- | --- | --- |
| `event:os.health.sleep_status` | Sleep state change | `status`: `fall sleep` / `wake up` | 3.0 |
| `event:os.health.heart_rate_abnl` | Abnormal heart rate | - | 3.0 |
| `event:os.health.stress_remind` | Stress relief alert | - | 3.0 |
| `event:os.health.wear_status` | Wearing status change | `status`: `no wear` / `wear still` / `wear motion` | 3.0 |
| `event:os.system.sleep_mode` | Sleep mode switch | `status`: `enter` / `exit` | 3.0 |
| `event:os.weather.sun_rise` | Sunrise | - | 3.0 |
| `event:os.weather.sun_set` | Sunset | - | 3.0 |
| `event:os.weather.moon_rise` | Moonrise | - | 3.0 |
| `event:os.weather.moon_set` | Moonset | - | 3.0 |

> **📝 Note**
>
> Earlier documentation misspelled `event:os.health.stress_remind` as `event:os.helath.stress_remind`. Verify the exact event string against your target watch firmware when subscribing to stress relief alerts.

## Listening to System Events with App Service

### Configuring System Events

Configure the module in [app.json](https://docs.zepp.com/docs/reference/app-json/). A Mini Program specifies one `App Service` to respond to System Events via `module["app-event"].path`.

First register the App Service under `module["app-service"].services`, then reference that path in `module["app-event"].path`:

```json
{
  "module": {
    "app-service": {
      "services": ["app-service/demo_service"]
    },
    "app-event": {
      "path": "app-service/demo_service"
    }
  }
}
```

To subscribe to a System Event, developers need to add its event name to the `permissions` array. For example, to listen for the sunset event, add `event:os.weather.sun_set`:

```json
{
  "permissions": ["event:os.weather.sun_set"],
  "module": {
    "app-service": {
      "services": ["app-service/demo_service"]
    },
    "app-event": {
      "path": "app-service/demo_service"
    }
  }
}
```

### App Service Response Policy

When a System Event fires, the system wakes the registered `AppService` and passes the event parameters in `options` to `onInit(options)` (if the service is not running), or to `onEvent(options)` (if it is already running).

```js
AppService({
  onInit(options) {
    // Handle event payload
  }
})
```

```mermaid
flowchart LR
  Event["System Event Fires"] --> Dispatch["Check app.json permissions & app-event"]
  Dispatch --> Running{"AppService Running?"}
  Running -- No --> Init["Invoke AppService onInit(options)"]
  Running -- Yes --> OnEvent["Invoke AppService onEvent(options)"]
  Init --> Done["Single execution (<=600ms) then exit"]
  OnEvent --> Done
```

### `options` Data Format

Parameters are formatted like URL query strings, separated by `&` with `=` between keys and values.

Examples:

- Sunrise event: `event=event:os.weather.sun_rise`
- Entering sleep mode: `event=event:os.system.sleep_mode&status=enter`

## Custom Events

In addition to system-defined events, Zepp OS allows Mini Programs to define and dispatch custom events to wake the configured `App Service`.

See [`@zos/app emitCustomSystemEvent`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/app/emitCustomSystemEvent/).

---

## System Notification

_Source: `docs/guides/framework/device/system-notification.md`_

## Introduction

Starting from API_LEVEL 3.0, the system notification center API is available, and Mini Programs can send system notifications, a friendlier way to reach users.

The system notification API provides a high degree of customizability, with the number of buttons, content, and vibration effects all customizable through parameters.

Users can open the Mini Program page or evoke the "App Service" by tapping the button.

[Image: notification_demo.jpg]

## Code Example

```js
import { parseQuery } from '../libs/utils'
import { log } from '@zos/utils'
import * as notificationMgr from '@zos/notification'
import * as appServiceMgr from '@zos/app-service'
import { Time } from '@zos/sensor'

const moduleName = "Time Service";
const timeSensor = new Time();

const logger = log.getLogger('time.service')

// Send a notification
function sendNotification() {
  logger.log('send notification')
  notificationMgr.notify({
    title: "Time Service",
    content: `Now the time is ${timeSensor.getHours()}:${timeSensor.getMinutes()}:${timeSensor.getSeconds()}`,
    actions: [
      {
        text: "Home Page",
        file: "pages/index",
      },
      {
        text: "Stop Service",
        file: "app-service/time_service",
        param: "action=exit", //! processed in onEvent()
      },
    ],
  });
}

AppService({
  onEvent(e) {
    logger.log(`service onEvent(${e})`);
    let result = parseQuery(e);
    if (result.action === "exit") {
      appServiceMgr.exit();
    }
  },
  onInit(e) {
    logger.log(`service onInit(${e})`);

    timeSensor.onPerMinute(() => {
      logger.log(
        `${moduleName} time report: ${timeSensor.getHours()}:${timeSensor.getMinutes()}:${timeSensor.getSeconds()}`
      );
      sendNotification();
    });

    timeSensor.onPerDay(() => {
      logger.log(moduleName + " === day change ===");
    });
  },
  onDestroy() {
    logger.log("service on destroy invoke");
  },
});
```

---

## Introduction

_Source: `docs/guides/framework/side-service/intro.md`_

The **Side Service** runs in the Zepp App without a UI. It can access selected Zepp App capabilities (such as persistent storage) through the Side Service API and communicate with the Device App and remote servers.

Side Service API provides the following modules; refer to [Side Service API Documentation](https://docs.zepp.com/docs/reference/side-service-api/messaging/):

- [Messaging API](https://docs.zepp.com/docs/reference/side-service-api/messaging/) (prefer `@zeppos/zml` `BaseSideService` for `API_LEVEL 3.6+`)
- [Fetch API](https://docs.zepp.com/docs/reference/side-service-api/fetch/)
- [Settings Storage API](https://docs.zepp.com/docs/reference/side-service-api/settings-storage/)
- [File System (`fs`)](https://docs.zepp.com/docs/reference/side-service-api/fs/)
- [TransferFile (`3.0+` bidirectional)](https://docs.zepp.com/docs/reference/side-service-api/transfer-file/)
- [LocalTransferFile (`5.0+` one-way high-bandwidth)](https://docs.zepp.com/docs/reference/side-service-api/local-transfer-file/)
- [Download File (`network.downloader`)](https://docs.zepp.com/docs/reference/side-service-api/download-file/)
- [Image Convert (`image.convert`)](https://docs.zepp.com/docs/reference/side-service-api/image-convert/)
- [Logger](https://docs.zepp.com/docs/reference/side-service-api/logger/)

---

## Register for Side Service

_Source: `docs/guides/framework/side-service/register.md`_

The Side Service needs to register an instance using the `AppSideService` constructor and bind its lifecycle callback functions.

lifecycle

```js title="app-side/index.js"
let onStorageChange = null

AppSideService({
  onInit() {
    onStorageChange = ({ key, newValue }) => {
      if (key === 'targetPace') {
        Logger.info('Updated targetPace', newValue)
      }
    }
    settings.settingsStorage.addListener('change', onStorageChange)

    if (typeof sideService !== 'undefined' && sideService.launchReasons.fileTransfer) {
      const inbox = transferFile.getInbox()
      let file = inbox.getNextFile()
      while (file) {
        Logger.info('Queued incoming file', file.fileName)
        file = inbox.getNextFile()
      }
    }
  },
  onRun() {
    Logger.info('Side service running')
  },
  onDestroy() {
    if (onStorageChange) {
      settings.settingsStorage.removeListener('change', onStorageChange)
      onStorageChange = null
    }
  },
})
```

> **Recommended for `API_LEVEL 3.6+`**
>
> When communicating with a Device App or Workout Extension, wrap `AppSideService(BaseSideService({ ... }))` from `@zeppos/zml/base-side` and always define `onRequest(req, res)` with a `default:` branch calling `res(...)`.

---

## Introduction

_Source: `docs/guides/framework/app-settings/intro.md`_

The Settings App runs on Zepp Mobile, has UI interaction capabilities, and supports calls to the [Settings App API](https://docs.zepp.com/docs/reference/app-settings-api/global/).

It can be attached to both standard Mini Programs and Workout Extensions (`extType: "workout"` + `data-widget`). Changes written to `props.settingsStorage` re-render the Settings UI automatically and emit `'change'` events in the companion Side Service (`app-side`). See [ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/).

---

## JavaScript support

_Source: `docs/guides/framework/app-settings/js-support.md`_

## Running restrictions

For security reasons, dynamic execution of JS code is not allowed in Mini Programs, i.e.

- JS code execution using `eval` is not supported
- The use of `new Function` to create functions is not supported
  - except for `new Function('return this')`.

## ECMAScript Support

Support for ES6 language features.

## Available Global APIs

The Settings App (`setting/index.js`) runs in an isolated JavaScript runtime environment:

- **Injected Settings globals**: `AppSettingsPage`, `View`, `Section`, `Text`, `Link`, `Button`, `Image`, `Select`, `Slider`, `TextInput`, `Toggle`, `Toast`, `TextImageRow`, `Auth`.
- **Available standard JS & Web APIs**: `Object`, `Array`, `Boolean`, `String`, `Number`, `Symbol`, `Date`, `RegExp`, `Error`, `Promise`, `Map`, `Set`, `JSON`, `Math`, `console`, `fetch`, `Headers`, `Request`, `Response`, `setTimeout`, `clearTimeout`, `setInterval`, `clearInterval`, `encodeURIComponent`, `decodeURIComponent`, `parseInt`, `parseFloat`, `isNaN`, `isFinite`, `navigator`.
- **Module imports**: `import { gettext } from 'i18n'` and relative project files (`./...`). Do not `import` UI components or browser or third-party UI packages.
- **Unavailable APIs**: `window`, `document`, `localStorage`, `sessionStorage`, `URL`, `URLSearchParams`, global `settingsStorage` (use `props.settingsStorage`), and device-side `@zos/*` / `hm*` APIs.

---

## Register Settings App

_Source: `docs/guides/framework/app-settings/register.md`_

The settings application needs to be registered using the `AppSettingsPage` constructor and has only one `build` lifecycle.

```js title="setting/index.js"
AppSettingsPage({
  build(props) {
    return View({ style: { padding: '12px 16px' } }, [
      Text({ bold: true }, 'Hello Zepp OS'),
    ])
  },
})
```

`AppSettingsPage` constructor signature:

```ts
interface Props {
  settingsStorage: SettingsStorage
}

interface Option {
  state?: Record<string, any>
  build: (props: Props) => RenderFunc
  [key: string]: any
}

declare function AppSettingsPage(option: Option): void
```

- `build(props)` runs immediately after registration and returns a `RenderFunc` **UI node** (not a callback function—return `View(...)` or `Section(...)` directly, never `() => View(...)`).
- `AppSettingsPage` has **only** the `build(props)` lifecycle (no `onInit` / `onReady` / `onShow` / `onHide` / `onDestroy`).
- `AppSettingsPage` and all 13 UI components are runtime globals—do not `import` them and do not write JSX. See [Introduction to the use of UI components](https://docs.zepp.com/docs/guides/framework/app-settings/ui-intro/).
- Access storage through `props.settingsStorage` (there is no global `settingsStorage` variable); see [SettingsStorage API](https://docs.zepp.com/docs/reference/app-settings-api/settings-storage/).

> **ℹ️ Info**
>
> Mutating `this.state` alone does **not** re-render the UI. Writing, removing, or clearing keys in `props.settingsStorage` is the only mechanism that automatically re-runs `build(props)` and notifies the companion Side Service (`app-side`).

## Example

Organize a Settings App into five parts inside `setting/index.js`:

```js
function parseJson(raw, fallback) {
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

AppSettingsPage({
  // 1. Define state (local cache populated from props.settingsStorage)
  state: {
    config: null,
  },
  build(props) {
    // 2. Read & normalize props.settingsStorage
    this.getStorage(props)

    // 3. Helper to persist partial updates reactively
    const update = (patch) => {
      const next = { ...this.state.config, ...patch }
      props.settingsStorage.setItem('appConfig', JSON.stringify(next))
    }

    // 4. Return a UI node directly (never wrap in () => ...)
    return Section({ title: 'Preferences' }, [
      Toggle({
        label: 'Offline Demo Mode',
        value: Boolean(this.state.config.offlineDemo),
        onChange: (offlineDemo) => update({ offlineDemo }),
      }),
      Button({
        label: this.state.config.greeting,
        style: {
          fontSize: '12px',
          borderRadius: '30px',
          background: '#D85E33',
          color: 'white',
        },
        onClick: () => {
          // 5. Mutate props.settingsStorage to trigger a reactive re-render
          const nextGreeting =
            this.state.config.greeting === 'Hello Zepp OS' ? 'Hello World' : 'Hello Zepp OS'
          update({ greeting: nextGreeting })
        },
      }),
    ])
  },
  getStorage(props) {
    this.state.config = parseJson(props.settingsStorage.getItem('appConfig'), {
      offlineDemo: false,
      greeting: 'Hello World',
    })
  },
})
```

1. Define `state` to cache parsed values (accessible via `this.state`).
2. Read and deserialize string values from `props.settingsStorage` at the start of `build(props)`.
3. Implement event handlers and helper methods.
4. Return the root UI node directly (`View(...)` or `Section(...)`).
5. Update `props.settingsStorage` inside event callbacks to trigger a re-render.

---

## Introduction to the use of UI components

_Source: `docs/guides/framework/app-settings/ui-intro.md`_

The return value of the `build` lifecycle is of type `RenderFunc`, as introduced in [Register Settings App](https://docs.zepp.com/docs/guides/framework/app-settings/register/).

Settings App UI components are **runtime-injected global functions** (do not `import` them and do not write JSX or call a separate `render()` API). Each call returns a `RenderFunc` **UI node** directly (Hyperscript style)—return `View(...)` or `Section(...)` directly from `build(props)`, never a wrapper callback like `() => View(...)`. Writing to `props.settingsStorage` re-executes `build(props)` automatically to update the UI.

```ts
(props: Props, renderFuncArr?: RenderChild | Array<RenderChild>) => RenderFunc
```

Where `RenderChild` accepts a `RenderFunc` node, a primitive value (`string`, `number`, `boolean`), `null`, or `undefined`. See [UI Components](https://docs.zepp.com/docs/reference/app-settings-api/ui/auth/) for individual component references.

## Container vs. Leaf Components

Only **4 container components** accept the optional second `children` argument (`renderFuncArr`):

| Category | Components | Calling Pattern |
| :--- | :--- | :--- |
| **Containers** (4) | `View`, `Section`, `Text`, `Link` | `Component(props, child)` or `Component(props, [child1, child2, ...])` |
| **Leaves** (9) | `Button`, `Image`, `Select`, `Slider`, `TextInput`, `Toggle`, `Toast`, `TextImageRow`, `Auth` | `Component(props)` |

Inside a container's `children` array, you can pass:

- A single child node or an array of child nodes
- Conditional expressions such as `showDetail && View({ ... }, [...])` (`false`, `null`, and `undefined` are skipped)
- Dynamic lists produced by `items.map(...)` or array spread (`[header, ...rows]`)

## Nesting `View` Containers and Helper Render Functions

`View` renders as a standard `<div>`. To build multi-level layouts (analogous to nested `<div>` elements), nest `View` calls inside `View` calls and extract repeated rows into helper functions that return a `View` node.

```js
function parseList(raw) {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function renderRow(item, onDelete) {
  return View(
    {
      style: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 0',
        borderBottom: '1px solid #eaeaea',
      },
    },
    [
      View({ style: { flex: 1, marginRight: '12px' } }, [
        Text({ bold: true, paragraph: true, style: { fontSize: '15px', color: '#222' } }, item.title),
        Text({ style: { fontSize: '12px', color: '#666' } }, item.desc),
      ]),
      Button({
        label: 'Delete',
        style: {
          fontSize: '12px',
          borderRadius: '20px',
          backgroundColor: '#D85E33',
          color: '#fff',
        },
        onClick: onDelete,
      }),
    ],
  )
}

AppSettingsPage({
  build(props) {
    const store = props.settingsStorage
    const items = parseList(store.getItem('items'))

    const saveItems = (next) => {
      store.setItem('items', JSON.stringify(next))
    }

    return View({ style: { padding: '12px 16px' } }, [
      View(
        {
          style: {
            backgroundColor: '#fff',
            borderRadius: '10px',
            padding: '12px',
            marginBottom: '12px',
          },
        },
        [
          View(
            {
              style: {
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '8px',
              },
            },
            [
              Text({ bold: true, style: { fontSize: '16px' } }, 'Reminders'),
              Button({
                label: 'Add Item',
                color: 'primary',
                style: { fontSize: '12px', borderRadius: '20px' },
                onClick: () => {
                  const index = items.length + 1
                  saveItems([...items, { id: String(Date.now()), title: `Item ${index}`, desc: 'Pending sync' }])
                },
              }),
            ],
          ),
          ...(items.length > 0
            ? items.map((item, idx) =>
                renderRow(item, () => {
                  saveItems(items.filter((_, i) => i !== idx))
                }),
              )
            : [Text({ style: { fontSize: '13px', color: '#999' } }, 'No items yet')]),
        ],
      ),
    ])
  },
})
```

## Common UI & State Composition Patterns

Production Settings pages frequently combine `View` wrappers with `AppSettingsPage` helper methods to achieve full-page layouts without a router:

### 1. Custom Styled Button (`View` + `onClick`)

```js
View(
  {
    style: {
      height: '44px',
      lineHeight: '44px',
      borderRadius: '22px',
      border: '2px solid #b2b2b2',
      textAlign: 'center',
      fontSize: '15px',
      color: '#374151',
    },
    onClick: () => props.settingsStorage.removeItem('authToken'),
  },
  'DISCONNECT ACCOUNT',
)
```

### 2. Button-Triggered Input Dialog (`View` wrapping `TextInput`)

```js
View(
  {
    style: {
      backgroundColor: '#409eff',
      color: '#fff',
      borderRadius: '20px',
      padding: '6px 14px',
      textAlign: 'center',
      display: 'inline-block',
    },
  },
  [
    TextInput({
      label: 'Add Item',
      placeholder: 'Enter title',
      labelStyle: { color: '#fff', fontSize: '13px' },
      onChange: (title) => {
        const trimmed = title.trim()
        if (!trimmed) return
        const list = parseList(props.settingsStorage.getItem('items'))
        props.settingsStorage.setItem(
          'items',
          JSON.stringify([...list, { id: String(Date.now()), title: trimmed, desc: 'Pending sync' }]),
        )
      },
    }),
  ],
)
```

### 3. Styling `Auth` via Wrapper `View`

```js
View(
  {
    style: {
      height: '46px',
      lineHeight: '46px',
      borderRadius: '24px',
      backgroundColor: '#1976d2',
      color: '#fff',
      fontSize: '15px',
      fontWeight: 'bold',
      textAlign: 'center',
    },
  },
  Auth({
    title: '',
    label: 'SIGN IN',
    authorizeUrl: 'https://example.com/oauth/authorize',
    requestTokenUrl: 'https://api.example.com/oauth/token',
    clientId: 'YOUR_CLIENT_ID',
    onAccessToken: (data) => {
      if (data && typeof data.access_token === 'string' && data.access_token.trim()) {
        props.settingsStorage.setItem('authToken', data.access_token.trim())
      }
    },
  }),
)
```

### 4. Multi-View State Switching (`buildWelcomeView` / `buildConnectedView`)

```js
AppSettingsPage({
  build(props) {
    const token = props.settingsStorage.getItem('authToken')
    return token ? this.buildConnectedView(props) : this.buildWelcomeView(props)
  },
  buildWelcomeView(props) {
    return View({ style: { padding: '24px 16px', textAlign: 'center' } }, [
      Text({ bold: true, paragraph: true, style: { fontSize: '18px' } }, 'Welcome'),
      Button({
        label: 'Demo Sign In',
        color: 'primary',
        onClick: () => props.settingsStorage.setItem('authToken', 'demo-token'),
      }),
    ])
  },
  buildConnectedView(props) {
    return View({ style: { padding: '24px 16px', textAlign: 'center' } }, [
      Text({ paragraph: true, style: { fontSize: '16px' } }, 'Account Connected'),
      Button({
        label: 'Sign Out',
        onClick: () => props.settingsStorage.removeItem('authToken'),
      }),
    ])
  },
})
```

> **State & Component Notes**
>
> - Mutating `this.state` alone never triggers a re-render—always persist string values through `props.settingsStorage`.
> - `Toggle` and `Select` keep internal component state initialized on mount. Bind `settingsKey` on `Select` so saved selections restore reliably when the Settings page re-opens.

## CSS `style` Support Matrix

Components that support styling accept inline JS [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) style objects with [camelCase](https://en.wikipedia.org/wiki/Camel_case) property names (for example, `display: 'flex'`, `flexDirection: 'row'`, `backgroundColor: '#fff'`, `borderRadius: '10px'`). External stylesheets and pseudo-classes (such as `:hover`) are not supported.

| Style Support | Component | Style Props & Target Node | Notes |
| :--- | :--- | :--- | :--- |
| Standard `style` | `View` | `style` → outer `<div>` | Supports Flexbox, borders, spacing, backgrounds, and arbitrary nested children |
| Standard `style` | `Section` | `style` → outer container `<div>` | Does not apply to inner `title` or `description` elements |
| Standard `style` | `Text` | `style` → `<span>` (`<p>` when `paragraph: true`) | Combines with `align`, `bold`, `italic`; `textAlign` requires `paragraph: true` or `display: 'block'` |
| Standard `style` | `Button` | `style` → button element | Custom `style` overrides default button styling |
| Standard `style` | `Image` | `style` → `` | Supports `borderRadius`, `objectFit`, `display`, etc. |
| Composite `style` | `Select` | `style` (outer container) + `style.title`, `style.label`, `style.select`, `style.option` | Top-level CSS keys apply to the outer container (set `width: '100%'` and `maxWidth: '100%'` to span full width) |
| Dedicated props | `TextInput` | `labelStyle` (label text), `subStyle` (current value text) | No top-level `style` prop; wrap in `View({ style })` for outer card layout |
| No `style` prop | `Toggle` | — | Wrap in `View({ style })` for card borders, padding, or background |
| No `style` prop | `Slider` | — | Wrap in `View({ style })` for card borders, padding, or background |
| No `style` prop | `Link` | — | Wrap in `View({ style })` or nest a styled `Text({ style }, ...)` child |
| No `style` prop | `Auth` | — | Wrap in `View({ style })` for outer container spacing and button background |
| No `style` prop | `Toast` | — | Position with `vertical` (`'top'` \| `'bottom'`) and `horizontal` (`'left'` \| `'center'` \| `'right'`) |
| No declared `style` | `TextImageRow` | — | Wrap in `View({ style })` for outer card spacing, border, or background |

### Styling Components Without a `style` Prop

Wrap components such as `Toggle`, `Slider`, and `Link` inside styled `View` containers to control card appearance and spacing:

```js
AppSettingsPage({
  build(props) {
    const store = props.settingsStorage
    const enabled = store.getItem('alertsEnabled') === 'true'
    const threshold = Number(store.getItem('alertThreshold') || '150')

    return View({ style: { padding: '12px 16px' } }, [
      View(
        {
          style: {
            backgroundColor: '#fff',
            borderRadius: '10px',
            padding: '12px 14px',
            marginBottom: '12px',
          },
        },
        [
          Toggle({
            label: 'Vibration Alert',
            value: enabled,
            onChange: (next) => store.setItem('alertsEnabled', String(next)),
          }),
          View({ style: { marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #f0f0f0' } }, [
            Slider({
              label: `Target HR: ${threshold} bpm`,
              min: 100,
              max: 200,
              step: 5,
              value: threshold,
              onChange: (val) => store.setItem('alertThreshold', String(val)),
            }),
          ]),
        ],
      ),
      View({ style: { textAlign: 'center', marginTop: '8px' } }, [
        Link(
          { source: 'https://docs.zepp.com/' },
          Text({ style: { fontSize: '13px', color: '#1976d2', textDecoration: 'underline' } }, 'Developer Documentation'),
        ),
      ]),
    ])
  },
})
```

---

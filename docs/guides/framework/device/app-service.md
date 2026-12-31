---
title: App Service
sidebar_label: App Service
---

## Introduction

Before API_LEVEL 3.0, when a user exits the Mini Program's "Device App" page on the watch, the entire Mini Program is destroyed, losing the opportunity to invoke Zepp OS's open capabilities.

Starting from API_LEVEL 3.0, Zepp OS provides "App Service".

An "App Service" runs without a UI and can continue running after the user exits the Mini Program page.

Due to system resource constraints and the lack of a UI, some APIs have restrictions inside an "App Service", as detailed in [Limitations](#limitation) below.

There are two execution modes for "App Service": "Single Execution" and "Continuous Running".

### 1. Single Execution

When an "App Service" is invoked in any of the following ways, it runs under the "Single Execution" policy:

- [`@zos/alarm`](../../../reference/device-app-api/newAPI/alarm/set.mdx) Alarm API
- [`@zos/notification`](../../../reference/device-app-api/newAPI/notification/notify.mdx) Notification API
- [System Events](./system-event.md)

"Single Execution" exits the "App Service" immediately after the callback finishes (within the 600ms execution limit).

:::tip
"Single Execution" consumes fewer system resources and is recommended whenever persistent execution is not required.
:::

### 2. Continuous Running

You can start a persistent "App Service" from the Device App using [`@zos/app-service start`](../../../reference/device-app-api/newAPI/app-service/start.mdx).

:::info
After starting an "App Service" with [`@zos/app-service start`](../../../reference/device-app-api/newAPI/app-service/start.mdx), it remains active even after the user exits the Device App UI. If the device reboots while the service is running, the system restarts it automatically.

The "App Service" stops only when the stop/exit API is called explicitly or when system restrictions stop it.
:::

## Using the "App Service"

### Configuring "App Service"

In [app.json](../../../reference/app-json.mdx), a Mini Program can be configured with multiple "App Service".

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

Use the [`AppService`](../../../reference/device-app-api/newAPI/global/AppService.mdx) constructor to register the "App Service".

Look at a code example that uses [`Time`](../../../reference/device-app-api/newAPI/sensor/Time.mdx) sensor in the "App Service". The sensor prints the current time every minute.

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

- [`@zos/alarm`](../../../reference/device-app-api/newAPI/alarm/set.mdx) Alarm API
- [`@zos/notification`](../../../reference/device-app-api/newAPI/notification/notify.mdx) Notification API
- [System Events](./system-event.md) (configured via `module["app-event"]` in `app.json`)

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

Manage a continuously running "App Service" from the Device App using [`start`](../../../reference/device-app-api/newAPI/app-service/start.mdx), [`stop`](../../../reference/device-app-api/newAPI/app-service/stop.mdx), and [`getAllAppServices`](../../../reference/device-app-api/newAPI/app-service/getAllAppServices.mdx) from `@zos/app-service`, and request `device:os.bg_service` via `@zos/app` first:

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

Inside the "App Service" itself, call [`@zos/app-service exit`](../../../reference/device-app-api/newAPI/app-service/exit.mdx) to terminate the service.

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

:::info
The "App Service" has no UI and the only way to interact with the user's view is the `@zos/notification` System Notification API.
:::

## Limitation

### Permission

There is no permission limit for waking up a single execution of "App Service".

In addition to registering the permissions field in `app.json`, a continuously running app service also needs to request permission from the user, using `queryPermission` under the `@zos/app` module to query for permissions and `requestPermission` to request permissions from the user. If the user denies the permission, the "App Service" will not be able to run continuously.

![enable_service.jpg](/img/docs/guides/version_info/enable_service.jpg)

### System Limitation

The system limits the execution time for a single execution of the "App Service" to 600ms.

For a continuously running "App Service", the system ensures that only one instance of the "App Service" can run at a time. If there is a conflict between multiple services, an interactive interface will be displayed for the user to choose which "App Service" to run.

![service_manage.jpg](/img/docs/guides/version_info/service_manage.jpg)

## Full Example

- A continuous background service demo is also available in the GitHub samples repository; see [3.0-feature](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/3.0-feature).

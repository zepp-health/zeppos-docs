> **[Context]** Runtime: Device (`@zos/app`) | App Kind: Mini Program | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: Import from `@zos/app`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/app

Mini Program related

## Constants

| Constant | Description | API_LEVEL |
|----------|-------------|-----------|
| `SCENE_APP` | In Mini Program | — |
| `SCENE_WATCHFACE` | In watchface interface | — |
| `SCENE_SETTINGS` | In the Mini Program configuration or watchface edit page | — |
| `SCENE_AOD` | In the Always-On Display (AOD) screen | — |

## emitCustomSystemEvent

### Import

```js
import { emitCustomSystemEvent } from '@zos/app'
```

### Typings

- Description: The Mini Program can customize the system events and can actively dispatch the custom system events
- API_LEVEL: 3.0
- Signature: `function emitCustomSystemEvent(option: emitCustomSystemEvent.Option): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

The Mini Program can customize the system events and can actively dispatch the custom system events.

## Type

```ts
function emitCustomSystemEvent(option: Option): void
```

## Parameters

### Option

| Property   | Type                | Required | DefaultValue | Description                                                                                                          | API_LEVEL |
| ---------- | ------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------- | --------- |
| eventName  | `string` | Y        | -            | Customize event names that meet the naming convention of `event:customize.${event}`                                  | 3.0       |
| eventParam | `string` | Y        | -            | Custom event parameters, this parameter is passed to the `onInit` lifecycle function of the `AppService` constructor | 3.0       |

## Example

```js
import { emitCustomSystemEvent } from '@zos/app'

emitCustomSystemEvent({
  eventName: 'event:customize.test',
  eventParam: 'eventName=event:customize.test&type=0',
})
```

---

## getPackageInfo

### Import

```js
import { getPackageInfo } from '@zos/app'
```

### Typings

- Description: Get some of the fields in the Mini Program configuration `app.json`
- Signature: `function getPackageInfo(): getPackageInfo.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get some of the fields in the Mini Program configuration `app.json`.

## Type

```ts
function getPackageInfo(): Result
```

## Parameters

### Result

| Property        | Type                               | Description                                                                                | API_LEVEL |
| --------------- | ---------------------------------- | ------------------------------------------------------------------------------------------ | --------- |
| appId           | `number`                | Mini Program ID                                                                            | 2.0       |
| name            | `string`                | Mini Program name                                                                          | 2.0       |
| type            | `string`                | Package type, such as `'app'`                                                              | 2.0       |
| version         | `string`                | Version name, corresponding to `version.name` in `app.json`                                | 2.0       |
| versionCode     | `number`                | Version code, corresponding to `version.code` in `app.json`                                | 2.0       |
| vender          | `string`                | Vendor / developer name, corresponding to `vender` in `app.json`                           | 2.0       |
| description     | `string`                | Mini Program description                                                                   | 2.0       |
| icon            | `string`                | Mini Program icon path                                                                     | 2.0       |
| designWidth     | `number`                | Design benchmark width of the current target, corresponding to `designWidth` in `app.json` | 2.1       |
| permissions     | `Array<string>` | Permissions declared by the Mini Program                                                   | 2.0       |
| pages           | `Array<string>` | Registered page paths                                                                      | 2.0       |
| pageCnt         | `number`                | Number of registered pages                                                                 | 2.0       |
| widgets         | `Array<string>` | Registered AppWidget paths                                                                 | 2.0       |
| widgetCnt       | `number`                | Number of registered AppWidgets                                                            | 2.0       |
| defaultLanguage | `string`                | Default language code, such as `'en-US'`                                                   | 2.0       |

## Example

```js
import { getPackageInfo } from '@zos/app'

const { appId, name, version, designWidth } = getPackageInfo()
console.log(appId, name, version, designWidth)
```

---

## getPackageInfoById

### Import

```js
import { getPackageInfoById } from '@zos/app'
```

### Typings

- Description: Get basic information for a Mini Program by app ID; returns `undefined` if not found or unavailable
- API_LEVEL: 4.0
- Signature: `function getPackageInfoById( option: getPackageInfoById.Option, ): getPackageInfoById.Result | undefined`

> Start from API_LEVEL `4.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get basic information for a Mini Program by app ID; returns `undefined` if not found or unavailable.

## Type

```ts
function getPackageInfoById(option: Option): Result | undefined
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue | Description     | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | --------------- | --------- |
| appId    | `number` | Y        | -            | Mini Program ID | 4.0       |

### Result

| Property    | Type                | Description                                                      | API_LEVEL |
| ----------- | ------------------- | ---------------------------------------------------------------- | --------- |
| appId       | `number` | Mini Program ID                                                  | 4.0       |
| name        | `string` | Mini Program name                                                | 4.0       |
| type        | `string` | Package type, such as `'app'`                                    | 4.0       |
| version     | `string` | Version name, corresponding to `version.name` in `app.json`      | 4.0       |
| versionCode | `number` | Version code, corresponding to `version.code` in `app.json`      | 4.0       |
| vender      | `string` | Vendor / developer name, corresponding to `vender` in `app.json` | 4.0       |

## Example

```js
import { getPackageInfoById } from '@zos/app'

const packageInfo = getPackageInfoById({ appId: 1001 })
if (packageInfo) {
  console.log(packageInfo.name, packageInfo.version)
}
```

---

## getPerformance

### Import

```js
import { getPerformance } from '@zos/app'
```

### Typings

- Description: Get Mini Program performance statistics, including memory usage and loading performance metrics
- API_LEVEL: 4.0
- Signature: `function getPerformance(...args: Array<'memory' | 'perf'>): getPerformance.Result`

> Start from API_LEVEL `4.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get Mini Program performance statistics, including memory usage and loading performance metrics.

## Type

```ts
function getPerformance(...args: Array<'memory' | 'perf'>): Result
```

## Parameters

### Result

| Property | Type                | Description            | API_LEVEL |
| -------- | ------------------- | ---------------------- | --------- |
| memory   | `Memory` | Memory statistics      | 4.0       |
| perf     | `Perf`   | Performance statistics | 4.0       |

### Memory

| Property | Type                                      | Description                         | API_LEVEL |
| -------- | ----------------------------------------- | ----------------------------------- | --------- |
| system   | `SystemMemory`                 | system memory information           | 4.0       |
| app      | `Array<AppMemory>`     | Application memory information list | 4.0       |
| leaking  | `Array<LeakingMemory>` | Unreleased memory information list  | 4.0       |

### SystemMemory

| Property | Type                | Description          | API_LEVEL |
| -------- | ------------------- | -------------------- | --------- |
| used     | `number` | Used memory (bytes)  | 4.0       |
| total    | `number` | Total memory (bytes) | 4.0       |

### AppMemory

| Property | Type                                     | Description               | API_LEVEL |
| -------- | ---------------------------------------- | ------------------------- | --------- |
| appid    | `number`                      | Mini Program ID           | 4.0       |
| used     | `number`                      | Memory usage (bytes)      | 4.0       |
| peak     | `number`                      | Peak memory usage (bytes) | 4.0       |
| modules  | `Array<MemoryModule>` | Module memory information | 4.0       |

### LeakingMemory

| Property | Type                                     | Description               | API_LEVEL |
| -------- | ---------------------------------------- | ------------------------- | --------- |
| appid    | `number`                      | Mini Program ID           | 4.0       |
| used     | `number`                      | Memory usage (bytes)      | 4.0       |
| modules  | `Array<MemoryModule>` | Module memory information | 4.0       |

### MemoryModule

| Property | Type                | Description               | API_LEVEL |
| -------- | ------------------- | ------------------------- | --------- |
| file     | `string` | File path                 | 4.0       |
| used     | `number` | Memory usage (bytes)      | 4.0       |
| peak     | `number` | Peak memory usage (bytes) | 4.0       |

### Perf

| Property | Type                                   | Description                         | API_LEVEL |
| -------- | -------------------------------------- | ----------------------------------- | --------- |
| appid    | `number`                    | Mini Program ID                     | 4.0       |
| modules  | `Array<PerfModule>` | Module performance information list | 4.0       |

### PerfModule

| Property   | Type                | Description                                                        | API_LEVEL |
| ---------- | ------------------- | ------------------------------------------------------------------ | --------- |
| file       | `string` | File name                                                          | 4.0       |
| evalTime   | `number` | File reading and running time (excluding lifecycle execution time) | 4.0       |
| createTime | `number` | onCreate lifecycle execution time                                  | 4.0       |
| initTime   | `number` | onInit lifecycle execution time                                    | 4.0       |
| buildTime  | `number` | build lifecycle execution time                                     | 4.0       |

## Example

```js
import { getPerformance } from '@zos/app'

// Get memory info only
const memoryProfile = getPerformance('memory')

// Get both memory and performance info
const fullProfile = getPerformance('memory', 'perf')
```

---

## getScene

### Import

```js
import { getScene, SCENE_APP } from '@zos/app'
```

### Typings

- Description: Get the current scene where the Mini Program is running
- Constants: `scene`
- Signature: `function getScene(): getScene.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the current scene where the Mini Program is running.

## Type

```ts
function getScene(): Result
```

## Parameters

### Result

| Type                | Description                                                                 |
| ------------------- | --------------------------------------------------------------------------- |
| `number` | Current scene in which the Mini Program is running; see the scene constants |

## Constants

### Current scene running Mini Program constants

| Constant          | Description                                              | API_LEVEL |
| ----------------- | -------------------------------------------------------- | --------- |
| `SCENE_APP`       | In Mini Program                                          | 2.0       |
| `SCENE_WATCHFACE` | In watchface interface                                   | 2.0       |
| `SCENE_SETTINGS`  | In the Mini Program configuration or watchface edit page | 2.0       |
| `SCENE_AOD`       | In the Always-On Display (AOD) screen                    | 2.0       |

## Example

```js
import { getScene, SCENE_APP } from '@zos/app'

const result = getScene()

if (result === SCENE_APP) {
  console.log('in Mini Program')
}
```

---

## queryPermission

### Import

```js
import { queryPermission } from '@zos/app'
```

### Typings

- Description: Check the authorization status of Mini Program permissions
- API_LEVEL: 3.0
- Signature: `function queryPermission(option: queryPermission.Option): queryPermission.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Check the authorization status of Mini Program permissions.

## Type

```ts
function queryPermission(option: Option): Result
```

## Parameters

### Option

| Property    | Type                               | Required | DefaultValue | Description                                                          | API_LEVEL |
| ----------- | ---------------------------------- | -------- | ------------ | -------------------------------------------------------------------- | --------- |
| permissions | `Array<string>` | Y        | -            | An array of permission strings, with an array length of at least `1` | 3.0       |

### Result

| Type                               | Description                                                                                                                                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Array<number>` | Permissions query result array, corresponding to the order of `permissions` array, `0`: not authorized, `1`: unknown permissions, `2`: authorized |

## Example

```js
import { queryPermission } from '@zos/app'

const result = queryPermission()
console.log(result)
```

---

## requestPermission

### Import

```js
import { requestPermission } from '@zos/app'
```

### Typings

- Description: Dynamic permission application, when querying a dynamic permission has not been authorized, you can use this interface to apply for the relevant permission. Generally, before using the system-related functional interface (such as the interface to enable app services), do the relevant permission check and application, otherwise the functional interface will not be allowed to execute due to the permission issue
- API_LEVEL: 3.0
- Signature: `function requestPermission(option: requestPermission.Option): requestPermission.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Dynamic permission application, when querying a dynamic permission has not been authorized, you can use this interface to apply for the relevant permission. Generally, before using the system-related functional interface (such as the interface to enable app services), do the relevant permission check and application, otherwise the functional interface will not be allowed to execute due to the permission issue.

## Type

```ts
function requestPermission(option: Option): Result
```

## Parameters

### Option

| Property    | Type                                                     | Required | DefaultValue | Description                                                          | API_LEVEL |
| ----------- | -------------------------------------------------------- | -------- | ------------ | -------------------------------------------------------------------- | --------- |
| permissions | `Array<string>`                       | Y        | -            | An array of permission strings, with an array length of at least `1` | 3.0       |
| callback    | `(result: Array<number>) => void` | Y        | -            | Permission request result callback function                          | 3.0       |

### Result

| Type                | Description                                   |
| ------------------- | --------------------------------------------- |
| `number` | Method result value; see `result` for details |

### result

| Value | Type                | Description                                                                                                                                         | API_LEVEL |
| ----- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| 0     | `number` | In authorization processing, user interaction will be triggered, and the user will be informed of the authorization result in the callback function | 3.0       |
| 1     | `number` | There are no authorization requests that can be made                                                                                                | 3.0       |
| 2     | `number` | The requested interface is authorized and can be called immediately                                                                                 | 3.0       |

## Example

```js
import { requestPermission } from '@zos/app'

const result = requestPermission({
  permissions: ['device:os.bg_service'],
  callback: (result) => {
    console.log(result)
  },
})
console.log(result)
```

---

## setStatusPoint

### Import

```js
import { setStatusPoint } from '@zos/app'
```

### Typings

- Description: Configure or update the status point shown at the top of the watchface and in the Status Center for an active background AppService, giving users a quick entry back into your app. ![Watchface status point and Status Center overview](/img/docs/reference/device-app-api/newAPI/app/set-status-point.png) - **Prerequisite**: Callable from a page, App, or AppService only while an AppService is starting or running. Configure it in `onInit` (cached during startup and activated once the service starts). - **Incremental updates**: Each AppService run keeps at most one status point; omitted fields remain unchanged on subsequent calls. - **Automatic cleanup**: Automatically removed when the service stops, fails to start, the app runtime is destroyed, or the app is uninstalled.
- API_LEVEL: 5.2
- Signature: `function setStatusPoint(option: setStatusPoint.Option): setStatusPoint.Result`

> Start from API_LEVEL `5.2` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Configure or update the status point shown at the top of the watchface and in the Status Center for an active background AppService, giving users a quick entry back into your app.

[Image: Watchface status point and Status Center overview]

- **Prerequisite**: Callable from a page, App, or AppService only while an AppService is starting or running. Configure it in `onInit` (cached during startup and activated once the service starts).
- **Incremental updates**: Each AppService run keeps at most one status point; omitted fields remain unchanged on subsequent calls.
- **Automatic cleanup**: Automatically removed when the service stops, fails to start, the app runtime is destroyed, or the app is uninstalled.

## Type

```ts
function setStatusPoint(option: Option): Result
```

## Parameters

### Option

| Property | Type                          | Required | DefaultValue | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                 | API_LEVEL |
| -------- | ----------------------------- | -------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| type     | `string`           | N        | -            | Status point business type. Supported values: `general` (generic background task, default), `stopwatch` (count-up), `countdown` (countdown), `playback` (background media playback), `workout` (workout session), `capture` (audio, video, or camera recording). Defaults to `general` when omitted on first configuration, and unknown non-empty names also fall back to `general`. It can be changed while hidden, or in the same call as `enable: false` | 5.2       |
| icon     | `string`           | N        | -            | Relative path in the app assets for a custom icon. Defaults to the app icon when omitted on first configuration; omitted on updates keeps the current icon, and an empty string restores the app icon. Automatically scaled by the system when displayed; a circular icon is recommended                                                                                                                                                                    | 5.2       |
| file     | `string\|null` | N        | -            | Page opened after tapping the status point. On first configuration, omitting it, passing `null`, or passing an empty string launches the app default home page; on updates, omitting it keeps the current page, while `null` or an empty string restores the default home page. When launching the page, `launch_mode=status_point` is appended to identify the launch scenario                                                                             | 5.2       |
| enable   | `boolean`          | N        | -            | Whether the status point is visible. Visibility is updated only when this field is explicitly provided; defaults to `true` when omitted on first configuration                                                                                                                                                                                                                                                                                              | 5.2       |
| status   | `string\|null` | N        | -            | Status text shown in the status center list, at most 63 UTF-8 bytes, with no control characters. Passing `null` or an empty string falls back to the system default text for `type`                                                                                                                                                                                                                                                                         | 5.2       |

### Result

| Type                 | Description                                                                                                                                                                                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `boolean` | `true` if the configuration was saved and, when the app service is already running, the status point was registered or updated. `false` for invalid parameters, no starting or running app service, illegal `type` switch while visible, or a system registration/update failure |

## Example

```js
import { setStatusPoint } from '@zos/app'

// Call from any module while an app service is starting or running.
setStatusPoint({ type: 'playback', file: 'page/index' })
setStatusPoint({ enable: false })
setStatusPoint({ enable: true })
setStatusPoint({ icon: 'images/status_point.png', status: 'Playing' })
```

---

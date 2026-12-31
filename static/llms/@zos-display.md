> **[Context]** Runtime: Device (`@zos/display`) | App Kind: Mini Program / Watchface | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: Import from `@zos/display`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/display

Display

## getAutoBrightness

### Import

```js
import { getAutoBrightness } from '@zos/display'
```

### Typings

- Description: Get whether screen auto-brightness is enabled
- Signature: `function getAutoBrightness(): getAutoBrightness.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get whether screen auto-brightness is enabled.

## Type

```ts
function getAutoBrightness(): Result
```

## Parameters

### Result

| Type                 | Description                                                                    |
| -------------------- | ------------------------------------------------------------------------------ |
| `boolean` | `true` - auto-brightness is set to on, `false` - auto-brightness is set to off |

## Example

```js
import { getAutoBrightness } from '@zos/display'

const result = getAutoBrightness()

if (result) {
  console.log('Auto brightness setting is turned on')
}
```

---

## getBrightness

### Import

```js
import { getBrightness } from '@zos/display'
```

### Typings

- Description: Get the screen brightness of the current device
- Signature: `function getBrightness(): getBrightness.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the screen brightness of the current device.

## Type

```ts
function getBrightness(): Result
```

## Parameters

### Result

| Type                | Description                            |
| ------------------- | -------------------------------------- |
| `number` | Screen brightness value, range 0 - 100 |

## Example

```js
import { getBrightness } from '@zos/display'

const result = getBrightness()
console.log(`current brightness ${result}`)
```

---

## getSettings

### Import

```js
import { getSettings } from '@zos/display'
```

### Typings

- Description: Get system display related information
- API_LEVEL: 3.0
- Signature: `function getSettings(): getSettings.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get system display related information.

## Type

```ts
function getSettings(): Result
```

## Parameters

### Result

| Property | Type                    | Description                      | API_LEVEL |
| -------- | ----------------------- | -------------------------------- | --------- |
| screen   | `ScreenObj`  | Screen Status                    | 3.0       |
| wrist    | `WristObj`   | Lift wrist to view info setting  | 3.0       |
| standby  | `StandbyObj` | Always-On Display (AOD) settings | 3.0       |

### ScreenObj

| Property | Type                | Description                              | API_LEVEL |
| -------- | ------------------- | ---------------------------------------- | --------- |
| status   | `number` | Current screen status, `1`: On, `2`: Off | 3.0       |
| duration | `number` | Screen light-up time, in seconds         | 3.0       |

### WristObj

| Property  | Type                | Required | DefaultValue | Description                                 | API_LEVEL |
| --------- | ------------------- | -------- | ------------ | ------------------------------------------- | --------- |
| speed     | `number` | Y        | -            | Response speed                              | 3.0       |
| model     | `number` | Y        | -            | Mode, see `model` for value                 | 3.0       |
| startTime | `number` | Y        | -            | Start time in minutes since 0:00 of the day | 3.0       |
| endTime   | `number` | Y        | -            | End time in minutes since 0:00 of the day   | 3.0       |

### StandbyObj

| Property  | Type                | Required | DefaultValue | Description                                                                 | API_LEVEL |
| --------- | ------------------- | -------- | ------------ | --------------------------------------------------------------------------- | --------- |
| style     | `number` | Y        | -            | AOD watchface style, `0`: system default, `1`: follow the current watchface | 3.0       |
| model     | `number` | Y        | -            | Mode, see `model` for value                                                 | 3.0       |
| startTime | `number` | Y        | -            | Start time in minutes since 0:00 of the day                                 | 3.0       |
| endTime   | `number` | Y        | -            | End time in minutes since 0:00 of the day                                   | 3.0       |

### mode

| Value | Type                | Description | API_LEVEL |
| ----- | ------------------- | ----------- | --------- |
| 0     | `number` | Off         | 3.0       |
| 1     | `number` | Scheduled   | 3.0       |
| 2     | `number` | All day     | 3.0       |
| 3     | `number` | Smart       | 3.0       |

## Example

```js
import { getSettings } from '@zos/display'

console.log(getSettings())
```

---

## pauseDropWristScreenOff

### Import

```js
import { pauseDropWristScreenOff } from '@zos/display'
```

### Typings

- Description: Pause wrist-drop screen-off behavior
- API_LEVEL: 2.1
- Signature: `function pauseDropWristScreenOff( option: pauseDropWristScreenOff.Option, ): pauseDropWristScreenOff.Result`

> Start from API_LEVEL `2.1` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Pause wrist-drop screen-off behavior.

## Type

```ts
function pauseDropWristScreenOff(option: Option): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue       | Description                                                                                                                         | API_LEVEL |
| -------- | ------------------- | -------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | --------- |
| duration | `number` | N        | `30000` | Duration in milliseconds. If `0` is passed, wrist-drop screen-off behavior remains paused until `resetDropWristScreenOff` is called | 2.1       |

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { pauseDropWristScreenOff } from '@zos/display'

pauseDropWristScreenOff({
  duration: 60000,
})
```

---

## pausePalmScreenOff

### Import

```js
import { pausePalmScreenOff } from '@zos/display'
```

### Typings

- Description: Pause palm-to-sleep screen-off behavior
- API_LEVEL: 2.1
- Signature: `function pausePalmScreenOff(option: pausePalmScreenOff.Option): pausePalmScreenOff.Result`

> Start from API_LEVEL `2.1` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Pause palm-to-sleep screen-off behavior.

## Type

```ts
function pausePalmScreenOff(option: Option): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue       | Description                                                                                                         | API_LEVEL |
| -------- | ------------------- | -------- | ------------------ | ------------------------------------------------------------------------------------------------------------------- | --------- |
| duration | `number` | N        | `30000` | Duration (milliseconds), if `0` is passed, the palm rest behavior is suspended until `resetPalmScreenOff` is called | 2.1       |

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { pausePalmScreenOff } from '@zos/display'

pausePalmScreenOff({
  duration: 60000,
})
```

---

## resetDropWristScreenOff

### Import

```js
import { pauseDropWristScreenOff, resetDropWristScreenOff } from '@zos/display'
```

### Typings

- Description: Resume wrist-drop screen-off behavior
- API_LEVEL: 2.1
- Signature: `function resetDropWristScreenOff(): resetDropWristScreenOff.Result`

> Start from API_LEVEL `2.1` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Resume wrist-drop screen-off behavior.

## Type

```ts
function resetDropWristScreenOff(): Result
```

## Parameters

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { pauseDropWristScreenOff, resetDropWristScreenOff } from '@zos/display'

pauseDropWristScreenOff({
  duration: 0,
})

setTimeout(() => {
  resetDropWristScreenOff()
}, 3000)
```

---

## resetPageBrightTime

### Import

```js
import { setPageBrightTime, resetPageBrightTime } from '@zos/display'
```

### Typings

- Description: Cancel the bright time set by `setPageBrightTime`
- Signature: `function resetPageBrightTime(): resetPageBrightTime.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Cancel the bright time set by `setPageBrightTime`.

## Type

```ts
function resetPageBrightTime(): Result
```

## Parameters

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { setPageBrightTime, resetPageBrightTime } from '@zos/display'

setPageBrightTime({
  brightTime: 60000,
})

const result = resetPageBrightTime()
```

---

## resetPalmScreenOff

### Import

```js
import { pausePalmScreenOff, resetPalmScreenOff } from '@zos/display'
```

### Typings

- Description: Resume palm-to-sleep screen-off behavior
- API_LEVEL: 2.1
- Signature: `function resetPalmScreenOff(): resetPalmScreenOff.Result`

> Start from API_LEVEL `2.1` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Resume palm-to-sleep screen-off behavior.

## Type

```ts
function resetPalmScreenOff(): Result
```

## Parameters

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { pausePalmScreenOff, resetPalmScreenOff } from '@zos/display'

pausePalmScreenOff({
  duration: 0,
})

setTimeout(() => {
  resetPalmScreenOff()
}, 3000)
```

---

## setAutoBrightness

### Import

```js
import { setAutoBrightness } from '@zos/display'
```

### Typings

- Description: Set whether to enable auto-brightness. When enabled, screen brightness is controlled by the ambient light sensor and `setBrightness` does not take effect
- Signature: `function setAutoBrightness(option: setAutoBrightness.Option): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Set whether to enable auto-brightness. When enabled, screen brightness is controlled by the ambient light sensor and `setBrightness` does not take effect.

## Type

```ts
function setAutoBrightness(option: Option): void
```

### Simplified calling method

```ts
function setAutoBrightness(autoBright: boolean): void
```

## Parameters

### Option

| Property   | Type                 | Required | DefaultValue | Description                       | API_LEVEL |
| ---------- | -------------------- | -------- | ------------ | --------------------------------- | --------- |
| autoBright | `boolean` | Y        | -            | Whether to enable auto-brightness | 2.0       |

## Example

```js
import { setAutoBrightness } from '@zos/display'

setAutoBrightness({
  autoBright: true,
})
```

---

## setBrightness

### Import

```js
import { setBrightness } from '@zos/display'
```

### Typings

- Description: Set the screen brightness of the current device. If the auto brightness setting is currently turned on, the brightness is automatically adjusted by the light sensor, calling `setBrightness` will not take effect at this time, you need to use `setAutoBrightness` to turn off the auto brightness and then set it again. Note: If you exit the current page, you need to consider whether you need to set the brightness back to the original brightness
- Signature: `function setBrightness(option: setBrightness.Option): setBrightness.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Set the screen brightness of the current device. If the auto brightness setting is currently turned on, the brightness is automatically adjusted by the light sensor, calling `setBrightness` will not take effect at this time, you need to use `setAutoBrightness` to turn off the auto brightness and then set it again. Note: If you exit the current page, you need to consider whether you need to set the brightness back to the original brightness.

## Type

```ts
function setBrightness(option: Option): Result
```

### Simplified calling method

```ts
function setBrightness(brightness: number): Result
```

## Parameters

### Option

| Property   | Type                | Required | DefaultValue | Description                            | API_LEVEL |
| ---------- | ------------------- | -------- | ------------ | -------------------------------------- | --------- |
| brightness | `number` | Y        | -            | Screen brightness value, range 0 - 100 | 2.0       |

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { setBrightness } from '@zos/display'

const result = setBrightness({
  brightness: 50,
})

if (result === 0) {
  console.log('setBrightness success')
}
```

---

## setPageBrightTime

### Import

```js
import { setPageBrightTime } from '@zos/display'
```

### Typings

- Description: Set the screen-on duration for the current page; this setting resets when the page is destroyed
- Signature: `function setPageBrightTime(option: setPageBrightTime.Option): setPageBrightTime.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Set the screen-on duration for the current page; this setting resets when the page is destroyed.

## Type

```ts
function setPageBrightTime(option: Option): Result
```

## Parameters

### Option

| Property   | Type                | Required | DefaultValue       | Description                                                   | API_LEVEL |
| ---------- | ------------------- | -------- | ------------------ | ------------------------------------------------------------- | --------- |
| brightTime | `number` | N        | `10000` | Screen-on duration in milliseconds, range [1000 - 2147483000] | 2.0       |

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { setPageBrightTime } from '@zos/display'

const result = setPageBrightTime({
  brightTime: 60000,
})

if (result === 0) {
  console.log('setPageBrightTime success')
}
```

---

## setScreenOff

### Import

```js
import { setScreenOff } from '@zos/display'
```

### Typings

- Description: Set the screen to rest
- Signature: `function setScreenOff(): setScreenOff.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Set the screen to rest.

## Type

```ts
function setScreenOff(): Result
```

## Parameters

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { setScreenOff } from '@zos/display'

const result = setScreenOff()

if (result === 0) {
  console.log('setScreenOff success')
}
```

---

## setWakeUpRelaunch

### Import

```js
import { setWakeUpRelaunch } from '@zos/display'
```

### Typings

- Description: By default, when the system turns off the screen on a Mini Program page, the system exits the Mini Program after 10s and returns to the watchface page when the watch wakes up again. If `relaunch` is set to `true`, the Mini Program reopens directly to the corresponding page when the watch wakes up again
- Signature: `function setWakeUpRelaunch(option: setWakeUpRelaunch.Option): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

By default, when the system turns off the screen on a Mini Program page, the system exits the Mini Program after 10s and returns to the watchface page when the watch wakes up again. If `relaunch` is set to `true`, the Mini Program reopens directly to the corresponding page when the watch wakes up again.

## Type

```ts
function setWakeUpRelaunch(option: Option): void
```

### Simplified calling method

```ts
function setWakeUpRelaunch(relaunch: boolean): void
```

## Parameters

### Option

| Type                              | Description                                                       |
| --------------------------------- | ----------------------------------------------------------------- |
| `Options\|boolean` | If `boolean`, specifies `relaunch`; otherwise an `Options` object |

### Options

| Property | Type                 | Required | DefaultValue | Description                                                                           | API_LEVEL |
| -------- | -------------------- | -------- | ------------ | ------------------------------------------------------------------------------------- | --------- |
| relaunch | `boolean` | Y        | -            | Whether to reopen the Mini Program when the watch wakes up after the screen turns off | 2.0       |

## Example

```js
import { setWakeUpRelaunch } from '@zos/display'

setWakeUpRelaunch({
  relaunch: true,
})
```

---

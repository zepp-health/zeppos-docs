> **[Context]** Runtime: Device (`@zos/device`) | App Kind: Mini Program / Watchface | Min API_LEVEL: 2.0 | Permission: data:os.device.info | Anti-Hallucination: Import from `@zos/device`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/device

Device

## Constants

| Constant | Description | API_LEVEL |
|----------|-------------|-----------|
| `SCREEN_SHAPE_SQUARE` | Square Screen | — |
| `SCREEN_SHAPE_ROUND` | Round Screen | — |

## getDataDiskInfo

### Import

```js
import { getDataDiskInfo } from '@zos/device'
```

### Typings

- Description: Gets the total, available, and used capacity of the data partition (`data://`) in bytes. This covers the whole data partition, not the current application's storage usage. Check `isSuccess` before reading the capacity fields
- API_LEVEL: 5.0
- Permission: `data:os.device.info`
- Signature: `function getDataDiskInfo(): getDataDiskInfo.Result`

> Start from API_LEVEL `5.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Gets the total, available, and used capacity of the data partition (`data://`) in bytes. This covers the whole data partition, not the current application's storage usage. Check `isSuccess` before reading the capacity fields.

> **ℹ️ Info**
>
> permission code: `data:os.device.info`

## Type

```ts
function getDataDiskInfo(): Result
```

## Parameters

### SuccessResult

| Property  | Type                | Description                                | API_LEVEL |
| --------- | ------------------- | ------------------------------------------ | --------- |
| isSuccess | `true`   | The query succeeded                        | 5.0       |
| total     | `number` | Total data partition capacity in bytes     | 5.0       |
| free      | `number` | Available data partition capacity in bytes | 5.0       |
| used      | `number` | Used data partition capacity in bytes      | 5.0       |

### FailResult

| Property  | Type               | Description                                        | API_LEVEL |
| --------- | ------------------ | -------------------------------------------------- | --------- |
| isSuccess | `false` | The query failed; capacity fields are not included | 5.0       |

### Result

| Type                                       | Description |
| ------------------------------------------ | ----------- |
| `SuccessResult\|FailResult` | undefined   |

## Example

```js
import { getDataDiskInfo } from '@zos/device'

const result = getDataDiskInfo()
if (result.isSuccess) {
  console.log(result.total, result.free, result.used)
}
```

---

## getDeviceInfo

### Import

```js
import { getDeviceInfo, SCREEN_SHAPE_SQUARE } from '@zos/device'
```

### Typings

- Description: Gets device information
- Permission: `data:os.device.info`
- Constants: `screenShape`
- Signature: `function getDeviceInfo(): getDeviceInfo.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Gets device information.

> **ℹ️ Info**
>
> permission code: `data:os.device.info`

## Type

```ts
function getDeviceInfo(): Result
```

## Parameters

### Result

| Property     | Type                | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | API_LEVEL |
| ------------ | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| width        | `number` | Device screen width                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 2.0       |
| height       | `number` | Device screen height                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 2.0       |
| screenShape  | `number` | Screen shape; see the screen shape constants                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 2.0       |
| deviceName   | `string` | Device name                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 2.0       |
| keyNumber    | `number` | Number of physical keys. `0` for keyless devices (such as bands); common watch values are `1`, `2`, `3`, `4`, and `5`                                                                                                                                                                                                                                                                                                                                                                                                                              | 2.0       |
| deviceSource | `number` | Device Plain Numeric Designators                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 2.0       |
| keyType      | `string` | Device physical button type formatted as `{mode}_{keyNumber}{hasCrown}`, where `mode` is `normal` (standard layout) or `sport` (sport / full-key navigation prefix: native four-key/five-key watches have no System Button Mode setting and report `sport_` out of the box; only supported two-key/three-key crown watches switch from `normal_` to `sport_` when System Button Mode is enabled), `keyNumber` is the key count, and `hasCrown` is `1` (with digital crown) or `0` (without), e.g., `normal_21`, `sport_21`, `sport_40`, `sport_51` | 2.0       |
| deviceColor  | `number` | Device color identification                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 2.0       |
| uuid         | `string` | Device unique identifier, 32 bytes in length                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 4.2       |

## Constants

### Screen shape

| Constant              | Description   | API_LEVEL |
| --------------------- | ------------- | --------- |
| `SCREEN_SHAPE_SQUARE` | Square Screen | 2.0       |
| `SCREEN_SHAPE_ROUND`  | Round Screen  | 2.0       |

## Example

```js
import { getDeviceInfo, SCREEN_SHAPE_SQUARE } from '@zos/device'

const { width, screenShape } = getDeviceInfo()
console.log(width)

if (screenShape === SCREEN_SHAPE_SQUARE) {
  console.log('Square Screen')
}
```

---

## getDiskInfo

### Import

```js
import { getDiskInfo } from '@zos/device'
```

### Typings

- Description: Gets device storage totals, available space, and usage by Mini Programs, watchfaces, music, and the system. Returns the result synchronously when called without arguments. Starting from API_LEVEL 3.0, pass a callback to query asynchronously; asynchronous queries are recommended
- Signature: `function getDiskInfo(): getDiskInfo.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Gets device storage totals, available space, and usage by Mini Programs, watchfaces, music, and the system. Returns the result synchronously when called without arguments. Starting from API_LEVEL 3.0, pass a callback to query asynchronously; asynchronous queries are recommended.

## Type

```ts
function getDiskInfo(): Result
function getDiskInfo(callback: Callback): void
```

## Parameters

### Result

| Property  | Type                | Description                              | API_LEVEL |
| --------- | ------------------- | ---------------------------------------- | --------- |
| total     | `number` | Total Space in bytes                     | 2.0       |
| free      | `number` | Available Space in bytes                 | 2.0       |
| app       | `number` | Space occupied by Mini Programs in bytes | 2.0       |
| watchface | `number` | Space occupied by watchfaces in bytes    | 2.0       |
| music     | `number` | Space occupied by musics in bytes        | 2.0       |
| system    | `number` | Space occupied by system in bytes        | 2.0       |

### Callback

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

| Type                                        | Description                                                                                     |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `(diskInfo: Result) => void` | Callback receiving device storage information when the query completes; capacities are in bytes |

## Example

```js
import { getDiskInfo } from '@zos/device'

// Synchronous query
const diskInfo = getDiskInfo()
console.log(diskInfo.total, diskInfo.free)

// Asynchronous query (API_LEVEL 3.0+)
getDiskInfo((diskInfo) => {
  console.log(diskInfo.total, diskInfo.free)
  console.log(diskInfo.app, diskInfo.watchface, diskInfo.music, diskInfo.system)
})
```

---

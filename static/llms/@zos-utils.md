> **[Context]** Runtime: Device (`@zos/utils`) | App Kind: Mini Program / Watchface | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: Import from `@zos/utils`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/utils

Utils

## Constants

| Constant | Description | API_LEVEL |
|----------|-------------|-----------|
| `log` | — | — |

## EventBus

### Import

```js
import { EventBus } from '@zos/utils'
```

### Typings

- Description: EventBus is a utility class that provides event publishing/subscribing, an implementation of the publish-subscribe pattern

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `on` | `on(eventName: string, listener: (...args: unknown[]) => void): void` | Adds the listener function to the end of the listeners array for the event named `eventName` | — | — |
| `off` | `off(eventName: string, listener: (...args: unknown[]) => void): void` | Removes the specified listener from the listener array for the event named `eventName` | — | — |
| `emit` | `emit(eventName: string, ...args: unknown[]): void` | Triggers the listener functions for the event named `eventName` | — | — |
| `once` | `once(eventName: string, listener: (...args: unknown[]) => void): void` | Adds a one-time listener function for the event named `eventName` | — | — |
| `clear` | `clear(): void` | Removes all registered event listeners | — | — |
| `count` | `count(eventName?: string): number` | Gets the number of registered event listeners corresponding to `eventName`. If `eventName` is not passed, get the number of registered `eventName` types | — | — |

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

EventBus is a utility class that provides event publishing/subscribing, an implementation of the publish-subscribe pattern.

## Methods

### on

Adds the listener function to the end of the listeners array for the event named `eventName`

```ts
on(eventName: string, listener: (...args: unknown[]) => void): void
```

### off

Removes the specified listener from the listener array for the event named `eventName`

```ts
off(eventName: string, listener: (...args: unknown[]) => void): void
```

### emit

Triggers the listener functions for the event named `eventName`

```ts
emit(eventName: string, ...args: unknown[]): void
```

### once

Adds a one-time listener function for the event named `eventName`

```ts
once(eventName: string, listener: (...args: unknown[]) => void): void
```

### clear

Removes all registered event listeners

```ts
clear(): void
```

### count

Gets the number of registered event listeners corresponding to `eventName`. If `eventName` is not passed, get the number of registered `eventName` types

```ts
count(eventName?: string): number
```

## Example

```js
import { EventBus } from '@zos/utils'

const eventBus = new EventBus()

eventBus.on('data', (data) => {
  console.log(data)
})

eventBus.emit('data', 'Hello Zepp OS!')
```

---

## assets

### Import

```js
import { assets } from '@zos/utils'
```

### Typings

- Description: Used to resolve resource file paths by prepending `basePath`, with optional RTL image path conversion for Mini Program RTL adaptation
- Signature: `function assets(basePath: assets.BasePath): assets.AssetsPathFunc`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Used to resolve resource file paths by prepending `basePath`, with optional RTL image path conversion for Mini Program RTL adaptation.

## Type

```ts
function assets(basePath: BasePath): AssetsPathFunc
```

## Parameters

### BasePath

| Type                | Description                                       |
| ------------------- | ------------------------------------------------- |
| `string` | The base path prepended to the resource file path |

### AssetsPathFunc

| Type                                                       | Description                    |
| ---------------------------------------------------------- | ------------------------------ |
| `(path: Path, isRtl?: IsRtl) => ResultPath` | Resource file path constructor |

### Path

| Type                | Description        |
| ------------------- | ------------------ |
| `string` | Resource file path |

### IsRtl

| Type                 | Description                               |
| -------------------- | ----------------------------------------- |
| `boolean` | Whether to construct an RTL resource path |

### ResultPath

| Type                | Description     |
| ------------------- | --------------- |
| `string` | Final file path |

## Example

```js
import { assets } from '@zos/utils'

const imagePath = 'zeppos-logo.png'
const assetsPathFunc = assets('img')

console.log(assetsPathFunc(imagePath)) // img/zeppos-logo.png
console.log(assetsPathFunc(imagePath, true)) // img/zeppos-logo@rtl.png
```

---

## bufferToString

### Import

```js
import { bufferToString } from '@zos/utils'
```

### Typings

- Description: Convert `ArrayBuffer` type to string type
- API_LEVEL: 4.0
- Signature: `function bufferToString(buffer: bufferToString.InputBuffer): bufferToString.Result`

> Start from API_LEVEL `4.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Convert `ArrayBuffer` type to string type.

## Type

```ts
function bufferToString(buffer: InputBuffer): Result
```

## Parameters

### InputBuffer

| Type                     | Description                       |
| ------------------------ | --------------------------------- |
| `ArrayBuffer` | The `ArrayBuffer` to be converted |

### Result

| Type                | Description          |
| ------------------- | -------------------- |
| `string` | The converted string |

## Example

```js
import { bufferToString } from '@zos/utils'

const str = bufferToString(buffer)
```

---

## bufferToValue

### Import

```js
import { valueToBuffer, bufferToValue } from '@zos/utils'
```

### Typings

- Description: Restores a JS value from an `ArrayBuffer` produced by `valueToBuffer`, using a stable, reliable, and efficient method built into the JS engine
- API_LEVEL: 5.0
- Signature: `function bufferToValue(buffer: bufferToValue.InputBuffer): bufferToValue.Result`

> Start from API_LEVEL `5.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Restores a JS value from an `ArrayBuffer` produced by `valueToBuffer`, using a stable, reliable, and efficient method built into the JS engine.

## Type

```ts
function bufferToValue(buffer: InputBuffer): Result
```

## Parameters

### InputBuffer

| Type                     | Description                       |
| ------------------------ | --------------------------------- |
| `ArrayBuffer` | The `ArrayBuffer` to be converted |

### Result

| Type                 | Description            |
| -------------------- | ---------------------- |
| `unknown` | The converted JS value |

## Example

```js
import { valueToBuffer, bufferToValue } from '@zos/utils'

const buffer = valueToBuffer({ enabled: true, count: 3 })
const value = bufferToValue(buffer)
console.log(value)
```

---

## cborDecode

### Import

```js
import { cborEncode, cborDecode } from '@zos/utils'
```

### Typings

- Description: Decodes a CBOR `ArrayBuffer` to a JS value
- API_LEVEL: 5.0
- Signature: `function cborDecode(buffer: cborDecode.InputBuffer): cborDecode.Result`

> Start from API_LEVEL `5.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Decodes a CBOR `ArrayBuffer` to a JS value.

## Type

```ts
function cborDecode(buffer: InputBuffer): Result
```

## Parameters

### InputBuffer

| Type                     | Description                      |
| ------------------------ | -------------------------------- |
| `ArrayBuffer` | The CBOR `ArrayBuffer` to decode |

### Result

| Type                 | Description          |
| -------------------- | -------------------- |
| `unknown` | The decoded JS value |

## Example

```js
import { cborEncode, cborDecode } from '@zos/utils'

const buffer = cborEncode({ enabled: true, count: 3 })
const value = cborDecode(buffer)
console.log(value)
```

---

## cborEncode

### Import

```js
import { cborEncode, cborDecode } from '@zos/utils'
```

### Typings

- Description: Encodes a JS value to a CBOR `ArrayBuffer` for data exchange that requires CBOR. For application-local persistence, prefer `valueToBuffer`, a stable, reliable, and efficient method built into the JS engine that requires no buffer size estimate
- API_LEVEL: 5.0
- Signature: `function cborEncode( value: cborEncode.InputValue, estimatedSize?: cborEncode.EstimatedSize, ): cborEncode.Result`

> Start from API_LEVEL `5.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Encodes a JS value to a CBOR `ArrayBuffer` for data exchange that requires CBOR. For application-local persistence, prefer `valueToBuffer`, a stable, reliable, and efficient method built into the JS engine that requires no buffer size estimate.

## Type

```ts
function cborEncode(value: InputValue, estimatedSize?: EstimatedSize): Result
```

## Parameters

### InputValue

| Type                 | Description            |
| -------------------- | ---------------------- |
| `unknown` | The JS value to encode |

### EstimatedSize

| Type                | Description                                                                                                                                                                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `number` | Estimated encoded binary size in bytes. Optional; the native default is 2 KB (2048 bytes), with a maximum of 32 KB (32768 bytes). The estimate should cover the encoded size without being excessively large; a poor estimate can affect performance |

### Result

| Type                     | Description                    |
| ------------------------ | ------------------------------ |
| `ArrayBuffer` | The CBOR-encoded `ArrayBuffer` |

## Example

```js
import { cborEncode, cborDecode } from '@zos/utils'

const value = { enabled: true, count: 3 }
const buffer = cborEncode(value, 2 * 1024)
console.log(cborDecode(buffer))
```

---

## log

### Import

```js
import { log } from '@zos/utils'
```

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

The `log` instance is used for log printing and has multiple levels of logging methods for easy filtering in the console.

## Methods

### getLogger

Returns a new `log` instance with the `name` tag, which is added when the print log method is executed to make it easier to distinguish

```ts
getLogger(name: string): log
```

### log

Print log level logs

```ts
log(...args: string[]): void
```

### warn

Print warn level logs

```ts
warn(...args: string[]): void
```

### debug

Print debug level logs

```ts
debug(...args: string[]): void
```

### error

Print error level logs

```ts
error(...args: string[]): void
```

### info

Print info level logs

```ts
info(...args: string[]): void
```

## Example

```js
import { log } from '@zos/utils'

const pageLogger = log.getLogger('page')

pageLogger.log('page created')
pageLogger.error('page error')
```

---

## px

### Import

```js
import { px } from '@zos/utils'
```

### Typings

- Description: Scales a pixel value proportionally based on the `designWidth` configured under `targets` in `app.json`. Do not wrap physical screen dimensions returned by `getDeviceInfo()` with `px()`. In API_LEVEL 4.0+ Flex layout (`layout` property), `px` units are also scaled by `designWidth`—use `unscaled(...)` or `tags: 'unscaled'` when unscaled physical pixels are required
- Signature: `function px(value: px.PxValue): px.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Scales a pixel value proportionally based on the `designWidth` configured under `targets` in `app.json`. Do not wrap physical screen dimensions returned by `getDeviceInfo()` with `px()`. In API_LEVEL 4.0+ Flex layout (`layout` property), `px` units are also scaled by `designWidth`—use `unscaled(...)` or `tags: 'unscaled'` when unscaled physical pixels are required.

## Type

```ts
function px(value: PxValue): Result
```

## Parameters

### PxValue

| Type                | Description                         |
| ------------------- | ----------------------------------- |
| `number` | Pixel values based on `designWidth` |

### Result

| Type                | Description                            |
| ------------------- | -------------------------------------- |
| `number` | Pixel values after scaling calculation |

## Example

```js
import { px } from '@zos/utils'

const width = px(480)
console.log(width)
```

---

## stringToBuffer

### Import

```js
import { stringToBuffer } from '@zos/utils'
```

### Typings

- Description: Convert string type to `ArrayBuffer` type
- API_LEVEL: 4.0
- Signature: `function stringToBuffer(str: stringToBuffer.InputString): stringToBuffer.Result`

> Start from API_LEVEL `4.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Convert string type to `ArrayBuffer` type.

## Type

```ts
function stringToBuffer(str: InputString): Result
```

## Parameters

### InputString

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | The string to be converted |

### Result

| Type                     | Description                 |
| ------------------------ | --------------------------- |
| `ArrayBuffer` | The converted `ArrayBuffer` |

## Example

```js
import { stringToBuffer } from '@zos/utils'

const buffer = stringToBuffer('Hello Zepp OS')
```

---

## valueToBuffer

### Import

```js
import { valueToBuffer, bufferToValue } from '@zos/utils'
```

### Typings

- Description: Serializes a JS value to an `ArrayBuffer` using a stable, reliable, and efficient method built into the JS engine. Recommended for application-local persistence; no buffer size estimate is needed
- API_LEVEL: 5.0
- Signature: `function valueToBuffer(value: valueToBuffer.InputValue): valueToBuffer.Result`

> Start from API_LEVEL `5.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Serializes a JS value to an `ArrayBuffer` using a stable, reliable, and efficient method built into the JS engine. Recommended for application-local persistence; no buffer size estimate is needed.

## Type

```ts
function valueToBuffer(value: InputValue): Result
```

## Parameters

### InputValue

| Type                 | Description                  |
| -------------------- | ---------------------------- |
| `unknown` | The JS value to be converted |

### Result

| Type                     | Description                 |
| ------------------------ | --------------------------- |
| `ArrayBuffer` | The converted `ArrayBuffer` |

## Example

```js
import { valueToBuffer, bufferToValue } from '@zos/utils'

const buffer = valueToBuffer({ enabled: true, count: 3 })
const restored = bufferToValue(buffer)
console.log(restored)
```

---

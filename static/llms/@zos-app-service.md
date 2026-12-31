> **[Context]** Runtime: Device (`@zos/app-service`) | App Kind: Mini Program | Min API_LEVEL: 3.0 | Permission: device:os.bg_service | Anti-Hallucination: Import from `@zos/app-service`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/app-service

App Service

## exit

### Import

```js
import { exit } from '@zos/app-service'
```

### Typings

- Description: Called in The App Service, it will exit the service and will not affect the foreground page
- API_LEVEL: 3.0
- Permission: `device:os.bg_service`
- Signature: `function exit(): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Called in The App Service, it will exit the service and will not affect the foreground page.

> **ℹ️ Info**
>
> permission code: `device:os.bg_service`

## Type

```ts
function exit(): void
```

## Example

```js
import { exit } from '@zos/app-service'

exit()
```

---

## getAllAppServices

### Import

```js
import { getAllAppServices } from '@zos/app-service'
```

### Typings

- Description: Get the list of running App services, used to query the service status
- API_LEVEL: 3.0
- Permission: `device:os.bg_service`
- Signature: `function getAllAppServices(): getAllAppServices.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the list of running App services, used to query the service status.

> **ℹ️ Info**
>
> permission code: `device:os.bg_service`

## Type

```ts
function getAllAppServices(): Result
```

## Parameters

### Result

| Type                               | Description                                    |
| ---------------------------------- | ---------------------------------------------- |
| `Array<string>` | Get the list of currently running App services |

## Example

```js
import { getAllAppServices } from '@zos/app-service'

const serviceList = getAllAppServices()
console.log(serviceList)
```

---

## start

### Import

```js
import { start } from '@zos/app-service'
```

### Typings

- Description: Start the specified App service, return the result through the callback function
- API_LEVEL: 3.0
- Permission: `device:os.bg_service`
- Signature: `function start(option: start.Option): start.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Start the specified App service, return the result through the callback function.

> **ℹ️ Info**
>
> permission code: `device:os.bg_service`

## Type

```ts
function start(option: Option): Result
```

## Parameters

### Option

| Property      | Type                                                      | Required | DefaultValue      | Description                                                                                                                                                                     | API_LEVEL |
| ------------- | --------------------------------------------------------- | -------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| file          | `string`                                       | Y        | -                 | The App Service js file must be the one configured in the module app-service in app.json                                                                                        | 3.0       |
| param         | `string`                                       | N        | -                 | Parameters passed in when the App Service JS file is loaded                                                                                                                     | 3.0       |
| complete_func | `(callbackOption: CallbackOption) => void` | Y        | -                 | Callback function triggered when the App Service finishes starting                                                                                                              | 3.0       |
| reload        | `boolean`                                      | N        | `true` | Whether to persist and automatically restart when system state changes (such as system restart, power-saving mode entry/exit, system language changes, or Mini Program updates) | 4.0       |

### CallbackOption

| Property | Type                 | Description                                                           | API_LEVEL |
| -------- | -------------------- | --------------------------------------------------------------------- | --------- |
| file     | `string`  | App service js file, same as `start` incoming parameters              | 3.0       |
| result   | `boolean` | App service start result, `true` means success, `false` means failure | 3.0       |

### Result

| Type                 | Description                                                                                                                                                       |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `boolean` | If the return value is `0`, it indicates that the device application service has been successfully started; for the meanings of other values, refer to ERROR_CODE |

### ERROR_CODE

| Value | Type                | Description                                         | API_LEVEL |
| ----- | ------------------- | --------------------------------------------------- | --------- |
| 0     | `number` | Success                                             | 3.0       |
| 1     | `number` | Parameter error                                     | 3.0       |
| 2     | `number` | Service Status Error                                | 3.0       |
| 3     | `number` | No Permission                                       | 3.0       |
| 4     | `number` | Out Of Memory                                       | 3.0       |
| 5     | `number` | Not Supported                                       | 3.0       |
| 6     | `number` | Prohibited                                          | 3.0       |
| 7     | `number` | The number of services has reached the system limit | 3.0       |
| 255   | `number` | Unknown Error                                       | 3.0       |

## Example

```js
import { start } from '@zos/app-service'

start({
  file: 'app-service/index',
  param: 'mode=sync',
  complete_func: (info) => {
    console.log('service started:', info.file, info.result)
  },
})
```

---

## stop

### Import

```js
import { stop } from '@zos/app-service'
```

### Typings

- Description: Stop the specified App Service asynchronously; the result is returned via the callback function
- API_LEVEL: 3.0
- Permission: `device:os.bg_service`
- Signature: `function stop(option: stop.Option): stop.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Stop the specified App Service asynchronously; the result is returned via the callback function.

> **ℹ️ Info**
>
> permission code: `device:os.bg_service`

## Type

```ts
function stop(option: Option): Result
```

## Parameters

### Option

| Property      | Type                                                      | Required | DefaultValue | Description                                                                          | API_LEVEL |
| ------------- | --------------------------------------------------------- | -------- | ------------ | ------------------------------------------------------------------------------------ | --------- |
| file          | `string`                                       | Y        | -            | The App Service js file must be the one configured in the service module in app.json | 3.0       |
| complete_func | `(callbackOption: CallbackOption) => void` | Y        | -            | Callback function triggered when the App Service finishes stopping                   | 3.0       |

### CallbackOption

| Property | Type                 | Description                                                          | API_LEVEL |
| -------- | -------------------- | -------------------------------------------------------------------- | --------- |
| file     | `string`  | App service js file, same as `stop` incoming parameters              | 3.0       |
| result   | `boolean` | App service stop result, `true` means success, `false` means failure | 3.0       |

### Result

| Type                 | Description                                              |
| -------------------- | -------------------------------------------------------- |
| `boolean` | If `0` is returned, the App Service stopped successfully |

## Example

```js
import { stop } from '@zos/app-service'

stop({
  file: 'app-service/index',
  complete_func: (info) => {
    console.log('service stopped:', info.file, info.result)
  },
})
```

---

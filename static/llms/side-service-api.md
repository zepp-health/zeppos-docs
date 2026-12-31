> **[Context]** Runtime: Companion Side Service (`app-side`) | App Kind: Mini Program | Min API_LEVEL: 2.0 (`fs`: 3.0+, `localTransferFile`: 5.0+) | Permission: None | Anti-Hallucination: Use injected globals (`fetch`, `messaging.peerSocket`, `settings.settingsStorage`, `fs`, `Logger`, `transferFile`, `localTransferFile`, `network.downloader`, `image.convert`); do NOT import `@zos/*` device modules.

# Side Service API Reference

## Download File

_Source: `docs/reference/side-service-api/download-file.mdx`_

The file download module is exposed under the Side Service global `network` object as `network.downloader` and downloads network files to a Side Service (no separate `network` API module needs to be imported).

## network.downloader module

### downloadFile

return `DownloadTask` object

### Types

```ts
(options: Options) => DownloadTask
```

### Parameters

### Options: object

| Property | Description                                                                                 | Required | Type     |
| -------- | ------------------------------------------------------------------------------------------- | -------- | -------- |
| url      | File URL                                                                                    | YES      | `string` |
| timeout  | timeout                                                                                     | YES      | `number` |
| headers  | Customizing the HTTP Request Header field                                                   | NO       | `object` |
| filePath | File download path, if not specified, defaults to the Side Service's `data://download` path | NO       | `string` |

### DownloadTask: object

#### cancel

Cancel the current download task

##### Types

```ts
() => void
```

##### Code Example

```js
const downloadTask = network.downloader.downloadFile({
  url: 'https://docs.zepp.com/zh-cn/img/logo.png',
  headers: { key: 121 },
  timeout: 60000
})

downloadTask.cancel()
```

#### onProgress

Specify the download progress callback function via the `onProgress` attribute to return the progress of the download task.

##### Types

```ts
(event: ProgressEvent) => void
```

**ProgressEvent**

| Property | Description                                          | Type     |
| -------- | ---------------------------------------------------- | -------- |
| progress | Progress in downloading the file, values `1` - `100` | `number` |
| total    | Total file size in bytes                             | `number` |
| loaded   | Size of downloaded file in bytes                     | `number` |

##### Code Example

```js
const downloadTask = network.downloader.downloadFile({
  url: 'https://docs.zepp.com/zh-cn/img/logo.png',
  headers: { key: 121 },
  timeout: 60000
})

downloadTask.onProgress = (ev) => {
  console.log(ev.progress)
  console.log(ev.total)
  console.log(ev.loaded)
}
```

#### onSuccess

Specify the download success callback function via the `onSuccess` attribute to return the progress of the download task.

##### Type

```ts
(event: SuccessEvent) => void
```

**SuccessEvent**

| Property     | Description                                                                                             | Type     |
| ------------ | ------------------------------------------------------------------------------------------------------- | -------- |
| filePath     | Returns `filePath` if `filePath` is passed in `downloadFile`, or `tempFilePath` if no path is specified | `string` |
| tempFilePath | Temporary file path for downloaded files                                                                | `string` |
| statusCode   | HTTP Status Code                                                                                        | `number` |

##### Code Example

```js
const downloadTask = network.downloader.downloadFile({
  url: 'https://docs.zepp.com/zh-cn/img/logo.png',
  headers: {},
  timeout: 60000,
  filePath: 'data://download/1.png'
})

downloadTask.onSuccess = (event) => {
  console.log(event.filePath) // data://download/1.png
  console.log(event.tempFilePath) // undefined
  console.log(event.statusCode) // 200
}

const downloadTask2 = network.downloader.downloadFile({
  url: 'https://docs.zepp.com/zh-cn/img/logo.png',
  headers: { key: 121 },
  timeout: 60000
})

downloadTask2.onSuccess = (event) => {
  console.log(event.filePath) // undefined
  console.log(event.tempFilePath) // data://download/logo.png
  console.log(event.statusCode) // 200
}
```

#### onFail

```ts
(event: FailEvent) => void
```

**FailEvent**

| Property | Description             | Type     |
| -------- | ----------------------- | -------- |
| code     | Error code              | `number` |
| message  | Detailed error contents | `string` |

##### Code Example

```js
const downloadTask = network.downloader.downloadFile({
  url: 'https://docs.zepp.com/zh-cn/img/logo.png',
  headers: {},
  timeout: 60000,
  filePath: 'data://download/1.png'
})

downloadTask.onFail = (event) => {
  console.log(event.code)
  console.log(event.message)
}
```

#### onComplete

This callback function is called regardless of the success of the download task.

```ts
() => void
```

##### Code Example

```js
const downloadTask = network.downloader.downloadFile({
  url: 'https://api.example.com/assets/pack.json',
  headers: {},
  timeout: 60000,
  filePath: 'data://download/pack.json',
})

downloadTask.onComplete = () => {
  console.log('download finished (success or failure)')
}
```

## Complete Example: Download & Forward via `TransferFile`

Validate `event.statusCode` before forwarding the downloaded file to the watch, and clean up listeners plus temporary files on completion.

```js
const outbox = transferFile.getOutbox()

function downloadAndSend(url, fileName) {
  const task = network.downloader.downloadFile({
    url,
    headers: {},
    timeout: 30000,
    filePath: `data://download/${fileName}`,
  })

  task.onSuccess = (event) => {
    if (event.statusCode < 200 || event.statusCode >= 300) {
      console.log('unexpected HTTP status:', event.statusCode)
      return
    }
    const localPath = event.filePath || event.tempFilePath
    const transferTask = outbox.enqueueFile(localPath, { name: fileName })

    const onChange = (ev) => {
      const state = ev.data.readyState
      if (state === 'transferred' || state === 'error' || state === 'canceled') {
        transferTask.off('change', onChange)
        if (state === 'transferred') {
          fs.removeFile(localPath).catch(() => {})
        }
      }
    }

    transferTask.on('change', onChange)
  }

  task.onFail = (event) => {
    console.log('download failed:', event.code, event.message)
  }
}
```

---

## Fetch API

_Source: `docs/reference/side-service-api/fetch.mdx`_

The Fetch API sends HTTP requests from the Side Service (`app-side`). For standard browser semantics, see [Fetch API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API).

Passing a URL string performs a `GET` request with default options. Unlike standard Web `fetch`, passing an options object puts `url`, `method`, `headers`, `body`, and `timeout` in a single object.

## Safe Request & Response Handling

Always validate `res.ok` (or `res.status`) and normalize `res.body` before reading fields:

```js
async function fetchJson(url, options = {}) {
  const res = await fetch({
    url,
    method: options.method || 'GET',
    headers: options.headers || {},
    body: options.body,
    timeout: options.timeout || 15000,
  })

  if (res.status < 200 || res.status >= 300) {
    throw new Error(`HTTP ${res.status}`)
  }
  if (res.status === 204 || res.body === undefined || res.body === null || res.body === '') {
    return null
  }
  return typeof res.body === 'string' ? JSON.parse(res.body) : res.body
}

// GET example
const profile = await fetchJson('https://api.example.com/v1/items')

// POST example (use exact 'Content-Type' casing for object bodies)
const created = await fetchJson('https://api.example.com/v1/items', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ text: 'Hello Zepp OS' }),
})
```

## Runtime Notes & Best Practices

> **Body type & empty responses**
>
> - `res.body` is a JSON `string` on some models and a parsed `object` on others (depending on response `Content-Type` and runtime version). Always normalize with `typeof res.body === 'string' ? JSON.parse(res.body) : res.body` instead of destructuring `res.body.data` directly.
> - Empty responses such as HTTP `204 No Content` or malformed JSON bodies can throw inside `JSON.parse`—guard empty bodies before parsing.

> **Status codes & header casing**
>
> - HTTP `4xx` and `5xx` responses **do not reject** the `fetch()` Promise; only transport errors and timeouts reject. Always check `res.ok` (or `200 <= res.status && res.status <= 299`) and handle `401` explicitly.
> - When passing a plain JS object as `body`, `Content-Type` matching is **case-sensitive** (`headers['Content-Type']`). Passing lowercase `'content-type': 'application/x-www-form-urlencoded'` can fall back to JSON encoding. Always serialize `body` explicitly and pass `'Content-Type'`.

> **`@zeppos/zml` timeout & BLE payload slimming**
>
> - Direct `fetch()` defaults to a `60000ms` timeout, whereas `@zeppos/zml`'s `httpRequest` helper overrides the default timeout to **`10000ms`** and forwards the raw response object over BLE. Pass an explicit `timeout` when needed.
> - BLE messages are split into ~3.5 KB payload chunks (`3518` bytes/chunk in `@zeppos/zml`). Filter and project API responses inside `app-side` (keep only the fields your watch UI renders and paginate lists) before replying to the Device App; use [`TransferFile`](https://docs.zepp.com/docs/reference/side-service-api/transfer-file/) or [`LocalTransferFile`](https://docs.zepp.com/docs/reference/side-service-api/local-transfer-file/) for large payloads.
> - Retry only idempotent transient failures (network errors, timeouts, `502`/`503`/`504`) with a small cap—never blindly retry `400`/`401`/`403`/`404`.

> **Sample**
>
> See [FetchAPI](https://docs.zepp.com/docs/samples/app/fetchAPI/) for a sample Mini Program using the Fetch API.

---

## File System

_Source: `docs/reference/side-service-api/fs.mdx`_

The global `fs` object is injected into the Side Service (`app-side`) runtime (no `import` is required). It provides asynchronous file and directory operations backed by the companion mobile filesystem.

> **⚠️ Caution**
>
> Side Service global `fs` is **separate** from the device-side [`@zos/fs`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/fs/openSync/) module. Do not import `@zos/fs` inside `app-side/`.

Supported path schemes include `data://` (default), `root://`, `app-side://`, `app-settings://`, `app-side-data://`, and `app-settings-data://`. Downloaded files from [`network.downloader`](https://docs.zepp.com/docs/reference/side-service-api/download-file/) default to `data://download/`.

All methods below are asynchronous and return a `Promise`. If the native layer returns an error, the returned `Promise` rejects with that error.

## Methods

### fs.readFile

Read a file from the Side Service app directory and decode the binary response into an `ArrayBuffer`.

#### Types

```ts
fs.readFile(filePath: string, options?: { encoding?: 'base64' | 'hex' | string }): Promise<ArrayBuffer>
```

#### Parameters

| Property         | Description                                                                   | Required | Type     |
| ---------------- | ----------------------------------------------------------------------------- | -------- | -------- |
| filePath         | Target file path within the Side Service storage                              | YES      | `string` |
| options          | Read options                                                                  | NO       | `object` |
| options.encoding | Transfer encoding used by the native bridge (`'base64'` default, or `'hex'`)  | NO       | `string` |

### fs.writeFile

Write an `ArrayBuffer` to a file in the Side Service app directory.

#### Types

```ts
fs.writeFile(filePath: string, data: ArrayBuffer, options?: Record<string, unknown>): Promise<Record<string, unknown>>
```

#### Parameters

| Property | Description                                           | Required | Type          |
| -------- | ----------------------------------------------------- | -------- | ------------- |
| filePath | Target file path within the Side Service storage      | YES      | `string`      |
| data     | Binary content to write                               | YES      | `ArrayBuffer` |
| options  | Optional extra parameters passed to the native bridge | NO       | `object`      |

Resolves to `{}` on success.

### fs.removeFile

Delete a file from the Side Service app directory.

#### Types

```text
fs.removeFile(filePath: string): Promise<{ code: number; message: string }>
```

Resolves to `{ code: 1, message: 'success' }` on success.

### fs.stat

Get metadata for a file or directory.

#### Types

```ts
fs.stat(filePath: string): Promise<FileStat>
```

### fs.copyFile

Copy a file from `srcPath` to `destPath`.

#### Types

```ts
fs.copyFile(srcPath: string, destPath: string): Promise<[]>
```

### fs.rename

Rename or move a file or directory from `oldPath` to `newPath`.

#### Types

```ts
fs.rename(oldPath: string, newPath: string): Promise<[]>
```

### fs.mkdir

Create a directory.

#### Types

```ts
fs.mkdir(path: string, options?: { recursive?: boolean }): Promise<[]>
```

`options.recursive` is forwarded as provided; the SDK does **not** enable recursive creation automatically.

### fs.rmdir

Remove a directory.

#### Types

```ts
fs.rmdir(path: string, options?: { recursive?: boolean }): Promise<[]>
```

`options.recursive` is forwarded as provided; the SDK does **not** enable recursive deletion automatically.

### fs.readdir

List directory entries.

#### Types

```ts
fs.readdir(path: string): Promise<Array<Dir | File>>
```

## Return Types

### FileStat

| Property    | Description                                  | Type      |
| ----------- | -------------------------------------------- | --------- |
| isDirectory | Whether the entry is a directory             | `boolean` |
| isFile      | Whether the entry is a regular file          | `boolean` |
| size        | File size in bytes                           | `number`  |
| createdAt   | Creation timestamp (Unix milliseconds)       | `number`  |
| updatedAt   | Last modified timestamp (Unix milliseconds)  | `number`  |

### Dir

| Property    | Description                                  | Type     |
| ----------- | -------------------------------------------- | -------- |
| name        | Directory name                               | `string` |
| isDirectory | Always `true`                                | `true`   |
| isFile      | Always `false`                               | `false`  |
| createdAt   | Creation timestamp (Unix milliseconds)       | `number` |
| updatedAt   | Last modified timestamp (Unix milliseconds)  | `number` |

### File

Extends `FileStat` with:

| Property    | Description                                  | Type     |
| ----------- | -------------------------------------------- | -------- |
| name        | File name                                    | `string` |
| isDirectory | Always `false`                               | `false`  |
| isFile      | Always `true`                                | `true`   |
| size        | File size in bytes                           | `number` |
| createdAt   | Creation timestamp (Unix milliseconds)       | `number` |
| updatedAt   | Last modified timestamp (Unix milliseconds)  | `number` |

`createdAt` and `updatedAt` are returned directly as Unix millisecond timestamps without unit conversion.

## Code Example

```js
AppSideService({
  async onInit() {
    try {
      await fs.mkdir('parent/child', { recursive: true })
      await fs.writeFile('parent/child/file.bin', new Uint8Array([0, 1, 255]).buffer)
      await fs.copyFile('parent/child/file.bin', 'parent/child/copy.bin')
      await fs.rename('parent/child/copy.bin', 'parent/child/renamed.bin')

      const entries = await fs.readdir('parent/child')
      const info = await fs.stat('parent/child/file.bin')
      const content = await fs.readFile('parent/child/file.bin', { encoding: 'hex' })
      Logger.info('fs ready', entries.length, info.size, content.byteLength)

      await fs.removeFile('parent/child/renamed.bin')
      await fs.removeFile('parent/child/file.bin')
      await fs.rmdir('parent/child', { recursive: true })
    } catch (err) {
      Logger.error('fs error', err)
    }
  },
})
```

---

## Framework interface

_Source: `docs/reference/side-service-api/global.mdx`_

## Basic functions

### console.log()

Console prints a log with any number of parameters.

```js
console.log('Hello Zepp OS')
```

---

## Image Convert

_Source: `docs/reference/side-service-api/image-convert.mdx`_

The "Device App" can not show png images due to the limitation of device. The image can be shown normally after converting by `image` module.

## image module

### convert

Converting png images to image formats supported by the "Device App".

### Types

```ts
(options: Options) => Promise<Result>
```

### Parameters

### Options: object

| Property       | Description                                                                                                                                                                                   | Required | Type     |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------- |
| filePath       | Path to the image that needs to be converted                                                                                                                                                  | YES      | `string` |
| targetFilePath | If not filled, the rule for the path of the converted image is `${filePath}_converted`. For example given the `filePath` value `data://1.png`, the converted path is `data://1.png_converted` | NO       | `string` |

### Result: object

| Property       | Description                  | Type           |
| -------------- | ---------------------------- | -------------- |
| filePath       | Original Image Path          | `string`       |
| targetFilePath | Converted Image Path         | `string`       |
| options        | Image Conversion Information | `ResultOption` |

### ResultOption: object

| Property | Description                  | Type     |
| -------- | ---------------------------- | -------- |
| size     | Converted file size in bytes | `number` |

## Code Example

```js
AppSideService({
  onInit() {
    image
      .convert({
        filePath: 'data://download/test.png',
      })
      .then((result) => {
        console.log(result.targetFilePath) // data://download/test.png_converted
      })
      .catch((err) => {
        console.log('image convert failed:', err)
      })

    image
      .convert({
        filePath: 'data://download/test.png',
        targetFilePath: 'data://download/converted_test.png',
      })
      .then((result) => {
        console.log(result.targetFilePath) // data://download/converted_test.png
      })
      .catch((err) => {
        console.log('image convert failed:', err)
      })
  },
})
```

> **Tip**
>
> After converting a downloaded PNG, send `result.targetFilePath` to the watch with [`TransferFile`](https://docs.zepp.com/docs/reference/side-service-api/transfer-file/) (or [`LocalTransferFile`](https://docs.zepp.com/docs/reference/side-service-api/local-transfer-file/) on `API_LEVEL 5.0+`).

---

## LocalTransferFile

_Source: `docs/reference/side-service-api/local-transfer-file.mdx`_

> Start from API_LEVEL `5.0`. Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

The `localTransferFile` global sends large files from the phone Side Service (`app-side`) to the Device App over high-bandwidth transport channels (paired with [`LocalTransferFile`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/LocalTransferFile/) in `@zos/ble`).

On the Side Service, `localTransferFile` is an injected global singleton instance provided by the runtime. Call `localTransferFile.getOutbox()` directly — do not import `@zos/*` or instantiate `new LocalTransferFile()` in `app-side`.

> **When to use `LocalTransferFile` vs `TransferFile`**
>
> - `LocalTransferFile` (`API_LEVEL 5.0+`) is **one-way: Side Service (`app-side`) → Device App only** (there is no `outbox` on the watch and no `inbox` on the Side Service). Use it for large files with selectable transport modes (`AUTO`, `BT`, `WIFI`, `FTP`, `HTTP`).
> - Use [`TransferFile`](https://docs.zepp.com/docs/reference/side-service-api/transfer-file/) (`API_LEVEL 3.0+`) whenever you need bidirectional transfers or support for `API_LEVEL 3.0–4.x` devices.

## Methods

### `getOutbox()`

Returns an `Outbox` object for creating and tracking outgoing file transfers.

```ts
() => LocalOutbox
```

### `isAvailable()`

Checks whether local high-bandwidth file transfer is currently available.

```ts
() => Promise<unknown>
```

### `connect(opts)`

Connects the transport channel before or during transfer.

```ts
(opts: { timeout?: number; mode?: number }) => Promise<unknown>
```

| Property | Type | Required | Description |
| --- | --- | --- | --- |
| timeout | `number` | NO | Connection timeout in milliseconds |
| mode | `number` | NO | Transport mode (`outbox.Mode.*`; defaults to `AUTO`) |

### `disconnect()`

Disconnects the active transport channel.

```ts
() => Promise<unknown>
```

### `getStatus()`

Queries the current transport connection status.

```ts
() => Promise<unknown>
```

### `transferFile(opts)` / `cancelTransferFile(taskId)` / `cancelAllTransferFile()` / `getTaskInfo(taskId)` / `getAllTasks()`

Low-level task helpers corresponding to `Outbox` operations. Prefer `outbox.enqueueFile(...)` and `fileObject.cancel()` for typical app flows.

## `Outbox` Object

### `Mode` Constants

| Constant | Value | Description |
| --- | --- | --- |
| `UNKNOWN` | `-1` | Unknown channel |
| `AUTO` | `0` | Automatic selection (default) |
| `BT` | `1` | Bluetooth channel |
| `WIFI` | `2` | Wi-Fi channel |
| `FTP` | `21` | FTP channel |
| `HTTP` | `22` | HTTP channel |

### `enqueueFile(fileName, params?, opts?)`

Enqueues a file to transfer to the watch and returns a `FileObject`.

```ts
(fileName: string, params?: Record<string, unknown>, opts?: { appId?: number; compress?: boolean }) => LocalFileObject
```

| Property | Type | Required | Description |
| --- | --- | --- | --- |
| fileName | `string` | YES | File path (for example `'data://download/asset.bin'`) |
| params | `object` | NO | Custom JSON metadata delivered to the watch `FileObject.params` |
| opts | `object` | NO | Optional transfer flags (`{ appId?: number, compress?: boolean }`) |

### `cancel(fileObject)` / `getTaskInfo(fileObject)` / `getAllTasks()` / `connect(opts)` / `disconnect()` / `getStatus()` / `isAvailable()`

Manage active outgoing tasks and transport connection state directly through the `Outbox` instance.

## `FileObject` Events & Caveats

- Task identifier is **`taskId`** (UUID `string`), distinct from `TransferFile`'s `sessionId`.
- `on('progress', (event) => ...)`: emits `{ type: 'fileTransferProgress', target: 'outbox', data: { progress }, timestamp }`.
- `on('change', (event) => ...)`: emits `{ type: 'readyStateChanged', target, data: { readyState }, timestamp }` where `readyState` is `'init'`, `'pending'`, `'transferring'`, `'transferred'`, `'error'`, or `'canceled'`. **`change` does not include `progress`**—read `event.data.progress` only inside `'progress'`.
- Delete temporary source files (for example via `fs.removeFile(...)`) after `'transferred'`, detach listeners in terminal states and `onDestroy()`, and debounce `outbox.disconnect()` (e.g., idle timer when no tasks remain) if sending back-to-back files.

> **Device-side `LocalTransferFile.Inbox` caveats (`5.0+`)**
>
> - **Attach listeners before `inbox.init(opts)`**: Offline completed transfers emit `'offline'` synchronously during `inbox.init(opts)`, so register `'offline'`, `'newfile'`, and `'file'` handlers *before* calling `init()`.
> - **Call `inbox.init(opts)` once on a singleton**: `inbox.stop()` is currently a no-op and calling `init()` multiple times re-registers listeners.
> - **No device-side `'progress'` callback**: The watch `Inbox` emits `'offline'`, `'newfile'`, `'file'`, `'error'`, and `'ready'` only.

## Full Example

```js
const outbox = localTransferFile.getOutbox()
let activeTask = null
let onProgress = null
let onChange = null
let disconnectTimer = null

function cleanupTask() {
  if (!activeTask) return
  if (onProgress) activeTask.off('progress', onProgress)
  if (onChange) activeTask.off('change', onChange)
  activeTask = null
  onProgress = null
  onChange = null
}

function scheduleDisconnect(delayMs = 15000) {
  if (disconnectTimer) clearTimeout(disconnectTimer)
  disconnectTimer = setTimeout(() => {
    disconnectTimer = null
    outbox.disconnect().catch(() => {})
  }, delayMs)
}

AppSideService({
  async onInit() {
    const available = await localTransferFile.isAvailable()
    if (!available) return

    const status = await outbox.getStatus()
    if (status !== 'connected' && status !== 'connecting') {
      await outbox.connect({ mode: outbox.Mode.AUTO, timeout: 30000 })
    }

    const filePath = 'data://download/pack.bin'
    onProgress = (event) => {
      console.log('local transfer progress', event.data.progress)
    }
    onChange = (event) => {
      const state = event.data.readyState
      if (state === 'transferred' || state === 'error' || state === 'canceled') {
        cleanupTask()
        if (state === 'transferred') {
          fs.removeFile(filePath).catch(() => {})
        }
        scheduleDisconnect()
      }
    }

    activeTask = outbox.enqueueFile(filePath, { kind: 'pack' })
    activeTask.on('progress', onProgress)
    activeTask.on('change', onChange)
  },
  onRun() {},
  onDestroy() {
    if (disconnectTimer) {
      clearTimeout(disconnectTimer)
      disconnectTimer = null
    }
    cleanupTask()
    outbox.disconnect().catch(() => {})
  },
})
```

---

## Logger

_Source: `docs/reference/side-service-api/logger.mdx`_

The global `Logger` object is injected into the Side Service (`app-side`) runtime (no `import` is required). It automatically tags log records with the current Side Service app scope (app name, `appId`, device ID, and launch ID) and applies built-in rate limiting.

## Methods

### Logger.log / debug / info / warn

Write structured diagnostic messages at the corresponding level.

#### Types

```ts
Logger.log(...args: unknown[]): void
Logger.debug(...args: unknown[]): void
Logger.info(...args: unknown[]): void
Logger.warn(...args: unknown[]): void
```

### Logger.error / fatal

Write error or fatal records. When an `Error` instance is passed as the first argument, its stack trace is formatted automatically.

#### Types

```ts
Logger.error(error: Error, message?: string, ...extras: unknown[]): void
Logger.error(message: string, ...extras: unknown[]): void
Logger.fatal(error: Error, message?: string, ...extras: unknown[]): void
Logger.fatal(message: string, ...extras: unknown[]): void
```

### Logger.getLogger

Create or retrieve a child logger bound to the same Side Service scope with a custom sub-module name.

#### Types

```ts
Logger.getLogger(key: string, opts?: { name?: string }): SideLogger
```

#### Parameters

| Property  | Description                          | Required | Type     |
| --------- | ------------------------------------ | -------- | -------- |
| key       | Child logger identifier              | YES      | `string` |
| opts      | Optional logger configuration        | NO       | `object` |
| opts.name | Display name override (defaults to `key`) | NO  | `string` |

## Code Example

```js
const syncLogger = Logger.getLogger('sync-service')

AppSideService({
  onInit() {
    Logger.info('side service initialized')
    syncLogger.debug('waiting for device message')
  },
  onError(error) {
    Logger.error(error, 'unhandled side service error')
  },
})
```

---

## Messaging API

_Source: `docs/reference/side-service-api/messaging.mdx`_

The Side Service (`app-side`) communicates with the Device App over BLE through `messaging.peerSocket`.

> Only binary buffers (`ArrayBuffer` / typed array) are supported at this layer; your app must frame and serialize payloads manually.

> **Recommended for `API_LEVEL 3.6+`**
>
> For new projects targeting `API_LEVEL 3.6+` (and most `3.0+` apps), prefer the official [`@zeppos/zml`](https://github.com/zepp-health/zml) package (`BaseApp` + `BasePage` + `BaseSideService`) instead of using `messaging.peerSocket` directly or copying legacy `MessageBuilder` / `device-polyfill` files. See [ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/), [FetchAPI](https://docs.zepp.com/docs/samples/app/fetchAPI/), and [Bluetooth Communication](https://docs.zepp.com/docs/guides/best-practice/bluetooth-communication/).

## addListener

Listen for incoming binary messages (and detach the listener inside `onDestroy()`).

### Code example

```js
function onMessage(payload) {
  let message
  try {
    message = JSON.parse(Buffer.from(payload).toString('utf-8'))
  } catch (err) {
    console.log('invalid payload', err)
    return
  }

  if (message.type === 'command' && message.name === 'GET_NOTE_LIST') {
    const rawNotes = settings.settingsStorage.getItem('notes') || '[]'
    const noteBuffer = Buffer.from(rawNotes, 'utf-8')
    messaging.peerSocket.send(noteBuffer.buffer)
  }
}

AppSideService({
  onInit() {
    messaging.peerSocket.addListener('message', onMessage)
  },
  onDestroy() {
    messaging.peerSocket.removeListener('message', onMessage)
  },
})
```

## send

After a connection is established, serialize non-empty data to an `ArrayBuffer` and send it to the Device App.

### Code example

```js
function sendNotesUpdate() {
  const rawNotes = settings.settingsStorage.getItem('notes') || '[]'
  const noteBuffer = Buffer.from(rawNotes, 'utf-8')
  messaging.peerSocket.send(noteBuffer.buffer)
}
```

---

## Settings Storage API

_Source: `docs/reference/side-service-api/settings-storage.mdx`_

The settingsStorage API can store data persistently in the Zepp App.

> **💡 Tip**
>
> Both the "Side Service" and the "Settings App" can access the data stored via `settingsStorage`.
>
> The event system of `settingsStorage` can be used to communicate between the two ends.
>
> For the communication method, please refer to the [Overall Architecture](https://docs.zepp.com/docs/guides/architecture/arc/)

## setItem

Storing key-value pairs.

### Type

```ts
(key: string, value: string) => void
```

## getItem

Get the stored value by key name.

### Type

```ts
(key: string) => result: string
```

### Code example

```js
settings.settingsStorage.setItem('key', 'Hello World')
const result = settings.settingsStorage.getItem('key')
```

## length: number

`settings.settingsStorage.length` returns the number of members in `settingsStorage`

## removeItem

Delete the value stored by the key name.

### Type

```ts
(key: string) => void
```

## clear

Delete all key-value pairs.

```ts
() => void
```

## toObject

Converts the content stored in `settingsStorage` to the form of an object.

### Type

```ts
() => Record<string, any>
```

### Code example

```js
const storageObj = settings.settingsStorage.toObject()

console.log(storageObj)
```

## addListener

> **⚠️ Caution**
>
> This API only needs to be used in the Side Service. The Settings App is "responsive" to data changes in `settingsStorage`, so there is no need to manually listen for data changes.

Listens for changes to storage, with the agreed event name `change`, and can be used in the Side Service to listen for changes to data in `settingsStorage` by the Settings App.

### Code example

Values stored in `settingsStorage` are strings (or `null` when missing). Guard `JSON.parse()` against empty values and detach listeners in `onDestroy()`.

```js
function parseJsonSetting(raw, fallback) {
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

let onStorageChange = null

AppSideService({
  onInit() {
    const initial = parseJsonSetting(settings.settingsStorage.getItem('zoneConfig'), {
      targetHr: 150,
    })
    console.log('initial zoneConfig', initial)

    onStorageChange = ({ key, newValue }) => {
      if (key === 'zoneConfig') {
        const next = parseJsonSetting(newValue, { targetHr: 150 })
        console.log('updated zoneConfig', next)
      }
    }

    settings.settingsStorage.addListener('change', onStorageChange)
  },
  onDestroy() {
    if (onStorageChange) {
      settings.settingsStorage.removeListener('change', onStorageChange)
      onStorageChange = null
    }
  },
})
```

> **Sample**
>
> See [ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/) for a sample combining `AppSettingsPage` and `Side Service`.

---

## TransferFile

_Source: `docs/reference/side-service-api/transfer-file.mdx`_

The `TransferFile` file transfer module transfers files between the "Side Service" (`app-side`) and the "Device App" of a Mini Program.

On the Side Service, `transferFile` is an injected global singleton instance provided by the runtime. Call `transferFile.getOutbox()` and `transferFile.getInbox()` directly—do not import `@zos/*` or instantiate `new TransferFile()` in `app-side`.

## getOutbox

Returns an `Outbox` object for sending files to the Device App.

### Types

```ts
() => Outbox
```

### Example

```js
const outbox = transferFile.getOutbox()
```

### `Outbox` Object

#### enqueueFile

##### Types

```ts
(fileName: string, params?: object, opts?: OutboxOptions) => FileObject
```

| Properties | Description | Required | Type |
| -------- | ------------------------ | -------- | -------- |
| fileName | File path (such as `'data://download/test.png'`) | YES | `string` |
| params | Parameters passed to Device App | NO | `object` |
| opts | Optional transfer options (`{ appId?: number, compress?: boolean }`) | NO | `object` |

For `FileObject` fields, see [`FileObject` Type definition](https://docs.zepp.com/docs/reference/device-app-api/newAPI/transfer-file/TransferFile/#fileobject). Note the Side Service `Outbox` differences:

- `sessionId` is a UUID `string` (distinct from the numeric `sessionId` on the Device App).
- The `'progress'` event on Side Service `Outbox` emits `{ type: 'fileTransferProgress', target: 'outbox', data: { progress }, timestamp }` where `event.data.progress` is a percentage number.
- The `'change'` event emits `{ type: 'readyStateChanged', target, data: { readyState }, timestamp }` and does **not** include `progress`—read progress only inside `'progress'`, never inside `'change'`.
- On the Device App, `Inbox` pushes the file on `'newfile'` before `filePath` is populated; read `file.filePath` only after `readyState === 'transferred'`.

##### Example

```js
const outbox = transferFile.getOutbox()
const fileObject = outbox.enqueueFile('data://download/test.png', { type: 'image', name: 'demo.png' })
```

#### cancel

Cancel an outgoing file transfer task.

##### Types

```ts
(fileObject: FileObject) => boolean
```

## getInbox

Returns an `Inbox` object for receiving files from the Device App.

### Types

```ts
() => Inbox
```

### Example

```js
const inbox = transferFile.getInbox()
```

### `Inbox` Object

#### getNextFile

##### Types

```ts
() => FileObject | undefined
```

For `FileObject` fields, see [`FileObject` type definition](https://docs.zepp.com/docs/reference/device-app-api/newAPI/transfer-file/TransferFile/#fileobject).

> **ℹ️ Info**
>
> On Side Service, `Inbox` emits `'file'` when an incoming file finishes transferring (there is no `'newfile'` event) and buffers at most **64** pending items (dropping the oldest item on overflow). If the Side Service is woken directly by an incoming file (`launchType === 'fileTransfer'`, i.e., `sideService.launchReasons.fileTransfer` is `true`), the initial file is queued **without** emitting `'file'`, so drain `inbox.getNextFile()` inside `onInit()` in addition to subscribing to `'file'`.

##### Code Example

```js
const inbox = transferFile.getInbox()

const onFile = () => {
  const fileObject = inbox.getNextFile()
  if (!fileObject) return
  console.log('received file', fileObject.fileName, fileObject.filePath, fileObject.params)
}

inbox.on('file', onFile)
```

#### on / off

Register or unregister Side Service inbox listeners (`'file'`).

##### Types

```ts
on(eventName: 'file', callback: (file?: FileObject) => void): void
off(eventName: 'file', callback?: (file?: FileObject) => void): void
```

## Full Example

### Send File to Device App

```js
const outbox = transferFile.getOutbox()
let sendTask = null
let onProgress = null
let onChange = null

function cleanupSendTask() {
  if (!sendTask) return
  if (onProgress) sendTask.off('progress', onProgress)
  if (onChange) sendTask.off('change', onChange)
  sendTask = null
  onProgress = null
  onChange = null
}

AppSideService({
  onInit() {
    onProgress = (event) => {
      console.log('transfer progress', event.data.progress)
    }

    onChange = (event) => {
      const state = event.data.readyState
      if (state === 'transferred') {
        console.log('transferred file success')
        cleanupSendTask()
      } else if (state === 'error' || state === 'canceled') {
        console.log('transfer stopped:', state)
        cleanupSendTask()
      }
    }

    sendTask = outbox.enqueueFile('data://download/pack.json', { type: 'pack', name: 'pack.json' })
    sendTask.on('progress', onProgress)
    sendTask.on('change', onChange)
  },
  onRun() {},
  onDestroy() {
    cleanupSendTask()
  },
})
```

### Receive File from Device App

```js
const inbox = transferFile.getInbox()
let onInboxFile = null

function handleIncomingFile(fileObject) {
  if (!fileObject) return
  console.log('received file', fileObject.fileName, fileObject.filePath, fileObject.params)
}

function drainInbox() {
  let queued = inbox.getNextFile()
  while (queued) {
    handleIncomingFile(queued)
    queued = inbox.getNextFile()
  }
}

AppSideService({
  onInit() {
    onInboxFile = () => {
      drainInbox()
    }
    inbox.on('file', onInboxFile)

    if (typeof sideService !== 'undefined' && sideService.launchReasons.fileTransfer) {
      drainInbox()
    }
  },
  onRun() {},
  onDestroy() {
    if (onInboxFile) {
      inbox.off('file', onInboxFile)
      onInboxFile = null
    }
  },
})
```

---

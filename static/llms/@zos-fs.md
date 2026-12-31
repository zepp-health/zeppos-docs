> **[Context]** Runtime: Device (`@zos/fs`) | App Kind: Mini Program / Watchface | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: Import from `@zos/fs`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/fs

File System

## Constants

| Constant | Description | API_LEVEL |
|----------|-------------|-----------|
| `O_RDONLY` | Flag indicating to open a file for read-only access | — |
| `O_WRONLY` | Flag indicating to open a file for write-only access | — |
| `O_RDWR` | Flag indicating to open a file for read-write access | — |
| `O_APPEND` | Flag indicating that data will be appended to the end of the file | — |
| `O_CREAT` | Flag indicating to create the file if it does not already exist | — |
| `O_EXCL` | Flag indicating that opening a file should fail if the `O_CREAT` flag is set and the file already exists | — |
| `O_TRUNC` | Flag indicating that if the file exists and the file is opened successfully for write access, its length shall be truncated to zero | — |

## closeSync

### Import

```js
import { openSync, closeSync, O_RDONLY } from '@zos/fs'
```

### Typings

- Description: Close the file handle synchronously. Always pair `openSync` / `openAssetsSync` with `closeSync` inside `try/finally` to avoid leaking descriptors
- Signature: `function closeSync(option: closeSync.Option): closeSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Close the file handle synchronously. Always pair `openSync` / `openAssetsSync` with `closeSync` inside `try/finally` to avoid leaking descriptors.

## Type

```ts
function closeSync(option: Option): Result
```

### Simplified calling method

```ts
function closeSync(fd: number): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue | Description                                                              | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | ------------------------------------------------------------------------ | --------- |
| fd       | `number` | Y        | -            | File handle, returned by the `openSync`, `openAssetsSync` and other APIs | 2.0       |

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { openSync, closeSync, O_RDONLY } from '@zos/fs'

const fd = openSync({
  path: 'test.txt',
  flag: O_RDONLY,
})
if (fd >= 0) {
  try {
    console.log('opened fd:', fd)
  } finally {
    const result = closeSync({ fd })
    if (result === 0) {
      console.log('file descriptor closed')
    }
  }
}
```

---

## mkdirSync

### Import

```js
import { mkdirSync } from '@zos/fs'
```

### Typings

- Description: Synchronously create a directory. Defaults to `/data`. Since API_LEVEL 5.2, `private://` and `protected://` logical path prefixes are supported
- Signature: `function mkdirSync(option: mkdirSync.Option): mkdirSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Synchronously create a directory. Defaults to `/data`. Since API_LEVEL 5.2, `private://` and `protected://` logical path prefixes are supported.

## Type

```ts
function mkdirSync(option: Option): Result
```

### Simplified calling method

```ts
function mkdirSync(path: string): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue | Description    | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | -------------- | --------- |
| path     | `string` | Y        | -            | Directory path | 2.0       |

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { mkdirSync } from '@zos/fs'

const result = mkdirSync({
  path: 'content',
})

if (result === 0) {
  console.log('mkdirSync success')
}
```

---

## openAssetsSync

### Import

```js
import { statAssetsSync, openAssetsSync, readSync, closeSync, O_RDONLY } from '@zos/fs'
```

### Typings

- Description: Open a bundled read-only file in the Mini Program `/assets` directory (`assets://`) synchronously and get the file handle. For writable files under `/data` (`data://`), use `openSync` and `statSync` instead
- Constants: `open`
- Signature: `function openAssetsSync(option: openAssetsSync.Option): openAssetsSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Open a bundled read-only file in the Mini Program `/assets` directory (`assets://`) synchronously and get the file handle. For writable files under `/data` (`data://`), use `openSync` and `statSync` instead.

## Type

```ts
function openAssetsSync(option: Option): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue          | Description                 | API_LEVEL |
| -------- | ------------------- | -------- | --------------------- | --------------------------- | --------- |
| path     | `string` | Y        | -                     | path                        | 2.0       |
| flag     | `number` | N        | `O_RDONLY` | See the file open constants | 2.0       |

### Result

| Type                | Description                 |
| ------------------- | --------------------------- |
| `number` | The numeric file descriptor |

## Constants

### file open constants

| Constant   | Description                                                                                                                         | API_LEVEL |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `O_RDONLY` | Flag indicating to open a file for read-only access                                                                                 | 2.0       |
| `O_WRONLY` | Flag indicating to open a file for write-only access                                                                                | 2.0       |
| `O_RDWR`   | Flag indicating to open a file for read-write access                                                                                | 2.0       |
| `O_APPEND` | Flag indicating that data will be appended to the end of the file                                                                   | 2.0       |
| `O_CREAT`  | Flag indicating to create the file if it does not already exist                                                                     | 2.0       |
| `O_EXCL`   | Flag indicating that opening a file should fail if the `O_CREAT` flag is set and the file already exists                            | 2.0       |
| `O_TRUNC`  | Flag indicating that if the file exists and the file is opened successfully for write access, its length shall be truncated to zero | 2.0       |

## Example

```js
import { statAssetsSync, openAssetsSync, readSync, closeSync, O_RDONLY } from '@zos/fs'

const path = 'config.json'
const stat = statAssetsSync({ path })
if (stat && stat.isFile) {
  const fd = openAssetsSync({ path, flag: O_RDONLY })
  if (fd >= 0) {
    try {
      const buffer = new ArrayBuffer(stat.size)
      const bytesRead = readSync({ fd, buffer })
      console.log('asset bytes read:', bytesRead)
    } finally {
      closeSync({ fd })
    }
  }
}
```

---

## openSync

### Import

```js
import { statSync, openSync, readSync, closeSync, O_RDONLY } from '@zos/fs'
```

### Typings

- Description: Open a Mini Program file synchronously and get the file handle. Defaults to `/data` (writable, matching `data://`); for bundled read-only files under `/assets` (`assets://`), use `openAssetsSync` and `statAssetsSync` instead. Since API_LEVEL 5.2, logical prefixes `private://` (app-private read/write; cross-`appId` access denied) and `protected://` (protected privacy files; metadata/directory operations only, JS content open/read/write denied) are supported; files are unencrypted and removed on app uninstall
- Constants: `open`
- Signature: `function openSync(option: openSync.Option): openSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Open a Mini Program file synchronously and get the file handle. Defaults to `/data` (writable, matching `data://`); for bundled read-only files under `/assets` (`assets://`), use `openAssetsSync` and `statAssetsSync` instead. Since API_LEVEL 5.2, logical prefixes `private://` (app-private read/write; cross-`appId` access denied) and `protected://` (protected privacy files; metadata/directory operations only, JS content open/read/write denied) are supported; files are unencrypted and removed on app uninstall.

## Type

```ts
function openSync(option: Option): Result
```

## Parameters

### Option

| Property | Type                 | Required | DefaultValue          | Description                 | API_LEVEL |
| -------- | -------------------- | -------- | --------------------- | --------------------------- | --------- |
| path     | `string`  | Y        | -                     | path                        | 2.0       |
| flag     | `number`  | N        | `O_RDONLY` | See the file open constants | 2.0       |
| options  | `Options` | N        | -                     | Other Options               | 3.0       |

### Options

| Property | Type                | Required | DefaultValue | Description                                                                                                   | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | ------------------------------------------------------------------------------------------------------------- | --------- |
| appId    | `number` | N        | -            | Mini Program ID, you can open the file in the `/data` directory of the Mini Program with the corresponding ID | 3.0       |

### Result

| Type                | Description                 |
| ------------------- | --------------------------- |
| `number` | The numeric file descriptor |

## Constants

### file open constants

| Constant   | Description                                                                                                                         | API_LEVEL |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `O_RDONLY` | Flag indicating to open a file for read-only access                                                                                 | 2.0       |
| `O_WRONLY` | Flag indicating to open a file for write-only access                                                                                | 2.0       |
| `O_RDWR`   | Flag indicating to open a file for read-write access                                                                                | 2.0       |
| `O_APPEND` | Flag indicating that data will be appended to the end of the file                                                                   | 2.0       |
| `O_CREAT`  | Flag indicating to create the file if it does not already exist                                                                     | 2.0       |
| `O_EXCL`   | Flag indicating that opening a file should fail if the `O_CREAT` flag is set and the file already exists                            | 2.0       |
| `O_TRUNC`  | Flag indicating that if the file exists and the file is opened successfully for write access, its length shall be truncated to zero | 2.0       |

## Example

```js
import { statSync, openSync, readSync, closeSync, O_RDONLY } from '@zos/fs'

const path = 'test.txt'
const stat = statSync({ path })
if (stat && stat.isFile) {
  const fd = openSync({ path, flag: O_RDONLY })
  if (fd >= 0) {
    try {
      const buffer = new ArrayBuffer(stat.size)
      const bytesRead = readSync({ fd, buffer })
      console.log('bytes read:', bytesRead)
    } finally {
      closeSync({ fd })
    }
  }
}
```

---

## readFileSync

### Import

```js
import { readFileSync } from '@zos/fs'
```

### Typings

- Description: Return the entire contents of the specified file in the `/data` directory of the Mini Program. Returns `undefined` if the file cannot be read (for bundled `/assets` files, use `openAssetsSync` with `readSync` instead)
- Signature: `function readFileSync(option: readFileSync.Option): readFileSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Return the entire contents of the specified file in the `/data` directory of the Mini Program. Returns `undefined` if the file cannot be read (for bundled `/assets` files, use `openAssetsSync` with `readSync` instead).

## Type

```ts
function readFileSync(option: Option): Result
```

## Parameters

### Option

| Property | Type                 | Required | DefaultValue | Description   | API_LEVEL |
| -------- | -------------------- | -------- | ------------ | ------------- | --------- |
| path     | `string`  | Y        | -            | path          | 2.0       |
| options  | `Options` | N        | -            | Other Options | 2.0       |

### Options

| Property | Type                | Required | DefaultValue | Description                                                                   | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | ----------------------------------------------------------------------------- | --------- |
| encoding | `string` | N        | -            | When the encoding method is specified, the API returns `string` as the result | 2.0       |

### Result

| Type                                                | Description                                                          |
| --------------------------------------------------- | -------------------------------------------------------------------- |
| `ArrayBuffer\|string\|undefined` | File content. If `undefined` is returned, the file failed to be read |

## Example

```js
import { readFileSync } from '@zos/fs'

const contentBuffer = readFileSync({
  path: 'test.txt',
})
if (contentBuffer instanceof ArrayBuffer) {
  console.log('buffer size:', contentBuffer.byteLength)
}

const contentString = readFileSync({
  path: 'content.txt',
  options: {
    encoding: 'utf8',
  },
})
if (typeof contentString === 'string') {
  console.log('content:', contentString)
}
```

---

## readSync

### Import

```js
import { statSync, openSync, readSync, closeSync, O_RDONLY } from '@zos/fs'
```

### Typings

- Description: Synchronously read content from the file specified by the file handle into the given `ArrayBuffer`
- Signature: `function readSync(option: readSync.Option): readSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Synchronously read content from the file specified by the file handle into the given `ArrayBuffer`.

## Type

```ts
function readSync(option: Option): Result
```

## Parameters

### Option

| Property | Type                     | Required | DefaultValue | Description                                                              | API_LEVEL |
| -------- | ------------------------ | -------- | ------------ | ------------------------------------------------------------------------ | --------- |
| fd       | `number`      | Y        | -            | File handle, returned by the `openSync`, `openAssetsSync` and other APIs | 2.0       |
| buffer   | `ArrayBuffer` | Y        | -            | The ArrayBuffer that the data will be written to                         | 2.0       |
| options  | `Options`     | N        | -            | Other Options                                                            | 2.0       |

### Options

| Property | Type                          | Required | DefaultValue                   | Description                                                                                                                                                                           | API_LEVEL |
| -------- | ----------------------------- | -------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| offset   | `number`           | N        | `0`                 | The position in buffer to write the data to                                                                                                                                           | 2.0       |
| length   | `number`           | N        | `buffer.byteLength` | The number of bytes to read, the default is the number of bytes passed into the buffer                                                                                                | 2.0       |
| position | `number\|null` | N        | `null`              | Specifies the position from which to start reading from the file. If `position` is `null`, the data will be read from the current file position and the file position will be updated | 2.0       |

### Result

| Type                | Description              |
| ------------------- | ------------------------ |
| `number` | The number of bytes read |

## Example

```js
import { statSync, openSync, readSync, closeSync, O_RDONLY } from '@zos/fs'

const path = 'test.txt'
const stat = statSync({ path })
if (stat && stat.isFile) {
  const fd = openSync({ path, flag: O_RDONLY })
  if (fd >= 0) {
    try {
      const buffer = new ArrayBuffer(stat.size)
      const bytesRead = readSync({ fd, buffer })
      console.log('bytes read:', bytesRead)
    } finally {
      closeSync({ fd })
    }
  }
}
```

---

## readdirSync

### Import

```js
import { readdirSync } from '@zos/fs'
```

### Typings

- Description: Read directory entries synchronously. Defaults to `/data`. Since API_LEVEL 5.2, `private://` and `protected://` logical path prefixes are supported
- Signature: `function readdirSync(option: readdirSync.Option): readdirSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Read directory entries synchronously. Defaults to `/data`. Since API_LEVEL 5.2, `private://` and `protected://` logical path prefixes are supported.

## Type

```ts
function readdirSync(option: Option): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue | Description    | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | -------------- | --------- |
| path     | `string` | Y        | -            | Directory path | 2.0       |

### Result

| Type                                              | Description                                                                                           |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `Array<string>\|undefined` | If `undefined` is returned, the directory does not exist, otherwise an array of filenames is returned |

## Example

```js
import { readdirSync } from '@zos/fs'

const entries = readdirSync({
  path: 'content',
})
if (Array.isArray(entries)) {
  console.log('entries:', entries)
}
```

---

## renameSync

### Import

```js
import { renameSync } from '@zos/fs'
```

### Typings

- Description: Rename a Mini Program file or directory from `oldPath` to `newPath`. Defaults to `/data`. Since API_LEVEL 5.2, `private://` and `protected://` logical path prefixes are supported (cross-scheme rename is forbidden)
- Signature: `function renameSync(option: renameSync.Option): renameSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Rename a Mini Program file or directory from `oldPath` to `newPath`. Defaults to `/data`. Since API_LEVEL 5.2, `private://` and `protected://` logical path prefixes are supported (cross-scheme rename is forbidden).

## Type

```ts
function renameSync(option: Option): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue | Description | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | ----------- | --------- |
| oldPath  | `string` | Y        | -            | Old path    | 2.0       |
| newPath  | `string` | Y        | -            | New path    | 2.0       |

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { renameSync } from '@zos/fs'

const result = renameSync({
  oldPath: 'test.txt',
  newPath: 'new_test.txt',
})

if (result === 0) {
  console.log('renameSync success')
}
```

---

## rmSync

### Import

```js
import { rmSync } from '@zos/fs'
```

### Typings

- Description: Synchronously delete a Mini Program file or directory. Defaults to `/data`. Since API_LEVEL 5.2, `private://` and `protected://` logical path prefixes are supported
- Signature: `function rmSync(option: rmSync.Option): rmSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Synchronously delete a Mini Program file or directory. Defaults to `/data`. Since API_LEVEL 5.2, `private://` and `protected://` logical path prefixes are supported.

## Type

```ts
function rmSync(option: Option): Result
```

### Simplified calling method

```ts
function rmSync(path: string): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue | Description | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | ----------- | --------- |
| path     | `string` | Y        | -            | path        | 2.0       |

### Result

| Type                | Description                              |
| ------------------- | ---------------------------------------- |
| `number` | If `0` is returned, success is indicated |

## Example

```js
import { rmSync } from '@zos/fs'

const result = rmSync({
  path: 'test.txt',
})

if (result === 0) {
  console.log('rmSync success')
}
```

---

## statAssetsSync

### Import

```js
import { statAssetsSync } from '@zos/fs'
```

### Typings

- Description: Synchronously get information about a bundled read-only file in the Mini Program `/assets` directory. For writable files under `/data`, use `statSync` instead
- Signature: `function statAssetsSync(option: statAssetsSync.Option): statAssetsSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Synchronously get information about a bundled read-only file in the Mini Program `/assets` directory. For writable files under `/data`, use `statSync` instead.

## Type

```ts
function statAssetsSync(option: Option): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue | Description | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | ----------- | --------- |
| path     | `string` | Y        | -            | path        | 2.0       |

### Result

| Type                               | Description                                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `FSStat\|undefined` | If `undefined` is returned, the target file does not exist, otherwise the file information object is returned |

### FSStat

| Property | Type                 | Description                                 | API_LEVEL |
| -------- | -------------------- | ------------------------------------------- | --------- |
| size     | `number`  | The size of the file in bytes               | 2.0       |
| mtimeMs  | `number`  | Last modification timestamp in milliseconds | 2.0       |
| isDir    | `boolean` | Whether the entry is a directory            | 2.0       |
| isFile   | `boolean` | Whether the entry is a regular file         | 2.0       |

## Example

```js
import { statAssetsSync } from '@zos/fs'

const result = statAssetsSync({
  path: 'config.json',
})

if (result) {
  console.log(result.size, result.isFile)
}
```

---

## statSync

### Import

```js
import { statSync } from '@zos/fs'
```

### Typings

- Description: Get information about a Mini Program file or directory synchronously. Defaults to `/data` (writable, matching `data://`); for bundled read-only assets under `/assets`, use `statAssetsSync` instead. Since API_LEVEL 5.2, logical prefixes `private://` and `protected://` are supported (files are unencrypted and removed on app uninstall)
- Signature: `function statSync(option: statSync.Option): statSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get information about a Mini Program file or directory synchronously. Defaults to `/data` (writable, matching `data://`); for bundled read-only assets under `/assets`, use `statAssetsSync` instead. Since API_LEVEL 5.2, logical prefixes `private://` and `protected://` are supported (files are unencrypted and removed on app uninstall).

## Type

```ts
function statSync(option: Option): Result
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue | Description | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | ----------- | --------- |
| path     | `string` | Y        | -            | path        | 2.0       |

### Result

| Type                               | Description                                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `FSStat\|undefined` | If `undefined` is returned, the target file does not exist, otherwise the file information object is returned |

### FSStat

| Property | Type                 | Description                                 | API_LEVEL |
| -------- | -------------------- | ------------------------------------------- | --------- |
| size     | `number`  | The size of the file in bytes               | 2.0       |
| mtimeMs  | `number`  | Last modification timestamp in milliseconds | 2.0       |
| isDir    | `boolean` | Whether the entry is a directory            | 2.0       |
| isFile   | `boolean` | Whether the entry is a regular file         | 2.0       |

## Example

```js
import { statSync } from '@zos/fs'

const result = statSync({
  path: 'test.txt',
})

if (result) {
  const { size, mtimeMs, isDir, isFile } = result
  console.log(size, mtimeMs, isDir, isFile)
}
```

---

## writeFileSync

### Import

```js
import { writeFileSync } from '@zos/fs'
```

### Typings

- Description: Synchronously write data to a file in the `/data` directory of the Mini Program, replacing the file if it already exists or creating it otherwise. Caveats: (1) if you pass a numeric `fd` for `path`, `writeFileSync` closes that `fd` unconditionally after writing (validate `fd >= 0` first, or use `openSync` / `writeSync` / `closeSync` when you need explicit descriptor control); (2) if you pass a `DataView` or typed-array view (such as `subarray()`), the runtime writes the underlying `data.buffer` ignoring `byteOffset` and `byteLength`, so pass a standalone `ArrayBuffer` (or `view.slice().buffer`)
- Signature: `function writeFileSync(option: writeFileSync.Option): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Synchronously write data to a file in the `/data` directory of the Mini Program, replacing the file if it already exists or creating it otherwise. Caveats: (1) if you pass a numeric `fd` for `path`, `writeFileSync` closes that `fd` unconditionally after writing (validate `fd >= 0` first, or use `openSync` / `writeSync` / `closeSync` when you need explicit descriptor control); (2) if you pass a `DataView` or typed-array view (such as `subarray()`), the runtime writes the underlying `data.buffer` ignoring `byteOffset` and `byteLength`, so pass a standalone `ArrayBuffer` (or `view.slice().buffer`).

## Type

```ts
function writeFileSync(option: Option): void
```

## Parameters

### Option

| Property | Type                                               | Required | DefaultValue | Description                           | API_LEVEL |
| -------- | -------------------------------------------------- | -------- | ------------ | ------------------------------------- | --------- |
| path     | `string\|number`                    | Y        | -            | File path or file descriptor          | 2.0       |
| data     | `ArrayBuffer\|string\|DataView` | Y        | -            | Data to be written to the target file | 2.0       |
| options  | `Options`                               | N        | -            | Other Options                         | 2.0       |

### Options

| Property | Type                | Required | DefaultValue      | Description                                                               | API_LEVEL |
| -------- | ------------------- | -------- | ----------------- | ------------------------------------------------------------------------- | --------- |
| encoding | `string` | N        | `utf8` | If the `data` format is `string`, you need to specify the encoding method | 2.0       |

## Example

```js
import { writeFileSync } from '@zos/fs'

// Pass a standalone ArrayBuffer (slice views first to preserve offset/length)
const full = new Uint8Array([0, 1, 2, 3, 4, 5])
const sliceBuffer = full.slice(1, 5).buffer
writeFileSync({
  path: 'data.bin',
  data: sliceBuffer,
})

writeFileSync({
  path: 'content.txt',
  data: 'hello world',
  options: {
    encoding: 'utf8',
  },
})
```

---

## writeSync

### Import

```js
import { openSync, writeSync, closeSync, O_RDWR, O_CREAT, O_TRUNC } from '@zos/fs'
```

### Typings

- Description: Synchronously write an `ArrayBuffer` to the file specified by `fd`
- Signature: `function writeSync(option: writeSync.Option): writeSync.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Synchronously write an `ArrayBuffer` to the file specified by `fd`.

## Type

```ts
function writeSync(option: Option): Result
```

## Parameters

### Option

| Property | Type                     | Required | DefaultValue | Description                                                              | API_LEVEL |
| -------- | ------------------------ | -------- | ------------ | ------------------------------------------------------------------------ | --------- |
| fd       | `number`      | Y        | -            | File handle, returned by the `openSync`, `openAssetsSync` and other APIs | 2.0       |
| buffer   | `ArrayBuffer` | Y        | -            | The buffer that the data will be written to                              | 2.0       |
| options  | `Options`     | N        | -            | Other Options                                                            | 2.0       |

### Options

| Property | Type                          | Required | DefaultValue                   | Description                                                                                                                                                                        | API_LEVEL |
| -------- | ----------------------------- | -------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| offset   | `number`           | N        | `0`                 | Based on first address offset in ArrayBuffer to write the data                                                                                                                     | 2.0       |
| length   | `number`           | N        | `buffer.byteLength` | The number of bytes to write, the default is the length of the incoming buffer                                                                                                     | 2.0       |
| position | `number\|null` | N        | `null`              | Specifies the offset from the beginning of the file where writing starts. If `position` is `null`, data is written from the current file position and the file position is updated | 2.0       |

### Result

| Type                | Description                 |
| ------------------- | --------------------------- |
| `number` | The number of bytes written |

## Example

```js
import { openSync, writeSync, closeSync, O_RDWR, O_CREAT, O_TRUNC } from '@zos/fs'

const fd = openSync({
  path: 'test.txt',
  flag: O_RDWR | O_CREAT | O_TRUNC,
})
if (fd >= 0) {
  try {
    const data = new Uint8Array([1, 2, 3, 4])
    const bytesWritten = writeSync({ fd, buffer: data.buffer })
    console.log('bytes written:', bytesWritten)
  } finally {
    closeSync({ fd })
  }
}
```

---

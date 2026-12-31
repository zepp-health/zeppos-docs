> **[Context]** Runtime: Device (`@zos/share-storage`) | App Kind: Mini Program | Min API_LEVEL: 3.0 | Permission: None | Anti-Hallucination: Import from `@zos/share-storage`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/share-storage

Shared Storage

## FileSystem

### Import

```js
import { writeFileSync } from '@zos/fs'
```

### Typings

- Description: Read-only file system across applications. Application B uses application A's appId to inspect, open and read a known file path from application A; this class does not provide write operations
- API_LEVEL: 3.0

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `openSync` | `openSync(options: { path: string }): number` | Open a file in read-only mode | — | — |
| `closeSync` | `closeSync(fd: number): number` | Close a file descriptor | — | — |
| `readSync` | `readSync(options: { fd: number buffer: ArrayBuffer options?: { offset?: number; length?: number; position?: number } }): number` | Read file content into a buffer | — | — |
| `readFileSync` | `readFileSync(options: { path: string; options?: { encoding?: string } }): string | ArrayBuffer` | Read an entire file. Returns a string when encoding is specified, otherwise an ArrayBuffer. | — | — |

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Read-only file system across applications. Application B uses application A's appId to inspect, open and read a known file path from application A; this class does not provide write operations.

## Constructor

Create a read-only file system instance for the target application.

```ts
constructor(appId: number)
```

## Methods

### openSync

Open a file in read-only mode

```ts
openSync(options: { path: string }): number
```

### closeSync

Close a file descriptor

```ts
closeSync(fd: number): number
```

### statSync

Get file information, or undefined when the file does not exist

```ts
statSync(options: {
      path: string
    }): { size: number; mtimeMs: number; isDir: boolean; isFile: boolean } | undefined
```

### readSync

Read file content into a buffer

```ts
readSync(options: {
      fd: number
      buffer: ArrayBuffer
      options?: { offset?: number; length?: number; position?: number }
    }): number
```

### readFileSync

Read an entire file. Returns a string when encoding is specified, otherwise an ArrayBuffer.

```ts
readFileSync(options: { path: string; options?: { encoding?: string } }): string | ArrayBuffer
```

## Example

```js
// Application A (data provider)
import { writeFileSync } from '@zos/fs'

const filePath = 'shared.json'
writeFileSync({
  path: filePath,
  data: JSON.stringify({ theme: 'dark' }),
  options: { encoding: 'utf8' },
})
```

```js
// Application B (data consumer): use application A's appId
import { FileSystem } from '@zos/share-storage'

const filePath = 'shared.json'
const fs = new FileSystem(100001)
const stat = fs.statSync({ path: filePath })

if (stat && stat.isFile) {
  const fd = fs.openSync({ path: filePath })
  if (fd >= 0) {
    try {
      const buffer = new ArrayBuffer(stat.size)
      fs.readSync({ fd, buffer })
      console.log('bytes read:', buffer.byteLength)
    } finally {
      fs.closeSync(fd)
    }
  }
}

const content = fs.readFileSync({
  path: filePath,
  options: { encoding: 'utf8' },
})
console.log(content)
```

---

## LocalStorage

### Import

```js
import { ShareLocalStorage } from '@zos/storage'
```

### Typings

- Description: Read-only JSON key-value storage across applications. Application A publishes data with `ShareLocalStorage` from `@zos/storage`, and application B reads it with application A's appId. When using a custom storagePath, both applications must use the same path
- API_LEVEL: 3.0

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `getItem` | `getItem(key: string, defaultValue?: T): T | undefined` | Get a value, or return the default value when not found | — | — |
| `isExisted` | `isExisted(): boolean` | Check whether the target shared storage file exists | — | — |

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Read-only JSON key-value storage across applications. Application A publishes data with `ShareLocalStorage` from `@zos/storage`, and application B reads it with application A's appId. When using a custom storagePath, both applications must use the same path.

## Constructor

Create a read-only shared local storage instance for the target application.

```ts
constructor(appId: number, storagePath?: string)
```

## Methods

### getItem

Get a value, or return the default value when not found

```ts
getItem<T = unknown>(key: string, defaultValue?: T): T | undefined
```

### isExisted

Check whether the target shared storage file exists

```ts
isExisted(): boolean
```

## Example

```js
// Application A (data provider)
import { ShareLocalStorage } from '@zos/storage'

const sharedStorage = new ShareLocalStorage('shared-settings.json')
sharedStorage.setItem('profile', { name: 'Zepp', theme: 'dark' })
sharedStorage.setItem('lastUpdatedAt', Date.now())

const profile = sharedStorage.getItem('profile', { name: '', theme: 'light' })
console.log(profile)
sharedStorage.removeItem('legacy-profile')
// Clear all shared data when it is no longer needed.
// sharedStorage.clear()
```

```js
// Application B (data consumer): use application A's appId
import { LocalStorage } from '@zos/share-storage'

const storage = new LocalStorage(100001, 'shared-settings.json')
if (storage.isExisted()) {
  const profile = storage.getItem('profile', { name: '', theme: 'light' })
  const lastUpdatedAt = storage.getItem('lastUpdatedAt', 0)
  console.log(profile, lastUpdatedAt)
}
```

---

## TypedStorage

### Import

```js
import { ShareTypedStorage } from '@zos/storage'
```

### Typings

- Description: Read-only typed key-value storage across applications. Application A publishes system properties with `ShareTypedStorage` from `@zos/storage`, and application B reads them with application A's appId. When using a custom scope, both applications must use the same scope
- API_LEVEL: 3.0

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `getBool` | `getBool(key: string, defaultValue: boolean): boolean` | Get a boolean value from the target application | — | — |
| `getInt` | `getInt(key: string, defaultValue: number): number` | Get an integer value from the target application | — | — |
| `getInt64` | `getInt64(key: string, defaultValue: number): number` | Get a 64-bit integer value from the target application | — | — |
| `getDouble` | `getDouble(key: string, defaultValue: number): number` | Get a double value from the target application | — | — |
| `getString` | `getString(key: string, defaultValue: string): string` | Get a string value from the target application | — | — |

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Read-only typed key-value storage across applications. Application A publishes system properties with `ShareTypedStorage` from `@zos/storage`, and application B reads them with application A's appId. When using a custom scope, both applications must use the same scope.

## Constructor

Create a read-only typed storage instance for the target application. The scope identifies a key group. When omitted, it reads the framework default shared group; a custom scope must match the publisher.

```ts
constructor(appId: number, scope?: string)
```

## Methods

### getBool

Get a boolean value from the target application

```ts
getBool(key: string, defaultValue: boolean): boolean
```

### getInt

Get an integer value from the target application

```ts
getInt(key: string, defaultValue: number): number
```

### getInt64

Get a 64-bit integer value from the target application

```ts
getInt64(key: string, defaultValue: number): number
```

### getDouble

Get a double value from the target application

```ts
getDouble(key: string, defaultValue: number): number
```

### getString

Get a string value from the target application

```ts
getString(key: string, defaultValue: string): string
```

## Example

```js
// Application A (data provider)
import { ShareTypedStorage } from '@zos/storage'

const sharedStorage = new ShareTypedStorage('watchface-data')
sharedStorage.putBool('enabled', true)
sharedStorage.putInt('steps', 6000)
sharedStorage.putInt64('lastUpdatedAt', Date.now())
sharedStorage.putDouble('progress', 0.75)
sharedStorage.putString('theme', 'dark')

if (sharedStorage.has('legacy-theme')) {
  sharedStorage.remove('legacy-theme')
}
// Clear all shared typed data when it is no longer needed.
// sharedStorage.clear()
```

```js
// Application B (data consumer): use application A's appId
import { TypedStorage } from '@zos/share-storage'

const storage = new TypedStorage(100001, 'watchface-data')
const enabled = storage.getBool('enabled', false)
const steps = storage.getInt('steps', 0)
const lastUpdatedAt = storage.getInt64('lastUpdatedAt', 0)
const progress = storage.getDouble('progress', 0)
const theme = storage.getString('theme', 'light')
console.log(enabled, steps, lastUpdatedAt, progress, theme)
```

---

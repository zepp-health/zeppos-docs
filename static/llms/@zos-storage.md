> **[Context]** Runtime: Device (`@zos/storage`) | App Kind: Mini Program | Min API_LEVEL: 2.0 | Permission: device:os.local_storage | Anti-Hallucination: Import from `@zos/storage`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/storage

Storage

## Constants

| Constant | Description | API_LEVEL |
|----------|-------------|-----------|
| `localStorage` | — | — |
| `sessionStorage` | — | — |
| `DEFAULT_FILE_PATH` | Default local storage file path | — |
| `DEFAULT_SHARE_FILE_PATH` | Default shared local storage file path | — |

## ShareLocalStorage

### Import

```js
import { ShareLocalStorage } from '@zos/storage'
```

### Typings

- Description: Shared JSON key-value storage for cross-application scenarios. Application A publishes data with this class, and application B reads it with `LocalStorage` from `@zos/share-storage` and application A's appId. When using a custom storagePath, both applications must use the same path
- API_LEVEL: 3.0
- Permission: `device:os.local_storage`

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `setItem` | `setItem(key: string, value: unknown): void` | Set a value | — | — |
| `getItem` | `getItem(key: string, defaultValue?: T): T | undefined` | Get a value, or return the default value when not found | — | — |
| `removeItem` | `removeItem(key: string): boolean` | Delete a value by key | — | — |
| `clear` | `clear(): void` | Clear all shared storage data | — | — |

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Shared JSON key-value storage for cross-application scenarios. Application A publishes data with this class, and application B reads it with `LocalStorage` from `@zos/share-storage` and application A's appId. When using a custom storagePath, both applications must use the same path.

> **ℹ️ Info**
>
> permission code: `device:os.local_storage`

## Constructor

Create a shared local storage instance. Uses the shared storage file by default, or a custom file path.

```ts
constructor(storagePath?: string)
```

## Methods

### setItem

Set a value

```ts
setItem(key: string, value: unknown): void
```

### getItem

Get a value, or return the default value when not found

```ts
getItem<T = unknown>(key: string, defaultValue?: T): T | undefined
```

### removeItem

Delete a value by key

```ts
removeItem(key: string): boolean
```

### clear

Clear all shared storage data

```ts
clear(): void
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
// Application B (data consumer): use application A's appId and the same storagePath.
import { LocalStorage } from '@zos/share-storage'

const appIdOfApplicationA = 1000001
const storage = new LocalStorage(appIdOfApplicationA, 'shared-settings.json')
if (storage.isExisted()) {
  const profile = storage.getItem('profile', { name: '', theme: 'light' })
  const lastUpdatedAt = storage.getItem('lastUpdatedAt', 0)
  console.log(profile, lastUpdatedAt)
}
```

---

## ShareTypedStorage

### Import

```js
import { ShareTypedStorage } from '@zos/storage'
```

### Typings

- Description: Shared typed key-value storage for cross-application scenarios. Application A publishes system properties with this class, and application B reads them with `TypedStorage` from `@zos/share-storage` and application A's appId. When using a custom scope, both applications must use the same scope
- API_LEVEL: 5.0

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `getBool` | `getBool(key: string, defaultValue: boolean): boolean` | Get a boolean value | — | — |
| `getInt` | `getInt(key: string, defaultValue: number): number` | Get an integer value | — | — |
| `getInt64` | `getInt64(key: string, defaultValue: number): number` | Get a 64-bit integer value | — | — |
| `getDouble` | `getDouble(key: string, defaultValue: number): number` | Get a double value | — | — |
| `getString` | `getString(key: string, defaultValue: string): string` | Get a string value | — | — |
| `getBytes` | `getBytes(key: string, defaultValue: ArrayBuffer): ArrayBuffer` | Read binary data and return the default value when the key does not exist | 5.0 | — |
| `putBool` | `putBool(key: string, value: boolean): number` | Set a boolean value | — | — |
| `putInt` | `putInt(key: string, value: number): number` | Set an integer value | — | — |
| `putInt64` | `putInt64(key: string, value: number): number` | Set a 64-bit integer value | — | — |
| `putDouble` | `putDouble(key: string, value: number): number` | Set a double value | — | — |
| `putString` | `putString(key: string, value: string): number` | Set a string value | — | — |
| `putBytes` | `putBytes(key: string, val: ArrayBuffer): number` | Save binary data | 5.0 | — |
| `has` | `has(key: string): boolean` | Check whether a key exists | — | — |
| `clear` | `clear(): void` | Clear all shared typed storage data | — | — |
| `remove` | `remove(key: string): boolean` | Delete a value by key | — | — |

> Start from API_LEVEL `5.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Shared typed key-value storage for cross-application scenarios. Application A publishes system properties with this class, and application B reads them with `TypedStorage` from `@zos/share-storage` and application A's appId. When using a custom scope, both applications must use the same scope.

## Constructor

Create a shared typed storage instance. The scope groups keys. When omitted, the framework default shared group is used; when customized, readers must use the same value.

```ts
constructor(scope?: string)
```

## Methods

### getBool

Get a boolean value

```ts
getBool(key: string, defaultValue: boolean): boolean
```

### getInt

Get an integer value

```ts
getInt(key: string, defaultValue: number): number
```

### getInt64

Get a 64-bit integer value

```ts
getInt64(key: string, defaultValue: number): number
```

### getDouble

Get a double value

```ts
getDouble(key: string, defaultValue: number): number
```

### getString

Get a string value

```ts
getString(key: string, defaultValue: string): string
```

### getBytes

> Start from API_LEVEL `5.0`

Read binary data and return the default value when the key does not exist

```ts
getBytes(key: string, defaultValue: ArrayBuffer): ArrayBuffer
```

### putBool

Set a boolean value

```ts
putBool(key: string, value: boolean): number
```

### putInt

Set an integer value

```ts
putInt(key: string, value: number): number
```

### putInt64

Set a 64-bit integer value

```ts
putInt64(key: string, value: number): number
```

### putDouble

Set a double value

```ts
putDouble(key: string, value: number): number
```

### putString

Set a string value

```ts
putString(key: string, value: string): number
```

### putBytes

> Start from API_LEVEL `5.0`

Save binary data

```ts
putBytes(key: string, val: ArrayBuffer): number
```

### has

Check whether a key exists

```ts
has(key: string): boolean
```

### clear

Clear all shared typed storage data

```ts
clear(): void
```

### remove

Delete a value by key

```ts
remove(key: string): boolean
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
// Application B (data consumer): use application A's appId and the same scope.
import { TypedStorage } from '@zos/share-storage'

const appIdOfApplicationA = 1000001
const storage = new TypedStorage(appIdOfApplicationA, 'watchface-data')
const enabled = storage.getBool('enabled', false)
const steps = storage.getInt('steps', 0)
const lastUpdatedAt = storage.getInt64('lastUpdatedAt', 0)
const progress = storage.getDouble('progress', 0)
const theme = storage.getString('theme', 'light')
console.log(enabled, steps, lastUpdatedAt, progress, theme)
```

---

## TypedStorage

### Import

```js
import { TypedStorage } from '@zos/storage'
```

### Typings

- Description: Typed key-value storage backed by system properties. Suitable for primitive values such as booleans, numbers and strings
- API_LEVEL: 5.0

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `getBool` | `getBool(key: string, defaultValue: boolean): boolean` | Get a boolean value | — | — |
| `getInt` | `getInt(key: string, defaultValue: number): number` | Get an integer value | — | — |
| `getInt64` | `getInt64(key: string, defaultValue: number): number` | Get a 64-bit integer value | — | — |
| `getDouble` | `getDouble(key: string, defaultValue: number): number` | Get a double value | — | — |
| `getString` | `getString(key: string, defaultValue: string): string` | Get a string value | — | — |
| `getBytes` | `getBytes(key: string, defaultValue: ArrayBuffer): ArrayBuffer` | Read binary data and return the default value when the key does not exist | 5.0 | — |
| `putBool` | `putBool(key: string, value: boolean): number` | Set a boolean value | — | — |
| `putInt` | `putInt(key: string, value: number): number` | Set an integer value | — | — |
| `putInt64` | `putInt64(key: string, value: number): number` | Set a 64-bit integer value | — | — |
| `putDouble` | `putDouble(key: string, value: number): number` | Set a double value | — | — |
| `putString` | `putString(key: string, value: string): number` | Set a string value | — | — |
| `putBytes` | `putBytes(key: string, val: ArrayBuffer): number` | Save binary data | 5.0 | — |
| `has` | `has(key: string): boolean` | Check whether a key exists | — | — |
| `clear` | `clear(): void` | Clear all typed storage data | — | — |
| `remove` | `remove(key: string): boolean` | Delete a value by key | — | — |

> Start from API_LEVEL `5.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Typed key-value storage backed by system properties. Suitable for primitive values such as booleans, numbers and strings.

## Constructor

Create a typed storage instance. The optional scope isolates key names.

```ts
constructor(scope?: string)
```

## Methods

### getBool

Get a boolean value

```ts
getBool(key: string, defaultValue: boolean): boolean
```

### getInt

Get an integer value

```ts
getInt(key: string, defaultValue: number): number
```

### getInt64

Get a 64-bit integer value

```ts
getInt64(key: string, defaultValue: number): number
```

### getDouble

Get a double value

```ts
getDouble(key: string, defaultValue: number): number
```

### getString

Get a string value

```ts
getString(key: string, defaultValue: string): string
```

### getBytes

> Start from API_LEVEL `5.0`

Read binary data and return the default value when the key does not exist

```ts
getBytes(key: string, defaultValue: ArrayBuffer): ArrayBuffer
```

### putBool

Set a boolean value

```ts
putBool(key: string, value: boolean): number
```

### putInt

Set an integer value

```ts
putInt(key: string, value: number): number
```

### putInt64

Set a 64-bit integer value

```ts
putInt64(key: string, value: number): number
```

### putDouble

Set a double value

```ts
putDouble(key: string, value: number): number
```

### putString

Set a string value

```ts
putString(key: string, value: string): number
```

### putBytes

> Start from API_LEVEL `5.0`

Save binary data

```ts
putBytes(key: string, val: ArrayBuffer): number
```

### has

Check whether a key exists

```ts
has(key: string): boolean
```

### clear

Clear all typed storage data

```ts
clear(): void
```

### remove

Delete a value by key

```ts
remove(key: string): boolean
```

## Example

```js
import { TypedStorage } from '@zos/storage'

const storage = new TypedStorage()
storage.putBool('enabled', true)
storage.putInt('count', 1)

const enabled = storage.getBool('enabled', false)
const count = storage.getInt('count', 0)
```

---

## localStorage

### Import

```js
import { localStorage } from '@zos/storage'
```

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Locally stored key-value pairs, data cleared after Mini Program uninstallation.

> **ℹ️ Info**
>
> permission code: `device:os.local_storage`

## Methods

### setItem

Save data

```ts
setItem(key: string, value: unknown): void
```

### getItem

Read the data, specify the default value `defaultValue`, and return `defaultValue` if the value on the specified `key` is not retrieved.

```ts
getItem<T = unknown>(key: string, defaultValue?: T): T | undefined
```

### removeItem

Delete the data of the specified `key`

```ts
removeItem(key: string): boolean
```

### clear

Clear all data in localStorage

```ts
clear(): void
```

## Example

```js
import { localStorage } from '@zos/storage'

localStorage.setItem('test', 'test value')
const val = localStorage.getItem('test')
const defaultValue = localStorage.getItem('none_key', 'defaultValue')

localStorage.removeItem('test')
localStorage.clear()
```

---

## LocalStorage

### Import

```js
import { LocalStorage } from '@zos/storage'
```

### Typings

- Description: Locally stored key-value pairs, data cleared after Mini Program uninstallation. An instance keeps loaded data in memory, making it suitable for repeated reads and writes by reducing repeated file reads
- API_LEVEL: 3.0
- Permission: `device:os.local_storage`

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `setItem` | `setItem(key: string, value: unknown): void` | Save data | — | — |
| `getItem` | `getItem(key: string, defaultValue?: T): T | undefined` | Read the data, specify the default value `defaultValue`, and return `defaultValue` if the value on the specified `key` is not retrieved. | — | — |
| `removeItem` | `removeItem(key: string): boolean` | Delete the data of the specified `key` | — | — |
| `clear` | `clear(): void` | Clear all data in localStorage | — | — |

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Locally stored key-value pairs, data cleared after Mini Program uninstallation. An instance keeps loaded data in memory, making it suitable for repeated reads and writes by reducing repeated file reads.

> **ℹ️ Info**
>
> permission code: `device:os.local_storage`

## Constructor

Create a local storage instance. Uses the Mini Program local storage file by default, or a custom file path.

```ts
constructor(storagePath?: string)
```

## Methods

### setItem

Save data

```ts
setItem(key: string, value: unknown): void
```

### getItem

Read the data, specify the default value `defaultValue`, and return `defaultValue` if the value on the specified `key` is not retrieved.

```ts
getItem<T = unknown>(key: string, defaultValue?: T): T | undefined
```

### removeItem

Delete the data of the specified `key`

```ts
removeItem(key: string): boolean
```

### clear

Clear all data in localStorage

```ts
clear(): void
```

## Example

```js
import { LocalStorage } from '@zos/storage'

const localStorage = new LocalStorage()
localStorage.setItem('test', 'test value')
const val = localStorage.getItem('test')
const defaultValue = localStorage.getItem('none_key', 'defaultValue')

localStorage.removeItem('test')
localStorage.clear()
```

---

## sessionStorage

### Import

```js
import { sessionStorage } from '@zos/storage'
```

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Key-value pairs are stored and data is cleared after exiting the Mini Program.

## Methods

### setItem

Save data

```ts
setItem(key: string, value: unknown): void
```

### getItem

Read the data, specify the default value `defaultValue`, and return `defaultValue` if the value on the specified `key` is not retrieved.

```ts
getItem<T = unknown>(key: string, defaultValue?: T): T | undefined
```

### removeItem

Delete the data of the specified `key`

```ts
removeItem(key: string): boolean
```

### clear

Clear all data in sessionStorage

```ts
clear(): void
```

## Example

```js
import { sessionStorage } from '@zos/storage'

sessionStorage.setItem('test', 'test value')
const val = sessionStorage.getItem('test')
const defaultValue = sessionStorage.getItem('none_key', 'defaultValue')

sessionStorage.removeItem('test')
sessionStorage.clear()
```

---

## SessionStorage

### Import

```js
import { SessionStorage } from '@zos/storage'
```

### Typings

- Description: Key-value pairs are stored and data is cleared after exiting the Mini Program. Each instance has independent temporary in-memory storage, suitable for isolated session data

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `setItem` | `setItem(key: string, value: unknown): void` | Save data | — | — |
| `getItem` | `getItem(key: string, defaultValue?: T): T | undefined` | Read the data, specify the default value `defaultValue`, and return `defaultValue` if the value on the specified `key` is not retrieved. | — | — |
| `removeItem` | `removeItem(key: string): boolean` | Delete the data of the specified `key` | — | — |
| `clear` | `clear(): void` | Clear all data in sessionStorage | — | — |

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Key-value pairs are stored and data is cleared after exiting the Mini Program. Each instance has independent temporary in-memory storage, suitable for isolated session data.

## Methods

### setItem

Save data

```ts
setItem(key: string, value: unknown): void
```

### getItem

Read the data, specify the default value `defaultValue`, and return `defaultValue` if the value on the specified `key` is not retrieved.

```ts
getItem<T = unknown>(key: string, defaultValue?: T): T | undefined
```

### removeItem

Delete the data of the specified `key`

```ts
removeItem(key: string): boolean
```

### clear

Clear all data in sessionStorage

```ts
clear(): void
```

## Example

```js
import { SessionStorage } from '@zos/storage'

const sessionStorage = new SessionStorage()
sessionStorage.setItem('test', 'test value')
const val = sessionStorage.getItem('test')
const defaultValue = sessionStorage.getItem('none_key', 'defaultValue')

sessionStorage.removeItem('test')
sessionStorage.clear()
```

---

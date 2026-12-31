> **[Context]** Runtime: Device (`@zos/ble`) | App Kind: Mini Program | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: Import from `@zos/ble`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/ble

BLE

## LocalTransferFile

### Import

```js
import { LocalTransferFile } from '@zos/ble'
```

### Typings

- Description: Local file transfer client for receiving large files from the Side Service (one-way only: global `localTransferFile.outbox` in `app-side` to device `LocalTransferFile.getInbox()`). Usage notes: - **No progress events**: The device `inbox` emits `'offline'`, `'newfile'`, `'file'`, `'ready'`, `'error'`, and `'stop'` only. - **Register listeners before `init()`**: During offline recovery, `'offline'` fires synchronously inside `inbox.init(params)`. - **Keep a singleton and call `init()` once**: Repeated `inbox.init(params)` calls register duplicate underlying listeners, and `stop()` / `dispose()` may be a no-op on some firmware. - **Safe reads and cleanup**: `fileObj.cancel()` is not implemented on the device inbox. Read `fileObj.filePath` only when `readyState === 'transferred'`, and detach listeners with `inbox.off(...)` in `onDestroy`.
- API_LEVEL: 5.0

### Methods

| Method | Signature | Description | API_LEVEL | Permission |
|--------|-----------|-------------|-----------|------------|
| `getInbox` | `getInbox(): LocalTransferFile.getInbox.Inbox` | Get the inbox object | — | — |
| `dispose` | `dispose(): void` | Dispose the local file transfer instance and stop listening | — | — |

> Start from API_LEVEL `5.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Local file transfer client for receiving large files from the Side Service (one-way only: global `localTransferFile.outbox` in `app-side` to device `LocalTransferFile.getInbox()`).

Usage notes:

- **No progress events**: The device `inbox` emits `'offline'`, `'newfile'`, `'file'`, `'ready'`, `'error'`, and `'stop'` only.
- **Register listeners before `init()`**: During offline recovery, `'offline'` fires synchronously inside `inbox.init(params)`.
- **Keep a singleton and call `init()` once**: Repeated `inbox.init(params)` calls register duplicate underlying listeners, and `stop()` / `dispose()` may be a no-op on some firmware.
- **Safe reads and cleanup**: `fileObj.cancel()` is not implemented on the device inbox. Read `fileObj.filePath` only when `readyState === 'transferred'`, and detach listeners with `inbox.off(...)` in `onDestroy`.

## Methods

### getInbox

Get the inbox object

```ts
getInbox(): Inbox
```

#### ReceiveFileState

| Type                                                                                                                    | Description                      |
| ----------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `\| 'pending' \|'attaching' \|'transferring' \|'transferred' \|'error' \|'canceled'` | File transfer ready state values |

#### InboxEventName

| Type                                                                                    | Description       |
| --------------------------------------------------------------------------------------- | ----------------- |
| `'newfile'\|'file'\|'offline'\|'ready'\|'error'\|'stop'` | Inbox event names |

#### ChangeEvent

| Property  | Type                                                                                | Description                                                     | API_LEVEL |
| --------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------- | --------- |
| type      | `'readyStateChanged'`                                                    | Event type, value is `readyStateChanged`                        | 5.0       |
| target    | `FileObject`                                                             | Target file transfer object                                     | 5.0       |
| data      | `{ readyState: ReceiveFileState; oldState: ReceiveFileState }` | State transition payload containing `readyState` and `oldState` | 5.0       |
| timestamp | `number`                                                                 | UTC timestamp of the event in milliseconds                      | 5.0       |

#### FileObject

| Property   | Type                                                                                               | Description                                                                                               | API_LEVEL |
| ---------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------- |
| sessionId  | `number`                                                                                | Transfer session identifier (optional; may be `undefined` when restored from offline inbox or unassigned) | 5.0       |
| type       | `'sender'\|'receiver'\|'unknown'`                                               | Transfer task direction type                                                                              | 5.0       |
| code       | `number`                                                                                | Status or error code (`0` means success)                                                                  | 5.0       |
| errMsg     | `string`                                                                                | Error message                                                                                             | 5.0       |
| fileName   | `string`                                                                                | File name                                                                                                 | 5.0       |
| filePath   | `string`                                                                                | File path after transfer completes                                                                        | 5.0       |
| metaPath   | `string`                                                                                | Metadata file path                                                                                        | 5.0       |
| params     | `Record<string, unknown>`                                                       | Custom JSON parameters sent by the companion side service                                                 | 5.0       |
| readyState | `ReceiveFileState`                                                                      | Current transfer state                                                                                    | 5.0       |
| remove     | `() => void`                                                                        | Remove the received file and its metadata file                                                            | 5.0       |
| on         | `(eventName: 'change', callback: (event: ChangeEvent) => void) => FileObject`   | Listen to file object state change events                                                                 | 5.0       |
| once       | `(eventName: 'change', callback: (event: ChangeEvent) => void) => FileObject`   | Listen to a file object state change event once                                                           | 5.0       |
| off        | `(eventName?: 'change', callback?: (event: ChangeEvent) => void) => FileObject` | Remove file object event listener(s)                                                                      | 5.0       |

#### Inbox

| Property           | Type                                                                                               | Description                                                                                                                  | API_LEVEL |
| ------------------ | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- |
| init               | `(launchOpts?: string) => boolean`                                                  | Initialize the inbox and attach the underlying listener; pass launch options `launchOpts` to pick up files completed offline | 5.0       |
| getNextFile        | `() => FileObject\|undefined`                                                   | Dequeue the next completed file transfer object                                                                              | 5.0       |
| remove             | `(fileObject: FileObject) => void`                                                  | Remove local file and metadata for the given file object                                                                     | 5.0       |
| getCurrentTransfer | `() => FileObject\|null`                                                        | Get the currently active transfer object                                                                                     | 5.0       |
| isInitialized      | `() => boolean`                                                                     | Check whether the inbox has been initialized                                                                                 | 5.0       |
| isReceiving        | `() => boolean`                                                                     | Check whether a file transfer is currently in progress                                                                       | 5.0       |
| stop               | `() => void`                                                                        | Stop listening and clear internal inbox state                                                                                | 5.0       |
| on                 | `(eventName: InboxEventName, callback: (payload?: unknown) => void) => Inbox`   | Listen to inbox events (`'newfile'` / `'file'` / `'offline'` / `'ready'` / `'error'` / `'stop'`)                             | 5.0       |
| once               | `(eventName: InboxEventName, callback: (payload?: unknown) => void) => Inbox`   | Listen to an inbox event once                                                                                                | 5.0       |
| off                | `(eventName?: InboxEventName, callback?: (payload?: unknown) => void) => Inbox` | Remove inbox event listener(s)                                                                                               | 5.0       |

### dispose

Dispose the local file transfer instance and stop listening

```ts
dispose(): void
```

## Example

```js
import { LocalTransferFile } from '@zos/ble'

// Keep a single instance so inbox.init() is invoked only once
const localTransfer = new LocalTransferFile()
const inbox = localTransfer.getInbox()
let initialized = false

Page({
  state: {
    listeners: [],
  },
  onInit(params) {
    const handleCompleted = (fileObj) => {
      if (!fileObj) return
      if (fileObj.readyState === 'transferred' && fileObj.filePath) {
        console.log('received:', fileObj.fileName, fileObj.filePath, fileObj.params)
      } else {
        console.log('transfer ended:', fileObj.readyState, fileObj.code, fileObj.errMsg)
      }
    }

    this.state.listeners = [
      ['offline', handleCompleted],
      [
        'newfile',
        (fileObj) => {
          if (fileObj) {
            console.log('incoming:', fileObj.fileName, fileObj.readyState)
          }
        },
      ],
      ['file', handleCompleted],
      [
        'error',
        (errEvent) => {
          console.log('inbox error:', errEvent)
        },
      ],
    ]

    // Register all listeners BEFORE calling init() because 'offline' fires synchronously
    this.state.listeners.forEach(([event, handler]) => inbox.on(event, handler))

    if (!initialized) {
      initialized = true
      inbox.init(params)
    }
  },
  onDestroy() {
    this.state.listeners.forEach(([event, handler]) => inbox.off(event, handler))
    this.state.listeners = []
  },
})
```

---

## addListener

### Import

```js
import { addListener, removeListener } from '@zos/ble'
```

### Typings

- Description: Registering connection status listening callback function
- Signature: `function addListener(callback: addListener.Callback): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Registering connection status listening callback function.

## Type

```ts
function addListener(callback: Callback): void
```

## Parameters

### Callback

| Type                                        | Description                                              |
| ------------------------------------------- | -------------------------------------------------------- |
| `(status?: boolean) => void` | Connection callback function, `status` Connection status |

## Example

```js
import { addListener, removeListener } from '@zos/ble'

Page({
  onInit() {
    addListener((status) => {
      console.log('BLE connection status changed:', status)
    })
  },
  onDestroy() {
    removeListener()
  },
})
```

---

## connectStatus

### Import

```js
import { connectStatus } from '@zos/ble'
```

### Typings

- Description: Query connection status, `true` means connected, `false` means not connected
- Signature: `function connectStatus(): boolean`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Query connection status, `true` means connected, `false` means not connected.

## Type

```ts
function connectStatus(): boolean
```

## Example

```js
import { connectStatus } from '@zos/ble'

const isConnected = connectStatus()
console.log('BLE connected:', isConnected)
```

---

## createConnect

### Import

```js
import { createConnect, disConnect } from '@zos/ble'
```

### Typings

- Description: Create connection
- Signature: `function createConnect(callback: createConnect.Callback): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Create connection.

## Type

```ts
function createConnect(callback: Callback): void
```

## Parameters

### Callback

| Type                                                                    | Description                                                                          |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `(index?: number, data?: object, size?: number) => void` | Connection callback function, `index` packet number, `data` data, `size` data length |

## Example

```js
import { createConnect, disConnect } from '@zos/ble'

Page({
  onInit() {
    createConnect((index, data, size) => {
      console.log('packet received:', index, size, data)
    })
  },
  onDestroy() {
    disConnect()
  },
})
```

---

## disConnect

### Import

```js
import { createConnect, disConnect } from '@zos/ble'
```

### Typings

- Description: Disconnect
- Signature: `function disConnect(): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Disconnect.

## Type

```ts
function disConnect(): void
```

## Example

```js
import { createConnect, disConnect } from '@zos/ble'

createConnect((index, data, size) => {
  console.log('packet received:', index, size, data)
})

// Call when BLE messaging session is no longer needed
disConnect()
```

---

## mstBuildProfile

### Import

```js
import { mstBuildProfile, mstGetProfileInstance, mstPrepare } from '@zos/ble'
```

### Typings

- Description: Creating a Profile connection
- API_LEVEL: 3.0
- Signature: `function mstBuildProfile(profile: mstBuildProfile.ProfileObj): mstBuildProfile.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Creating a Profile connection.

## Type

```ts
function mstBuildProfile(profile: ProfileObj): Result
```

## Parameters

### ProfileObj

| Property | Type                                    | Required | DefaultValue | Description                                                   | API_LEVEL |
| -------- | --------------------------------------- | -------- | ------------ | ------------------------------------------------------------- | --------- |
| pair     | `boolean`                    | Y        | -            | Whether to pair automatically                                 | 3.0       |
| id       | `number`                     | Y        | -            | Connection ID                                                 | 3.0       |
| profile  | `string`                     | Y        | -            | Profile Name                                                  | 3.0       |
| dev      | `ArrayBuffer`                | Y        | -            | Device MAC address, 6 bytes long, Uint8Array view recommended | 3.0       |
| len      | `number`                     | Y        | -            | `list` array length                                           | 3.0       |
| list     | `Array<ServicesObj>` | Y        | -            | Services list array                                           | 3.0       |

### ServicesObj

| Property | Type                                   | Required | DefaultValue | Description         | API_LEVEL |
| -------- | -------------------------------------- | -------- | ------------ | ------------------- | --------- |
| len      | `number`                    | Y        | -            | `list` array length | 3.0       |
| list     | `Array<ServiceObj>` | Y        | -            | Service array       | 3.0       |

### ServiceObj

| Property   | Type                                          | Required | DefaultValue   | Description                                | API_LEVEL |
| ---------- | --------------------------------------------- | -------- | -------------- | ------------------------------------------ | --------- |
| uuid       | `string`                           | Y        | -              | Service UUID                               | 3.0       |
| permission | `number`                           | N        | `0` | Permission control, default `0` No control | 3.0       |
| len1       | `number`                           | Y        | -              | Characteristic array length                | 3.0       |
| list       | `Array<CharacteristicObj>` | Y        | -              | Characteristic array                       | 3.0       |

### CharacteristicObj

| Property   | Type                                      | Required | DefaultValue   | Description                                | API_LEVEL |
| ---------- | ----------------------------------------- | -------- | -------------- | ------------------------------------------ | --------- |
| uuid       | `string`                       | Y        | -              | Characteristic UUID                        | 3.0       |
| permission | `number`                       | N        | `0` | Permission control, default `0` No control | 3.0       |
| len        | `number`                       | Y        | -              | Descriptor array length                    | 3.0       |
| list       | `Array<DescriptorObj>` | Y        | -              | Descriptor array                           | 3.0       |

### DescriptorObj

| Property   | Type                | Required | DefaultValue   | Description                                | API_LEVEL |
| ---------- | ------------------- | -------- | -------------- | ------------------------------------------ | --------- |
| uuid       | `string` | Y        | -              | Descriptor UUID                            | 3.0       |
| permission | `number` | N        | `0` | Permission control, default `0` No control | 3.0       |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstBuildProfile, mstGetProfileInstance, mstPrepare } from '@zos/ble'

const remoteAddr = new Uint8Array([0x11, 0x22, 0x33, 0x44, 0x55, 0x66]).buffer
const connectId = 1
const profileName = 'hr_profile'

const built = mstBuildProfile({
  pair: false,
  id: connectId,
  profile: profileName,
  dev: remoteAddr,
  len: 1,
  list: [
    {
      len: 1,
      list: [
        {
          uuid: '0000180d-0000-1000-8000-00805f9b34fb',
          permission: 0,
          len1: 1,
          list: [
            {
              uuid: '00002a37-0000-1000-8000-00805f9b34fb',
              permission: 0,
              len: 1,
              list: [
                {
                  uuid: '00002902-0000-1000-8000-00805f9b34fb',
                  permission: 0,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
})

if (built) {
  const profile = mstGetProfileInstance(profileName, connectId)
  if (typeof profile === 'number') {
    mstPrepare(profile)
  }
}
```

---

## mstConnect

### Import

```js
import { mstConnect, mstDisconnect, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Connecting Devices
- API_LEVEL: 3.0
- Signature: `function mstConnect( deviceAddress: mstConnect.DeviceAddress, callback: mstConnect.Callback, ): mstConnect.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Connecting Devices.

## Type

```ts
function mstConnect(deviceAddress: DeviceAddress, callback: Callback): Result
```

## Parameters

### DeviceAddress

| Type                     | Description                                                   |
| ------------------------ | ------------------------------------------------------------- |
| `ArrayBuffer` | Device MAC address, 6 bytes long, Uint8Array view recommended |

### Callback

| Type                                             | Description                         |
| ------------------------------------------------ | ----------------------------------- |
| `(result: ConnectResult) => void` | Connection result callback function |

### ConnectResult

| Property   | Type                     | Description                                                                                 | API_LEVEL |
| ---------- | ------------------------ | ------------------------------------------------------------------------------------------- | --------- |
| connected  | `number`      | Connection status, `0` - successful connection, `1` - failed connection, `2` - disconnected | 3.0       |
| connect_id | `number`      | The ID of the connection is returned when the connection is successful                      | 3.0       |
| dev_addr   | `ArrayBuffer` | Device MAC address, 6 bytes long, Uint8Array view recommended                               | 3.0       |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstConnect, mstDisconnect, mstOffAllCb } from '@zos/ble'

const remoteAddr = new Uint8Array([0x11, 0x22, 0x33, 0x44, 0x55, 0x66]).buffer

Page({
  state: {
    connectId: null,
  },
  onInit() {
    const ok = mstConnect(remoteAddr, (result) => {
      if (result.connected === 0) {
        this.state.connectId = result.connect_id
        console.log('connected, id:', result.connect_id)
      } else if (result.connected === 1) {
        console.log('connection failed')
      } else if (result.connected === 2) {
        this.state.connectId = null
        console.log('disconnected')
      }
    })
    if (!ok) {
      console.log('mstConnect call failed')
    }
  },
  onDestroy() {
    if (typeof this.state.connectId === 'number') {
      mstDisconnect(this.state.connectId)
      this.state.connectId = null
    }
    mstOffAllCb()
  },
})
```

---

## mstDestroyProfileInstance

### Import

```js
import { mstGetProfileInstance, mstDestroyProfileInstance } from '@zos/ble'
```

### Typings

- Description: Destroy Profile
- API_LEVEL: 3.0
- Signature: `function mstDestroyProfileInstance(profile: mstDestroyProfileInstance.Profile): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Destroy Profile.

## Type

```ts
function mstDestroyProfileInstance(profile: Profile): void
```

## Parameters

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

## Example

```js
import { mstGetProfileInstance, mstDestroyProfileInstance } from '@zos/ble'

const profile = mstGetProfileInstance('hr_profile', 1)
if (typeof profile === 'number') {
  mstDestroyProfileInstance(profile)
}
```

---

## mstDisconnect

### Import

```js
import { mstGetConnIdByRemoteAddr, mstDisconnect } from '@zos/ble'
```

### Typings

- Description: Disconnecting devices
- API_LEVEL: 3.0
- Signature: `function mstDisconnect(connectId: mstDisconnect.ConnectId): mstDisconnect.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Disconnecting devices.

## Type

```ts
function mstDisconnect(connectId: ConnectId): Result
```

## Parameters

### ConnectId

| Type                | Description                                                                             |
| ------------------- | --------------------------------------------------------------------------------------- |
| `number` | The connection ID returned when the connection is successful using the `mstConnect` API |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstGetConnIdByRemoteAddr, mstDisconnect } from '@zos/ble'

const remoteAddr = new Uint8Array([0x11, 0x22, 0x33, 0x44, 0x55, 0x66]).buffer
const connectId = mstGetConnIdByRemoteAddr(remoteAddr)
if (typeof connectId === 'number') {
  const disconnected = mstDisconnect(connectId)
  console.log('disconnected:', disconnected)
}
```

---

## mstGetConnIdByRemoteAddr

### Import

```js
import { mstGetConnIdByRemoteAddr } from '@zos/ble'
```

### Typings

- Description: Look up the connection Id based on the Peripheral MAC address
- API_LEVEL: 3.0
- Signature: `function mstGetConnIdByRemoteAddr( deviceAddress: mstGetConnIdByRemoteAddr.DeviceAddress, ): mstGetConnIdByRemoteAddr.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Look up the connection Id based on the Peripheral MAC address.

## Type

```ts
function mstGetConnIdByRemoteAddr(deviceAddress: DeviceAddress): Result
```

## Parameters

### DeviceAddress

| Type                     | Description                                                   |
| ------------------------ | ------------------------------------------------------------- |
| `ArrayBuffer` | Device MAC address, 6 bytes long, Uint8Array view recommended |

### Result

| Type                               | Description                                                                                                    |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `number\|undefined` | The result of the function call returns `connectId` for a successful query and `undefined` for a failed query. |

## Example

```js
import { mstGetConnIdByRemoteAddr } from '@zos/ble'

const remoteAddr = new Uint8Array([0x11, 0x22, 0x33, 0x44, 0x55, 0x66]).buffer
const connectId = mstGetConnIdByRemoteAddr(remoteAddr)
if (typeof connectId === 'number') {
  console.log('active connectId:', connectId)
} else {
  console.log('device is not connected')
}
```

---

## mstGetProfileInstance

### Import

```js
import { mstGetProfileInstance } from '@zos/ble'
```

### Typings

- Description: Query Profile pointer based on Profile name and connection ID
- API_LEVEL: 3.0
- Signature: `function mstGetProfileInstance( profileName: mstGetProfileInstance.ProfileName, connectId: mstGetProfileInstance.ConnectId, ): mstGetProfileInstance.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Query Profile pointer based on Profile name and connection ID.

## Type

```ts
function mstGetProfileInstance(profileName: ProfileName, connectId: ConnectId): Result
```

## Parameters

### ProfileName

| Type                | Description  |
| ------------------- | ------------ |
| `string` | Profile name |

### ConnectId

| Type                | Description                                |
| ------------------- | ------------------------------------------ |
| `number` | The ID returned on a successful connection |

### Result

| Type                               | Description                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------ |
| `number\|undefined` | A successful search returns the Profile pointer, a failed search returns `undefined` |

## Example

```js
import { mstGetProfileInstance } from '@zos/ble'

const connectId = 1
const profile = mstGetProfileInstance('hr_profile', connectId)
if (typeof profile === 'number') {
  console.log('profile pointer:', profile)
} else {
  console.log('profile instance not found')
}
```

---

## mstOffAllCb

### Import

```js
import { mstOnPrepare, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Unregister of all registered Bluetooth-related callback functions
- API_LEVEL: 3.0
- Signature: `function mstOffAllCb(): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Unregister of all registered Bluetooth-related callback functions.

## Type

```ts
function mstOffAllCb(): void
```

## Example

```js
import { mstOnPrepare, mstOffAllCb } from '@zos/ble'

Page({
  onInit() {
    mstOnPrepare((profile, status) => {
      console.log('prepare:', profile, status)
    })
  },
  onDestroy() {
    // Remove all registered BLE master callbacks when leaving the page
    mstOffAllCb()
  },
})
```

---

## mstOnCharaNotification

### Import

```js
import { mstOnCharaNotification, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Register Characteristic Notification to reach the callback function
- API_LEVEL: 3.0
- Signature: `function mstOnCharaNotification( callback: mstOnCharaNotification.Callback, ): mstOnCharaNotification.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register Characteristic Notification to reach the callback function.

## Type

```ts
function mstOnCharaNotification(callback: Callback): Result
```

## Parameters

### Callback

| Type                                                                                | Description                                                  |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `(profile: Profile, uuid: UUID, data: Data, length: Length) => void` | Characteristic Notification arrives at the callback function |

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

### Data

| Type                     | Description                                                           |
| ------------------------ | --------------------------------------------------------------------- |
| `ArrayBuffer` | Data read from the characteristic; use a `Uint8Array` view to read it |

### Length

| Type                | Description |
| ------------------- | ----------- |
| `number` | Data length |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstOnCharaNotification, mstOffAllCb } from '@zos/ble'

Page({
  onInit() {
    mstOnCharaNotification((profile, uuid, data, length) => {
      const bytes = new Uint8Array(data, 0, length)
      console.log('notify:', profile, uuid, 'bytes:', Array.from(bytes))
    })
  },
  onDestroy() {
    mstOffAllCb()
  },
})
```

---

## mstOnCharaReadComplete

### Import

```js
import { mstOnCharaReadComplete, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Register the read Characteristic completion callback function
- API_LEVEL: 3.0
- Signature: `function mstOnCharaReadComplete( callback: mstOnCharaReadComplete.Callback, ): mstOnCharaReadComplete.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register the read Characteristic completion callback function.

## Type

```ts
function mstOnCharaReadComplete(callback: Callback): Result
```

## Parameters

### Callback

| Type                                                                    | Description                                      |
| ----------------------------------------------------------------------- | ------------------------------------------------ |
| `(profile: Profile, uuid: UUID, status: Status) => void` | Read Characteristic Completion Callback Function |

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

### Status

| Type                | Description                   |
| ------------------- | ----------------------------- |
| `number` | Status, `0` indicates success |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstOnCharaReadComplete, mstOffAllCb } from '@zos/ble'

Page({
  onInit() {
    mstOnCharaReadComplete((profile, uuid, status) => {
      if (status === 0) {
        console.log('read complete:', profile, uuid)
      } else {
        console.log('read failed:', uuid, status)
      }
    })
  },
  onDestroy() {
    mstOffAllCb()
  },
})
```

---

## mstOnCharaValueArrived

### Import

```js
import { mstOnCharaValueArrived, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Register to read Characteristic data to the callback function
- API_LEVEL: 3.0
- Signature: `function mstOnCharaValueArrived( callback: mstOnCharaValueArrived.Callback, ): mstOnCharaValueArrived.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register to read Characteristic data to the callback function.

## Type

```ts
function mstOnCharaValueArrived(callback: Callback): Result
```

## Parameters

### Callback

| Type                                                                                | Description                                       |
| ----------------------------------------------------------------------------------- | ------------------------------------------------- |
| `(profile: Profile, uuid: UUID, data: Data, status: Status) => void` | Read Characteristic data to the callback function |

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

### Data

| Type                     | Description                              |
| ------------------------ | ---------------------------------------- |
| `ArrayBuffer` | Reads the data using the Uint8Array view |

### Status

| Type                | Description                   |
| ------------------- | ----------------------------- |
| `number` | Status, `0` indicates success |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstOnCharaValueArrived, mstOffAllCb } from '@zos/ble'

Page({
  onInit() {
    mstOnCharaValueArrived((profile, uuid, data, status) => {
      if (status !== 0) {
        console.log('value read error:', status)
        return
      }
      const bytes = new Uint8Array(data)
      console.log('characteristic:', profile, uuid, 'bytes:', Array.from(bytes))
    })
  },
  onDestroy() {
    mstOffAllCb()
  },
})
```

---

## mstOnCharaWriteComplete

### Import

```js
import { mstOnCharaWriteComplete, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Register the Write Characteristic data completion callback function
- API_LEVEL: 3.0
- Signature: `function mstOnCharaWriteComplete( callback: mstOnCharaWriteComplete.Callback, ): mstOnCharaWriteComplete.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register the Write Characteristic data completion callback function.

## Type

```ts
function mstOnCharaWriteComplete(callback: Callback): Result
```

## Parameters

### Callback

| Type                                                                    | Description                                            |
| ----------------------------------------------------------------------- | ------------------------------------------------------ |
| `(profile: Profile, uuid: UUID, status: Status) => void` | Write Characteristic Data Completion Callback Function |

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

### Status

| Type                | Description                   |
| ------------------- | ----------------------------- |
| `number` | Status, `0` indicates success |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstOnCharaWriteComplete, mstOffAllCb } from '@zos/ble'

Page({
  onInit() {
    mstOnCharaWriteComplete((profile, uuid, status) => {
      if (status === 0) {
        console.log('write complete:', profile, uuid)
      } else {
        console.log('write failed:', uuid, status)
      }
    })
  },
  onDestroy() {
    mstOffAllCb()
  },
})
```

---

## mstOnDescValueArrived

### Import

```js
import { mstOnDescValueArrived, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Register the Read Descriptor data arrival callback function
- API_LEVEL: 3.0
- Signature: `function mstOnDescValueArrived( callback: mstOnDescValueArrived.Callback, ): mstOnDescValueArrived.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register the Read Descriptor data arrival callback function.

## Type

```ts
function mstOnDescValueArrived(callback: Callback): Result
```

## Parameters

### Callback

| Type                                                                                                       | Description                                   |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `( profile: Profile, uuid: UUID, descUUID: DescUUID, data: Data, status: Status, ) => void` | Read Descriptor data to the callback function |

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

### DescUUID

| Type                | Description            |
| ------------------- | ---------------------- |
| `string` | Descriptor UUID string |

### Data

| Type                     | Description                              |
| ------------------------ | ---------------------------------------- |
| `ArrayBuffer` | Reads the data using the Uint8Array view |

### Status

| Type                | Description                   |
| ------------------- | ----------------------------- |
| `number` | Status, `0` indicates success |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstOnDescValueArrived, mstOffAllCb } from '@zos/ble'

Page({
  onInit() {
    mstOnDescValueArrived((profile, uuid, descUuid, data, status) => {
      if (status !== 0) {
        console.log('descriptor read error:', status)
        return
      }
      const bytes = new Uint8Array(data)
      console.log('descriptor:', profile, uuid, descUuid, 'bytes:', Array.from(bytes))
    })
  },
  onDestroy() {
    mstOffAllCb()
  },
})
```

---

## mstOnDescWriteComplete

### Import

```js
import { mstOnDescWriteComplete, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Register Descriptor data write completion callback function
- API_LEVEL: 3.0
- Signature: `function mstOnDescWriteComplete( callback: mstOnDescWriteComplete.Callback, ): mstOnDescWriteComplete.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register Descriptor data write completion callback function.

## Type

```ts
function mstOnDescWriteComplete(callback: Callback): Result
```

## Parameters

### Callback

| Type                                                                                        | Description                                        |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `(profile: Profile, uuid: UUID, descUUID: DescUUID, status: Status) => void` | Descriptor Data write completion callback function |

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

### DescUUID

| Type                | Description            |
| ------------------- | ---------------------- |
| `string` | Descriptor UUID string |

### Status

| Type                | Description                   |
| ------------------- | ----------------------------- |
| `number` | Status, `0` indicates success |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstOnDescWriteComplete, mstOffAllCb } from '@zos/ble'

Page({
  onInit() {
    mstOnDescWriteComplete((profile, uuid, descUuid, status) => {
      if (status === 0) {
        console.log('descriptor write complete:', profile, uuid, descUuid)
      } else {
        console.log('descriptor write failed:', descUuid, status)
      }
    })
  },
  onDestroy() {
    mstOffAllCb()
  },
})
```

---

## mstOnPrepare

### Import

```js
import { mstOnPrepare, mstReadCharacteristic, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Register the prepare operation callback function
- API_LEVEL: 3.0
- Signature: `function mstOnPrepare(callback: mstOnPrepare.Callback): mstOnPrepare.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register the prepare operation callback function.

## Type

```ts
function mstOnPrepare(callback: Callback): Result
```

## Parameters

### Callback

| Type                                                        | Description                                      |
| ----------------------------------------------------------- | ------------------------------------------------ |
| `(profile: Profile, status: Status) => void` | Listening to the prepare event callback function |

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### Status

| Type                | Description                   |
| ------------------- | ----------------------------- |
| `number` | Status, `0` indicates success |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstOnPrepare, mstReadCharacteristic, mstOffAllCb } from '@zos/ble'

const CHAR_UUID = '00002a37-0000-1000-8000-00805f9b34fb'

Page({
  onInit() {
    mstOnPrepare((profile, status) => {
      if (status === 0) {
        console.log('profile ready:', profile)
        mstReadCharacteristic(profile, CHAR_UUID)
      } else {
        console.log('prepare failed, status:', status)
      }
    })
  },
  onDestroy() {
    mstOffAllCb()
  },
})
```

---

## mstOnServiceChangeBegin

### Import

```js
import { mstOnServiceChangeBegin, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Register the Service start change callback function
- API_LEVEL: 3.0
- Signature: `function mstOnServiceChangeBegin( callback: mstOnServiceChangeBegin.Callback, ): mstOnServiceChangeBegin.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register the Service start change callback function.

## Type

```ts
function mstOnServiceChangeBegin(callback: Callback): Result
```

## Parameters

### Callback

| Type                                        | Description                            |
| ------------------------------------------- | -------------------------------------- |
| `(profile: Profile) => void` | Service start change callback function |

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstOnServiceChangeBegin, mstOffAllCb } from '@zos/ble'

Page({
  onInit() {
    mstOnServiceChangeBegin((profile) => {
      console.log('service change started for profile:', profile)
    })
  },
  onDestroy() {
    mstOffAllCb()
  },
})
```

---

## mstOnServiceChangeEnd

### Import

```js
import { mstOnServiceChangeEnd, mstOffAllCb } from '@zos/ble'
```

### Typings

- Description: Register the Service change end callback function
- API_LEVEL: 3.0
- Signature: `function mstOnServiceChangeEnd( callback: mstOnServiceChangeEnd.Callback, ): mstOnServiceChangeEnd.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register the Service change end callback function.

## Type

```ts
function mstOnServiceChangeEnd(callback: Callback): Result
```

## Parameters

### Callback

| Type                                        | Description                          |
| ------------------------------------------- | ------------------------------------ |
| `(profile: Profile) => void` | Service change end callback function |

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstOnServiceChangeEnd, mstOffAllCb } from '@zos/ble'

Page({
  onInit() {
    mstOnServiceChangeEnd((profile) => {
      console.log('service change ended for profile:', profile)
    })
  },
  onDestroy() {
    mstOffAllCb()
  },
})
```

---

## mstPair

### Import

```js
import { mstGetConnIdByRemoteAddr, mstPair } from '@zos/ble'
```

### Typings

- Description: Pairing with devices via `connectId`
- API_LEVEL: 3.0
- Signature: `function mstPair(connectId: mstPair.ConnectId): mstPair.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Pairing with devices via `connectId`.

## Type

```ts
function mstPair(connectId: ConnectId): Result
```

## Parameters

### ConnectId

| Type                | Description                                                                             |
| ------------------- | --------------------------------------------------------------------------------------- |
| `number` | The connection ID returned when the connection is successful using the `mstConnect` API |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstGetConnIdByRemoteAddr, mstPair } from '@zos/ble'

const remoteAddr = new Uint8Array([0x11, 0x22, 0x33, 0x44, 0x55, 0x66]).buffer
const connectId = mstGetConnIdByRemoteAddr(remoteAddr)
if (typeof connectId === 'number') {
  const started = mstPair(connectId)
  console.log('pair started:', started)
}
```

---

## mstPrepare

### Import

```js
import { mstGetProfileInstance, mstPrepare } from '@zos/ble'
```

### Typings

- Description: prepare interface
- API_LEVEL: 3.0
- Signature: `function mstPrepare(profile: mstPrepare.Profile): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

prepare interface.

## Type

```ts
function mstPrepare(profile: Profile): void
```

## Parameters

### Profile

| Type                | Description                                         |
| ------------------- | --------------------------------------------------- |
| `number` | The `profile` pointer returned by `mstBuildProfile` |

## Example

```js
import { mstGetProfileInstance, mstPrepare } from '@zos/ble'

const connectId = 1
const profile = mstGetProfileInstance('hr_profile', connectId)
if (typeof profile === 'number') {
  mstPrepare(profile)
}
```

---

## mstReadCharacteristic

### Import

```js
import { mstGetProfileInstance, mstReadCharacteristic } from '@zos/ble'
```

### Typings

- Description: Read Characteristic information
- API_LEVEL: 3.0
- Signature: `function mstReadCharacteristic( profile: mstReadCharacteristic.Profile, uuid: mstReadCharacteristic.UUID, ): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Read Characteristic information.

## Type

```ts
function mstReadCharacteristic(profile: Profile, uuid: UUID): void
```

## Parameters

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

## Example

```js
import { mstGetProfileInstance, mstReadCharacteristic } from '@zos/ble'

const CHAR_UUID = '00002a37-0000-1000-8000-00805f9b34fb'
const profile = mstGetProfileInstance('hr_profile', 1)
if (typeof profile === 'number') {
  mstReadCharacteristic(profile, CHAR_UUID)
}
```

---

## mstReadDescriptor

### Import

```js
import { mstGetProfileInstance, mstReadDescriptor } from '@zos/ble'
```

### Typings

- Description: Write characteristic information
- API_LEVEL: 3.0
- Signature: `function mstReadDescriptor( profile: mstReadDescriptor.Profile, uuid: mstReadDescriptor.UUID, descUUID: mstReadDescriptor.DescUUID, ): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Write characteristic information.

## Type

```ts
function mstReadDescriptor(profile: Profile, uuid: UUID, descUUID: DescUUID): void
```

## Parameters

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

### DescUUID

| Type                | Description            |
| ------------------- | ---------------------- |
| `string` | Descriptor UUID string |

## Example

```js
import { mstGetProfileInstance, mstReadDescriptor } from '@zos/ble'

const CHAR_UUID = '00002a37-0000-1000-8000-00805f9b34fb'
const CCCD_UUID = '00002902-0000-1000-8000-00805f9b34fb'
const profile = mstGetProfileInstance('hr_profile', 1)
if (typeof profile === 'number') {
  mstReadDescriptor(profile, CHAR_UUID, CCCD_UUID)
}
```

---

## mstStartScan

### Import

```js
import { mstStartScan, mstStopScan } from '@zos/ble'
```

### Typings

- Description: Scan and discover Bluetooth peripherals, which can be filtered according to filter conditions
- API_LEVEL: 3.0
- Signature: `function mstStartScan( callback: mstStartScan.Callback, filter?: mstStartScan.Filter, timeout?: mstStartScan.Timeout, ): mstStartScan.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Scan and discover Bluetooth peripherals, which can be filtered according to filter conditions.

## Type

```ts
function mstStartScan(callback: Callback, filter?: Filter, timeout?: Timeout): Result
```

## Parameters

### Callback

| Type                                          | Description                                  |
| --------------------------------------------- | -------------------------------------------- |
| `(result: ScanResult) => void` | Callback function for receiving scan results |

### ScanResult

| Property           | Type                                    | Description                                                   | API_LEVEL |
| ------------------ | --------------------------------------- | ------------------------------------------------------------- | --------- |
| dev_name           | `string`                     | Device name                                                   | 3.0       |
| dev_addr           | `ArrayBuffer`                | Device MAC address, 6 bytes long, Uint8Array view recommended | 3.0       |
| rssi               | `number`                     | RSSI Signal Strength                                          | 3.0       |
| service_uuid_array | `Array<string>`      | Service UUID array in broadcast data                          | 3.0       |
| service_data_array | `Array<ServiceData>` | Array of Service Data Objects in Broadcast Data               | 3.0       |

### ServiceData

| Property     | Type                     | Description  | API_LEVEL |
| ------------ | ------------------------ | ------------ | --------- |
| uuid         | `string`      | Service UUID | 3.0       |
| service_data | `ArrayBuffer` | Service data | 3.0       |

### Filter

| Property          | Type                | Required | DefaultValue | Description                                       | API_LEVEL |
| ----------------- | ------------------- | -------- | ------------ | ------------------------------------------------- | --------- |
| device_name       | `string` | N        | -            | Device name                                       | 3.0       |
| fuzzy_mode        | `string` | N        | -            | Whether to use fuzzy matching for the device name | 3.0       |
| service_uuid      | `string` | N        | -            | Service UUID                                      | 3.0       |
| service_data_uuid | `string` | N        | -            | Service data UUID                                 | 3.0       |
| manufacturer_id   | `number` | N        | -            | Manufacturer ID                                   | 3.0       |

### Timeout

| Property   | Type                        | Required | DefaultValue | Description                                                                                    | API_LEVEL |
| ---------- | --------------------------- | -------- | ------------ | ---------------------------------------------------------------------------------------------- | --------- |
| duration   | `number`         | N        | -            | Scanning duration, in seconds. Scanning automatically stops when the given duration is reached | 3.0       |
| on_timeout | `() => void` | N        | -            | Callback function after scanning stops                                                         | 3.0       |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstStartScan, mstStopScan } from '@zos/ble'

Page({
  onInit() {
    const started = mstStartScan(
      (result) => {
        const mac = Array.from(new Uint8Array(result.dev_addr))
          .map((b) => (b < 16 ? '0' : '') + b.toString(16))
          .join(':')
        console.log('found:', result.dev_name, mac, result.rssi)
      },
      { service_uuid: '0000180d-0000-1000-8000-00805f9b34fb' },
      {
        duration: 10,
        on_timeout: () => {
          console.log('scan timeout')
        },
      },
    )
    if (!started) {
      console.log('failed to start BLE scan')
    }
  },
  onDestroy() {
    mstStopScan()
  },
})
```

---

## mstStopScan

### Import

```js
import { mstStartScan, mstStopScan } from '@zos/ble'
```

### Typings

- Description: Stop device scanning, used in conjunction with `mstStartScan`
- API_LEVEL: 3.0
- Signature: `function mstStopScan(): mstStopScan.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Stop device scanning, used in conjunction with `mstStartScan`.

## Type

```ts
function mstStopScan(): Result
```

## Parameters

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstStartScan, mstStopScan } from '@zos/ble'

const started = mstStartScan((result) => {
  console.log('device:', result.dev_name, 'rssi:', result.rssi)
  mstStopScan()
})
if (!started) {
  console.log('scan start failed')
}
```

---

## mstWriteCharacteristic

### Import

```js
import { mstGetProfileInstance, mstWriteCharacteristic } from '@zos/ble'
```

### Typings

- Description: Write Characteristic information
- API_LEVEL: 3.0
- Signature: `function mstWriteCharacteristic( profile: mstWriteCharacteristic.Profile, uuid: mstWriteCharacteristic.UUID, data: mstWriteCharacteristic.Data, length: mstWriteCharacteristic.Length, ): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Write Characteristic information.

## Type

```ts
function mstWriteCharacteristic(profile: Profile, uuid: UUID, data: Data, length: Length): void
```

## Parameters

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

### Data

| Type                     | Description                              |
| ------------------------ | ---------------------------------------- |
| `ArrayBuffer` | Reads the data using the Uint8Array view |

### Length

| Type                | Description |
| ------------------- | ----------- |
| `number` | Data length |

## Example

```js
import { mstGetProfileInstance, mstWriteCharacteristic } from '@zos/ble'

const CHAR_UUID = '00002a39-0000-1000-8000-00805f9b34fb'
const payload = new Uint8Array([0x01])
const profile = mstGetProfileInstance('hr_profile', 1)
if (typeof profile === 'number') {
  mstWriteCharacteristic(profile, CHAR_UUID, payload.buffer, payload.byteLength)
}
```

---

## mstWriteDescriptor

### Import

```js
import { mstGetProfileInstance, mstWriteDescriptor } from '@zos/ble'
```

### Typings

- Description: Register the Characteristic notification arrival callback function
- API_LEVEL: 3.0
- Signature: `function mstWriteDescriptor( profile: mstWriteDescriptor.Profile, uuid: mstWriteDescriptor.UUID, descUUID: mstWriteDescriptor.DescUUID, data: mstWriteDescriptor.Data, length: mstWriteDescriptor.Length, ): mstWriteDescriptor.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Register the Characteristic notification arrival callback function.

## Type

```ts
function mstWriteDescriptor(
  profile: Profile,
  uuid: UUID,
  descUUID: DescUUID,
  data: Data,
  length: Length,
): Result
```

## Parameters

### Profile

| Type                | Description     |
| ------------------- | --------------- |
| `number` | Profile pointer |

### UUID

| Type                | Description                |
| ------------------- | -------------------------- |
| `string` | Characteristic UUID string |

### DescUUID

| Type                | Description            |
| ------------------- | ---------------------- |
| `string` | Descriptor UUID string |

### Data

| Type                     | Description                              |
| ------------------------ | ---------------------------------------- |
| `ArrayBuffer` | Reads the data using the Uint8Array view |

### Length

| Type                | Description |
| ------------------- | ----------- |
| `number` | Data length |

### Result

| Type                 | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `boolean` | The result of the function call, `true` means success, `false` means failure |

## Example

```js
import { mstGetProfileInstance, mstWriteDescriptor } from '@zos/ble'

const CHAR_UUID = '00002a37-0000-1000-8000-00805f9b34fb'
const CCCD_UUID = '00002902-0000-1000-8000-00805f9b34fb'
// [0x01, 0x00] enables notifications on standard CCCD descriptors
const enableNotify = new Uint8Array([0x01, 0x00])
const profile = mstGetProfileInstance('hr_profile', 1)
if (typeof profile === 'number') {
  const ok = mstWriteDescriptor(
    profile,
    CHAR_UUID,
    CCCD_UUID,
    enableNotify.buffer,
    enableNotify.byteLength,
  )
  console.log('descriptor write queued:', ok)
}
```

---

## removeListener

### Import

```js
import { addListener, removeListener } from '@zos/ble'
```

### Typings

- Description: Cancel connection status listening callback function
- Signature: `function removeListener(): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Cancel connection status listening callback function.

## Type

```ts
function removeListener(): void
```

## Example

```js
import { addListener, removeListener } from '@zos/ble'

Page({
  onInit() {
    addListener((status) => {
      console.log('BLE connected:', status)
    })
  },
  onDestroy() {
    removeListener()
  },
})
```

---

## send

### Import

```js
import { connectStatus, send } from '@zos/ble'
```

### Typings

- Description: Send message, `data` data to be sent, `size` length of data to be sent
- Signature: `function send(data: object, size: number): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Send message, `data` data to be sent, `size` length of data to be sent.

## Type

```ts
function send(data: object, size: number): void
```

## Example

```js
import { connectStatus, send } from '@zos/ble'

if (connectStatus()) {
  const payload = new Uint8Array([0x01, 0x02, 0x03, 0x04])
  send(payload.buffer, payload.byteLength)
} else {
  console.log('BLE is not connected')
}
```

---

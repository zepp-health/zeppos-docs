> **[Context]** Runtime: Device (`@zos/transfer-file`) | App Kind: Mini Program | Min API_LEVEL: 3.0 | Permission: None | Anti-Hallucination: Import from `@zos/transfer-file`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/transfer-file

## TransferFile

### Import

```js
import TransferFile from '@zos/ble/TransferFile'
```

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Bidirectional file transfer between the Device App and the Mini Program Side Service (paired with global `transferFile` in `app-side`). When handling `'newfile'`, only read `filePath` after `readyState === 'transferred'`, and detach listeners with `off()` on terminal states and in `onDestroy`.

## Methods

### getInbox

Get the receiving file object

```ts
getInbox(): Inbox
```

#### Inbox

| Property    | Type                                                                                                    | Description                                                                      | API_LEVEL |
| ----------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | --------- |
| getNextFile | `() => FileObject\|undefined`                                                        | Return `FileObject` to receive the file object                                   | 3.0       |
| cancel      | `(fileObject: FileObject) => boolean`                                                    | Cancel a receiving file transfer task                                            | 3.0       |
| on          | `(eventName: InboxEventName, callback: (fileObject: FileObject) => void) => Inbox`   | Listen to inbox events (`'newfile'` or `'file'`), see `InboxEventName`           | 3.0       |
| once        | `(eventName: InboxEventName, callback: (fileObject: FileObject) => void) => Inbox`   | Listen to an inbox event once and remove the listener automatically              | 3.0       |
| off         | `(eventName?: InboxEventName, callback?: (fileObject: FileObject) => void) => Inbox` | Remove inbox event listener(s); removes all listeners when arguments are omitted | 3.0       |

#### FileObject

| Property   | Type                                                                                                                                                       | Description                                                                                   | API_LEVEL |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------- |
| sessionId  | `number`                                                                                                                                        | Session identifier for transferring files                                                     | 3.0       |
| type       | `'sender'\|'receiver'\|'unknown'`                                                                                                       | Transfer task direction type                                                                  | 3.0       |
| code       | `number`                                                                                                                                        | Status or error code                                                                          | 3.0       |
| errMsg     | `string`                                                                                                                                        | Error message                                                                                 | 3.0       |
| fileName   | `string`                                                                                                                                        | File name                                                                                     | 3.0       |
| filePath   | `string`                                                                                                                                        | File path                                                                                     | 3.0       |
| url        | `string`                                                                                                                                        | Internal file transfer descriptor URL                                                         | 3.0       |
| params     | `Record<string, unknown>`                                                                                                               | User passed parameters                                                                        | 3.0       |
| fileSize   | `number`                                                                                                                                        | File size                                                                                     | 3.0       |
| readyState | `ReceiveFileState`                                                                                                                              | For the status value of the received file, see `ReceiveFileState`                             | 3.0       |
| cancel     | `() => boolean`                                                                                                                             | Cancel a file transfer task                                                                   | 3.0       |
| on         | `((eventName: 'change', callback: ChangeCallback) => FileObject) & ((eventName: 'progress', callback: ProgressCallback) => FileObject)` | Listen to the file transfer task event, event name reference `FileEventName`                  | 3.0       |
| once       | `((eventName: 'change', callback: ChangeCallback) => FileObject) & ((eventName: 'progress', callback: ProgressCallback) => FileObject)` | Listen to a file transfer task event once                                                     | 3.0       |
| off        | `(eventName?: FileEventName, callback?: ChangeCallback\|ProgressCallback) => FileObject`                                                | Remove file transfer task event listener(s); removes all listeners when arguments are omitted | 3.0       |

#### InboxEventName

| Type                               | Description                                                                         |
| ---------------------------------- | ----------------------------------------------------------------------------------- |
| `'newfile'\|'file'` | Inbox event names: `newfile` when receiving starts, `file` when receiving completes |

#### ReceiveFileState

| Type                                                                                       | Description                      |
| ------------------------------------------------------------------------------------------ | -------------------------------- |
| `'pending'\|'transferring'\|'transferred'\|'error'\|'canceled'` | File transfer ready state values |

#### FileEventName

| Type                                  | Description                                                                           |
| ------------------------------------- | ------------------------------------------------------------------------------------- |
| `'change'\|'progress'` | File object event names: `change` for state changes, `progress` for transfer progress |

#### ChangeCallback

| Type                                          | Description                                              |
| --------------------------------------------- | -------------------------------------------------------- |
| `(event: ChangeEvent) => void` | The callback that occurs when `readyState` changes state |

#### ChangeEvent

| Property  | Type                             | Description                                       | API_LEVEL |
| --------- | -------------------------------- | ------------------------------------------------- | --------- |
| type      | `'readyStateChanged'` | Event type, value is `readyStateChanged` string   | 3.0       |
| target    | `FileObject`          | Target file transfer object                       | 3.0       |
| data      | `ChangeEventData`     | Event data object, see `ChangeEventData` for type | 3.0       |
| timestamp | `number`              | UTC timestamp of the event, in milliseconds       | 3.0       |

#### ChangeEventData

| Property   | Type                          | Description               | API_LEVEL |
| ---------- | ----------------------------- | ------------------------- | --------- |
| readyState | `ReceiveFileState` | File transfer task status | 3.0       |

#### ProgressCallback

| Type                                            | Description                                                 |
| ----------------------------------------------- | ----------------------------------------------------------- |
| `(event: ProgressEvent) => void` | Event callback function when file transfer progress changes |

#### ProgressEvent

| Property  | Type                           | Description                                         | API_LEVEL |
| --------- | ------------------------------ | --------------------------------------------------- | --------- |
| type      | `'progress'`        | Event type, value is `progress` string              | 3.0       |
| target    | `'transferFile'`    | Event target identifier, value is `transferFile`    | 3.0       |
| data      | `ProgressEventData` | Event data object, see `ProgressEventData` for type | 3.0       |
| timestamp | `number`            | UTC timestamp at the time of the event              | 3.0       |

#### ProgressEventData

| Property   | Type                | Description                               | API_LEVEL |
| ---------- | ------------------- | ----------------------------------------- | --------- |
| fileSize   | `number` | File size in bytes                        | 3.0       |
| loadedSize | `number` | The size of the transferred file in bytes | 3.0       |

### getOutbox

Get the sending file object

```ts
getOutbox(): Outbox
```

#### Outbox

| Property    | Type                                                                                                              | Description                                                                                                                                                                                                       | API_LEVEL |
| ----------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| enqueueFile | `( filePath: string, params?: Record<string, unknown>\|null, ) => getInbox.FileObject` | Returns `FileObject`, `filePath` is the path to the file, and `params` is a customized file transfer object, retrieved from `FileObject` on the receiving end. The `getInbox.FileObject` type is referenced above | 3.0       |
| cancel      | `(fileObject: getInbox.FileObject) => boolean`                                                     | Cancel an outgoing file transfer task                                                                                                                                                                             | 3.0       |

## Example

```js
// Receiving files in Page
import TransferFile from '@zos/ble/TransferFile'

const transferFile = new TransferFile()
const inbox = transferFile.getInbox()

Page({
  state: {
    destroyed: false,
    activeTasks: [],
    onNewFile: null,
  },
  onInit() {
    this.state.destroyed = false
    this.state.activeTasks = []
    const onNewFile = () => {
      this.attachNextFile()
    }
    this.state.onNewFile = onNewFile
    inbox.on('newfile', onNewFile)
    this.attachNextFile()
  },
  attachNextFile() {
    let fileObject = inbox.getNextFile()
    while (fileObject) {
      this.trackFile(fileObject)
      fileObject = inbox.getNextFile()
    }
  },
  trackFile(fileObject) {
    if (fileObject.readyState === 'transferred') {
      console.log('received file:', fileObject.filePath)
      return
    }

    const cleanup = () => {
      fileObject.off('progress', onProgress)
      fileObject.off('change', onChange)
      this.state.activeTasks = this.state.activeTasks.filter((item) => item.file !== fileObject)
    }

    const onProgress = (event) => {
      if (this.state.destroyed) return
      const total = event.data.fileSize || 0
      const loaded = event.data.loadedSize || 0
      const percent = total > 0 ? Math.floor((loaded / total) * 100) : 0
      console.log('receive progress:', percent, '%', loaded, '/', total)
    }

    const onChange = (event) => {
      const state = event.data.readyState
      if (state === 'transferred') {
        cleanup()
        if (!this.state.destroyed) {
          console.log('transferred file successfully:', fileObject.filePath)
        }
      } else if (state === 'error' || state === 'canceled') {
        cleanup()
        if (!this.state.destroyed) {
          console.log('receive ended with state:', state, fileObject.code, fileObject.errMsg)
        }
      }
    }

    this.state.activeTasks.push({ file: fileObject, cleanup })
    fileObject.on('progress', onProgress)
    fileObject.on('change', onChange)
  },
  onDestroy() {
    this.state.destroyed = true
    if (this.state.onNewFile) {
      inbox.off('newfile', this.state.onNewFile)
      this.state.onNewFile = null
    }
    this.state.activeTasks.forEach((task) => task.cleanup())
    this.state.activeTasks = []
  },
})
```

```js
// Sending a file from Page
import TransferFile from '@zos/ble/TransferFile'

const transferFile = new TransferFile()
const outbox = transferFile.getOutbox()

Page({
  state: {
    destroyed: false,
    cleanupSend: null,
  },
  onInit() {
    this.state.destroyed = false
    const fileObject = outbox.enqueueFile('data://note.txt', { source: 'device' })

    const cleanup = () => {
      fileObject.off('progress', onProgress)
      fileObject.off('change', onChange)
      this.state.cleanupSend = null
    }

    const onProgress = (event) => {
      if (this.state.destroyed) return
      const total = event.data.fileSize || 0
      const loaded = event.data.loadedSize || 0
      const percent = total > 0 ? Math.floor((loaded / total) * 100) : 0
      console.log('send progress:', percent, '%', loaded, '/', total)
    }

    const onChange = (event) => {
      const state = event.data.readyState
      if (state === 'transferred') {
        cleanup()
        if (!this.state.destroyed) {
          console.log('transferred file success')
        }
      } else if (state === 'error' || state === 'canceled') {
        cleanup()
        if (!this.state.destroyed) {
          console.log('send ended with state:', state, fileObject.code, fileObject.errMsg)
        }
      }
    }

    this.state.cleanupSend = cleanup
    fileObject.on('progress', onProgress)
    fileObject.on('change', onChange)
  },
  onDestroy() {
    this.state.destroyed = true
    if (this.state.cleanupSend) {
      this.state.cleanupSend()
    }
  },
})
```

---

> **[Context]** Runtime: Watchface (Isolated Track) | App Kind: Watchface | Anti-Hallucination: WatchFace() + hmUI/hmSensor/hmSetting ONLY — do NOT use in v3+ Mini Programs

# Watchface API Reference (Isolated Track)

## hmBle

_Source: `docs/watchface/api/hmBle.mdx`_

The "Device App" communicates with the "Side Service" through the `hmBle` module using the device's Bluetooth communication capabilities.

> **💡 Tip**
>
> For a complete example of Bluetooth communication, please refer to [Bluetooth Communication](https://docs.zepp.com/docs/guides/best-practice/bluetooth-communication/)

## Method

### createConnect(callback)

Create connection

#### Type

```ts
(callback: (index: number, data: object, size: number) => void) => void
```

#### Parameters

| Callback parameter |       Description       | Required |   Type   |
| ------------------ | ----------------------- | -------- | -------- |
|       index        |     subpackage number   |    NO    | `number` |
|       data         |      received data      |    NO    | `object` |
|       size         | length of data received |    NO    | `number` |

### disConnect()

Disconnects

#### Type

```ts
() => void
```

### send(data, size)

Send a message

#### Type

```ts
(data: object, size: number) => void
```

#### Parameters

| Parameters |          Description      | Required | Type |
| ---------- | ------------------------- | -------- | -------- |
|    data    |        data to be sent    |    NO    | `object` |
|    size    | length of data to be sent |    NO    | `number` |

### connectStatus()

Query connection status

#### Type

```ts
() => Result
```

#### Result

|                              Description                  |   Type    |
| --------------------------------------------------------- | --------- |
| connection status `true` connected, `false` not connected | `boolean` |

### addListener(callback)

Register a connection status listener

#### type

```ts
(callback: (status: boolean) => void) => void
```

#### Parameters

| Callback parameter |    Description    |   Type    |
| ------------------ | ----------------- | --------- |
|       status       | connection status | `boolean` |

### removeListener

Cancel the connection status listener

#### type

```ts
() => void
```

## Code example

```js
// Create Connection
hmBle.createConnect(function (index, data, size) {
  // Receive message callback, return the received message as it is
  hmBle.send(data, size)
})

// Disconnection
hmBle.disConnect()

// Print Bluetooth connection status
console.log(hmBle.connectStatus())

// Register to listen for connection status
hmBle.addListener(function (status) {
  // Print connection status
  console.log(status)
})
```

---

## hmFS.SysProGetBool(key)

_Source: `docs/watchface/api/hmFS/SysProGetBool.mdx`_

Get the temporarily stored boolean value, which will be cleared by system reboot.

## Type

```ts
(key: string) => result
```

## Parameters

### key

| Description | Required |   Type   | Default |
| ----------- | -------- | -------- | ------ |
|  key string |   yes    | `string` | - |

### result

|       Description     | Type |
| --------------------- | --------- |
| Stored boolean values | `boolean` |

## Usage

```js
const result = hmFS.SysProGetBool('test_key')
console.log(result)
```

---

## hmFS.SysProGetChars(key)

_Source: `docs/watchface/api/hmFS/SysProGetChars.mdx`_

Get the temporarily stored string, system reboot will clear it.

## Type

```ts
(key: string) => result
```

## Parameters

### key

| Description | Required |   Type   | Default |
| ----------- | -------- | -------- | ------ |
| key string  |    yes   | `string` | - |

### result

|  Description  |    Type   |
| ------------- | --------- |
| stored string | `string` |

## Usage

```js
hmFS.SysProSetChars('js_test_char', 'hello')
console.log(hmFS.SysProGetChars('js_test_char'))
```

---

## hmFS.SysProGetDouble(key)

_Source: `docs/watchface/api/hmFS/SysProGetDouble.mdx`_

Get the temporarily stored double-precision floating-point number; a system reboot clears it.

## Type

```ts
(key: string) => result
```

## Parameters

### key

| Description | Required |    Type   | Default |
| ----------- | -------- | --------  | ------ |
| key string  |    yes   | `string`  | - |

### result

|                   Description                 | Type |
| --------------------------------------------- | --------- |
| stored double-precision floating-point number | `number` |

## Usage

```js
hmFS.SysProSetDouble('js_test_double', 3.14)
console.log(hmFS.SysProGetDouble('js_test_double'))
```

---

## hmFS.SysProGetInt(key)

_Source: `docs/watchface/api/hmFS/SysProGetInt.mdx`_

Get the temporarily stored integer that will be cleared by system reboot.

## Type

```ts
(key: string) => result
```

## Parameters

### key

| Description | Required |   Type   | Default |
| ----------- | -------- | -------- | ------ |
|  key string |    yes   | `string` |   -    |

### result

|   Description- |   Type   |
| -------------- | -------- |
| stored integer | `number` |

## Usage

```js
hmFS.SysProSetInt('js_test_int', 100)
console.log(hmFS.SysProGetInt('js_test_int'))
```

---

## hmFS.SysProGetInt64(key)

_Source: `docs/watchface/api/hmFS/SysProGetInt64.mdx`_

Get a 64-bit integer for temporary storage, which will be cleared by system reboot.

## Type

```ts
(key: string) => result
```

## Parameters

### key

| Description| Required |   Type   | Default |
| ---------- | -------- | -------- | ------ |
| key string |    yes   | `string` |   -    |

### result

|      Description      |   Type   |
| --------------------- | -------- |
| stored 64-bit integer | `number` |

## Usage

```js
hmFS.SysProSetInt64('js_test_int64', 200)
console.log(hmFS.SysProGetInt64('js_test_int64'))
```

---

## hmFS.SysProSetBool(key, val)

_Source: `docs/watchface/api/hmFS/SysProSetBool.mdx`_

Store temporary boolean value, system reboot will clear it.

## Type

```ts
(key: string, val: boolean) => result
```

## Parameters

| Parameters |      Description     | Required |   Type   | Default |
| ---------- | -------------------- | -------- | -------- | ------ |
|    key     |      key string      |   yes    | `string` | - |
|    val     | Stored boolean value |   yes    | `boolean` | - |

### result

|                       Description              | Type |
| ---------------------------------------------- | -------- |
| The result of the operation, `0` means success | `number` |

## Usage

```js
hmFS.SysProSetBool('test_key', true)
```

---

## hmFS.SysProSetChars(key, val)

_Source: `docs/watchface/api/hmFS/SysProSetChars.mdx`_

Store temporary string, system reboot will clear.

## Type

```ts
(key: string, val: string) => result
```

## Parameters

| Parameters |     Description   | Required |   Type   | Default |
| ---------- | ----------------- | -------- | -------- | ------ |
|    key     |    key string     |   yes    | `string` | - |
|    val     | the stored string |   yes    | `string` | - |

### result

|       `           Description                  | Type |
| ---------------------------------------------- | -------- |
| The result of the operation, `0` means success | `number` |

## Usage

```js
hmFS.SysProSetChars('js_test_char', 'hello')
console.log(hmFS.SysProGetChars('js_test_char'))
```

---

## hmFS.SysProSetDouble(key, val)

_Source: `docs/watchface/api/hmFS/SysProSetDouble.mdx`_

Store temporary double precision floating point numbers, system reboot will clear.

## Type

```ts
(key: string, val: number) => result
```

## Parameters

| Parameters |                      Description                    | Required | Type | Default |
| ---------- | --------------------------------------------------- | ---- | -------- | ------ |
|    key     |                      key string                     | yes | `string` | - |
|    val     | The double-precision floating point number to store | Yes | `number` | - |

### result

|                   Description                  | Type |
| ---------------------------------------------- | -------- |
| The result of the operation, `0` means success | `number` |

## Usage

```js
hmFS.SysProSetDouble('js_test_double', 3.14)
console.log(hmFS.SysProGetDouble('js_test_double'))
```

---

## hmFS.SysProSetInt(key, val)

_Source: `docs/watchface/api/hmFS/SysProSetInt.mdx`_

Store temporary integer, system reboot will clear.

## Type

```ts
(key: string, val: number) => result
```

## Parameters

| Parameters |      Description   | Required | Type | Default |
| ---------- | ------------------ | ---- | -------- | ------ |
|   key      |      key string    | yes | `string` | - |
|   val      | the stored integer | yes | `number` | - |

### result

|                   Description                  | Type |
| ---------------------------------------------- | -------- |
| The result of the operation, `0` means success | `number` |

## Usage

```js
hmFS.SysProSetInt('js_test_int', 100)
console.log(hmFS.SysProGetInt('js_test_int'))
```

---

## hmFS.SysProSetInt64(key, val)

_Source: `docs/watchface/api/hmFS/SysProSetInt64.mdx`_

Stores a temporary 64-bit integer that will be cleared by system reboot.

## Type

```ts
(key: string, val: number) => result
```

## Parameters

| Parameters |      Description      | Required | Type | Default |
| ---------- | --------------------- | ---- | -------- | ------ |
|   key      |      key string       | yes | `string` | - |
|   val      | Stored 64-bit integer | yes | `number` | - |

### result

|               Description                      | Type |
| ---------------------------------------------- | -------- |
| The result of the operation, `0` means success | `number` |

## Usage

```js
hmFS.SysProSetInt64('js_test_int64', 200)
console.log(hmFS.SysProGetInt64('js_test_int64'))
```

---

## hmFS.close(fileId)

_Source: `docs/watchface/api/hmFS/close.mdx`_

Close file

## Type

```ts
(fileId: number) => result
```

## Parameters

### fileId

|                Description                    |   Type   |
| --------------------------------------------- | -------- |
| File handle, returned when the file is opened | `number` |

### result

|          Description         |   Type   |
| ---------------------------- | -------- |
|    result, `0` get success   | `number` |

## Code example

```js
const fileId = hmFS.open("test_file.txt", hmFS.O_RDWR | hmFS.O_CREAT)

//Close file
hmFS.close(fileId)
```

---

## hmFS.open(path, flag)

_Source: `docs/watchface/api/hmFS/open.mdx`_

Open file

## Type

```ts
(path: string, flag: FLAG) => fileId
```

## Parameters

### path

|  Description | Required |   Type   | Default |
| ------------ | -------- | -------- | ------- |
|  file path   |    yes   | `string` |    -    |

### FLAG

| Optional Properties | Description |
| ------------------- | ------------------------------------------------------- |
|       O_RDONLY      | read-only |
|       O_WRONLY      | write-only |
|       O_RDWR        | read-write|
|       O_APPEND      | Append mode on. |
|       O_CREAT       | If file does not exist, create and open. |
|       O_EXCL        | Used in conjunction with O_CREAT. If it does not exist, create and open it, if it does exist, return an error.|
|       O_TRUNC       | If the file exists, the length is truncated to 0.|

### fileId

| Description |   Type   |
| ----------- | -------- |
| file handle | `number` |

## Usage

```js
const fileId = hmFS.open('test_file.txt', hmFS.O_RDWR | hmFS.O_CREAT)
```

---

## hmFS.open_asset(path, flag)

_Source: `docs/watchface/api/hmFS/open_asset.mdx`_

Open the file in the application assets directory.

## Type

```ts
(path: string, flag: FLAG) => fileId
```

## Parameters

### path

|                   Description                     | Required |   Type   | Default |
| ------------------------------------------------- | -------- | -------- | ------- |
| Mini Program's assets directory file name (relative path) |    yes   | `string` |    -    |

### FLAG

| Optional Properties |                           Description                   |
| ------------------- | ------------------------------------------------------- |
|      O_RDONLY       |                           read-only                     |
|      O_WRONLY       |                           write-only                    |
|      O_RDWR         |                           read-write                    |
|      O_APPEND       |                         Append mode on                  |
|      O_CREAT        |             If file does not exist, create and open     |
|      O_EXCL         | Used in conjunction with O_CREAT. If it does not exist, create and open it, if it does exist, return an error.|
|      O_TRUNC        | If the file exists, the length is truncated to 0        |

### fileId

| Description |   Type   |
| ----------- | -------- |
| file handle | `number` |

---

## hmFS.read(fileId, buffer, position, length)

_Source: `docs/watchface/api/hmFS/read.mdx`_

Read file

## Type

```ts
(fileId: number, buffer: ArrayBuffer, position: number, length: number) => [fileList, err]
```

## Parameters

| Parameters | Description                                            | Required | Type          | Default |
| ---------- | ------------------------------------------------------ | -------- | ------------- | ------- |
| fileId     | file handle                                            | yes      | `number`      | -       |
| buff       | The buffer that will be filled with the read file data | yes      | `ArrayBuffer` | -       |
| pos        | Offset based on `buff` first address                   | yes      | `number`      | -       |
| len        | the number of bytes to read                            | yes      | `number`      | -       |

### fileList

| Description        | Type            |
| ------------------ | --------------- |
| Array of filenames | `Array<string>` |

### err

| Description                       | Type     |
| --------------------------------- | -------- |
| Error code, `0` means get success | `number` |

## Code example

```js
const test_buf = new Uint8Array(10)
const test_buf2 = new Uint8Array(test_buf.length)

const file = hmFS.open('test_file.txt', hmFS.O_RDWR | hmFS.O_CREAT)
hmFS.read(file, test_buf2.buffer, 0, test_buf2.length)
```

---

## hmFS.remove(path)

_Source: `docs/watchface/api/hmFS/remove.mdx`_

Delete file

## Type

```ts
(path: string) => result
```

## Parameters

### path

|     Description   | Required |   Type   | Default |
| ----------------- | -------- | -------- | ------- |
| Deleted file path |   yes    | `string` |    -    |

### result

|                   Description                  |   Type   |
| ---------------------------------------------- | -------- |
| The result of the operation, `0` means success | `number` |

## Code example

```js
const result = hmFS.remove('path/to/test_file.txt')
console.log(result)
```

---

## hmFS.rename(oldPath, newPath)

_Source: `docs/watchface/api/hmFS/rename.mdx`_

Rename file

## Type

```ts
(oldPath: string, newPath: string) => result
```

## Parameters

| Parameters | Description | Required | Type | Default |
| ------- | ---------- | ---- | -------- | ------ |
| oldPath | old file path | yes | `string` | - |
| newPath | new file path | yes | `string` | - |

### result

|                 Description                    |   Type   |
| ---------------------------------------------- | -------- |
| The result of the operation, `0` means success | `number` |

## Code example

```js
const result = hmFS.rename('path/to/old_file.txt', 'path/to/new_file.txt')
console.log(result)
```

---

## hmFS.seek(fileId, position, whence)

_Source: `docs/watchface/api/hmFS/seek.mdx`_

Move file pointer

## Type

```ts
(fileId: number, position: number, whence: number) => void
```

## Parameters

| Parameter | Description              | Required | Type     | Default |
| --------- | ------------------------ | -------- | -------- | ------- |
| fileId    | file handle              | yes      | `number` | -       |
| position  | Offset based on `whence` | yes      | `number` | -       |
| whence    | file location            | yes      | `number` | -       |

## Code example

```js
// Open/Create a file.
const fileId = hmFS.open('test_file.txt', hmFS.O_RDWR | hmFS.O_CREAT)

//Locate the file start location.
hmFS.seek(file, 0, hmFS.SEEK_SET)
```

---

## hmFS.stat(path)

_Source: `docs/watchface/api/hmFS/stat.mdx`_

Get file information

## Type

```ts
(path: string) => [stat, err]
```

## Parameters

### path

|     Description    | Required |    Type  | Default |
| ------------------ | -------- | -------- | ------ |
| file path/filename |    yes   | `string` | - |

### stat

| Properties | Description |   Type   |
| ---------- | ----------- | -------- |
|    size    |  Number of bytes of the file  | `number` |
|   mtime    | File last modified time in UTC seconds | `number` |

### err

|              Description          |   Type   |
| --------------------------------- | -------- |
| Error code, `0` means get success | `number` |

## Usage

```js
const [fs_stat, err] = hmFS.stat('path/to/test_file.txt')

if (err == 0) {
  console.log('--->size:', fs_stat.size)
} else {
  console.log('err:', err)
}
```

---

## hmFS.stat_asset(path)

_Source: `docs/watchface/api/hmFS/stat_asset.mdx`_

Get information about the files in the application assets directory.

## Type

```ts
(path: string) => [stat, err]
```

## Parameters

### path

| Description                                       | Required | Type     | Default |
| ------------------------------------------------- | -------- | -------- | ------- |
| Mini Program's assets directory file name (relative path) | yes      | `string` | -       |

### stat

| Properties | Description                            | Type     |
| ---------- | -------------------------------------- | -------- |
| size       | Number of bytes of the file            | `number` |
| mtime      | File last modified time in UTC seconds | `number` |

### err

| Description                       | Type     |
| --------------------------------- | -------- |
| Error code, `0` means get success | `number` |

## Usage

```js
const [fs_stat, err] = hmFS.stat_asset('test_file.txt')

if (err == 0) {
  console.log('--->size:', fs_stat.size)
} else {
  console.log('err:', err)
}
```

---

## hmFS.write(fileId, buffer, position, length)

_Source: `docs/watchface/api/hmFS/write.mdx`_

Write to file

## Type

```ts
(fileId: number, buff: ArrayBuffer, pos: number, len: number) => result
```

## Parameters

| Parameters | Description                                            | Required | Type          | Default |
| ---------- | ------------------------------------------------------ | -------- | ------------- | ------- |
| fileId     | file handle                                            | yes      | `number`      | -       |
| buff       | The buffer that will be filled with the read file data | yes      | `ArrayBuffer` | -       |
| pos        | Offset based on `buff` first address                   | yes      | `number`      | -       |
| len        | the number of bytes to write                           | yes      | `number`      | -       |

### result

| Parameters | Description                                    | Type     |
| ---------- | ---------------------------------------------- | -------- |
| result     | The result of the operation, `0` means success | `number` |

## Code example

```js
const test_buf = new Uint8Array(10)
const test_buf2 = new Uint8Array(test_buf.length)

const file = hmFS.open('test_file.txt', hmFS.O_RDWR | hmFS.O_CREAT)
hmFS.write(file, test_buf.buffer, 0, test_buf.length)
```

---

## addEventListener(eventId, callback)

_Source: `docs/watchface/api/hmSensor/addEventListener.mdx`_

Register sensor callback events

Each sensor is used in a different way, please refer to the specific sensor usage

## Type

```ts
(eventId: EventId, callback: (event: Event) => void) => void
```

## Parameters

### EventId

Reference to the specific sensor

### Event

Reference to a specific sensor

---

## createSensor(sensor_id)

_Source: `docs/watchface/api/hmSensor/createSensor.mdx`_

Create the sensor.

## Type

```ts
(sensor_id: SENSOR_ID) => result
```

## Parameters

### SENSOR_ID

Value                |Description
---------------------|-------------
`hmSensor.id.TIME`   |time sensor
`hmSensor.id.BATTERY`|power sensor
...                  |The rest of the values are not listed, refer to the sensor directory.

### result

Reference to specific sensors

---

## BATTERY

_Source: `docs/watchface/api/hmSensor/sensorId/BATTERY.mdx`_

## Creating Sensors

```js
const battery = hmSensor.createSensor(hmSensor.id.BATTERY)

console.log('The current battery level is ' + battery.current + '\r\n')
```

## Battery instance

### battery: object

| Properties |  Description  | Type |
| ---------- | ------------- | -------- |
|  current  | current power | `number` |

## Registering sensor instance callback events.

```js
battery.addEventListener(event, callback: Callback)
```

### the events of CHANGE

#### The value of events

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of events

```js
battery.addEventListener(hmSensor.event.CHANGE, function () {
  console.log('The current battery level is ' + battery.current + '\r\n')
})
```

---

## BODY_TEMP

_Source: `docs/watchface/api/hmSensor/sensorId/BODY_TEMP.mdx`_

## Creating Sensors

```js
const thermometer = hmSensor.createSensor(hmSensor.id.BODY_TEMP)
```

### BODY_TEMP instance

### thermometer: object

|   Properties |              Description             |   Type   |
| ------------ | ------------------------------------ | -------- |
|    current   |          current temperature         | `number` |
| timeinterval | time elapsed since the value was set | `number` |

## Code example

```js
console.log(
  'the current temp: ' + thermometer.current + ' interval:' + thermometer.timeinterval + '\r\n'
)
```

---

## CALORIE

_Source: `docs/watchface/api/hmSensor/sensorId/CALORIE.mdx`_

## Creating Sensors

```js
const calorie = hmSensor.createSensor(hmSensor.id.CALORIE)

console.log(calorie.current)
console.log(calorie.target)
```

## CALORIE instance

### calorie: object

| Properties |   Description    | Type |
| ---------- | ---------------- | -------- |
|   current  | Current calorie consumption in kcal | `number` |
|   target   | Target calorie consumption in kcal  | `number` |

## Registering sensor instance callback events

```js
calorie.addEventListener(event, callback: Callback)
```

### The events of CHANGE

#### The value of event

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of events

```js
calorie.addEventListener(hmSensor.event.CHANGE, function () {
  console.log('The current calorie is ' + calorie.current + '\r\n')
  console.log('The calorie target is ' + calorie.target + '\r\n')
})
```

---

## DISTANCE

_Source: `docs/watchface/api/hmSensor/sensorId/DISTANCE.mdx`_

## Creating Sensors

```js
const distance = hmSensor.createSensor(hmSensor.id.DISTANCE)

console.log(distance.current)
```

## DISTANCE instance

### distance: object

| Properties |   Description   | Type |
| ---------- | --------------- | -------- |
|  current   | current mileage | `number` |

## Registering sensor instance callback events

```js
calorie.addEventListener(event, callback: Callback)
```

### The events of CHANGE

#### The value of events

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of events

```js
distance.addEventListener(hmSensor.event.CHANGE, function () {
  console.log('The current distance is ' + distance.current + '\r\n')
})
```

---

## FAT_BURRING

_Source: `docs/watchface/api/hmSensor/sensorId/FAT_BURRING.mdx`_

## Creating Sensors

```js
const fatburn = hmSensor.createSensor(hmSensor.id.FAT_BURRING)

console.log(fatburn.current)
console.log(fatburn.target)
```

## FAT_BURRING instance

### fatburn: object

| Properties |     Description     | Type |
| ---------- | ------------------- | -------- |
|   current  | Current fat burning minutes | `number` |
|   target   | Fat burning target in minutes  | `number` |

## Registering sensor instance callback events

```js
fatburn.addEventListener(event, callback: Callback)
```

### The events of CHANGE

#### The value of event

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of the events

```js
fatburn.addEventListener(hmSensor.event.CHANGE, function () {
  console.log('the current fatburn: ' + fatburn.current + ' target: ' + fatburn.target + '\r\n')
})
```

---

## HEART

_Source: `docs/watchface/api/hmSensor/sensorId/HEART.mdx`_

## Creating Sensors

```js
const heart = hmSensor.createSensor(hmSensor.id.HEART)

console.log(heart.last)
```

## HEART instance

### heart: object

| Properties | Description                                                                                                    | Type            |
| ---------- | -------------------------------------------------------------------------------------------------------------- | --------------- |
| last       | last successful heart rate measurement                                                                         | `number`        |
| current    | current heart rate                                                                                             | `number`        |
| today      | The current day's heart rate in minutes from 0:00 to the current moment, returning an array of js up to 60\*24 | `Array<number>` |

## Registering sensor instance callback events

```js
battery.addEventListener(event, callback: Callback)
```

The heart rate sensor is special, if it uses event callbacks, it is recommended to use `removeEventListener` to unregister it in the `onDestroy` life cycle of the page.

### The events of LAST

#### The value of event

`hmSensor.event.LAST`

#### Callback

```ts
() => void
```

#### The example of events

```js
const hrLastListener = function () {
  console.log(heart.last)
}

heart.addEventListener(heart.event.LAST, hrLastListener)

// ...
// Destroy function
onDestroy() {
  heart.removeEventListener(heart.event.LAST, hrLastListener)
}
```

### The events of CURRENT

#### The value of event

`hmSensor.event.CURRENT`

#### Callback

```ts
() => void
```

#### The example of events

```js
const hrCurrListener = function () {
  console.log(heart.current)
}

heart.addEventListener(heart.event.CURRENT, hrCurrListener)

// ...
// Destroy function
onDestroy() {
  heart.removeEventListener(heart.event.CURRENT, hrCurrListener)
}
```

---

## MUSIC

_Source: `docs/watchface/api/hmSensor/sensorId/MUSIC.mdx`_

## Creating Sensors

```js
const music = hmSensor.createSensor(hmSensor.id.MUSIC)
```

## MUSIC instance

### music: object

| Properties |               Description                | Type |
| ---------- | ---------------------------------------- | --------- |
|   artist   |               artist name                | `string` |
|   title    |               music name                 | `string` |
| isPlaying | Play status `true`: playing, `false`: not playing | `boolean` |

### music.audInit()

Initialize music controls

#### Type

```ts
() => void
```

### music.audPlay()

Play

#### Type

```ts
() => void
```

### music.audPause()

Pause

#### Type

```ts
() => void
```

### music.audPrev()

Previous

#### Type

```ts
() => void
```

### music.audNext()

Next

#### Type

```ts
() => void
```

## Registering sensor instance callback events

```js
music.addEventListener(event, callback: Callback)
```

### The events of CHANGE

#### The value of event

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of events

```js
music.addEventListener(hmSensor.event.CHANGE, function () {
  console.log("The current song's name: " + music.title + '\r\n')
})
```

## Code example

```js
const music = hmSensor.createSensor(hmSensor.id.MUSIC)

music.audInit()
music.audPlay()
music.audPause()
music.audPrev()
music.audNext()

console.log('The artist of song: ' + music.artist)
console.log('The name of song: ' + music.title)
```

---

## PAI

_Source: `docs/watchface/api/hmSensor/sensorId/PAI.mdx`_

## Creating Sensors

```js
const pai = hmSensor.createSensor(hmSensor.id.PAI)
```

## PAI instance

### pai: object

| Properties |     Description      | Type |
| -------- | ---------------------- | -------- |
| dailypai | PAI values for today | `number` |
| totalpai | Current cumulative PAI values | `number` |
| prepai0  | PAI values were obtained the six days before today | `number` |
| prepai1  | PAI values were obtained the five days before today | `number` |
| prepai2  | PAI values were obtained the four days before today | `number` |
| prepai3  | PAI values were obtained the three days before today | `number` |
| prepai4  | PAI values were obtained the day before yesterday| `number` |
| prepai5  | PAI values were obtained yesterday | `number` |
| prepai6  | PAI values obtained on the same day | `number` |

## Code example

```js
const pai = hmSensor.createSensor(hmSensor.id.PAI)

console.log(
  'The pai dailypai: ' +
    pai.dailypai +
    ' totalpai:' +
    pai.totalpai +
    ' prepai0:' +
    pai.prepai0 +
    ' prepai1:' +
    pai.prepai1 +
    ' prepai2:' +
    pai.prepai2 +
    ' prepai3:' +
    pai.prepai3 +
    ' prepai4:' +
    pai.prepai4 +
    ' prepai5:' +
    pai.prepai5 +
    ' prepai6:' +
    pai.prepai6 +
    '\r\n'
)
```

---

## SLEEP

_Source: `docs/watchface/api/hmSensor/sensorId/SLEEP.mdx`_

## Creating Sensors

```js
const sleep = hmSensor.createSensor(hmSensor.id.SLEEP)
```

## SLEEP instance

### sleep.updateInfo()

Active update of sleep information

#### Type

```ts
() => void
```

### sleep.getSleepStageData()

Get stage sleep information

#### Type

```ts
() => Array<SleepInfo>
```

##### SleepInfo

| Properties |                             Description                       | Type |
| ---------- | ------------------------------------------------------------- | -------- |
|    model   |                                model                          | `number` |
|    start   | start time, based on the number of minutes at 0:00 on the day | `number` |
|    stop    | The end event, based on the number of minutes at 0:00 on the day | `number` |

##### model:number

Search `modelData` in `sleep.getSleepStageModel()`

| value                      | Description       |
| -------------------------- | ------------ |
| `modelData.WAKE_STAGE`     | wake stage |
| `modelData.REM_STAGE`      | REM stage  |
| `modelData.LIGHT_STAGE`    | light stage|
| `modelData.DEEP_STAGE`     | deep stage |

#### Code example

```js
const sleepStageArray = sleep.getSleepStageData()

for (int i = 0; i < sleepStageArray.length; i++) {
  const data = sleepStageArray[i];
  console.log(data.model)
  console.log(data.start)
  console.log(data.stop)
}
```

### sleep.getSleepStageModel()

Get Sleep Mode

#### Type

```ts
() => modelData
```

#### Code example

```js
const modelData = sleep.getSleepStageModel()
console.log(modelData.WAKE_STAGE)
console.log(modelData.REM_STAGE)
console.log(modelData.LIGHT_STAGE)
console.log(modelData.DEEP_STAGE)
```

### sleep.getSleepHrData()

Get your sleep heart rate

#### Type

```ts
() => void
```

### sleep.getTotalTime()

Get total sleep time

#### Type

```ts
() => number
```

#### Code example

```js
const totalTime = sleep.getTotalTime()
```

### sleep.getBasicInfo()

#### Type

```ts
() => BasicInfo
```

##### BasicInfo

| Properties |                                      Description                                 | Type |
| ---------- | -------------------------------------------------------------------------------- | -------- |
|  score     |                                      sleep score                                 | `number` |
|  deepMin   |                              Deep sleep time in minutes                          | `number` |
| startTime  |      Sleep start time, based on the number of minutes at 0:00 on the day         | `number` |
|  endTime   | Sleep end time, the number of minutes from the same base point as the start time | `number` |

#### Code example

```js
const basicInfo = sleep.getBasicInfo()
console.log('basicInfo score=' + basicInfo.score) //sleep score
console.log('basicInfo deepMin=' + basicInfo.deepMin) //deep sleep time unit score
console.log('basicInfo startTime=' + basicInfo.startTime) // sleep start time, based on the number of minutes at 0:00 of the day
console.log('basicInfo endTime=' + basicInfo.endTime) // sleep end time, minutes from the same base as the start time
// sleep totalTime = endTime - startTime + 1;

let start = basicInfo.startTime
if (start >= SLEEP_REFERENCE_ZERO) {
  // SLEEP_REFERENCE_ZERO is the number of minutes in a day, i.e. 24*60
  start -= SLEEP_REFERENCE_ZERO
}

hour = start / 60
minute = start % 60

const end = basicInfo.endTime + 1 // if it is aligned with the secondary screen, the end time should be added by 1
if (end >= SLEEP_REFERENCE_ZERO) {
  end -= SLEEP_REFERENCE_ZERO
}
hour = end / 60
minute = end % 60
```

---

## SPO2

_Source: `docs/watchface/api/hmSensor/sensorId/SPO2.mdx`_

## Creating Sensors

```js
const spo2 = hmSensor.createSensor(hmSensor.id.SPO2)

console.log(spo2.current)
console.log(spo2.time)
```

## SPO2 instance

### spo2: object

| Properties   | Description                                             | Type            |
| ------------ | ------------------------------------------------------- | --------------- |
| current      | Blood oxygen measurement values                         | `number`        |
| time         | time when the result was generated                      | `number`        |
| retcode      | result return code                                      | `number`        |
| hourAvgofDay | Returns the hourly average blood sample data, length 24 | `Array<number>` |

## Registering sensor instance callback events

```js
calorie.addEventListener(event, callback: Callback)
```

### The events of CHANGE

#### The value of event

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of events

```js
spo2.addEventListener(hmSensor.event.CHANGE, function () {
  console.log(spo2.current)
  console.log(spo2.time)
  console.log(spo2.retcode)
})
```

### start

Initiate single point measurement

```js
spo2.start()
```

---

## STAND

_Source: `docs/watchface/api/hmSensor/sensorId/STAND.mdx`_

## Creating Sensors

```js
const stand = hmSensor.createSensor(hmSensor.id.STAND)

console.log(stand.current)
```

## STAND instance

### stand: object

| Properties |      Description       | Type |
| ---------- | ---------------------- | -------- |
|   current  | current standing hours | `number` |
|   target   | standing hours target  | `number` |

## Registering sensor instance callback events

```js
calorie.addEventListener(event, callback: Callback)
```

### The events of CHANGE

#### The value of event

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of events

```js
stand.addEventListener(hmSensor.event.CHANGE, function () {
  console.log('the current stand: ' + stand.current + ' target: ' + stand.target + '\r\n')
})
```

---

## STEP

_Source: `docs/watchface/api/hmSensor/sensorId/STEP.mdx`_

## Creating Sensors

```js
const step = hmSensor.createSensor(hmSensor.id.STEP)

console.log(step.current)
```

## STEP instance

### step: object

| Properties |      Description    | Type |
| ---------- | ------------------- | -------- |
|   current  | current step number | `number` |
|   target   |     target step     | `number` |

## Registering sensor instance callback events

```js
step.addEventListener(event, callback: Callback)
```

### The events of CHANGE

#### The value of event

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of events

```js
step.addEventListener(hmSensor.event.CHANGE, function () {
  console.log('The current step is ' + step.current + '\r\n')
  console.log('The step target is ' + step.target + '\r\n')
})
```

---

## STRESS

_Source: `docs/watchface/api/hmSensor/sensorId/STRESS.mdx`_

## Creating Sensors

```js
const stress = hmSensor.createSensor(hmSensor.id.STRESS)

console.log(stress.current)
console.log(stress.time)
```

## STRESS instance

### stress: object

| Properties |                    Description             | Type |
| ---------- | ------------------------------------------ | -------- |
|   current  |                current pressure value      | `number` |
|    time    | time when the pressure value was generated | `number` |

## Registering sensor instance callback events

```js
stress.addEventListener(event, callback: Callback)
```

### The events of CHANGE

#### The value of event

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of events

```js
stress.addEventListener(hmSensor.event.CHANGE, function () {
  console.log(stress.current)

  console.log('the stress time: ' + stress.time + ' stress: ' + stress.current + '\r\n')
})
```

---

## TIME

_Source: `docs/watchface/api/hmSensor/sensorId/TIME.mdx`_

## Creating Sensors

```js
const time = hmSensor.createSensor(hmSensor.id.TIME)
```

## TIME instance

### time: object

| Properties       | Description                                             | Type     |
| ---------------- | ------------------------------------------------------- | -------- |
| utc              | Timestamp, milliseconds from January 1, 1970 to present | `number` |
| year             | year                                                    | `number` |
| month            | month                                                   | `number` |
| day              | day                                                     | `number` |
| hour             | hour                                                    | `number` |
| minute           | minute                                                  | `number` |
| second           | second                                                  | `number` |
| week             | week `1` - `7`                                          | `number` |
| lunar_year       | Traditional Chinese Calendar Year                       | `number` |
| lunar_month      | Traditional Chinese Calendar Month                      | `number` |
| lunar_day        | Traditional Chinese Calendar Day                        | `number` |
| lunar_festival   | Traditional Chinese Festival                            | `string` |
| lunar_solar_term | Traditional Chinese Solar Terms                      | `string` |
| solar_festival   | Gregorian Holidays                                      | `string` |

### time.getLunarMonthCalendar

Get information about the Chinese Lunar Calendar.

```js
const lunar_month_cal = time.getLunarMonthCalendar()

for (let i = 0; i < lunar_month_cal.day_count; i++) {
  console.log('lunar_day : ' + lunar_month_cal.lunar_days_array[i])
}
```

### time.getShowFestival

Get the holidays displayed on that day (priority: Gregorian holidays, Chinese lunar holidays, Traditional Chinese Solar Terms).

The API only works when the watch language is set to Chinese.

```js
const current_festival = time.getShowFestival()
```

## Code example

```js
// Creating Sensors
const jstime = hmSensor.createSensor(hmSensor.id.TIME)

console.log(
  'The time utc: ' +
    jstime.utc +
    ' year: ' +
    jstime.year +
    ' month: ' +
    jstime.month +
    ' day: ' +
    jstime.day +
    ' hour: ' +
    jstime.hour +
    ' minute: ' +
    jstime.minute +
    ' second: ' +
    jstime.second +
    '\r\n'
)
```

---

## VIBRATE

_Source: `docs/watchface/api/hmSensor/sensorId/VIBRATE.mdx`_

## Creating Sensors

```js
const vibrate = hmSensor.createSensor(hmSensor.id.VIBRATE)
```

## VIBRATE instance

> **⚠️ Caution**
>
> Pages can only create one instance of the `VIBRATE` sensor and cannot be created more than once

### vibrate: object

| Properties | Description             | Type     |
| ---------- | ----------------------- | -------- |
| scene      | vibration scene setting | `number` |

#### scene: number

| Value | Description                                                                                                                                                                             |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `23`  | Light vibration intensity and short time (20ms)                                                                                                                                         |
| `24`  | Medium vibration intensity, short time (20ms)                                                                                                                                           |
| `25`  | High vibration intensity and short time (20ms)                                                                                                                                          |
| `27`  | High vibration intensity, lasting 1000ms                                                                                                                                                |
| `28`  | High vibration intensity, lasting 600ms                                                                                                                                                 |
| `0`   | Two short, continuous vibrations, consistent with the watch message notification vibration feedback                                                                                     |
| `1`   | High vibration intensity, single vibration twice in 500ms, continuous vibration, need to manually `stop` before it will stop, consistent with the watch call vibration feedback         |
| `5`   | High vibration intensity, single long vibration 500ms, continuous vibration, need to manually `stop` before stopping, consistent with the watch alarm clock, countdown vibration feedback |
| `9`   | High vibration intensity, four vibrations in 1200ms, can be used for stronger reminders                                                                                                 |

### vibrate.start

`vibrate` instance starts the scene vibration, after calling `start` you must call `stop` after the vibration is finished, otherwise the next call to `start` will not vibrate

```js
vibrate.start()
```

### vibrate.stop

Example of stopping a scene from vibrating

```js
vibrate.stop()
```

## Code example

```js
const vibrate = hmSensor.createSensor(hmSensor.id.VIBRATE)

function click() {
  vibrate.stop()
  vibrate.scene = 25
  vibrate.start()
}

click()

Page({
  onDestroy() {
    vibrate && vibrate.stop()
  }
})
```

---

## WEAR

_Source: `docs/watchface/api/hmSensor/sensorId/WEAR.mdx`_

## Creating Sensors

```js
const wear = hmSensor.createSensor(hmSensor.id.WEAR)

console.log(wear.current)
```

## WEAR instance

### wear: object

| Properties |                Description           | Type |
| ---------- | ------------------------------------ | -------- |
|  current   | Current wear status, see table below | `number` |

| Current value | Description |
| ------------- | ----------- |
|      `0`      |  Not worn   |
|      `1`      |   Wearing   |
|      `2`      |  In motion  |
|      `3`      |   Not sure  |

## Registering sensor instance callback events.

```js
wear.addEventListener(event, callback: Callback)
```

### The events of CHANGE

#### The value of event

`hmSensor.event.CHANGE`

#### Callback

```ts
() => void
```

#### The example of events

```js
wear.addEventListener(hmSensor.event.CHANGE, function () {
  console.log('The current wear statusis ' + wear.current + '\r\n')
})
```

---

## WEATHER

_Source: `docs/watchface/api/hmSensor/sensorId/WEATHER.mdx`_

## Creating Sensors

```js
const weather = hmSensor.createSensor(hmSensor.id.WEATHER)
```

## WEATHER instance

### weather.getForecastWeather()

#### Type

```ts
() => ForecastWeather
```

#### ForecastWeather: object

| Properties   | Description  | Type           |
| ------------ | ------------ | -------------- |
| cityName     | City Name    | `string`       |
| forecastData | Weather Data | `ForecastData` |
| tideData     | Tide Data    | `TideData`     |

#### ForecastData: object

| Properties | Description                      | Type                      |
| ---------- | -------------------------------- | ------------------------- |
| data       | ForecastData array               | `Array` |
| count      | Length of the ForecastData array | `number`                  |

#### ForecastDataItem: object

| Properties | Description         | Type     |
| ---------- | ------------------- | -------- |
| high       | Highest temperature | `number` |
| low        | Lowest temperature  | `number` |
| index      | index               | `number` |

#### TideData: object

| Properties | Description                  | Type                  |
| ---------- | ---------------------------- | --------------------- |
| data       | TideData array               | `Array` |
| count      | Length of the TideData array | `number`              |

#### TideDataItem: object

| Properties | Description  | Type      |
| ---------- | ------------ | --------- |
| sunrise    | Sunrise data | `Sunrise` |
| sunset     | Sunset data  | `Sunset`  |

#### Sunrise: object

| Properties | Description | Type     |
| ---------- | ----------- | -------- |
| hour       | Hour        | `number` |
| minute     | Minute      | `number` |

#### Sunset: object

| Properties | Description | Type     |
| ---------- | ----------- | -------- |
| hour       | Hour        | `number` |
| minute     | Minute      | `number` |

## Code example

```js
// Creating Sensors
const weather = hmSensor.createSensor(hmSensor.id.WEATHER)
const weatherData = weather.getForecastWeather()

console.log(weatherData.cityName)

const forecastData = weatherData.forecastData
for (let i = 0; i < forecastData.count; i++) {
  const element = forecastData.data[i] // i:0 means the day
  console.log(element.index)
  console.log(element.high)
  console.log(element.low)
}

const tideData = weatherData.tideData
for (let i = 0; i < tideData.count; i++) {
  const element = tideData.data[i] // i:0 means the day
  console.log(element.sunrise.hour + element.sunrise.minute)
  console.log(element.sunset.hour + element.sunset.minute)
}
```

---

## WORLD_CLOCK

_Source: `docs/watchface/api/hmSensor/sensorId/WORLD_CLOCK.mdx`_

## Creating Sensors

```js
const world_clock = hmSensor.createSensor(hmSensor.id.WORLD_CLOCK)
```

## WORLD_CLOCK instance

### world_clock.init

Initialize world clock data

#### Type

```ts
() => void
```

### world_clock.getWorldClockCount

Get the total number of currently configured world clocks

#### Type

```ts
() => number
```

### world_clock.getWorldClockCountInfo(index)

Get the world clock data corresponding to `index`

#### Type

```ts
(index: number) => wordInfo
```

##### wordInfo

|   Properties   |   Description    |   Type   |
| -------------- | ---------------- | -------- |
| city           |       city       | `string` |
| hour           |       hour       | `number` |
| minute         |      minute      | `number` |
| timeZoneHour   | Time Zone Hours  | `number` |
| timeZoneMinute | Time zone minutes | `number` |

### world_clock.uninit

Recycle world clock data, corresponding to `init`

#### Type

```js
() => void
```

## Code example

```js
const world_clock = hmSensor.createSensor(hmSensor.id.WORLD_CLOCK)
world_clock.init()
const count = world_clock.getWorldClockCount()
if (count > 0) {
  const worldData = world_clock.getWorldClockInfo(0)
  console.log('worldName=' + worldData.city)
  console.log('worldHour=' + worldData.hour)
  console.log('worldMinute=' + worldData.minute)
}
world_clock.uninit()
```

---

## hmSetting.getBrightness()

_Source: `docs/watchface/api/hmSetting/getBrightness.mdx`_

Returns the screen brightness of the current device.

## Type

```ts
() => result
```

## Parameters

### result

|                          Description                               |   Type   |
| ------------------------------------------------------------------ | -------- |
| The screen brightness of the current device, in the range [0, 100] | `number` |

## Code example

```js
const result = hmSetting.getBrightness()
```

---

## hmSetting.getDateFormat()

_Source: `docs/watchface/api/hmSetting/getDateFormat.mdx`_

Return the current year, month and day order.

## Type

```ts
() => result
```

## Parameters

### result: number

| Value | Format |
| --- | -------- |
| `0` | year-month-day |
| `1` | day-month-year |
| `2` | month-day-year |

## Code example

```js
const dateFormat = hmSetting.getDateFormat()
```

---

## hmSetting.getDeviceInfo()

_Source: `docs/watchface/api/hmSetting/getDeviceInfo.mdx`_

Gets the device information.

## Type

```ts
() => deviceInfo
```

## Parameters

### deviceInfo: object

| Property     | Description                                       | Type     |
| ------------ | ------------------------------------------------- | -------- |
| width        | width of the device screen                        | `number` |
| height       | device screen height                              | `number` |
| screenShape  | Screen shape, `0`-square screen, `1`-round screen | `number` |
| deviceName   | device name                                       | `string` |
| keyNumber    | number of keys                                    | `number` |
| deviceSource | device code                                       | `number` |

## Code example

```js
const deviceInfo = hmSetting.getDeviceInfo()
```

---

## hmSetting.getDiskInfo()

_Source: `docs/watchface/api/hmSetting/getDiskInfo.mdx`_

Get disk information.

## Type

```ts
() => diskInfo
```

## Parameters

### diskInfo: object

|  Property |         Description       |   Type   |
| --------- | ------------------------- | -------- |
|   total   |           total space     | `number` |
|   free    |           free space      | `number` |
|    app    | js application space used | `number` |
| watchface |         watchface         | `number` |
|   music   |     space used for music  | `number` |
|   system  |       system used space   | `number` |

## Code example

```js
const diskInfo = hmSetting.getDiskInfo()
console.log(
  'disk Info:',
  diskInfo.total / 1024 / 1024,
  diskInfo.free / 1024 / 1024,
  diskInfo.app / 1024 / 1024,
  diskInfo.watchface / 1024 / 1024,
  diskInfo.music,
  diskInfo.system / 1024 / 1024
)
```

---

## hmSetting.getLanguage()

_Source: `docs/watchface/api/hmSetting/getLanguage.mdx`_

Returns the current language serial number.

## Type

```ts
() => result
```

## Parameters

### result

| Description                                                                                                                       | Type     |
| --------------------------------------------------------------------------------------------------------------------------------- | -------- |
| Language serial number, corresponding to country, reference [Multilingual Mapping](https://docs.zepp.com/docs/reference/related-resources/language-list/) | `number` |

## Code example

```js
const language = hmSetting.getLanguage()
```

---

## hmSetting.getMileageUnit()

_Source: `docs/watchface/api/hmSetting/getMileageUnit.mdx`_

Returns whether the current distance unit is metric or imperial.

This method is to get the units set by the user and does not represent the units of the data. The units of the data refer to the interface description of the corresponding data.

## Type

```ts
() => result
```

## Parameters

### result

|                                Description                              |   Type   |
| ----------------------------------------------------------------------- | -------- |
| The current distance unit, `0`:metric, `1`:imperial, others are invalid | `number` |

## Code example

```js
const mileageUnit = hmSetting.getMileageUnit()
```

---

## hmSetting.getScreenAutoBright()

_Source: `docs/watchface/api/hmSetting/getScreenAutoBright.mdx`_

Returns whether the current device has auto-brightness enabled.

If auto-brightness is currently turned on and the brightness is automatically adjusted by the light sensor, the `setBrightness` function will have no real effect.

## Type

```ts
() => result
```

## Return value

### result

|                                   Description                                        |   Type    |
| ------------------------------------------------------------------------------------ | --------- |
| Returns whether auto-brightness is enabled for the current device, `true` is enabled | `boolean` |

## Code example

```js
const isAutoBright = hmSetting.getScreenAutoBright()
```

---

## hmSetting.getScreenType()

_Source: `docs/watchface/api/hmSetting/getScreenType.mdx`_

Get the current screen Screen information.

## Type

```ts
() => screenType
```

## Parameters

### screenType: number

|                 Value             |                      Description                      |
| --------------------------------- | ----------------------------------------------------- |
|     `hmSetting.screen_type.APP`   |               Within the js application               |
| `hmSetting.screen_type.WATCHFACE` |               In the js table main screen             |
| `hmSetting.screen_type.SETTINGS`  | In the js application configuration or Watchface edit page |
|     `hmSetting.screen_type.AOD`   |               In the hibernation screen               |

## Code examples

```js
const screenType = hmSetting.getScreenType()
```

---

## hmSetting.getSleepTarget()

_Source: `docs/watchface/api/hmSetting/getSleepTarget.mdx`_

Get the user sleep target.

## Type

```ts
() => sleepTarget
```

## Parameters

### sleepTarget

|                       Description                     |   Type   |
| ----------------------------------------------------- | -------- |
| The user-set sleep target, default is `0`, in minutes | `number` |

## Code example

```js
const target = hmSetting.getSleepTarget()
```

---

## hmSetting.getTimeFormat()

_Source: `docs/watchface/api/hmSetting/getTimeFormat.mdx`_

Returns the current system-set time system.

## Type

```ts
() => result
```

## Parameters

### result: number

| Value | Format |
| --- | -------- |
| `0` | 12-hour system |
| `1` | 24-hour system |

## Code example

```js
const timeFormat = hmSetting.getTimeFormat()
```

---

## hmSetting.getUserData()

_Source: `docs/watchface/api/hmSetting/getUserData.mdx`_

Gets the user data.

All properties are `0` when no data is fetched.

## Type

```ts
() => userData
```

## Parameters

### userData: object

| Property | Description                                                                | Type      |
| -------- | -------------------------------------------------------------------------- | --------- |
| age      | The user's age, or `0` when there is no data                               | `number`  |
| height   | The user's height, a floating-point number, or `0` when there is no data   | `number`  |
| weight   | The user's weight, in floating point numbers, or `0` when there is no data | `number`  |
| gender   | `0`: MALE, `1`: FEMALE, `2`: UNSPECIFIED                                   | `boolean` |
| nickName | user nickname                                                              | `string`  |
| region   | User registration area (ISO standard)                                      | `string`  |

## Code example

```js
const age = hmSetting.getUserData().age
const height = hmSetting.getUserData().height
const weight = hmSetting.getUserData().weight
const gender = hmSetting.getUserData().gender
const nickName = hmSetting.getUserData().nickName
```

---

## hmSetting.getWeightTarget()

_Source: `docs/watchface/api/hmSetting/getWeightTarget.mdx`_

Get the user's weight target.

## Type

```ts
() => weightTarget
```

## Parameters

### weightTarget

|                       Description                 |   Type   |
| ------------------------------------------------- | -------- |
| user-set weight target, default is `0`, in kilogram | `number` |

## Code example

```js
const target = hmSetting.getWeightTarget()
```

---

## hmSetting.getWeightUnit()

_Source: `docs/watchface/api/hmSetting/getWeightUnit.mdx`_

Get the weight unit set by the user.

## Type

```ts
() => weightUnit
```

## Return value

### weightUnit: number

| Value | Description |
| ----- | ----------- |
|  `0`  |   Kilogram  |
|  `1`  |     Jin     |
|  `2`  |    Pound    |
|  `3`  |    Stone    |

## Code examples

```js
const unit = hmSetting.getWeightUnit()
```

---

## hmSetting.setBrightScreen(brightTime)

_Source: `docs/watchface/api/hmSetting/setBrightScreen.mdx`_

Set the bright screen time. When you need the screen to be always on, you can set a larger bright screen time.

## Type

```ts
(brightTime: number) => result
```

## Parameters

### brightTime

|                                       Description                            | Required |   Type   | Default |
| ---------------------------------------------------------------------------- |  -----   | -------- | ------- |
| The bright time of the current device, in seconds, in the range [1, 2147483] |   YES    | `number` |    -    |

### result

|                    Dscription               |   Type   |
| ------------------------------------------- | -------- |
| result, `0` means the setting is successful | `number` |

## Code example

```js
const result = hmSetting.setBrightScreen(10)
```

---

## hmSetting.setBrightScreenCancel()

_Source: `docs/watchface/api/hmSetting/setBrightScreenCancel.mdx`_

Cancel the bright screen time.

You need to call `setBrightScreenCancel` method in the app destroy function after you have called `setBrightScreen` method to set the bright screen time.

## Type

```ts
() => result
```

## Parameters

### result

|                           Description                             |   Type   |
| ----------------------------------------------------------------- | -------- |
| The result of the operation, `0` means the setting was successful | `number` |

## Code example

```js
hmSetting.setBrightScreen(10)
hmSetting.setBrightScreenCancel()
```

---

## hmSetting.setBrightness(brightness)

_Source: `docs/watchface/api/hmSetting/setBrightness.mdx`_

Sets the screen brightness of the current device, in the range [0, 100].

If auto-brightness is currently turned on and the brightness is automatically adjusted by the light sensor, the `setBrightness` function will have no real effect. You need to turn off auto-brightness first and then set the screen brightness.

If you exit the page, you need to consider whether you need to set the brightness back to the original one.

## Type

```ts
(brightness: number) => result
```

## Parameters

### brightness

|                           Description                    | Required |   Type   | Default |
| -------------------------------------------------------- | -------- | -------- | ------ |
| Set the brightness of the current device, range [0, 100] |    Yes   | `number` |   -    |

### result

|                     Description             |   Type   |
| ------------------------------------------- | -------- |
| result, `0` means the setting is successful | `number` |

## Code example

```js
const result = hmSetting.setBrightness(50)
```

---

## hmSetting.setScreenAutoBright(isAutoBright)

_Source: `docs/watchface/api/hmSetting/setScreenAutoBright.mdx`_

Set whether auto-brightness is enabled or not.

If auto-brightness is currently turned on and the brightness is automatically adjusted by the light sensor, the `setBrightness` function will have no real effect.

## Type

```ts
(isAutoBright: boolean) => result
```

## Parameters

### isAutoBright

|                 Description            | Required |     Type   | Default |
| -------------------------------------- | -------- | ---------- | ------ |
|Whether to open the automatic brightness|   YES    |  `boolean` |   -    |

### result

|                   Description               |   Type   |
| ------------------------------------------- | -------- |
| result, `0` means the setting is successful | `number` |

## Code example

```js
const result = hmSetting.setScreenAutoBright(true)
```

---

## hmSetting.setScreenOff()

_Source: `docs/watchface/api/hmSetting/setScreenOff.mdx`_

Call `setScreenOff` to rest the screen.

## Type

```ts
() => result
```

## Parameters

### result

|                               Description                         |   Type   |
| ----------------------------------------------------------------- | -------- |
| The result of the operation, `0` means the setting was successful | `number` |

## Code example

```js
const result = hmSetting.setScreenOff()
```

---

## hmUI.createWidget(widgetId, option)

_Source: `docs/watchface/api/hmUI/createWidget.mdx`_

Create UI widgets.

## Type

```ts
(widgetId: WIDGET_ID, option?: Option) => widget: WIDGET
```

## Parameters

| Parameter | Description                                                  | Required | Type |
| --------- | ------------------------------------------------------------ | -------- | ---- |
| widgetId  | The ID of the component to be created. (Reference WIDGET_ID) | YES      | -    |
| option    | Parameters.                                                  | NO       | -    |
| widget    | The instance of component.                                   | -        | -    |

### WIDGET_ID

| Value                | Description                                                             |
| -------------------- | ----------------------------------------------------------------------- |
| `hmUI.widget.BUTTON` | Button widget ID.                                                       |
| IMG`                 | Image widget ID.                                                        |
| ...                  | The rest of the values are not listed, refer to the `widget` directory. |

### WIDGET

| Description          | Type     |
| -------------------- | -------- |
| Widget object | `object` |

## Code examples

> Reference to a widget example.

## Widget Display Level

Set `show_level` when creating a widget to specify which watch face states display it.

| State                   | Property                      |
| ----------------------- | ----------------------------- |
| Normal display          | `hmUI.show_level.ONLY_NORMAL` |
| Always-on display (AOD) | `hmUI.show_level.ONLY_AOD`    |
| Edit mode               | `hmUI.show_level.ONLY_EDIT`   |

### Example Code

Use `|` to display the widget in both normal display and AOD.

```js
const widget = hmUI.createWidget(hmUI.widget.IMG, {
  x: 158,
  y: 218,
  w: 112,
  h: 136,
  alpha: 100,
  src: 'a.png',
  show_level: hmUI.show_level.ONLY_NORMAL | hmUI.show_level.ONLY_AOD
})
```

---

## hmUI.deleteWidget(widget)

_Source: `docs/watchface/api/hmUI/deleteWidget.mdx`_

Delete the UI widget.

## Type

```ts
(widget: WIDGET) => void
```

## Parameters

### WIDGET

| Description                                    | Type     |
| ---------------------------------------------- | -------- |
| widget object, returned by `hmUI.createWidget` | `number` |

## Code examples

```js
Page({
  build() {
    const img = hmUI.createWidget(hmUI.widget.IMG, {
      x: 125,
      y: 125,
      src: 'zeppos.png'
    })

    hmUI.deleteWidget(img)
  }
})
```

---

## widget.getProperty(key)

_Source: `docs/watchface/api/hmUI/getProperty.mdx`_

Get the UI widget properties, use `widget.getProperty(hmUI.prop.MORE, {})` to get all the properties of the widget.

## Type

```ts
(key: any) => result
```

## Parameters

| Parameter | Description            | Type |
| --------- | ---------------------- | ----- |
| key       | The value of property. | `any` |

## Code example

```js
const img_bkg = hmUI.createWidget(hmUI.widget.IMG)
const prop = img_bkg.getProperty(hmUI.prop.MORE, {})
const { angle, w, h } = prop

const imgHeight = img_bkg.getProperty(hmUI.prop.H)
```

> **⚠️ Caution**
>
> At this stage, some widgets do not support property acquisition, it is recommended to try to get first, if you can not get the value, you can refer to the following code snippet, manually maintain a variable in the current page to record the corresponding property changes

```js
Page({
  state: {
    buttonY: 0
  },
  build() {
    this.state.buttonY = 300

    hmUI.createWidget(hmUI.widget.BUTTON, {
      y: this.state.buttonY,
      // ...
    })

    hmUI.showToast({
      text: this.state.buttonY
    })
  }
})
```

---

## widget.setProperty(propertyId, val)

_Source: `docs/watchface/api/hmUI/setProperty.mdx`_

Set the properties of the UI widget.

## Type

```ts
(propertyId: string, val: any) => void
```

## Parameters

|  Parameter |                                           Description                                                                            |     Type     |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| propertyId |                                        The property of ID.                                                                       | `PropertyId` |
| val        | Set the value. (when property is `hmUI.prop.MORE`, val is used in the same way as createWidget's option, which can set multiple parameters.) | `any` |

### PropertyId

List the properties commonly supported by the components.

| Properties | Description                                                                  |    Type   |
| ---------- | ---------------------------------------------------------------------------- | --------- |
| x          | The x-axis coordinate of the component.                                      | `number` |
| y          | The y-axis coordinate of the component.                                      | `number` |
| w          | The width of the component.                                                  | `number` |
| h          | The height of the component.                                                 | `number` |
| VISIBLE    | Whether the widget is visible or not, `true` is visible, `false` is not, this property does not support `setProperty(hmUI.prop.MORE, {})`, only `setProperty` sets the `VISIBLE` property alone | `boolean` |

## Code example

```js
const button = hmUI.createWidget(hmUI.widget.BUTTON, Param)
button.setProperty(hmUI.prop.VISIBLE, false)

const text = hmUI.createWidget(hmUI.widget.TEXT, Param)
text.setProperty(hmUI.prop.MORE, {
  x: 0,
  y: 0,
  w: 200,
  h: 200,
  text: 'hello',
  color: 0x34e073,
  align_h: hmUI.align.LEFT
})
```

---

## ARC

_Source: `docs/watchface/api/hmUI/widget/ARC.mdx`_

[Image: arc_sample]

Arc widget to display arc progress. Support setting line width, color, start and end angle.

## Create UI widget

```js
const arc = hmUI.createWidget(hmUI.widget.ARC, Param)
```

## Type

### Param: object

| Properties        | Description                                                                                |  Required | Type     |
| ----------------- | ------------------------------------------------------------------------------------------ | --------- | -------- |
| x                 | The x-coordinate of components                                                             | YES       | `number` |
| y                 | The y-coordinate of components                                                             | YES       | `number` |
| w                 | The width of components                                                                    | YES       | `number` |
| h                 | The height of components                                                                   | YES       | `number` |
| radius            | Radius                                                                                     | YES       | `number` |
| start_angle       | The angle at the beginning of the arc. (0 degrees is the positive three o'clock direction) | YES       | `number` |
| end_angle         | The angle at the end of the arc. (0 degrees is the positive three o'clock direction)       | YES       | `number` |
| line_width        | Width of circular arc.                                                                     | YES       | `number` |
| color             | Color of circular arc.                                                                     | YES       | `number` |

## Code example

```js
Page({
  build() {
    const arc = hmUI.createWidget(hmUI.widget.ARC, {
      x: 100,
      y: 100,
      w: 250,
      h: 250,
      start_angle: -90,
      end_angle: 90,
      color: 0xfc6950,
      line_width: 20
    })

    arc.addEventListener(hmUI.event.CLICK_DOWN, (info) => {
      arc.setProperty(hmUI.prop.MORE, {
        y: 150
      })
    })
  }
})
```

---

## ARC_PROGRESS

_Source: `docs/watchface/api/hmUI/widget/ARC_PROGRESS.mdx`_

Arc progress widget draws arc progress, supports start angle, line width, end angle, color, progress scale.

## Create UI widget

```js
const arcProgress = hmUI.createWidget(hmUI.widget.ARC_PROGRESS, Param)
```

## Type

### Param: object

| Properties        | Description                                                                                |  Required | Type     |
| ----------------- | ------------------------------------------------------------------------------------------ | --------- | -------- |
| center_x          | Center of circle x                                                                         | YES       | `number` |
| center_y          | Center of circle y                                                                         | YES       | `number` |
| radius            | Radius                                                                                     | YES       | `number` |
| start_angle       | The angle at the beginning of the arc. (0 degrees is the positive three o'clock direction) | YES       | `number` |
| end_angle         | The angle at the end of the arc. (0 degrees is the positive three o'clock direction)       | YES       | `number` |
| line_width        | Width of circular arc.                                                                     | YES       | `number` |
| color             | Color of circular arc.                                                                     | YES       | `number` |
| src_bg            | Background images.                                                                         | NO        | `string` |
| level             | The scale of arc progress. [0-100]                                                         | NO        | `number` |

## Code example

```js
const arcProgress = hmUI.createWidget(hmUI.widget.ARC_PROGRESS)
arcProgress.setProperty(hmUI.prop.MORE, {
  center_x: 100,
  center_y: 100,
  radius: 200,
  start_angle: -90,
  end_angle: 90,
  color: 0x34e073,
  line_width: 10,
  level: 50
})
```

---

## BUTTON

_Source: `docs/watchface/api/hmUI/widget/BUTTON.mdx`_

[Image: button_sample]

The button widget supports setting images and colors for normal and pressed states.

## Create UI widget

```js
const button = hmUI.createWidget(hmUI.widget.BUTTON, Param)
```

## Type

### Param: object

| Properties   | Description                                                                                              | Required | Type        |
| ------------ | -------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| x            | The x-coordinate of components                                                                           | YES      | `number`    |
| y            | The y-coordinate of components                                                                           | YES      | `number`    |
| w            | The width of components;If set to `-1`, the size of normal_src is preferred, otherwise the default is `100`. | YES      | `number`    |
| h            | The height of components;If set to `-1`, the size of normal_src is preferred, otherwise the default is `40`. | YES      | `number`    |
| text         | Text displayed on the button.                                                                            | YES      | `string`    |
| color        | The color of the text.                                                                                   | NO       | `number`    |
| text_size    | The font size of the text.                                                                               | NO       | `number`    |
| press_src    | The image of background displayed when pressed. Need to be used with `normal_src`.                       | NO       | `string`    |
| normal_src   | Normal state of the background image. Need to be used with `press_src`.                                  | NO       | `string`    |
| press_color  | The color of background when pressed. Need to be used with `normal_color`.                               | NO       | `number`    |
| normal_color | The color of normal state background. Need to be used with `press_color`.                                | NO       | `number`    |
| radius       | Rounded corners when using color as button background.                                                   | NO       | `number`    |
| click_func   | Callbacks for button clicks.                                                                             | NO       | `ClickFunc` |

> **⚠️ Caution**
>
>
> - When neither the background nor the color of the button is set, the default click state background color is used (normal black click gray)
> - When both the background and color of the button are set, the background color is used instead of the background image.
> - The radius field is only useful when the background color is set
> - background color `normal_color` and `press_color` need to be set at the same time for the background color to take effect
> - The background color `normal_src` and the press background color `press_color` need to be set at the same time for the background color to take effect
> - When using [`widget.setProperty`](https://docs.zepp.com/docs/watchface/api/hmUI/setProperty/) API to modify `BUTTON` widget properties, you need to pass in the required fields `x`, `y`, `w`, `h` (refer to the code example)

### ClickFunc

```js
(button: Button) => void
```

The `button` instance created by the `createWidget` method.

## Code example

> **💡 Tip**
>
> Please refer to [Design Resources](https://docs.zepp.com/docs/reference/related-resources/design-resources/) for the image resources in the code example

```js
Page({
  build() {
    const img_button = hmUI.createWidget(hmUI.widget.BUTTON, {
      x: (480 - 96) / 2,
      y: 120,
      text: 'Hello',
      w: -1,
      h: -1,
      normal_src: 'button_normal.png',
      press_src: 'button_press.png',
      click_func: () => {
        console.log('button click')
      }
    })

    hmUI.createWidget(hmUI.widget.BUTTON, {
      x: (480 - 400) / 2,
      y: 240,
      w: 400,
      h: 100,
      radius: 12,
      normal_color: 0xfc6950,
      press_color: 0xfeb4a8,
      text: 'Hello',
      click_func: (button_widget) => {
        button_widget.setProperty(hmUI.prop.MORE, {
          x: (480 - 400) / 2,
          y: 300,
          w: 400,
          h: 100
        })
      }
    })
  }
})
```

---

## CIRCLE

_Source: `docs/watchface/api/hmUI/widget/CIRCLE.mdx`_

[Image: circle_sample]

Draws a circle with support for color, transparency, and other properties.

## Creating UI components

```js
const circle = hmUI.createWidget(hmUI.widget.CIRCLE, Param)
```

## Type

### Param: object

| Properties | Description                                  | Required | Type     |
| ---------- | -------------------------------------------- | -------- | -------- |
| center_x   | Center of circle x.                          | YES      | `number` |
| center_y   | Center of circle y.                          | YES      | `number` |
| radius     | Radius.                                      | YES      | `number` |
| color      | Color 16-increment value.                    | YES      | `number` |
| alpha      | Transparency.[0-255] 0 for full transparency | NO       | `number` |

## Code example

```js
Page({
  build() {
    const circle = hmUI.createWidget(hmUI.widget.CIRCLE, {
      center_x: 240,
      center_y: 240,
      radius: 120,
      color: 0xfc6950,
      alpha: 200
    })
  }
})
```

---

## DATE_POINTER

_Source: `docs/watchface/api/hmUI/widget/DATE_POINTER.mdx`_

| Value           | Description |
| --------------- | ----------- |
| hmUI.date.MONTH | month       |
| hmUI.date.DAY   | day         |
| hmUI.date.WEEK  | Day of the week |

## Code example

```js
let week = hmUI.createWidget(hmUI.widget.DATE_POINTER, {
  scale_x: 0,
  scale_x: 0, scale_y: 0,
  scale_sc: 'bg.png', // Background image, optional.
  scale_tc: 'bg.png',
  scale_en: 'bg.png',
  center_x: 100,
  center_y: 100,
  src: 'pointer.png', // Image.
  posX: 0,
  posY: 0,
  cover_x: 0, //Pointer above the hat.
  cover_y: 0,
  cover_path: 'cover.png',
  start_angle: 0, //Point 0 is positive. You can write negative numbers.
  end_angle: 180,
  type: hmUI.date.WEEK //Refer to the table above.
})
```

---

## DELEGATE

_Source: `docs/watchface/api/hmUI/widget/DELEGATE.mdx`_

## Watchface Lifecycle

The DELEGATE widget can be used to monitor the Watchface lifecycle. It is a virtual widget that does not render any content and only handles lifecycle events.

| Callback Name | Description |
| ------------ | ----------- |
| resume_call  | Triggered when Watchface first launches or returns from other screens |
| pause_call   | Triggered when sliding to secondary widget, notifications, shortcut cards, entering app list, or launching other apps from Watchface |

## Code Example

```js
const widgetDelegate = hmUI.createWidget(hmUI.widget.WIDGET_DELEGATE, {
  resume_call: function () {
    console.log('Watchface resume')
  },
  pause_call: function () {
    console.log('Watchface pause')
  }
})
```

---

## FILL_RECT

_Source: `docs/watchface/api/hmUI/widget/FILL_RECT.mdx`_

[Image: fill_rect_sample]

The Fill Rectangle widget is used to draw a solid color rectangular area.

> **⚠️ Caution**
>
> At this stage, if you change the properties of the widget by means of `setProperty(hmUI.prop.MORE, Params)`, you must pass `x`, `y`, `w`, `h` properties, see the sample code for details.

## Create UI widget

```js
const fillRect = hmUI.createWidget(hmUI.widget.FILL_RECT, Param)
```

## Type

### Param: object

| Properties | Description                    | Required | Type     |
| ---------- | ------------------------------ | -------- | -------- |
| x          | The x-coordinate of component. | YES      | `number` |
| y          | The y-coordinate of component. | YES      | `number` |
| w          | The width of component.        | YES      | `number` |
| h          | The height of the component.   | YES      | `number` |
| color      | The color of component.        | YES      | `number` |
| radius     | The radius of component.       | NO       | `number` |
| angle      | The angle of component.        | NO       | `number` |

## Code example

```js
Page({
  build() {
    const fill_rect = hmUI.createWidget(hmUI.widget.FILL_RECT, {
      x: 125,
      y: 125,
      w: 230,
      h: 150,
      radius: 20,
      color: 0xfc6950
    })

    fill_rect.addEventListener(hmUI.event.CLICK_DOWN, (info) => {
      fill_rect.setProperty(hmUI.prop.MORE, {
        x: 125,
        y: 200,
        w: 230,
        h: 150
      })
    })
  }
})
```

---

## GRADKIENT_POLYLINE

_Source: `docs/watchface/api/hmUI/widget/GRADKIENT_POLYLINE.mdx`_

[Image: Gradient polyline chart]

## Code example

```js
//Clear the canvas each time you set_more.
const lineDatas = [
  { x: 0, y: 0 },
  { x: 100, y: 10 },
  { x: 200, y: 50 }
]
var widget = hmUI.createWidget(hmUI.widget.GRADKIENT_POLYLINE, {
  x: 0,
  y: 0,
  w: 480,
  h: 200,
  type: hmUI.data_type.SLEEP //If you set the type, the function below can be used to let the firmware draw the data, currently only HEART and SLEEP are supported.
})
//JS draws the data.
widget.clear() //clear the canvas
widget.addLine({
  //Add line.
  data: lineDatas,
  count: lineDatas.length
})
widget.addPoint({
  //Add point.
  data: lineDatas,
  count: lineDatas.length
})
```

---

## IMG

_Source: `docs/watchface/api/hmUI/widget/IMG.mdx`_

[Image: img_sample]

The image widget is used to display images and supports image rotation.

> **💡 Tip**
>
> 1. Recommend using 24-bit or 32-bit png format images with RGB or RGBA color scheme.
> 2. The parameters of the image widget are recommended to be understood in conjunction with the image example below.

## Create UI widget

```js
const img = hmUI.createWidget(hmUI.widget.IMG, Param)
```

## Type

### Param: object

| Properties | Description                                                                                                         | Required | Type     |
| ---------- | ------------------------------------------------------------------------------------------------------------------- | -------- | -------- |
| src        | The path of the image. Reference [folder-structure structure](https://docs.zepp.com/docs/guides/architecture/folder-structure/) | YES      | `string` |
| w          | The width of the component. If not passed then set the width of the image itself                                    | NO       | `number` |
| h          | The height of the component. If not passed then set the height of the image itself                                  | NO       | `number` |
| x          | The x-axis coordinate of the component.                                                                             | YES      | `number` |
| y          | The y-axis coordinate of the component.                                                                             | YES      | `number` |
| pos_x      | Horizontal offset of the image relative to the widget coordinates.                                                  | NO       | `number` |
| pos_y      | Vertical offset of the image relative to the widget coordinates.                                                   | NO       | `number` |
| angle      | The rotation angle of the picture (the 12-point direction is 0 degrees).                                            | NO       | `number` |
| center_x   | The rotation center of the picture.                                                                                 | NO       | `number` |
| center_y   | The rotation center of the picture.                                                                                 | NO       | `number` |

## Image example

> **⚠️ Caution**
>
> The `w` and `h` are the width and height of the image widget, while the IMG area is the display boundary of the image resource, whose width and height cannot be set individually for the time being, the value depends on the size of the image resource file itself, i.e. it cannot be scaled.

[Image: axis]

[Image: rotate]

## Code example

```js
Page({
  build() {
    const img = hmUI.createWidget(hmUI.widget.IMG, {
      x: 125,
      y: 125,
      src: 'zeppos.png'
    })
    img.addEventListener(hmUI.event.CLICK_DOWN, (info) => {
      img.setProperty(hmUI.prop.MORE, {
        y: 200
      })
    })
  }
})
```

```js
Page({
  build() {
    const img_hour = hmUI.createWidget(hmUI.widget.IMG)
    img_hour.setProperty(hmUI.prop.MORE, {
      x: 0,
      y: 0,
      w: 454,
      h: 454,
      pos_x: 454 / 2 - 27,
      pos_y: 50 + 50,
      center_x: 454 / 2,
      center_y: 454 / 2,
      src: 'hour.png',
      angle: 30
    })
  }
})
```

---

## IMG_ANIM

_Source: `docs/watchface/api/hmUI/widget/IMG_ANIM.mdx`_

[Image: img_anim_sample]

Play the pre-given image at the set frame rate to create an animation effect.

## Create UI widget

```js
const imgAnim = hmUI.createWidget(hmUI.widget.IMG_ANIM, Param)
```

## Type

### Param: object

| Properties            | Description                                                                                                                                                        | Required | Type       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- | ---------- |
| x                     | The x-coordinate of animation.                                                                                                                                     | YES      | `number`   |
| y                     | The y-coordinate of animation.                                                                                                                                     | YES      | `number`   |
| anim_path             | The path to the image for animation.                                                                                                                               | YES      | `string`   |
| anim_prefix           | The name to the image for animation.                                                                                                                               | YES      | `string`   |
| anim_ext              | Image extensions.                                                                                                                                                  | YES      | `string`   |
| anim_fps              | Number of frames of animation.                                                                                                                                     | YES      | `number`   |
| repeat_count          | Number of animation repetitions, can be set `0`: infinite repetition, `1`: single repetition.                                                                      | YES      | `number`   |
| anim_repeat           | Whether to repeat the playback; this value is true if repeat_count is 0.                                                                                           | NO       | `boolean`  |
| anim_size             | The number of images.                                                                                                                                              | YES      | `number`   |
| anim_status           | The status of animation; Reference `hmUI.anim_status`                                                                                                              | YES      | `number`   |
| anim_complete_call    | This function is callback when the animation is executed successfully. `repeat_count` is invalid if `0`. Parameters `anim` is an instance to create the animation. | NO       | `function` |
| display_on_restart    | Whether to restart the animation when the watchface resume triggers                                                                                                | NO       | `boolean`  |
| anim_auto_resume_call | When `display_on_restart` is set to `true`, this callback function will be called before the animation is played automatically and then replayed                   | NO       | `function` |
| step                  | Frame animation step, will skip frames when greater than `1`.                                                                                                      | NO       | `number`   |
| default_frame_index   | Index of displayed sequence frames in power saving mode                                                                                                            | NO       | `number`   |

### Supported properties `hmUI.anim_status`

Please pay attention to the animation order of the current settings when setting animation properties, the widget has been protected internally.

| Value                   | Description                                                                            |
| ----------------------- | -------------------------------------------------------------------------------------- |
| hmUI.anim_status.START  | Start animation; only pause stop is allowed to be called after starting the animation. |
| hmUI.anim_status.PAUSE  | Pause animation; can only be called after starting the animation and resuming it.      |
| hmUI.anim_status.RESUME | Resume animation; can only be called after pausing the animation.                      |
| hmUI.anim_status.STOP   | Stop animation; can only be called after starting the animation and resuming it.       |

### Get animation status Return type boolean

| Value                     | Description                       |
| ------------------------- | --------------------------------- |
| hmUI.prop.ANIM_IS_RUNINNG | Is the animation running.         |
| hmUI.prop.ANIM_IS_PAUSE   | Whether the animation is paused.  |
| hmUI.prop.ANIM_IS_STOP    | Whether the animation is stopped. |

## Code example

> **💡 Tip**
>
> Please refer to [Design Resources](https://docs.zepp.com/docs/reference/related-resources/design-resources/) for the image resources in the code example

```tree
// Resource Storage Directory
.
└── assets
        └── gtr-3
                └── anim // anim_path
                        ├── animation_0.png
                        ├── animation_1.png
                        ├── animation_2.png
                        ├── animation_3.png
                        ├── animation_4.png
                        └── animation_5.png
```

```js
Page({
  build() {
    const imgAnimation = hmUI.createWidget(hmUI.widget.IMG_ANIM, {
      anim_path: 'anim',
      anim_prefix: 'animation',
      anim_ext: 'png',
      anim_fps: 60,
      anim_size: 36,
      repeat_count: 1,
      anim_status: 3,
      x: 208,
      y: 230,
      anim_complete_call: () => {
        console.log('animation complete')
      }
    })

    imgAnimation.setProperty(hmUI.prop.ANIM_STATUS, hmUI.anim_status.START)
    imgAnimation.addEventListener(hmUI.event.CLICK_DOWN, () => {
      const isRunning = imgAnimation.getProperty(hmUI.prop.ANIM_IS_RUNINNG)

      if (!isRunning) {
        imgAnimation.setProperty(hmUI.prop.ANIM_STATUS, hmUI.anim_status.START)
      }
    })
  }
})
```

---

## IMG_CLICK

_Source: `docs/watchface/api/hmUI/widget/IMG_CLICK.mdx`_

## Code examples

```js
let click = hmUI.createWidget(hmUI.widget.IMG_CLICK, {
  x: 329,
  y: 337,
  w: 40,
  h: 23,
  src: rootPath + 'click.png', // Image to be displayed when clicked.
  type: hmUI.data_type.STRESS
  //Must write.The action to jump.
})
```

---

## IMG_DATE

_Source: `docs/watchface/api/hmUI/widget/IMG_DATE.mdx`_

[Image: Date image text widget]

## Code example

```js
const fontArray = []
const status = hmUI.createWidget(hmUI.widget.IMG_DATE, {
  year_startX: 0,
  year_startY: 0,
  year_unit_sc: 'unit.png', // Unit
  year_unit_tc: 'unit.png',
  year_unit_en: 'unit.png',
  year_align: hmUI.align.LEFT,
  year_space: 1, // Spacing of text.
  year_zero: 1, // Whether to make up zeroes.
  year_follow: 1, // Whether to follow.
  year_en_array: fontArray,
  year_sc_array: fontArray,
  year_tc_array: fontArray,
  year_is_character: true // This field is invalid for the year and defaults to false. When true, the incoming images are 12 for the month and 31 for the day.
  // Month and day as above, need to replace the prefix with month/day.
})
```

- year_is_character year set this field is invalid.
- xx_follow is whether to follow or not. If month is set to 1, there is no need to specify x y for month. It will follow the month day after the year is drawn.
- Once xx_is_character is set to true month must upload 12 sheets day upload 31 sheets, otherwise there will be an error.

---

## IMG_FILL

_Source: `docs/watchface/api/hmUI/widget/IMG_FILL.mdx`_

> Supported on devices with `API_LEVEL 2.0` and above. Watchface development uses `hmUI` / `hmSensor` watchface APIs rather than Mini Program `API_LEVEL 2.0+` `@zos/*` module syntax.

Stitches and tiles an array of images inside a clipped viewport with configurable horizontal or vertical scroll offset.

## Create UI widget

```js
const imgFill = hmUI.createWidget(hmUI.widget.IMG_FILL, Param)
```

## Type

### Param: object

| Properties   | Description | Required | Type |
| ------------ | ----------- | -------- | ---- |
| x            | x-coordinate of the viewport | YES | `number` |
| y            | y-coordinate of the viewport | YES | `number` |
| w            | Width of the viewport | YES | `number` |
| h            | Height of the viewport | YES | `number` |
| pos_x        | Horizontal offset of the stitched image content (default `0`) | NO | `number` |
| pos_y        | Vertical offset of the stitched image content (default `0`) | NO | `number` |
| image_array  | Array of image resource paths | YES | `Array<string>` |
| image_length | Number of images in `image_array` | NO | `number` |
| loop         | Whether to wrap images seamlessly when scrolling (default `false`) | NO | `boolean` |
| direction    | Layout direction: `0` (horizontal, default) or `1` (vertical) | NO | `number` |
| show_level   | Display level (`hmUI.show_level.ONLY_NORMAL`, `ONLY_AOD`, `ONLY_EDIT`) | NO | `number` |

## Dynamic offset updates

Update the displayed offset at runtime via `setProperty`:

- `imgFill.setProperty(hmUI.prop.POS_X, offset)`
- `imgFill.setProperty(hmUI.prop.POS_Y, offset)`

## Code example

```js
const imgFill = hmUI.createWidget(hmUI.widget.IMG_FILL, {
  x: 40,
  y: 120,
  w: 400,
  h: 120,
  pos_x: 0,
  pos_y: 0,
  image_array: ['strip_1.png', 'strip_2.png', 'strip_3.png'],
  image_length: 3,
  loop: true,
  direction: 0,
  show_level: hmUI.show_level.ONLY_NORMAL
})

imgFill.setProperty(hmUI.prop.POS_X, 60)
```

---

## IMG_GROUP

_Source: `docs/watchface/api/hmUI/widget/IMG_GROUP.mdx`_

> Supported on devices with `API_LEVEL 2.0` and above. Watchface development uses `hmUI` / `hmSensor` watchface APIs rather than Mini Program `API_LEVEL 2.0+` `@zos/*` module syntax.

Photo carousel widget for watchfaces that switches between multiple images on screen wake, wrist raise, tap, or returning to the watchface.

## Create UI widget

```js
const imgGroup = hmUI.createWidget(hmUI.widget.IMG_GROUP, Param)
```

## Type

### Param: object

| Properties   | Description | Required | Type |
| ------------ | ----------- | -------- | ---- |
| x            | x-coordinate of the widget | YES | `number` |
| y            | y-coordinate of the widget | YES | `number` |
| w            | Width of the widget | NO | `number` |
| h            | Height of the widget | NO | `number` |
| image_array  | Array of image resource paths | YES | `Array<string>` |
| image_length | Number of images in `image_array` (defaults to `image_array.length`) | NO | `number` |
| src          | Fallback image path when `image_array` is empty or fails to load | NO | `string` |
| mode         | Switch mode: `0` (switch when returning to watchface from other app pages); `1` (also switch when returning from shortcut cards, control center, or notification center). Both modes switch on screen wake, wrist raise, and tap | NO | `number` |
| show_level   | Display level (`hmUI.show_level.ONLY_NORMAL`, `ONLY_AOD`, `ONLY_EDIT`) | NO | `number` |

## Code example

```js
const imgGroup = hmUI.createWidget(hmUI.widget.IMG_GROUP, {
  x: 0,
  y: 0,
  w: 480,
  h: 480,
  image_array: ['bg_1.png', 'bg_2.png', 'bg_3.png'],
  image_length: 3,
  src: 'bg_default.png',
  mode: 1,
  show_level: hmUI.show_level.ONLY_NORMAL
})
```

---

## IMG_LEVEL

_Source: `docs/watchface/api/hmUI/widget/IMG_LEVEL.mdx`_

[Image: img_level_sample]

Given an array of pictures, display the corresponding pictures according to the progress (the `level` property).

## Create UI widget

```js
const imgLevel = hmUI.createWidget(hmUI.widget.IMG_LEVEL, Param)
```

## Type

### Param: object

| Properties   | Description                            | Required | Type |
| ------------ | ---------------------------------------| -------- | -------- |
| x            | The x-coordinate of component.         | Yes | `number` |
| y            | The y-coordinate of component.         | Yes | `number` |
| image_array  | Array of images.                       | Yes | `Array<string>` |
| image_length | Size of array.                         | yes | `number` |
| w            | The width of the component.(optional)  | NO | `number` |
| h            | The height of the component.(optional) | NO | `number` |
| level        | Picture drawn [0-image_length]         | NO | `number` |

- If one of `w` / `h` is not written, it will go to `image_array` to read the width and height of the image as the width and height of the component.

## Code example

```js
const imgArray = ['1.png', '2.png', '3.png']
const imgLevel = hmUI.createWidget(hmUI.widget.IMG_LEVEL, {
  x: 0,
  y: 0,
  w: 480,
  h: 480,
  image_array: imgArray,
  image_length: 3,
  level: 2 // level is 2. Draw the second picture.
})
```

---

## IMG_POINTER

_Source: `docs/watchface/api/hmUI/widget/IMG_POINTER.mdx`_

The widget area is full screen. The widget uses a picture to achieve a pointer rotation effect by setting its rotation center and rotation angle.

The data progress can be displayed by binding the data type `hmUI.data_type.*`.

## Create UI widget

```js
const imgPointer = hmUI.createWidget(hmUI.widget.IMG_POINTER, Param)
```

## Type

### Param: object

| Properties      | Description                                                                                   | Required | Type     |
| --------------- | --------------------------------------------------------------------------------------------- | -------- | -------- |
| src             | Image path, the name of the file in the `/assets` directory (relative path)                   | YES      | `string` |
| x               | Pointer to the image's own center of rotation x coordinates                                   | YES      | `number` |
| y               | The y-coordinate of the center of rotation of the pointer image itself                        | YES      | `number` |
| center_x        | Widget rotation center x coordinates                                                          | YES      | `number` |
| center_y        | Widget rotation center y coordinates                                                          | YES      | `number` |
| angle           | Image rotation angle, 0 degrees in 12-point direction                                         | NO       | `number` |
| start_angle     | Start angle of the rotation range, default `0`                                                | NO       | `number` |
| end_angle       | End angle of the rotation range, default `360`                                                | NO       | `number` |
| type            | Binding data type, see [`hmUI.data_type`](https://docs.zepp.com/docs/watchface/api/hmUI/widget/data_type/)                                    | NO       | `number` |
| invalid_visible | When setting `type`, whether or not to show the pointer if it is invalid data, default `true` | NO       | `number` |

## Code example

```js
const imgPointer = hmUI.createWidget(hmUI.widget.IMG_POINTER, {
  src: rootPath + 'hour.png',
  center_x: 227,
  center_y: 227,
  x: 22,
  y: 121,
  angle: 245
})
```

---

## IMG_PROGRESS

_Source: `docs/watchface/api/hmUI/widget/IMG_PROGRESS.mdx`_

Display the images sequentially according to the given order.

## Create UI widget

```js
const imgProgress = hmUI.createWidget(hmUI.widget.IMG_PROGRESS, Param)
```

## Type

### Param: object

| Properties   | Description                            | Required | Type |
| ------------ | -------------------------------------- | -------- | -------- |
| x            | 	Array of x-coordinates of the images. | YES | `array` |
| y            | 	Array of y-coordinates of the images. | YES | `array` |
| image_array  |  Array of images                       | YES | `array` |
| image_length | The length of the array.               | YES | `number` |
| level        | Progress level [1-image_length].       | NO | `number` |

## Code example

```js
const xArray = [100, 200, 300]
const yArray = [100, 200, 300]
const imgArray = ['1.png', '2.png', '3.png']
const imgProgress = hmUI.createWidget(hmUI.widget.IMG_PROGRESS, {
  x: xArray,
  y: yArray,
  image_array: imgArray,
  image_length: 3,
  level: 2 //level is 2.Draw the second picture.
})
```

---

## IMG_STATUS

_Source: `docs/watchface/api/hmUI/widget/IMG_STATUS.mdx`_

Displays a status icon bound to a watch system status flag (alarm, Bluetooth disconnect, Do Not Disturb, or lock screen).

## Create UI widget

```js
const status = hmUI.createWidget(hmUI.widget.IMG_STATUS, Param)
```

## Type

### Param: object

| Properties | Description | Required | Type |
| ---------- | ----------- | -------- | ---- |
| x          | x-coordinate of the icon | YES | `number` |
| y          | y-coordinate of the icon | YES | `number` |
| w          | Width of the icon (defaults to image width) | NO | `number` |
| h          | Height of the icon (defaults to image height) | NO | `number` |
| type       | System status type (`hmUI.system_status.*`) | YES | `number` |
| src        | Image resource path | YES | `string` |
| show_level | Display level (`hmUI.show_level.ONLY_NORMAL`, `ONLY_AOD`, `ONLY_EDIT`) | NO | `number` |

### `hmUI.system_status` values

| Value                         | Description          |
| ----------------------------- | -------------------- |
| `hmUI.system_status.CLOCK`      | Alarm clock on       |
| `hmUI.system_status.DISCONNECT` | Bluetooth disconnect |
| `hmUI.system_status.DISTURB`    | Do not disturb       |
| `hmUI.system_status.LOCK`       | Lock screen on       |

> **Device API_LEVEL 5.2 Update**
>
> On devices supporting `API_LEVEL 5.2` and above, `IMG_STATUS` adds firmware support for dual-image state configuration in third-party watchfaces (using the watchface `hmUI` API).

## Code example

```js
const status = hmUI.createWidget(hmUI.widget.IMG_STATUS, {
  x: 0,
  y: 0,
  // w, h are optional; image width and height are used by default.
  type: hmUI.system_status.DISCONNECT,
  src: 'status.png'
})
```

---

## IMG_TIME

_Source: `docs/watchface/api/hmUI/widget/IMG_TIME.mdx`_

## Code example

```js
// The font of array. The number of images must be 10 in order 0-9.
const timeArray = []
let timeText = hmUI.createWidget(hmUI.widget.IMG_TIME, {
  hour_zero: 1, // Whether to make up zero.
  hour_startX: 205,
  hour_startY: 184,
  hour_array: timeArray,
  hour_space: 8, // The interval between each array.
  // Units
  hour_unit_sc: rootPath + 'icon/colon.png',
  hour_unit_tc: rootPath + 'icon/colon.png',
  hour_unit_en: rootPath + 'icon/colon.png',
  hour_align: hmUI.align.LEFT,
  // minute second Replaces hour.
  minute_follow: 1, // Whether to follow.
  second_follow: 1, // Whether to follow.
  // omitted as above
  am_x: 200,
  am_x: 200, am_y: 100,
  am_sc_path: 'am.png',
  am_en_path: 'am_en.png'
  // pm as above. Prefix changed from am to pm.
})
```

---

## IMG_WEEK

_Source: `docs/watchface/api/hmUI/widget/IMG_WEEK.mdx`_

## Code example

```js
hmUI.createWidget(hmUI.widget.IMG_WEEK, {
  x: 175,
  y: 113,
  // w,h cannot be set, use the actual width and height of the image in the weekArray.
  week_en: weekArray,
  week_tc: weekArray,
  week_sc: weekArray
})
```

---

## LINE_PROGRESS

_Source: `docs/watchface/api/hmUI/widget/LINE_PROGRESS.mdx`_

> Supported on devices with `API_LEVEL 2.0` and above. Watchface development uses `hmUI` / `hmSensor` watchface APIs rather than Mini Program `API_LEVEL 2.0+` `@zos/*` module syntax.

Linear progress bar widget for watchfaces. Supports setting a manual percentage (`progress`) or binding automatically to a watchface data source (`hmUI.data_type.*`).

## Create UI widget

```js
const lineProgress = hmUI.createWidget(hmUI.widget.LINE_PROGRESS, Param)
```

## Type

### Param: object

| Properties    | Description | Required | Type |
| ------------- | ----------- | -------- | ---- |
| x             | x-coordinate of the widget | YES | `number` |
| y             | y-coordinate of the widget | YES | `number` |
| w             | Width of the widget | YES | `number` |
| h             | Height of the widget | YES | `number` |
| track_fill    | Background track style: `{ alpha?: number, radius?: number, color: number }` | NO | `object` |
| progress_fill | Active progress bar style: `{ alpha?: number, radius?: number, color: number }` | YES | `object` |
| progress      | Initial progress value (`0`–`100`); when omitted, progress is driven automatically by `type` | NO | `number` |
| type          | Data source type (`hmUI.data_type.*`) for automatic updates | NO | `number` |
| show_level    | Display level (`hmUI.show_level.ONLY_NORMAL`, `ONLY_AOD`, `ONLY_EDIT`) | NO | `number` |

## Dynamic updates

Update progress or properties via `setProperty`:

- `lineProgress.setProperty(hmUI.prop.LINE_PROGRESS_PROGRESS, value)`
- `lineProgress.setProperty(hmUI.prop.MORE, { x, y, w, h, progress })`

## Code example

```js
// Manual progress bar with runtime update
const lineProgress = hmUI.createWidget(hmUI.widget.LINE_PROGRESS, {
  x: 80,
  y: 300,
  w: 320,
  h: 16,
  track_fill: {
    alpha: 120,
    radius: 8,
    color: 0x333333
  },
  progress_fill: {
    alpha: 255,
    radius: 8,
    color: 0x00e676
  },
  progress: 65,
  show_level: hmUI.show_level.ONLY_NORMAL
})

lineProgress.setProperty(hmUI.prop.LINE_PROGRESS_PROGRESS, 80)

// Data-bound progress bar (omit progress to bind to hmUI.data_type.*)
hmUI.createWidget(hmUI.widget.LINE_PROGRESS, {
  x: 80,
  y: 340,
  w: 320,
  h: 16,
  track_fill: {
    alpha: 120,
    radius: 8,
    color: 0x333333
  },
  progress_fill: {
    alpha: 255,
    radius: 8,
    color: 0x00e676
  },
  type: hmUI.data_type.STEP,
  show_level: hmUI.show_level.ONLY_NORMAL
})
```

---

## STROKE_RECT

_Source: `docs/watchface/api/hmUI/widget/STROKE_RECT.mdx`_

[Image: stroke_rect_sample]

The stroked rectangle widget adds a stroke on the basis of the filled rectangle component.

## Create UI widget

```js
const strokeRect = hmUI.createWidget(hmUI.widget.STROKE_RECT, Param)
```

## Type

### Param: object

| Properties | Description                             | Required | Type     |
| ---------- | --------------------------------------- | -------- | -------- |
| x          | The x-axis coordinate of the component. | YES      | `number` |
| y          | The y-axis coordinate of the component. | YES      | `number` |
| w          | The width of the component.             | YES      | `number` |
| h          | The height of the component.            | YES      | `number` |
| color      | The component's color.                  | YES      | `number` |
| radius     | The rectangle's rounded corners.        | NO       | `number` |
| line_width | The width of stroke.                    | NO       | `number` |
| angle      | Rotation angle.                         | NO       | `number` |

## Code example

```js
Page({
  build() {
    const strokeRect = hmUI.createWidget(hmUI.widget.STROKE_RECT, {
      x: 125,
      y: 125,
      w: 230,
      h: 150,
      radius: 20,
      line_width: 4,
      color: 0xfc6950
    })

    strokeRect.addEventListener(hmUI.event.CLICK_DOWN, (info) => {
      strokeRect.setProperty(hmUI.prop.MORE, {
        y: 200
      })
    })
  }
})
```

---

## TEXT

_Source: `docs/watchface/api/hmUI/widget/TEXT.mdx`_

[Image: text_sample]

Text component for displaying text. Support setting text size, color and alignment.

## Create UI widget

```js
const text = hmUI.createWidget(hmUI.widget.TEXT, Param)
```

## Type

## Param: object

| Properties | Description                                                                             | Required | Type         |
| ---------- | --------------------------------------------------------------------------------------- | -------- | ------------ |
| x          | The x-axis coordinate of the component.                                                 | YES      | `number`     |
| y          | The y-axis coordinate of the component.                                                 | YES      | `number`     |
| w          | The width of the component.                                                             | YES      | `number`     |
| h          | The height of the component.                                                            | YES      | `number`     |
| color      | The color of the text.                                                                  | NO       | `number`     |
| align_h    | The alignment of the horizontal axis (see ALIGN for values).                            | NO       | `ALIGN`      |
| align_v    | Alignment of the vertical axis (see ALIGN for values).                                  | NO       | `ALIGN`      |
| text       | Text                                                                                    | NO       | `string`     |
| text_size  | The size of the font.                                                                   | NO       | `number`     |
| text_style | Text overlength handling, default is `hmUI.text_style.NONE` (see TEXT_STYLE for value). | NO       | `TEXT_STYLE` |
| line_space | Row spacing.                                                                            | NO       | `number`     |
| char_space | Character Spacing.                                                                      | NO       | `number`     |

### ALIGN alignment

| Value               | Description                   |
| ------------------- | ----------------------------- |
| hmUI.align.LEFT     | Horizontal axis-left aligned. |
| hmUI.align.RIGHT    | Horizontal axis-align right.  |
| hmUI.align.CENTER_H | Horizontal axis-centered.     |
| hmUI.align.TOP      | Vertical axis-top.            |
| hmUI.align.BOTTOM   | Vertical axis-bottommost.     |
| hmUI.align.CENTER_V | Vertical axis-centered.       |

### TEXT_STYLE Text layout

| Value                     | Description                               |
| ------------------------- | ----------------------------------------- |
| hmUI.text_style.ELLIPSIS  | Single line overflow character display... |
| hmUI.text_style.NONE      | Keep scrolling.                           |

## Code example

```js
Page({
  build() {
    const text = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 96,
      y: 120,
      w: 288,
      h: 46,
      color: 0xffffff,
      text_size: 36,
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text_style: hmUI.text_style.NONE,
      text: 'HELLO ZEPPOS'
    })

    text.addEventListener(hmUI.event.CLICK_DOWN, (info) => {
      text.setProperty(hmUI.prop.MORE, {
        y: 200
      })
    })
  }
})
```

---

## TEXT_IMG

_Source: `docs/watchface/api/hmUI/widget/TEXT_IMG.mdx`_

Support displaying text as images, you need to pass in the image font array `font_array`.

## Create UI widget

```js
const textImg = hmUI.createWidget(hmUI.widget.TEXT_IMG, Param)
```

## Type

### Param: object

| Properties       | Description                                                                                                                                              | Required | Type     |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------- |
| x                | The x-axis coordinate of the component.                                                                                                                  | YES      | `number` |
| y                | The y-axis coordinate of the component.                                                                                                                  | YES      | `number` |
| w                | The width of the component. It will be calculated automatically according to the type if not written.                                                    | YES      | `number` |
| h                | The height of the component. It will be calculated automatically according to the type if not written.                                                   | YES      | `number` |
| font_array       | Image font array. To sort by 0-9.                                                                                                                        | YES      | `array`  |
| type             | The type of data. See the [data_type](https://docs.zepp.com/docs/watchface/api/hmUI/widget/data_type/).                                                              | NO       | `number` |
| text             | It is used to specify the text content to be displayed; the type attribute will be disabled when this field is specified; the content only supports 0-9. | NO       | `string` |
| unit_sc          | Simplified Chinese Units.                                                                                                                                | NO       | `string` |
| unit_en          | English Units.                                                                                                                                           | NO       | `string` |
| unit_tc          | Traditional Chinese Unit.                                                                                                                                | NO       | `string` |
| imperial_unit_sc | Chinese Simplified (English Units).                                                                                                                      | NO       | `string` |
| imperial_unit_en | English imperial units.                                                                                                                                  | NO       | `string` |
| imperial_unit_tc | Traditional Chinese (English Units).                                                                                                                     | NO       | `string` |
| negative_image   | Negative sign picture.                                                                                                                                   | NO       | `string` |
| dot_image        | Decimal-point-pictures can be used as separators.                                                                                                        | NO       | `string` |
| h_space          | The font of space.                                                                                                                                       | NO       | `number` |
| align_h          | Horizontal axis alignment (see ALIGN for values).                                                                                                        | NO       | `ALIGN`  |

### ALIGN alignment

| Value               | Description                  |
| ------------------- | ---------------------------- |
| hmUI.align.LEFT     | Horizontal axis-left aligned |
| hmUI.align.RIGHT    | Horizontal axis-align right  |
| hmUI.align.CENTER_H | Horizontal axis-centered     |

### Text field binding unit minus sign decimal point resource picture.

| Characters | Corresponding Resources                |
| ---------- | -------------------------------------- |
| u          | International units and imperial units |
| -          | Negative Sign Picture                  |
| .          | Decimal point picture                  |

If the text field is set to "12u", the preceding 12 will go to the picture array to fetch the corresponding picture. When it encounters u, it will be automatically converted to a unit picture for drawing.

## Update Text

```js
const widget = hmUI.createWidget(hmUI.widget.TEXT_IMG, Param)
const text = '12' //If you want to not display the data write "" directly.
widget.setProperty(hmUI.prop.TEXT, text)
```

## Code example

```js
const fontArray = [
  fontRootPath + '00.png',
  fontRootPath + '01.png',
  fontRootPath + '02.png',
  fontRootPath + '03.png',
  fontRootPath + '04.png',
  fontRootPath + '05.png',
  fontRootPath + '06.png',
  fontRootPath + '07.png',
  fontRootPath + '08.png',
  fontRootPath + '09.png'
]

const dayText = hmUI.createWidget(hmUI.widget.TEXT_IMG, {
  x: 207,
  y: 340,
  type: hmUI.data_type.BATTERY,
  font_array: fontArray,
  h_space: 1,
  align_h: 16,
  text: '123'
})
```

---

## TIME_POINTER

_Source: `docs/watchface/api/hmUI/widget/TIME_POINTER.mdx`_

[Image: Analog clock pointer widget]

## Code example

```js
let timePointer = hmUI.createWidget(hmUI.widget.TIME_POINTER, {
  hour_centerX: 240, // Center of pointer rotation corresponds to centerX.
  hour_centerY: 240, // Center of pointer rotation corresponds to centerY.
  hour_posX: 19, // The pointer's own center of rotation, corresponds to the x in position.
  hour_posY: 100, // Pointer's own center of rotation, corresponds to y in position.
  hour_path: 'pointer.png', // Path of the pointer.
  hour_cover_path: 'cover.png', // Pointer circle image.
  hour_cover_y: 0,
  hour_cover_x: 0
  // Minute and seconds as same as above, just replace hour with minute/second.
})
```

> **⚠️ Warning**
>
>
> - xx_cover is an optional field
> - It is recommended to configure at most one image for hour, minute and second hands. Configuring multiple images may affect the Watchface performance
>

---

## data_type

_Source: `docs/watchface/api/hmUI/widget/data_type.mdx`_

| Value                                | Description                                              | Data range                                                   | Minimum device API_LEVEL |
| ------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------ | ------------------------ |
| `hmUI.data_type.BATTERY`             | Battery level                                            | `[0, 100]`                                                   | 1.0                      |
| `hmUI.data_type.STEP`                | Current step count                                       | `[0, 99999]`                                                 | 1.0                      |
| `hmUI.data_type.STEP_TARGET`         | Target step count                                        | `[0, 99999]`                                                 | 1.0                      |
| `hmUI.data_type.CAL`                 | Current calories                                         | `[0, 9999]`                                                  | 1.0                      |
| `hmUI.data_type.CAL_TARGET`          | Target calories                                          | `[0, 9999]`                                                  | 1.0                      |
| `hmUI.data_type.HEART`               | Current heart rate                                       | `[min, 220-age]`, `age` represents age                       | 1.0                      |
| `hmUI.data_type.PAI_DAILY`           | PAI obtained today                                       | `[0, 75]`                                                    | 1.0                      |
| `hmUI.data_type.PAI_WEEKLY`          | Current accumulated PAI                                  | `[0, 525]`                                                   | 1.0                      |
| `hmUI.data_type.DISTANCE`            | Distance                                                 | `[0, 99]`                                                    | 1.0                      |
| `hmUI.data_type.STAND`               | Current standing count                                   | `[0, 12]`                                                    | 1.0                      |
| `hmUI.data_type.STAND_TARGET`        | Target standing count                                    | `12`                                                         | 1.0                      |
| `hmUI.data_type.WEATHER_CURRENT`     | Current temperature                                      | Up to `3` digits                                             | 1.0                      |
| `hmUI.data_type.WEATHER_LOW`         | Current low temperature                                  | Up to `3` digits                                             | 1.0                      |
| `hmUI.data_type.WEATHER_HIGH`        | Current high temperature                                 | Up to `3` digits                                             | 1.0                      |
| `hmUI.data_type.UVI`                 | Ultraviolet data                                         | Depends on widget                                            | 1.0                      |
| `hmUI.data_type.AQI`                 | Air Quality (only available in Chinese mainland)         | `(0, 999]`                                                   | 1.0                      |
| `hmUI.data_type.HUMIDITY`            | Humidity                                                 | `[0, 100]`                                                   | 1.0                      |
| `hmUI.data_type.FAT_BURNING`         | Fat burning time (minutes)                               | `[0, 999]`                                                   | 1.0                      |
| `hmUI.data_type.FAT_BURNING_TARGET`  | Fat burning target time (minutes)                        | `[0, 999]`                                                   | 1.0                      |
| `hmUI.data_type.SUN_CURRENT`         | Time until sunrise/sunset                                | `HH:MM`                                                      | 1.0                      |
| `hmUI.data_type.SUN_RISE`            | Sunrise time                                             | `HH:MM`                                                      | 1.0                      |
| `hmUI.data_type.SUN_SET`             | Sunset time                                              | `HH:MM`                                                      | 1.0                      |
| `hmUI.data_type.WIND`                | Wind force level                                         | `[0, 12]`                                                    | 1.0                      |
| `hmUI.data_type.STRESS`              | Physical stress level                                    | `[0, 100]`                                                   | 1.0                      |
| `hmUI.data_type.SPO2`                | Blood oxygen level                                       | `(50, 100]`                                                  | 1.0                      |
| `hmUI.data_type.ALTIMETER`           | Air pressure                                             | `(0, 1200]`                                                  | 1.0                      |
| `hmUI.data_type.FLOOR`               | Floor climbing (number of floors)                        | `[0, 999]`                                                   | 1.0                      |
| `hmUI.data_type.ALARM_CLOCK`         | Alarm                                                    | `HH:MM`                                                      | 1.0                      |
| `hmUI.data_type.COUNT_DOWN`          | Countdown, number of minutes or seconds                  | `2` digits                                                   | 1.0                      |
| `hmUI.data_type.STOP_WATCH`          | Stopwatch, number of minutes or seconds                  | `2` digits                                                   | 1.0                      |
| `hmUI.data_type.SLEEP`               | Sleep                                                    | `HH:MM`                                                      | 1.0                      |
| `hmUI.data_type.TRAINING_LOAD`       | Training load                                            | Up to `3` digits                                             | 1.0                      |
| `hmUI.data_type.VO2MAX`              | Maximum oxygen uptake                                    | `[15, 65]`                                                   | 1.0                      |
| `hmUI.data_type.RECOVERY_TIME`       | Full recovery time                                       | `[0, 97]`                                                    | 1.0                      |
| `hmUI.data_type.MOON`                | Moon phase. Display it with [`IMG_LEVEL`](https://docs.zepp.com/docs/watchface/api/hmUI/widget/IMG_LEVEL/) | -                                                            | 1.0                      |
| `hmUI.data_type.MOON_RISE`           | Moonrise                                                 | `HH:MM`                                                      | 2.0                      |
| `hmUI.data_type.MOON_SET`            | Moonset                                                  | `HH:MM`                                                      | 2.0                      |
| `hmUI.data_type.ALTITUDE`            | Altitude                                                 | Up to `5` digits                                             | 2.0                      |
| `hmUI.data_type.MONTH_RUN_TIMES`     | Monthly outdoor run times                                | `[0, 100]`                                                   | 2.1                      |
| `hmUI.data_type.MONTH_RUN_DISTANCE`  | Monthly outdoor run distance                             | Up to `4` integer digits, `2` decimal places, e.g., `150.98` | 2.1                      |
| `hmUI.data_type.READINESS`           | Physical and mental readiness                            | `[0, 100]`                                                   | 3.0                      |
| `hmUI.data_type.HRV`                 | Heart rate variability                                   | ≤ 3 digits, ms                                               | 4.0                      |
| `hmUI.data_type.WIND_SPEED`          | Wind speed                                               | ≥ 0 km/h                                                     | 4.2                      |
| `hmUI.data_type.BIO_CHARGE`          | BioCharge                                                | `(0, 100]`                                                   | 4.2                      |
| `hmUI.data_type.LTHR`                | Lactate threshold heart rate                             | `[min, 220-age]`                                             | 4.4                      |
| `hmUI.data_type.LTPACE`              | Lactate threshold pace                                   | `mm:ss` per km                                               | 4.4                      |
| `hmUI.data_type.OUTDOOR_RUNNING`     | Outdoor running, can only be used with `IMG_CLICK`       | -                                                            | 1.0                      |
| `hmUI.data_type.PHN`                 | Sports coach, can only be used with `IMG_CLICK`          | -                                                            | 3.0                      |
| `hmUI.data_type.BREATH_TRAIN`        | Breath training, can only be used with `IMG_CLICK`       | -                                                            | 3.0                      |
| `hmUI.data_type.WALKING`             | Walking, can only be used with `IMG_CLICK`               | -                                                            | —                        |
| `hmUI.data_type.OUTDOOR_CYCLING`     | Outdoor cycling, can only be used with `IMG_CLICK`       | -                                                            | —                        |
| `hmUI.data_type.FREE_TRAINING`       | Free training, can only be used with `IMG_CLICK`         | -                                                            | —                        |
| `hmUI.data_type.POOL_SWIMMING`       | Pool swimming, can only be used with `IMG_CLICK`         | -                                                            | —                        |
| `hmUI.data_type.OPEN_WATER_SWIMMING` | Open water swimming, can only be used with `IMG_CLICK`   | -                                                            | —                        |

## Compatibility

To use a data type, the target device must meet the minimum API_LEVEL listed in the table. Support also requires the corresponding watch model and firmware version. A dash (—) indicates that the minimum API_LEVEL is unspecified. The `API_LEVEL` values indicate device firmware capability requirements only; watchface development uses `hmUI` / `hmSensor` APIs rather than Mini Program `API_LEVEL 2.0+` `@zos/*` module syntax.

### Ultraviolet data

Starting with Zepp OS 5, [`TEXT_IMG`](https://docs.zepp.com/docs/watchface/api/hmUI/widget/TEXT_IMG/) displays the UV index. [`IMG_LEVEL`](https://docs.zepp.com/docs/watchface/api/hmUI/widget/IMG_LEVEL/) continues to display the UV level (1–5).

### Air quality

AQI data is available when the weather city is in mainland China. On firmware that provides `hmUI.checkDataType`, use it to check whether AQI is available. If it returns `false`, use another data type, such as `HUMIDITY`.

---

## Editable watchface

_Source: `docs/watchface/api/hmUI/widget/edit_watchface.mdx`_

## Editable Widget

Use `hmUI.edit_type` to set the available options (`optional_types`) and the default option (`default_type`).

| Value                            | Description                                   |
| -------------------------------- | --------------------------------------------- |
| `hmUI.edit_type.STEP`            | Steps                                         |
| `hmUI.edit_type.BATTERY`         | Battery level                                 |
| `hmUI.edit_type.HEART`           | Heart rate                                    |
| `hmUI.edit_type.CAL`             | Calories                                      |
| `hmUI.edit_type.PAI`             | Daily PAI, retained for compatibility         |
| `hmUI.edit_type.PAI_DAILY`       | Daily PAI                                     |
| `hmUI.edit_type.PAI_WEEKLY`      | Weekly PAI                                    |
| `hmUI.edit_type.BIO_CHARGE`      | BioCharge                                     |
| `hmUI.edit_type.DISTANCE`        | Distance                                      |
| `hmUI.edit_type.AQI`             | Air quality, available only in mainland China |
| `hmUI.edit_type.HUMIDITY`        | Humidity                                      |
| `hmUI.edit_type.UVI`             | Ultraviolet data                              |
| `hmUI.edit_type.DATE`            | Date                                          |
| `hmUI.edit_type.WEEK`            | Day of the week                               |
| `hmUI.edit_type.WEATHER`         | Weather                                       |
| `hmUI.edit_type.TEMPERATURE`     | Temperature                                   |
| `hmUI.edit_type.WEATHER_CURRENT` | Current temperature                           |
| `hmUI.edit_type.WEATHER_HIGH`    | High temperature                              |
| `hmUI.edit_type.WEATHER_LOW`     | Low temperature                               |
| `hmUI.edit_type.SUN`             | Sunrise and sunset                            |
| `hmUI.edit_type.STAND`           | Stand count                                   |
| `hmUI.edit_type.SUN_RISE`        | Sunrise                                       |
| `hmUI.edit_type.SUN_SET`         | Sunset                                        |
| `hmUI.edit_type.WIND`            | Wind level                                    |
| `hmUI.edit_type.WIND_DIRECTION`  | Wind direction                                |
| `hmUI.edit_type.SPO2`            | Blood oxygen                                  |
| `hmUI.edit_type.STRESS`          | Stress                                        |
| `hmUI.edit_type.FAT_BURN`        | Fat-burning duration                          |
| `hmUI.edit_type.FLOOR`           | Floors climbed                                |
| `hmUI.edit_type.ALTIMETER`       | Air pressure                                  |
| `hmUI.edit_type.BODY_TEMP`       | Body temperature                              |
| `hmUI.edit_type.MOON`            | Moon phase                                    |
| `hmUI.edit_type.APP_PAI`         | Reserved                                      |
| `hmUI.edit_type.COUNT_DOWN`      | Countdown                                     |
| `hmUI.edit_type.STOP_WATCH`      | Stopwatch                                     |
| `hmUI.edit_type.SLEEP`           | Sleep duration                                |
| `hmUI.edit_type.ALARM_CLOCK`     | Alarm clock                                   |
| `hmUI.edit_type.ALTITUDE`        | Altitude                                      |

## Levels

[Image: Layer 1]

[Image: Layer 2]

- Note that the tips_x tips_y coordinates are relative to the x y inside the component, so if the tips are above the component, you need to write negative values.

`getProperty(hmUI.prop.CURRENT_TYPE)`

This property returns the `type` of the selected option. For a built-in option, compare it with the corresponding `hmUI.edit_type` value.

```js
const groupX = 153
const groupY = 246

editGroup = hmUI.createWidget(hmUI.widget.WATCHFACE_EDIT_GROUP, {
  edit_id: 101,
  x: groupX,
  y: groupY,
  w: 148,
  h: 148,
  select_image: rootPath + 'mask/select.png',
  un_select_image: rootPath + 'mask/select.png',
  default_type: hmUI.edit_type.HEART,
  optional_types: [{ type: hmUI.edit_type.HEART, preview: rootPath + 'preview/bat.png' }],
  count: 1,
  tips_BG: rootPath + 'mask/text_tag.png',
  tips_x: 172 - groupX,
  tips_y: 210 - groupY,
  tips_width: 110,
  tips_margin: 10 // optional, default value: 0
})
const editType = editGroup.getProperty(hmUI.prop.CURRENT_TYPE)
switch (editType) {
  case hmUI.edit_type.HEART:
    this.drawHeartWidget(groupX, groupY)
    break
  case hmUI.edit_type.BATTERY:
    break
}
//100%mask
maskCover = hmUI.createWidget(hmUI.widget.WATCHFACE_EDIT_MASK, {
  x: 0,
  y: 0,
  w: 454,
  h: 454,
  src: rootPath + 'mask/mask100.png',
  show_level: hmUI.show_level.ONLY_EDIT
})
//70%msk
mask = hmUI.createWidget(hmUI.widget.WATCHFACE_EDIT_FG_MASK, {
  x: 0,
  y: 0,
  w: 454,
  h: 454,
  src: rootPath + 'mask/mask70.png',
  show_level: hmUI.show_level.ONLY_EDIT
})
```

To provide the user with a full screen control to select the display content, try the following code, the omitted part is the same as above.

```js
editGroup = hmUI.createWidget(hmUI.widget.WATCHFACE_EDIT_GROUP, {
  // ...
  select_list: {
    title_font_size :34 ,
    title_align_h: hmUI.align.CENTER_H ,
    list_item_vspace: 8,
    list_tips_text_font_size: 32,
    list_tips_text_align_h : hmUI.align.LEFT,
  }
})
```

## Advanced Usage Customizing editType

If the `editType` supported by the current firmware is incomplete (possibly a new product requirement) and does not support the current watchface, you can customize the `type`.

Custom `type` range 0x186a0 - UINT32_MAX

`title` must be written.

```js
const optional_types = [
  {
    type: 100001,
    preview: rootPath + 'preview/bat.png',
    title_sc: 'Title (SC)',
    title_tc: 'Title (TC)',
    title_en: 'Title'
  }
]
```

## Editable backgrounds

- When editable background + editable widget, widget omits 100%mask
- If only editable background, just remove the top two layers

Just write your own ids and don't repeat them.

[Image: background]

```js
const editBg = hmUI.createWidget(hmUI.widget.WATCHFACE_EDIT_BG, {
  edit_id: 103,
  x: 0,
  y: 0,
  bg_config: [
    { id: 1, preview: BGROOT + 'bg_edit_1.png', path: BGROOT + 'preview_1.png' },
    { id: 2, preview: BGROOT + 'bg_edit_2.png', path: BGROOT + 'preview_2.png' },
    { id: 3, preview: BGROOT + 'bg_edit_3.png', path: BGROOT + 'preview_3.png' },
    { id: 4, preview: BGROOT + 'bg_edit_4.png', path: BGROOT + 'preview_4.png' },
    { id: 5, preview: BGROOT + 'bg_edit_5.png', path: BGROOT + 'preview_5.png' }
  ],
  count: 5,
  default_id: 1,
  fg: BGROOT + 'fg.png',
  tips_x: 178,
  tips_y: 428,
  tips_bg: TIPS_ROOT + 'bg_tips.png'
})
```

## Editable pointers

[Image: pointer]

- 100%Cover cannot be omitted if there is no editable background.

ID Do not repeat.

`pointerEdit.getProperty(hmUI.prop.CURRENT_CONFIG,true)` //The second parameter is whether to export the second hand property.

This function returns the configuration of the user-selected pointer style attribute and assigns it directly to `TIME_POINTER`.

```js
const pointerConfig = [
  {
    id: 1,
    hour: {
      centerX: centerXValue,
      centerY: centerYValue,
      posX: 12,
      posY: 172,
      path: pointPath + 'hand_4_h.png'
    },
    minute: {
      centerX: centerXValue,
      centerY: centerYValue,
      posX: 18,
      posY: 229,
      path: pointPath + 'hand_4_m.png'
    },
    second: {
      centerX: centerXValue,
      centerY: centerYValue,
      posX: 13,
      posY: 245,
      path: pointPath + 'hand_all_s.png'
    },
    preview: pointPath + 'preview1.png'
  }
  // ...
]

const pointerEdit = hmUI.createWidget(hmUI.widget.WATCHFACE_EDIT_POINTER, {
  edit_id: 120,
  x: 0,
  y: 0,
  config: pointerConfig,
  count: pointerConfig.length,
  default_id: 1,
  fg: ROOTPATH + 'pointer/fg.png',
  tips_x: 178,
  tips_y: 428,
  tips_bg: TIPS_ROOT + 'bg_tips.png'
})
const screenType = hmSetting.getScreenType()
const aodModel = screenType == hmSetting.screen_type.AOD
const pointerProp = pointerEdit.getProperty(hmUI.prop.CURRENT_CONFIG, !aodModel)
pointer = hmUI.createWidget(hmUI.widget.TIME_POINTER, pointerProp)
```

---

## createTimer(delay, repeat, callback, option)

_Source: `docs/watchface/api/timer/createTimer.mdx`_

Create Timer

## Type

```ts
(delay: number, repeat: number, callback: (option: any) => void, option: any) => timerId
```

## Parameters

| Parameter|       Description     | Required |           Type          | Default |
| -------- | --------------------- | -------- | ----------------------- | ------ |
|   delay  |  delay (milliseconds) |    YES   |         `number`        | - |
|  repeat  | period (milliseconds) |    YES   |         `number`        | - |
| callback |   callback function   |    YES   | `(option: any) => void` | - |
|  option  |  callback parameters  |    YES   |           `any`         | - |

### timerId

|  Description |   Type   |
| ------------ | -------- |
| timer handle | `number` |

## Usage

```js
//Create timer, delay 500ms to trigger, then execute every 1000ms.
const timer1 = timer.createTimer(
  500,
  1000,
  function (option) {
    //callback
    console.log('timer callback')
    console.log(option.hour)
  },
  { hour: 0, minute: 15, second: 30 }
)

//Stop timer1
timer.stopTimer(timer1)
```

---

## stopTimer(timerID)

_Source: `docs/watchface/api/timer/stopTimer.mdx`_

Delete Timer

## Type

```ts
(timerId: number) => void
```

## Parameters

### timerId

|                        Description                      |   Type   |
| ------------------------------------------------------- | -------- |
| timer handle, returned when the timer object is created | `number` |

## Code example

```js
const timer1 = timer.createTimer(
  500,
  1000,
  function (option) {
    console.log('timer callback')
    console.log(option.hour)
  },
  { hour: 0, minute: 15, second: 30 }
)

timer.stopTimer(timer1)
```

---

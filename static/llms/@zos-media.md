> **[Context]** Runtime: Device (`@zos/media`) | App Kind: Mini Program | Min API_LEVEL: 3.0 | Permission: device:os.mic | Anti-Hallucination: Import from `@zos/media`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/media

Media

## Constants

| Constant | Description | API_LEVEL |
|----------|-------------|-----------|
| `id` | Media controller types | 3.0 |
| `codec` | Media audio codec types | 3.0 |

## Player

### Import

```js
import { create, id } from '@zos/media'
```

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

[Image: Player_image]

The media player controller sets audio sources, prepares playback resources, controls playback, and reads media information.

## Properties

### source

| Property | Type                | Required | DefaultValue | Description                 | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | --------------------------- | --------- |
| FILE     | `number` | Y        | -            | Play a specified audio file | 3.0       |

### event

| Property | Type                | Required | DefaultValue | Description                          | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | ------------------------------------ | --------- |
| PREPARE  | `number` | Y        | -            | Asynchronous result of `prepare()`   | 3.0       |
| COMPLETE | `number` | Y        | -            | Audio playback completed             | 3.0       |
| PLAY     | `number` | Y        | -            | Result after `start()` or `resume()` | 3.0       |
| STOP     | `number` | Y        | -            | Playback stopped                     | 3.0       |
| PAUSE    | `number` | Y        | -            | Playback paused                      | 3.0       |
| PROGRESS | `number` | Y        | -            | Playback progress updated            | 3.0       |

### state

| Property    | Type                | Required | DefaultValue | Description                  | API_LEVEL |
| ----------- | ------------------- | -------- | ------------ | ---------------------------- | --------- |
| IDLE        | `number` | Y        | -            | Initial state                | 3.0       |
| INITIALIZED | `number` | Y        | -            | State after `setSource()`    | 3.0       |
| PREPARING   | `number` | Y        | -            | Intermediate preparing state | 3.0       |
| PREPARED    | `number` | Y        | -            | Resources prepared           | 3.0       |
| STARTING    | `number` | Y        | -            | Intermediate starting state  | 3.0       |
| PLAY        | `number` | Y        | -            | Playback in progress         | 3.0       |
| PAUSING     | `number` | Y        | -            | Intermediate pausing state   | 3.0       |
| PAUSED      | `number` | Y        | -            | Playback paused              | 3.0       |
| RESUMING    | `number` | Y        | -            | Intermediate resuming state  | 3.0       |

## Methods

### setSource

Set playback parameters and specify the audio file path before playback starts.
`player.source.FILE` supports MP3 files and OPUS files recorded with the audio API.
`options.file` is relative to the Mini Program `assets` directory by default; use `data://` to access the `data` directory

```ts
setSource(source: Player['source']['FILE'], options: { file: string }): void
```

### prepare

Prepare the player by checking the path, file format, and supported bitrate. On success, the player changes state and starts buffering media data; use the event listener to get the result

```ts
prepare(): void
```

### start

Start playback

```ts
start(): void
```

### pause

Pause playback

```ts
pause(): void
```

### resume

Resume playback; has the same effect as calling `start()`

```ts
resume(): void
```

### stop

Stop playback

```ts
stop(): void
```

### seek

> Start from API_LEVEL `4.2`

Set the playback position as a percentage of the total duration. `percentage` must be in [0 - 100]; the return value indicates whether the position was set successfully.

- In `PREPARED`, playback starts automatically after `seek()`
- In `PAUSED` or `PLAY`, the current state is preserved after `seek()`

```ts
seek(percentage: number): boolean
```

### seekTo

> Start from API_LEVEL `4.3`

Set the playback position in seconds; equivalent to `seek()`

```ts
seekTo(seconds: number): boolean
```

### getDuration

Get the total duration of the current media file in seconds. A return value of `0` is invalid; the player must be in `PREPARED` to get the duration

```ts
getDuration(): number
```

### getVolume

Get the current system volume in the range [0 - 100]

```ts
getVolume(): number
```

### setVolume

Set the system volume in the range [0 - 100]. The return value indicates whether the setting succeeded; `true` means success

```ts
setVolume(volume: number): boolean
```

### getTitle

Get the title of the current media file; returns `undefined` on failure

```ts
getTitle(): string | undefined
```

### getArtist

Get the artist of the current media file; returns `undefined` on failure

```ts
getArtist(): string | undefined
```

### getMediaInfo

Get the title, artist, and duration of the current media file. `title` and `artist` are available after `setSource()`; `duration` requires the player to be in `PREPARED`

```ts
getMediaInfo(): {
      title: string | undefined
      artist: string | undefined
      duration: number
    }
```

### getStatus

Get the player state; see `player.state` for the meanings

```ts
getStatus(): number
```

### addEventListener

Listen for playback state changes; `callback` is triggered when the state changes

```ts
addEventListener(event: number, callback: (result: boolean | number | undefined) => void): void
```

## Example

```js
import { create, id } from '@zos/media'

Page({
  state: {
    player: null,
  },
  onInit() {
    const player = create(id.PLAYER)
    this.state.player = player

    player.addEventListener(player.event.PREPARE, (result) => {
      if (result) {
        const info = player.getMediaInfo()
        console.log(info.title, info.artist, info.duration)
        player.start()
      } else {
        console.log('player prepare failed')
      }
    })

    player.addEventListener(player.event.COMPLETE, () => {
      player.stop()
    })

    player.setSource(player.source.FILE, { file: 'data://music.opus' })
    player.prepare()
  },
  onDestroy() {
    if (this.state.player) {
      this.state.player.stop()
      this.state.player = null
    }
  },
})
```

---

## Recorder

### Import

```js
import { codec, create, id } from '@zos/media'
```

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

The media recorder controller records audio to a file in the mini program `data` directory, or streams recorded audio chunks into memory via the `RECDATA` event callback when `target_file` is omitted.

> **ℹ️ Info**
>
> permission code: `device:os.mic`

## Properties

### event

| Property | Type                | Required | DefaultValue | Description                                                                                                                                                          | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| RECDATA  | `number` | Y        | -            | Triggered when `setFormat` omits `target_file` to record to buffer; delivers `{ data: ArrayBuffer, time: number }` (`data` is audio bytes, `time` is duration in ms) | 3.0       |
| START    | `number` | Y        | -            | Result reported after recording starts (success or failure)                                                                                                          | 3.0       |
| STOP     | `number` | Y        | -            | Recording stopped, or interrupted due to resource preemption                                                                                                         | 3.0       |

### state

| Property  | Type                | Required | DefaultValue | Description                    | API_LEVEL |
| --------- | ------------------- | -------- | ------------ | ------------------------------ | --------- |
| IDLE      | `number` | Y        | -            | Initial state                  | 3.0       |
| PREPARING | `number` | Y        | -            | Requesting recording resources | 3.0       |
| STARTING  | `number` | Y        | -            | Starting recording             | 3.0       |
| RECORDING | `number` | Y        | -            | Recording in progress          | 3.0       |

## Methods

### setFormat

Set the recording format and output target. Set `codecValue` to a value from `codec`; `codec.OPUS` is currently supported. Pass `options.target_file` to record to a file in the Mini Program `data` directory (for example `data://record_file.opus`), or omit `target_file` to record to an in-memory buffer and receive audio chunks via `recorder.event.RECDATA`

```ts
setFormat(codecValue: typeof codec.OPUS, options?: { target_file?: string }): void
```

### start

Start recording

```ts
start(): void
```

### stop

Stop recording

```ts
stop(): void
```

### getStatus

Get the recorder state; see `recorder.state` for the meanings

```ts
getStatus(): number
```

### addEventListener

Listen for recorder state changes (`START` / `STOP`) or real-time audio data callbacks (`RECDATA`). For `RECDATA`, the callback receives `{ data: ArrayBuffer, time: number }`, where `data` is the recorded audio bytes and `time` is the chunk duration in milliseconds

```ts
addEventListener(
      event: number,
      callback: (result: boolean | { data: ArrayBuffer; time: number } | undefined) => void,
    ): void
```

## Example

```js
// Record to a file (requires device:os.mic permission)
import { codec, create, id } from '@zos/media'

Page({
  state: {
    recorder: null,
  },
  onInit() {
    const recorder = create(id.RECORDER)
    this.state.recorder = recorder

    recorder.addEventListener(recorder.event.START, (result) => {
      if (result) {
        console.log('recording started, status:', recorder.getStatus())
      } else {
        console.log('recording failed to start')
      }
    })
    recorder.addEventListener(recorder.event.STOP, () => {
      console.log('recording stopped')
    })

    recorder.setFormat(codec.OPUS, {
      target_file: 'data://record.opus',
    })
    recorder.start()
  },
  onDestroy() {
    if (this.state.recorder) {
      this.state.recorder.stop()
      this.state.recorder = null
    }
  },
})
```

```js
// Stream audio data via RECDATA callback (record to buffer)
import { codec, create, id } from '@zos/media'

Page({
  state: {
    streamRecorder: null,
  },
  onInit() {
    const streamRecorder = create(id.RECORDER)
    this.state.streamRecorder = streamRecorder

    streamRecorder.setFormat(codec.OPUS, {})
    streamRecorder.addEventListener(streamRecorder.event.RECDATA, (result) => {
      if (result && typeof result === 'object' && result.data) {
        console.log('recv audio chunk:', result.time, 'ms,', result.data.byteLength, 'bytes')
      }
    })
    streamRecorder.start()
  },
  onDestroy() {
    if (this.state.streamRecorder) {
      this.state.streamRecorder.stop()
      this.state.streamRecorder = null
    }
  },
})
```

---

## create

### Import

```js
import { create, id } from '@zos/media'
```

### Typings

- Description: Create a media player or recorder. Calling `create(id.RECORDER)` requires declaring the `device:os.mic` permission in `app.json` (playback via `id.PLAYER` does not)
- API_LEVEL: 3.0
- Signature: `function create(controllerId: typeof id.PLAYER): Player`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Create a media player or recorder. Calling `create(id.RECORDER)` requires declaring the `device:os.mic` permission in `app.json` (playback via `id.PLAYER` does not).

## Type

```ts
function create(controllerId: typeof id.PLAYER): Player
function create(controllerId: typeof id.RECORDER): Recorder
```

## Example

```js
// Play an audio file
import { create, id } from '@zos/media'

Page({
  state: {
    player: null,
  },
  onInit() {
    const player = create(id.PLAYER)
    this.state.player = player
    player.addEventListener(player.event.PREPARE, (result) => {
      if (result) {
        player.start()
      }
    })
    player.setSource(player.source.FILE, { file: 'data://music.opus' })
    player.prepare()
  },
  onDestroy() {
    if (this.state.player) {
      this.state.player.stop()
      this.state.player = null
    }
  },
})
```

```js
// Record audio to a file (requires device:os.mic permission)
import { codec, create, id } from '@zos/media'

Page({
  state: {
    recorder: null,
  },
  onInit() {
    const recorder = create(id.RECORDER)
    this.state.recorder = recorder
    recorder.setFormat(codec.OPUS, { target_file: 'data://record.opus' })
    recorder.start()
  },
  onDestroy() {
    if (this.state.recorder) {
      this.state.recorder.stop()
      this.state.recorder = null
    }
  },
})
```

---

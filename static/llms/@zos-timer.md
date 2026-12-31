> **[Context]** Runtime: Device (`@zos/timer`) | App Kind: Mini Program | Min API_LEVEL: 4.0 | Permission: None | Anti-Hallucination: Import from `@zos/timer`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/timer

timer

## createSysTimer

### Import

```js
import { createSysTimer, stopTimer } from '@zos/timer'
```

### Typings

- Description: A system-level timer that can be registered in device app services and runs regardless of watch screen state
- API_LEVEL: 4.0
- Signature: `function createSysTimer( periodic: createSysTimer.Periodic, period: createSysTimer.Period, callback: createSysTimer.Callback, arg?: createSysTimer.Arg, ): createSysTimer.Result`

> Start from API_LEVEL `4.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

A system-level timer that can be registered in device app services and runs regardless of watch screen state.

## Type

```ts
function createSysTimer(periodic: Periodic, period: Period, callback: Callback, arg?: Arg): Result
```

## Parameters

### Periodic

| Type                 | Description                        |
| -------------------- | ---------------------------------- |
| `boolean` | Whether to create a periodic timer |

### Period

| Type                | Description                                                                                           |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| `number` | Timer period (ms). For non-periodic timers, it represents delay duration, 0 means immediate execution |

### Callback

| Type                                     | Description       |
| ---------------------------------------- | ----------------- |
| `(arg?: unknown) => void` | Callback function |

### Arg

| Type                 | Description                               |
| -------------------- | ----------------------------------------- |
| `unknown` | Parameter passed to the callback function |

### Result

| Type                | Description                                                              |
| ------------------- | ------------------------------------------------------------------------ |
| `number` | The ID returned by creating a system timer, used to stop the timer later |

## Example

```js
// Inside an app-service module
import { createSysTimer, stopTimer } from '@zos/timer'

AppService({
  state: {
    oneshotId: null,
    intervalId: null,
  },
  onInit() {
    this.state.oneshotId = createSysTimer(
      false,
      5000,
      (param) => {
        console.log('one-shot timer:', param)
        this.state.oneshotId = null
      },
      'sync',
    )

    this.state.intervalId = createSysTimer(true, 10000, () => {
      console.log('periodic timer tick')
    })
  },
  onDestroy() {
    if (this.state.oneshotId !== null) {
      stopTimer(this.state.oneshotId)
      this.state.oneshotId = null
    }
    if (this.state.intervalId !== null) {
      stopTimer(this.state.intervalId)
      this.state.intervalId = null
    }
  },
})
```

---

## stopTimer

### Import

```js
import { createSysTimer, stopTimer } from '@zos/timer'
```

### Typings

- Description: Stop the timer created by `createSysTimer` method
- API_LEVEL: 4.0
- Signature: `function stopTimer(timerId: stopTimer.TimerId): void`

> Start from API_LEVEL `4.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Stop the timer created by `createSysTimer` method.

## Type

```ts
function stopTimer(timerId: TimerId): void
```

## Parameters

### TimerId

| Type                | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| `number` | Timer ID to be stopped, returned by `createSysTimer` method |

## Example

```js
// Inside an app-service module
import { createSysTimer, stopTimer } from '@zos/timer'

AppService({
  state: {
    intervalId: null,
    timeoutId: null,
  },
  onInit() {
    this.state.intervalId = createSysTimer(true, 10000, () => {
      console.log('execute every 10 seconds')
    })
    this.state.timeoutId = createSysTimer(false, 30000, () => {
      if (this.state.intervalId !== null) {
        stopTimer(this.state.intervalId)
        this.state.intervalId = null
      }
      this.state.timeoutId = null
      console.log('periodic timer stopped')
    })
  },
  onDestroy() {
    if (this.state.timeoutId !== null) {
      stopTimer(this.state.timeoutId)
      this.state.timeoutId = null
    }
    if (this.state.intervalId !== null) {
      stopTimer(this.state.intervalId)
      this.state.intervalId = null
    }
  },
})
```

---

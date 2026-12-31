> **[Context]** Runtime: Device (`@zos/interaction`) | App Kind: Mini Program | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: Import from `@zos/interaction`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/interaction

Interaction

## Constants

| Constant | Description | API_LEVEL |
|----------|-------------|-----------|
| `GESTURE_UP` | Gesture up slide | — |
| `GESTURE_DOWN` | Gesture down slide | — |
| `GESTURE_LEFT` | Gesture left slide | — |
| `GESTURE_RIGHT` | Gesture right slide | — |
| `KEY_BACK` | BACK key (physical BACK key on four-key/five-key devices; on two-key/three-key crown devices with System Button Mode enabled, the lower `KEY_SHORTCUT` key is remapped to `KEY_BACK`) | — |
| `KEY_SELECT` | SELECT key (physical SELECT key on four-key/five-key devices; on two-key/three-key crown devices with System Button Mode enabled, pressing the `KEY_HOME` crown is remapped to `KEY_SELECT`) | — |
| `KEY_HOME` | HOME key (main button or crown press on single-key/two-key/three-key devices; remapped to `KEY_SELECT` when System Button Mode is enabled on supported two-key/three-key crown devices) | — |
| `KEY_UP` | UP key (physical UP key on four-key/five-key devices; rotating the digital crown upward also emits `KEY_UP` in System Button Mode on two-key/three-key crown devices) | — |
| `KEY_DOWN` | DOWN key (physical DOWN key on four-key/five-key devices; rotating the digital crown downward also emits `KEY_DOWN` in System Button Mode on two-key/three-key crown devices) | — |
| `KEY_SHORTCUT` | SHORTCUT key (lower side key on two-key/three-key devices; remapped to `KEY_BACK` when System Button Mode is enabled on supported two-key/three-key crown devices) | — |
| `KEY_MIDDLE` | MIDDLE key (left-middle key on five-key devices) | 5.0 |
| `KEY_EVENT_CLICK` | Key click event. Fired when a key is pressed and released within 800 ms; a short press fires `KEY_EVENT_PRESS` -> `KEY_EVENT_RELEASE` -> `KEY_EVENT_CLICK` in sequence | — |
| `KEY_EVENT_LONG_PRESS` | Key long-press event. Fired directly when a key is held for 800 ms (without waiting for release); releasing afterward fires `KEY_EVENT_RELEASE` and does not fire `KEY_EVENT_CLICK` | — |
| `KEY_EVENT_DOUBLE_CLICK` | Key double-click event. Supported only on devices and firmware with double-click detection enabled; for cross-device compatibility, measure the interval between two consecutive `KEY_EVENT_CLICK` events | — |
| `KEY_EVENT_PRESS` | Key press event. Fired immediately when a physical key is pressed (always fires) | — |
| `KEY_EVENT_RELEASE` | Key release event. Fired immediately when a physical key is released (always fires, arriving before resolved events such as `KEY_EVENT_CLICK`) | — |
| `MODAL_CONFIRM` | Modal Confirm button | — |
| `MODAL_CANCEL` | Modal Cancel button | — |
| `WRIST_MOTION_LIFT` | Wrist lift | — |
| `WRIST_MOTION_LOWER` | Wrist down | — |
| `WRIST_MOTION_FLIP` | Flip wrist movement | — |

## createModal

### Import

```js
import { createModal, MODAL_CONFIRM, MODAL_CANCEL } from '@zos/interaction'
```

### Typings

- Description: Create Modal prompt box
- Constants: `modalKey`
- Signature: `function createModal(option: createModal.Option): createModal.Modal`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

[Image: createModal_image]

Create Modal prompt box.

## Type

```ts
function createModal(option: Option): Modal
```

## Parameters

### Option

| Property      | Type                                      | Required | DefaultValue          | Description                                                                                             | API_LEVEL |
| ------------- | ----------------------------------------- | -------- | --------------------- | ------------------------------------------------------------------------------------------------------- | --------- |
| content       | `string`                       | Y        | -                     | Title of the Modal dialog                                                                               | 2.0       |
| title         | `string`                       | N        | -                     | Modal dialog title, alias for `content`                                                                 | 3.6       |
| show          | `boolean`                      | N        | `true`     | Whether to display the Modal dialog immediately after creation                                          | 2.0       |
| onClick       | `(keyObj: KeyObj) => void` | N        | -                     | Callback function invoked when Confirm or Cancel is tapped                                              | 2.0       |
| autoHide      | `boolean`                      | N        | `true`     | Whether to automatically close the Modal dialog after tapping Confirm or Cancel                         | 2.0       |
| subtitle      | `string`                       | N        | -                     | subtitle                                                                                                | 3.6       |
| src           | `string`                       | N        | -                     | Icon path                                                                                               | 3.6       |
| text          | `string`                       | N        | -                     | text content                                                                                            | 3.6       |
| textColor     | `number`                       | N        | `0xFFFFFF` | text color                                                                                              | 3.6       |
| textAlpha     | `number`                       | N        | `255`      | Text transparency, transparency [0-255], 0 is full transparency                                         | 3.6       |
| okButton      | `string`                       | N        | -                     | Icon path for the confirm button                                                                        | 3.6       |
| cancelButton  | `string`                       | N        | -                     | Icon path for the cancel button                                                                         | 3.6       |
| capsuleButton | `Array<string>`        | N        | -                     | Capsule button configuration, as a string array, click `type` in the returned KeyObj starting from `10` | 3.6       |

### KeyObj

| Property | Type                | Description                                              | API_LEVEL |
| -------- | ------------------- | -------------------------------------------------------- | --------- |
| type     | `number` | Modal key name, value reference Modal key name constants | 2.0       |

### Modal

| Property | Type                                       | Description        | API_LEVEL |
| -------- | ------------------------------------------ | ------------------ | --------- |
| show     | `(isShow: boolean) => void` | Show or hide Modal | 2.0       |

## Constants

### Modal key name constants

| Constant        | Description          | API_LEVEL |
| --------------- | -------------------- | --------- |
| `MODAL_CONFIRM` | Modal Confirm button | 2.0       |
| `MODAL_CANCEL`  | Modal Cancel button  | 2.0       |

## Example

```js
import { createModal, MODAL_CONFIRM, MODAL_CANCEL } from '@zos/interaction'

Page({
  state: {
    dialog: null,
  },
  onInit() {
    const dialog = createModal({
      content: 'Confirm action?',
      autoHide: false,
      onClick: (keyObj) => {
        if (keyObj.type === MODAL_CONFIRM) {
          console.log('confirmed')
          dialog.show(false)
        } else if (keyObj.type === MODAL_CANCEL) {
          console.log('cancelled')
          dialog.show(false)
        }
      },
    })
    this.state.dialog = dialog
    dialog.show(true)
  },
  onDestroy() {
    if (this.state.dialog) {
      this.state.dialog.show(false)
      this.state.dialog = null
    }
  },
})
```

---

## offDigitalCrown

### Import

```js
import { onDigitalCrown, offDigitalCrown, KEY_HOME } from '@zos/interaction'
```

### Typings

- Description: Cancel the `onDigitalCrown` registration to listen for digital crown rotation events
- Signature: `function offDigitalCrown(): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Cancel the `onDigitalCrown` registration to listen for digital crown rotation events.

## Type

```ts
function offDigitalCrown(): void
```

## Example

```js
import { onDigitalCrown, offDigitalCrown, KEY_HOME } from '@zos/interaction'

const callback = (key, degree) => {
  if (key === KEY_HOME) {
    console.log(degree)
  }
}

onDigitalCrown({
  callback,
})

offDigitalCrown()
```

---

## offGesture

### Import

```js
import { onGesture, offGesture, GESTURE_UP } from '@zos/interaction'
```

### Typings

- Description: Cancel the `onGesture` registration to listen for user gesture events
- Signature: `function offGesture(): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Cancel the `onGesture` registration to listen for user gesture events.

## Type

```ts
function offGesture(): void
```

## Example

```js
import { onGesture, offGesture, GESTURE_UP } from '@zos/interaction'

const gestureCallback = (event) => {
  if (event === GESTURE_UP) {
    console.log('up')
  }

  return true
}

onGesture({
  callback: gestureCallback,
})

offGesture()
```

---

## offKey

### Import

```js
import { onKey, offKey, KEY_UP, KEY_EVENT_CLICK } from '@zos/interaction'
```

### Typings

- Description: Unregister the key event listener registered by `onKey`
- Signature: `function offKey(): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Unregister the key event listener registered by `onKey`.

## Type

```ts
function offKey(): void
```

## Example

```js
import { onKey, offKey, KEY_UP, KEY_EVENT_CLICK } from '@zos/interaction'

const keyCallback = (key, keyEvent) => {
  if (key === KEY_UP && keyEvent === KEY_EVENT_CLICK) {
    console.log('up click')
  }
  return true
}

onKey({
  callback: keyCallback,
})

offKey()
```

---

## onDigitalCrown

### Import

```js
import { onDigitalCrown, offDigitalCrown, KEY_HOME } from '@zos/interaction'
```

### Typings

- Description: Listen to digital crown rotation events. Only one listener can be registered; registering again replaces the previous listener. When System Button Mode is enabled on supported two-key/three-key crown devices (`getSystemMode().button === true`), crown rotation emits `KEY_UP`/`KEY_DOWN` key events instead of triggering this callback
- Constants: `key`
- Signature: `function onDigitalCrown(option: onDigitalCrown.Option): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Listen to digital crown rotation events. Only one listener can be registered; registering again replaces the previous listener. When System Button Mode is enabled on supported two-key/three-key crown devices (`getSystemMode().button === true`), crown rotation emits `KEY_UP`/`KEY_DOWN` key events instead of triggering this callback.

## Type

```ts
function onDigitalCrown(option: Option): void
```

### Simplified calling method

```ts
function onDigitalCrown(callback: (key: Key, degree: Degree) => void): void
```

## Parameters

### Option

| Property | Type                                                | Required | DefaultValue | Description                                    | API_LEVEL |
| -------- | --------------------------------------------------- | -------- | ------------ | ---------------------------------------------- | --------- |
| callback | `(key: Key, degree: Degree) => void` | Y        | -            | Digital crown rotation event callback function | 2.0       |

### Key

| Type                | Description                                                                                                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `number` | Key name, value reference key name constants, currently always `KEY_HOME` (identifies the digital crown channel; pressing the same crown physically on five-key devices reports `KEY_SELECT` in `onKey`) |

### Degree

| Type                | Description                                                                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `number` | Rotation angle: positive for counterclockwise rotation, negative for clockwise rotation. The value is the angle rotated; the faster the rotation, the larger the absolute value |

## Constants

### Key name constants

| Constant       | Description                                                                                                                                                                                  | API_LEVEL |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `KEY_BACK`     | BACK key (physical BACK key on four-key/five-key devices; on two-key/three-key crown devices with System Button Mode enabled, the lower `KEY_SHORTCUT` key is remapped to `KEY_BACK`)        | 2.0       |
| `KEY_SELECT`   | SELECT key (physical SELECT key on four-key/five-key devices; on two-key/three-key crown devices with System Button Mode enabled, pressing the `KEY_HOME` crown is remapped to `KEY_SELECT`) | 2.0       |
| `KEY_HOME`     | HOME key (main button or crown press on single-key/two-key/three-key devices; remapped to `KEY_SELECT` when System Button Mode is enabled on supported two-key/three-key crown devices)      | 2.0       |
| `KEY_UP`       | UP key (physical UP key on four-key/five-key devices; rotating the digital crown upward also emits `KEY_UP` in System Button Mode on two-key/three-key crown devices)                        | 2.0       |
| `KEY_DOWN`     | DOWN key (physical DOWN key on four-key/five-key devices; rotating the digital crown downward also emits `KEY_DOWN` in System Button Mode on two-key/three-key crown devices)                | 2.0       |
| `KEY_SHORTCUT` | SHORTCUT key (lower side key on two-key/three-key devices; remapped to `KEY_BACK` when System Button Mode is enabled on supported two-key/three-key crown devices)                           | 2.0       |
| `KEY_MIDDLE`   | MIDDLE key (left-middle key on five-key devices)                                                                                                                                             | 5.0       |

## Example

```js
import { onDigitalCrown, offDigitalCrown, KEY_HOME } from '@zos/interaction'

Page({
  onInit() {
    onDigitalCrown({
      callback: (key, degree) => {
        if (key === KEY_HOME) {
          console.log('crown delta:', degree)
        }
      },
    })
  },
  onDestroy() {
    offDigitalCrown()
  },
})
```

---

## onGesture

### Import

```js
import { onGesture, offGesture, GESTURE_UP } from '@zos/interaction'
```

### Typings

- Description: Listen to user gesture events. Only one listener can be registered; registering again replaces the previous listener
- Constants: `gestureEvent`
- Signature: `function onGesture(option: onGesture.Option): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Listen to user gesture events. Only one listener can be registered; registering again replaces the previous listener.

## Type

```ts
function onGesture(option: Option): void
```

### Simplified calling method

```ts
function onGesture(callback: (event: GestureEvent) => PreventDefault): void
```

## Parameters

### Option

| Property | Type                                                     | Required | DefaultValue | Description                     | API_LEVEL |
| -------- | -------------------------------------------------------- | -------- | ------------ | ------------------------------- | --------- |
| callback | `(event: GestureEvent) => PreventDefault` | Y        | -            | Gesture event callback function | 2.0       |

### GestureEvent

| Type                | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| `number` | Gesture event name, value reference gesture event constants |

### PreventDefault

| Type                 | Description                                                                       |
| -------------------- | --------------------------------------------------------------------------------- |
| `boolean` | Whether to skip the default gesture behavior, `true` - skip, `false` - don't skip |

## Constants

### Gesture event constants

| Constant        | Description         | API_LEVEL |
| --------------- | ------------------- | --------- |
| `GESTURE_UP`    | Gesture up slide    | 2.0       |
| `GESTURE_DOWN`  | Gesture down slide  | 2.0       |
| `GESTURE_LEFT`  | Gesture left slide  | 2.0       |
| `GESTURE_RIGHT` | Gesture right slide | 2.0       |

## Example

```js
import { onGesture, offGesture, GESTURE_UP } from '@zos/interaction'

Page({
  onInit() {
    onGesture({
      callback: (event) => {
        if (event === GESTURE_UP) {
          console.log('gesture up')
          return true
        }
        return false
      },
    })
  },
  onDestroy() {
    offGesture()
  },
})
```

---

## onKey

### Import

```js
import {
  onKey,
  offKey,
  KEY_UP,
  KEY_DOWN,
  KEY_SELECT,
  KEY_HOME,
  KEY_MIDDLE,
  KEY_EVENT_CLICK,
} from '@zos/interaction'
```

### Typings

- Description: Listen to key events. Only one listener can be registered; registering again replaces the previous listener. When System Button Mode is enabled on supported two-key/three-key crown devices, crown rotation emits `KEY_UP`/`KEY_DOWN` click events and `KEY_HOME`/`KEY_SHORTCUT` are remapped to `KEY_SELECT`/`KEY_BACK`
- Constants: `key`, `keyEvent`
- Signature: `function onKey(option: onKey.Option): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Listen to key events. Only one listener can be registered; registering again replaces the previous listener. When System Button Mode is enabled on supported two-key/three-key crown devices, crown rotation emits `KEY_UP`/`KEY_DOWN` click events and `KEY_HOME`/`KEY_SHORTCUT` are remapped to `KEY_SELECT`/`KEY_BACK`.

## Type

```ts
function onKey(option: Option): void
```

### Simplified calling method

```ts
function onKey(callback: (key: Key, event: KeyEvent) => PreventDefault): void
```

## Parameters

### Option

| Property | Type                                                           | Required | DefaultValue | Description                 | API_LEVEL |
| -------- | -------------------------------------------------------------- | -------- | ------------ | --------------------------- | --------- |
| callback | `(key: Key, event: KeyEvent) => PreventDefault` | Y        | -            | Key event callback function | 2.0       |

### Key

| Type                | Description                                  |
| ------------------- | -------------------------------------------- |
| `number` | Key name, value reference key name constants |

### KeyEvent

| Type                | Description                                         |
| ------------------- | --------------------------------------------------- |
| `number` | Key event name, value reference key event constants |

### PreventDefault

| Type                 | Description                                                                                                                                                                        |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `boolean` | Whether to skip the default key behavior, `true` - skip, `false` - don't skip. Return `false` for unhandled keys to preserve default system behavior such as `KEY_BACK` navigation |

## Constants

### Key name constants

| Constant       | Description                                                                                                                                                                                  | API_LEVEL |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `KEY_BACK`     | BACK key (physical BACK key on four-key/five-key devices; on two-key/three-key crown devices with System Button Mode enabled, the lower `KEY_SHORTCUT` key is remapped to `KEY_BACK`)        | 2.0       |
| `KEY_SELECT`   | SELECT key (physical SELECT key on four-key/five-key devices; on two-key/three-key crown devices with System Button Mode enabled, pressing the `KEY_HOME` crown is remapped to `KEY_SELECT`) | 2.0       |
| `KEY_HOME`     | HOME key (main button or crown press on single-key/two-key/three-key devices; remapped to `KEY_SELECT` when System Button Mode is enabled on supported two-key/three-key crown devices)      | 2.0       |
| `KEY_UP`       | UP key (physical UP key on four-key/five-key devices; rotating the digital crown upward also emits `KEY_UP` in System Button Mode on two-key/three-key crown devices)                        | 2.0       |
| `KEY_DOWN`     | DOWN key (physical DOWN key on four-key/five-key devices; rotating the digital crown downward also emits `KEY_DOWN` in System Button Mode on two-key/three-key crown devices)                | 2.0       |
| `KEY_SHORTCUT` | SHORTCUT key (lower side key on two-key/three-key devices; remapped to `KEY_BACK` when System Button Mode is enabled on supported two-key/three-key crown devices)                           | 2.0       |
| `KEY_MIDDLE`   | MIDDLE key (left-middle key on five-key devices)                                                                                                                                             | 5.0       |

### Key event constants

| Constant                 | Description                                                                                                                                                                                               | API_LEVEL |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `KEY_EVENT_CLICK`        | Key click event. Fired when a key is pressed and released within 800 ms; a short press fires `KEY_EVENT_PRESS` -> `KEY_EVENT_RELEASE` -> `KEY_EVENT_CLICK` in sequence                                    | 2.0       |
| `KEY_EVENT_LONG_PRESS`   | Key long-press event. Fired directly when a key is held for 800 ms (without waiting for release); releasing afterward fires `KEY_EVENT_RELEASE` and does not fire `KEY_EVENT_CLICK`                       | 2.0       |
| `KEY_EVENT_DOUBLE_CLICK` | Key double-click event. Supported only on devices and firmware with double-click detection enabled; for cross-device compatibility, measure the interval between two consecutive `KEY_EVENT_CLICK` events | 2.0       |
| `KEY_EVENT_PRESS`        | Key press event. Fired immediately when a physical key is pressed (always fires)                                                                                                                          | 2.0       |
| `KEY_EVENT_RELEASE`      | Key release event. Fired immediately when a physical key is released (always fires, arriving before resolved events such as `KEY_EVENT_CLICK`)                                                            | 2.0       |

## Example

```js
import {
  onKey,
  offKey,
  KEY_UP,
  KEY_DOWN,
  KEY_SELECT,
  KEY_HOME,
  KEY_MIDDLE,
  KEY_EVENT_CLICK,
} from '@zos/interaction'

Page({
  onInit() {
    onKey({
      callback: (key, keyEvent) => {
        if (keyEvent !== KEY_EVENT_CLICK) {
          return false
        }
        if (key === KEY_UP || key === KEY_DOWN) {
          console.log(key === KEY_UP ? 'up' : 'down')
          return true
        }
        if (key === KEY_SELECT || key === KEY_HOME) {
          console.log('confirm')
          return true
        }
        if (typeof KEY_MIDDLE === 'number' && key === KEY_MIDDLE) {
          console.log('five-key middle click')
          return true
        }
        // Preserve default behavior such as KEY_BACK navigation
        return false
      },
    })
  },
  onDestroy() {
    offKey()
  },
})
```

---

## onWristMotion

### Import

```js
import { onWristMotion, WRIST_MOTION_LIFT } from '@zos/interaction'
```

### Typings

- Description: Listen for hand motion events
- API_LEVEL: 3.0
- Constants: `motion`
- Signature: `function onWristMotion(option: onWristMotion.Option): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Listen for hand motion events.

## Type

```ts
function onWristMotion(option: Option): void
```

## Parameters

### Option

| Property | Type                                      | Required | DefaultValue | Description                         | API_LEVEL |
| -------- | ----------------------------------------- | -------- | ------------ | ----------------------------------- | --------- |
| callback | `(params: Params) => void` | Y        | -            | Hand motion event callback function | 3.0       |

### Params

| Property | Type                | Description                                       | API_LEVEL |
| -------- | ------------------- | ------------------------------------------------- | --------- |
| type     | `number` | Action type, 0 - palm covering, 3 - wrist event   | 3.6       |
| motion   | `number` | Action code, value reference hand motion constant | 3.0       |

## Constants

### Hand motion constant

| Constant             | Description         | API_LEVEL |
| -------------------- | ------------------- | --------- |
| `WRIST_MOTION_LIFT`  | Wrist lift          | 2.0       |
| `WRIST_MOTION_LOWER` | Wrist down          | 2.0       |
| `WRIST_MOTION_FLIP`  | Flip wrist movement | 2.0       |

## Example

```js
import { onWristMotion, WRIST_MOTION_LIFT } from '@zos/interaction'

Page({
  onInit() {
    onWristMotion({
      callback: (result) => {
        if (result.type === 3 && result.motion === WRIST_MOTION_LIFT) {
          console.log('wrist lifted')
        }
      },
    })
  },
})
```

---

## showToast

### Import

```js
import { showToast } from '@zos/interaction'
```

### Typings

- Description: Display Message Prompt Box
- Signature: `function showToast(option: showToast.Option): void`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

[Image: showToast_image]

Display Message Prompt Box.

## Type

```ts
function showToast(option: Option): void
```

## Parameters

### Option

| Property | Type                | Required | DefaultValue | Description           | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | --------------------- | --------- |
| content  | `string` | Y        | -            | Content of the prompt | 2.0       |

## Example

```js
import { showToast } from '@zos/interaction'

showToast({
  content: 'hello world',
})
```

---

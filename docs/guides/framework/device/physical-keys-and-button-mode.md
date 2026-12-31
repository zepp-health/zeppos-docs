---
title: Physical Keys, Digital Crown, and Button Mode
sidebar_label: Physical Keys & Button Mode
keywords:
  - physical keys
  - digital crown
  - button mode
  - keyType
  - onKey
  - onDigitalCrown
  - KEY_MIDDLE
  - getSystemMode
---

This guide describes physical key layouts across Zepp OS devices (0–5 keys), `keyType` field encoding, **the distinction between System Button Mode on supported two-key/three-key crown watches and native full-key four-key/five-key watches (no System Button Mode setting)**, key event definitions and timing, and `@zos/interaction` integration examples.

This guide applies to Mini Programs targeting `API_LEVEL 3.0+` using modular `@zos/*` APIs. For per-layout diagrams and the full `keyType` table, see [Physical keys](../../../reference/related-resources/physical-keys.mdx).

## 1. Hardware Key Matrix & Runtime Detection

Inspect the current device at runtime using `getDeviceInfo()` (`@zos/device`, requires `data:os.device.info` in `app.json`) and `getSystemMode()` (`@zos/settings`, `API_LEVEL 3.0+`).

![Overview of 1- to 5-key watch layouts, constants, and Button Mode support](/img/docs/guides/framework/device/physical-keys-overview.png)

| Key Count | Pin Numbers & Constants (See Diagram) | Digital Crown | Button Mode / Interaction | Representative Models | Typical `keyType` |
| --- | --- | --- | --- | --- | --- |
| `0` | Touch gestures only | No | Standard touch (no Button Mode) | Amazfit Band 7 | `—` |
| `1` | `① KEY_HOME` | See models on the right | Standard interaction (no Button Mode) | Amazfit GTS 4 (crown); Amazfit Bip 5, Amazfit Bip 5 Unity, Amazfit GTS 4 mini, Amazfit Active, Amazfit GTR Mini (standard key) | `normal_11`, `normal_10` |
| `2` | `① KEY_HOME`, `② KEY_SHORTCUT` | See models on the right | Crown models **provide System Button Mode toggle**; non-crown models stay standard | Amazfit GTR 4, Amazfit Balance, Amazfit Balance 2, Amazfit Cheetah (Round), Amazfit Cheetah Pro (crown); Amazfit Active 2 (Round), Amazfit Active 2 (Square), Amazfit Bip 6 (standard key) | `normal_21` / `sport_21`, `normal_20` |
| `3` | `①` system workout shortcut (not dispatched to `onKey`), `② KEY_HOME` (crown), `③ KEY_SHORTCUT` | Yes (`②`) | **Provides System Button Mode toggle** | Amazfit Cheetah (Square) | `normal_31` / `sport_31` |
| `4` | `① KEY_UP`, `② KEY_DOWN`, `③ KEY_SELECT`, `④ KEY_BACK` | No | **Native 4-key (no System Button Mode setting)** | Amazfit T-Rex 2, Amazfit T-Rex Ultra, Amazfit T-Rex 3, Amazfit T-Rex 3 Pro (44mm), Amazfit T-Rex 3 Pro (48mm), Amazfit T-Rex Ultra 2, Amazfit Falcon, Amazfit Active Edge, Active 3 Premium, Cheetah 2 Pro, Amazfit Cheetah 2 Ultra | `sport_40` |
| `5` | `① KEY_UP`, `② KEY_MIDDLE` (`5.0+`), `③ KEY_DOWN`, `④ KEY_SELECT` (crown), `⑤ KEY_BACK` | Yes (`④`) | **Native 5-key (no System Button Mode setting)** | Amazfit Balance 3, Amazfit Balance Ultra | `sport_51` |

:::note No System Button Mode Setting on 4-Key / 5-Key Watches
The **Button Mode** toggle in watch system settings exists only on legacy/existing two-key and three-key watches equipped with a digital crown (such as Amazfit Balance, Balance 2, and GTR 4), where it remaps keys to emulate four-key navigation. Newer four-key (`sport_40`) and five-key (`sport_51`) watches include full dedicated directional, confirm, and back keys natively, report the `sport_` prefix out of the box, and therefore do **not** have a System Button Mode setting.
:::

To detect whether full four-way key navigation (`UP` / `DOWN` / `SELECT` / `BACK`) is active—covering both **native four-key/five-key watches** (`sport_40` / `sport_51`, no system toggle) and **two-key/three-key crown watches with System Button Mode enabled** (`sport_21` / `sport_31`, `getSystemMode().button === true`):

```js
import { getDeviceInfo } from '@zos/device'
import { getSystemMode } from '@zos/settings'

export function isFullKeyNavigationActive() {
  const { keyType = '' } = getDeviceInfo()
  const { button = false } = getSystemMode()
  return (
    ['sport_21', 'sport_31', 'sport_40', 'sport_51'].indexOf(keyType) !== -1 ||
    button === true
  )
}
```

## 2. System Button Mode vs Native 4/5-Key Watches

In practice there are three distinct configurations. Only supported **two-key/three-key crown watches** expose a System Button Mode toggle in watch settings; native four-key and five-key watches ship with full physical keys and have no such toggle.

| Dimension | Layout A: 2/3-Key Crown (System Button Mode) | Layout B: Native 4-Key Watch (`sport_40`) | Layout C: Native 5-Key Watch (`sport_51`) |
| --- | --- | --- | --- |
| **Target devices** | Supported two-key / three-key watches with a digital crown (e.g., Amazfit Balance, Amazfit Balance 2, Amazfit GTR 4, Amazfit Cheetah (Round); `normal_21` ↔ `sport_21`, `normal_31` ↔ `sport_31`) | Native four-key sport watches (e.g., Amazfit T-Rex 3, Amazfit T-Rex 3 Pro; `sport_40`) | Native five-key watches with a digital crown (e.g., Amazfit Balance 3, Amazfit Balance Ultra; `sport_51`, `API_LEVEL 5.0+`) |
| **Control** | User setting in **Settings → Preferences → Button Mode** | No System Button Mode setting (native four-key hardware) | No System Button Mode setting (native five-key hardware) |
| **Detection / API** | `getSystemMode().button` (`true` = enabled) and `keyType` prefix changes from `normal_` to `sport_` | `keyType` is fixed to `sport_40` (no crown) | `keyType` is fixed to `sport_51`, adds `KEY_MIDDLE` (`API_LEVEL 5.0+`) |
| **Key remapping** | When enabled: `KEY_HOME` → **`KEY_SELECT`**; `KEY_SHORTCUT` → **`KEY_BACK`** | None (physical `UP` / `DOWN` / `SELECT` / `BACK`) | None (`UP` / `MIDDLE` / `DOWN` / `SELECT` / `BACK` keep their names) |
| **Crown rotation** | When enabled: emits `KEY_UP` / `KEY_DOWN` `KEY_EVENT_CLICK`; `onDigitalCrown` does not fire | No digital crown | Uses standard crown / key listeners (`onDigitalCrown` channel key is `KEY_HOME`) |
| **Crown press** | When enabled: emits `KEY_SELECT` (instead of `KEY_HOME`) | No digital crown (pressing `SELECT` emits `KEY_SELECT`) | Emits **`KEY_SELECT`** in `onKey` |

```mermaid
flowchart TD
  A["Crown or key input"] --> B{"Watch type & active mode"}
  B -->|"2/3-key crown, System Button Mode OFF"| C["Keys: KEY_HOME / KEY_SHORTCUT; Crown spin: onDigitalCrown(KEY_HOME, degree)"]
  B -->|"2/3-key crown, System Button Mode ON (getSystemMode().button === true)"| D["Remapped keys: KEY_SELECT / KEY_BACK; Crown spin: onKey(KEY_UP / KEY_DOWN, KEY_EVENT_CLICK)"]
  B -->|"Native 4-key (sport_40, no crown, no Button Mode setting)"| E["Physical keys: KEY_UP / KEY_DOWN / KEY_SELECT / KEY_BACK"]
  B -->|"Native 5-key (sport_51, no Button Mode setting)"| F["Physical keys: KEY_UP / KEY_MIDDLE / KEY_DOWN / KEY_SELECT / KEY_BACK"]
```

### Behavior Notes

1. **Key remapping under System Button Mode**: On two-key/three-key crown watches, enabling System Button Mode remaps the crown press from `KEY_HOME` to `KEY_SELECT` and the lower key from `KEY_SHORTCUT` to `KEY_BACK`. Handle both `KEY_SELECT` and `KEY_HOME` for confirmation actions, and return `false` for `KEY_BACK` when default back navigation is intended.
2. **Crown rotation routing under System Button Mode**: When System Button Mode is enabled on supported two-key/three-key crown watches, `onDigitalCrown` does not fire; crown rotation emits `KEY_UP` / `KEY_DOWN` through `onKey`. Register both listeners when supporting continuous crown input across modes.
3. **First argument of `onDigitalCrown` on five-key watches**: Pressing the upper-right crown on a five-key watch reports `KEY_SELECT` in `onKey`. When listening on `onDigitalCrown(key, degree)`, the first argument `key` still passes `KEY_HOME` to identify the crown channel (`degree` is positive for counterclockwise rotation and negative for clockwise rotation; faster turns produce larger absolute values).

## 3. Key Event Definitions, Timing & System Boundaries

### `@zos/interaction` Key Event Constants

| Constant | Trigger Condition & Threshold | Sequence & Timing |
| --- | --- | --- |
| `KEY_EVENT_PRESS` | Physical key is pressed | Fires immediately on press (always emitted). |
| `KEY_EVENT_RELEASE` | Physical key is released | Fires immediately on release (always emitted, arriving before resolved events such as `KEY_EVENT_CLICK`). |
| `KEY_EVENT_CLICK` | Key is pressed and released within **800 ms** | Short press sequence: `KEY_EVENT_PRESS` → `KEY_EVENT_RELEASE` → `KEY_EVENT_CLICK`. On keys with double-click detection enabled in firmware, `CLICK` is delayed until the double-click window closes (approximately 100–150 ms after release). |
| `KEY_EVENT_LONG_PRESS` | Key is held for **800 ms** | Fires immediately at **800 ms** without waiting for release. Releasing afterward fires `KEY_EVENT_RELEASE` and does not fire `KEY_EVENT_CLICK`. |
| `KEY_EVENT_DOUBLE_CLICK` | Two consecutive presses in a short interval | Supported only on devices and firmware with double-click detection enabled. For cross-device double-click detection, measure the interval between two consecutive `KEY_EVENT_CLICK` events. |

### Listener Lifecycle & System Boundaries

- **Single active listener**: Calling `onKey` or `onDigitalCrown` replaces any previously registered listener. Call `offKey()` and `offDigitalCrown()` in `onDestroy()`.
- **Unhandled keys**: Returning `true` consumes the key event and suppresses default system behavior. Return `false` at the end of the `onKey` callback so unhandled keys such as `KEY_BACK` retain default navigation.
- **Screen-off / AOD wake**: On screen-off or watchface AOD states, the first short press wakes the screen and is not forwarded to Mini Programs.
- **Non-interceptable system actions**: The firmware reserves **5000 ms (5 s) long press** (power off / restart menu), **8000 ms (8 s) Back long press** (background RTC time save), **12000 ms (12 s) long press** (hardware forced reboot), and system screen lock. Mini Programs cannot intercept these events. On five-key watches, `KEY_MIDDLE` defaults at the system level to quick launch (and 1 s long press locks/unlocks the device); foreground pages may handle `KEY_MIDDLE` `KEY_EVENT_CLICK` when targeting `API_LEVEL 5.0+` (guard with `typeof KEY_MIDDLE === 'number'` if sharing code with older builds).
- **Digital crown wake debounce**: After the crown remains idle for more than 1 s, firmware starts dispatching scroll movement after 20 consecutive reporting cycles (16 ms per cycle).
- **Workout Extension (`data-widget`) isolation**: Inside [Workout Extensions](../../workout-extension/intro.mdx), physical keys are managed by the system workout app (pause, lap, page switch). Custom key listening or interception is not supported inside `data-widget`.

## 4. Code Examples

### Example 1: Cross-Device `onKey` Handler (2/3-Key Button Mode, 4-Key, and 5-Key)

This example handles `KEY_UP` / `KEY_DOWN`, `KEY_SELECT` / `KEY_HOME`, optional five-key `KEY_MIDDLE`, and returns `false` for unhandled keys such as `KEY_BACK`.

```js
import { createWidget, widget, prop, align, text_style } from '@zos/ui'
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
import { px } from '@zos/utils'

const OPTIONS = ['Metric', 'Imperial', 'Auto']

Page({
  state: {
    selectedIndex: 0,
    labelWidget: null,
  },
  onInit() {
    onKey({
      callback: (key, keyEvent) => {
        if (keyEvent !== KEY_EVENT_CLICK) {
          return false
        }
        if (key === KEY_UP) {
          this.moveSelection(-1)
          return true
        }
        if (key === KEY_DOWN) {
          this.moveSelection(1)
          return true
        }
        if (key === KEY_SELECT || key === KEY_HOME) {
          console.log('confirmed:', OPTIONS[this.state.selectedIndex])
          return true
        }
        if (typeof KEY_MIDDLE === 'number' && key === KEY_MIDDLE) {
          this.state.selectedIndex = 0
          this.updateLabel()
          return true
        }
        // Return false so KEY_BACK and other unhandled keys keep system defaults
        return false
      },
    })
  },
  build() {
    this.state.labelWidget = createWidget(widget.TEXT, {
      x: px(40),
      y: px(190),
      w: px(400),
      h: px(100),
      color: 0xffffff,
      text_size: px(40),
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      text: OPTIONS[this.state.selectedIndex],
    })
  },
  moveSelection(delta) {
    const count = OPTIONS.length
    this.state.selectedIndex = (this.state.selectedIndex + delta + count) % count
    this.updateLabel()
  },
  updateLabel() {
    if (this.state.labelWidget) {
      this.state.labelWidget.setProperty(prop.MORE, {
        text: OPTIONS[this.state.selectedIndex],
      })
    }
  },
  onDestroy() {
    offKey()
    this.state.labelWidget = null
  },
})
```

### Example 2: Continuous Crown Angles with `KEY_UP` / `KEY_DOWN` Fallback

For controls such as dials, zoom views, timers, or sliders that read angle deltas from `onDigitalCrown` while also handling four-key watches and two/three-key crown watches with System Button Mode enabled, register both channels and unregister both in `onDestroy()`.

```js
import { createWidget, widget, prop, align, text_style } from '@zos/ui'
import {
  onDigitalCrown,
  offDigitalCrown,
  onKey,
  offKey,
  KEY_HOME,
  KEY_UP,
  KEY_DOWN,
  KEY_EVENT_CLICK,
} from '@zos/interaction'
import { px } from '@zos/utils'

const MIN_VALUE = 0
const MAX_VALUE = 100

Page({
  state: {
    value: 50,
    valueText: null,
  },
  onInit() {
    onDigitalCrown({
      callback: (key, degree) => {
        if (key === KEY_HOME) {
          // Negative degree = clockwise (increment); positive = counterclockwise (decrement)
          const step = Math.round(-degree / 15)
          if (step !== 0) {
            this.adjustValue(step)
          }
        }
      },
    })

    // Fallback for four-key watches and 2/3-key watches with System Button Mode enabled
    onKey({
      callback: (key, keyEvent) => {
        if (keyEvent !== KEY_EVENT_CLICK) {
          return false
        }
        if (key === KEY_UP) {
          this.adjustValue(5)
          return true
        }
        if (key === KEY_DOWN) {
          this.adjustValue(-5)
          return true
        }
        return false
      },
    })
  },
  build() {
    this.state.valueText = createWidget(widget.TEXT, {
      x: px(60),
      y: px(190),
      w: px(360),
      h: px(100),
      color: 0xffffff,
      text_size: px(56),
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      text: `${this.state.value}%`,
    })
  },
  adjustValue(delta) {
    const next = Math.max(MIN_VALUE, Math.min(MAX_VALUE, this.state.value + delta))
    if (next === this.state.value) {
      return
    }
    this.state.value = next
    if (this.state.valueText) {
      this.state.valueText.setProperty(prop.MORE, {
        text: `${this.state.value}%`,
      })
    }
  },
  onDestroy() {
    offDigitalCrown()
    offKey()
    this.state.valueText = null
  },
})
```

## 5. Wearing Wrist & Button Side (`API_LEVEL 5.2+`)

Starting from `API_LEVEL 5.2`, `@zos/settings` exposes two helpers for watches that support inverted wearing orientation:

- [`getWearWrist()`](../../../reference/device-app-api/newAPI/settings/getWearWrist.mdx): returns `0` (left wrist), `1` (right wrist), or `null` (unsupported).
- [`getWearDirection()`](../../../reference/device-app-api/newAPI/settings/getWearDirection.mdx): returns `0` (buttons / crown on the left side), `1` (buttons / crown on the right side), or `null` (unsupported).

When the user flips the watch orientation, firmware automatically mirrors screen rendering and crown rotation direction—do not negate `degree`. Use `getWearDirection()` when drawing on-screen labels anchored next to a physical button edge.

```js
import { getWearDirection } from '@zos/settings'

const side = getWearDirection()
if (side === 0) {
  console.log('Place key hint badges near the left edge')
} else if (side === 1) {
  console.log('Place key hint badges near the right edge')
} else {
  console.log('Wear direction setting is not supported on this device')
}
```

## Related Documentation

- [Physical keys & `keyType` Reference](../../../reference/related-resources/physical-keys.mdx)
- [`onKey`](../../../reference/device-app-api/newAPI/interaction/onKey.mdx) / [`offKey`](../../../reference/device-app-api/newAPI/interaction/offKey.mdx)
- [`onDigitalCrown`](../../../reference/device-app-api/newAPI/interaction/onDigitalCrown.mdx) / [`offDigitalCrown`](../../../reference/device-app-api/newAPI/interaction/offDigitalCrown.mdx)
- [`getDeviceInfo`](../../../reference/device-app-api/newAPI/device/getDeviceInfo.mdx)
- [`getSystemMode`](../../../reference/device-app-api/newAPI/settings/getSystemMode.mdx)
- [Simulator Keyboard Simulation](../../tools/simulator/index.md#use-the-keyboard-to-simulate-the-physical-keys-of-the-real-device)

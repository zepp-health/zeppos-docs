---
title: 实体按键、数字表冠与按键模式
sidebar_label: 实体按键与按键模式
keywords:
  - 实体按键
  - 数字表冠
  - 按键模式
  - keyType
  - onKey
  - onDigitalCrown
  - KEY_MIDDLE
  - getSystemMode
---

本文介绍 Zepp OS 设备的 0–5 键实体按键排布、`keyType` 字段含义、**双/三键表冠表的系统「按键模式」开关与原生四/五键表（无系统「按键模式」设置）的区别**、按键事件触发时序，以及 `@zos/interaction` 的接入方式。

本文适用于基于 `@zos/*` 模块的 `API_LEVEL 3.0+` 小程序。分键位单图与完整 `keyType` 编码表请参阅 [实体按键参考](../../../reference/related-resources/physical-keys.mdx)。

## 1. 按键硬件形态与运行时识别

运行时通过 `@zos/device` 的 `getDeviceInfo()`（需在 `app.json` 声明 `data:os.device.info` 权限）与 `@zos/settings` 的 `getSystemMode()`（`API_LEVEL 3.0+`）获取设备按键信息与系统按键模式状态：

![实体按键 1–5 键形态、常量与按键模式总览](/img/zh-cn/docs/guides/framework/device/physical-keys-overview.png)

| 按键数 | 键位编号与常量（对照上图） | 数字表冠 | 系统按键模式 / 交互形态 | 代表公开机型 | 常见 `keyType` |
| --- | --- | --- | --- | --- | --- |
| `0` | 仅触屏手势 | 否 | 标准触屏（无按键模式） | Amazfit Band 7 | `—` |
| `1` | `① KEY_HOME` | 参考右侧机型 | 标准交互（无按键模式） | Amazfit GTS 4（有表冠）；Amazfit Bip 5、Amazfit Bip 5 Unity、Amazfit GTS 4 mini、Amazfit Active、Amazfit GTR Mini（普通按键） | `normal_11`、`normal_10` |
| `2` | `① KEY_HOME`、`② KEY_SHORTCUT` | 参考右侧机型 | 表冠款**提供系统「按键模式」开关**；普通键为标准交互 | Amazfit GTR 4、Amazfit Balance、Amazfit Balance 2、Amazfit Cheetah (Round)、Amazfit Cheetah Pro（有表冠）；Amazfit Active 2 (Round)、Amazfit Active 2 (Square)、Amazfit Bip 6（普通按键） | `normal_21` / `sport_21`、`normal_20` |
| `3` | `①` 系统运动快捷键（不向 `onKey` 派发）、`② KEY_HOME`（表冠）、`③ KEY_SHORTCUT` | 是（`②`） | **提供系统「按键模式」开关** | Amazfit Cheetah (Square) | `normal_31` / `sport_31` |
| `4` | `① KEY_UP`、`② KEY_DOWN`、`③ KEY_SELECT`、`④ KEY_BACK` | 否 | **原生四键（无系统「按键模式」设置）** | Amazfit T-Rex 2、Amazfit T-Rex Ultra、Amazfit T-Rex 3、Amazfit T-Rex 3 Pro (44mm)、Amazfit T-Rex 3 Pro (48mm)、Amazfit T-Rex Ultra 2、Amazfit Falcon、Amazfit Active Edge、Active 3 Premium、Cheetah 2 Pro、Amazfit Cheetah 2 Ultra | `sport_40` |
| `5` | `① KEY_UP`、`② KEY_MIDDLE`（`5.0+`）、`③ KEY_DOWN`、`④ KEY_SELECT`（表冠）、`⑤ KEY_BACK` | 是（`④`） | **原生五键（无系统「按键模式」设置）** | Amazfit Balance 3、Amazfit Balance Ultra | `sport_51` |

:::note 四键 / 五键新表没有系统「按键模式」设置
系统设置中的「按键模式」开关仅存在于早期/存量带数字表冠的 2/3 键手表（如 Amazfit Balance、Balance 2、GTR 4 等），用于通过按键重映射模拟四键操作。新款四键表（`sport_40`）与五键表（`sport_51`）硬件原生配齐完整方向与确认/返回按键，出厂 `keyType` 固定以 `sport_` 开头，直接支持全按键交互，因此手表系统设置中不再提供「按键模式」开关。
:::

判定当前设备是否具备完整四向按键导航能力（`UP` / `DOWN` / `SELECT` / `BACK`）：既覆盖**原生四键/五键手表**（`sport_40` / `sport_51`，无系统开关），也覆盖开启了系统「按键模式」的**双/三键表冠手表**（`sport_21` / `sport_31`，`getSystemMode().button === true`）：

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

## 2. 系统「按键模式」与原生四/五键形态

实际开发中涉及三种不同形态，只有**双/三键表冠手表**存在手表系统设置中的「按键模式」开关；原生四键/五键手表出厂即支持全按键交互，无该系统开关：

| 对比维度 | 形态 A：双/三键表冠「系统按键模式」 | 形态 B：原生四键表（`sport_40`） | 形态 C：原生五键表（`sport_51`） |
| --- | --- | --- | --- |
| **适用机型** | 支持该开关的带数字表冠双键/三键手表（如 Amazfit Balance、Amazfit Balance 2、Amazfit GTR 4、Amazfit Cheetah (Round)；`normal_21` ↔ `sport_21`、`normal_31` ↔ `sport_31`） | 原生四键运动表（如 Amazfit T-Rex 3、Amazfit T-Rex 3 Pro；`sport_40`） | 原生五键表冠手表（如 Amazfit Balance 3、Amazfit Balance Ultra；`sport_51`，`API_LEVEL 5.0+`） |
| **控制方式** | 用户在手表 **设置 → 使用偏好 → 按键模式** 开关 | 无系统「按键模式」设置（原生固定四键） | 无系统「按键模式」设置（原生固定五键） |
| **检测 / 接口** | `getSystemMode().button`（`true` 表示已开启），`keyType` 前缀从 `normal_` 变为 `sport_` | `keyType` 固定为 `sport_40`（无表冠） | `keyType` 固定为 `sport_51`，新增 `KEY_MIDDLE`（`API_LEVEL 5.0+`） |
| **物理键重映射** | 开启后：`KEY_HOME` → **`KEY_SELECT`**；`KEY_SHORTCUT` → **`KEY_BACK`** | 无重映射（物理 `UP` / `DOWN` / `SELECT` / `BACK`） | 无重映射（五键保持 `UP` / `MIDDLE` / `DOWN` / `SELECT` / `BACK`） |
| **旋转表冠事件** | 开启后转为 `KEY_UP` / `KEY_DOWN` 的 `KEY_EVENT_CLICK`，不触发 `onDigitalCrown` | 无数字表冠 | 使用常规表冠 / 按键监听（`onDigitalCrown` 通道 `key` 为 `KEY_HOME`） |
| **按压表冠事件** | 开启后上报 `KEY_SELECT` | 无数字表冠（按 `SELECT` 键上报 `KEY_SELECT`） | 在 `onKey` 中上报 **`KEY_SELECT`** |

```mermaid
flowchart TD
  A["表冠或物理按键输入"] --> B{"手表形态与当前模式"}
  B -->|"2/3 键表冠（系统按键模式关闭）"| C["按键：KEY_HOME / KEY_SHORTCUT; 表冠旋转：onDigitalCrown(KEY_HOME, degree)"]
  B -->|"2/3 键表冠（系统按键模式开启，getSystemMode().button === true）"| D["重映射按键：KEY_SELECT / KEY_BACK; 表冠旋转：onKey(KEY_UP / KEY_DOWN, KEY_EVENT_CLICK)"]
  B -->|"原生 4 键表（sport_40，无表冠、无按键模式设置）"| E["物理按键：KEY_UP / KEY_DOWN / KEY_SELECT / KEY_BACK"]
  B -->|"原生 5 键表（sport_51，无按键模式设置）"| F["物理按键：KEY_UP / KEY_MIDDLE / KEY_DOWN / KEY_SELECT / KEY_BACK"]
```

### 注意事项

1. **系统按键模式下的按键重映射**：双键/三键表冠手表开启系统按键模式后，按压表冠上报 `KEY_SELECT`，按下侧按键上报 `KEY_BACK`。确认操作请同时监听 `KEY_SELECT` 与 `KEY_HOME`；无需自定义返回逻辑时，对 `KEY_BACK` 返回 `false` 以保留返回上一页行为。
2. **系统按键模式下的表冠事件路由**：双键/三键表冠手表开启系统按键模式后，不触发 `onDigitalCrown`，旋转表冠改为通过 `onKey` 上报 `KEY_UP` / `KEY_DOWN`。需要跨模式支持表冠旋转时，同时注册 `onDigitalCrown` 与 `onKey` 监听。
3. **五键表 `onDigitalCrown` 的 `key` 参数**：按压五键表右上表冠在 `onKey` 中上报 `KEY_SELECT`；使用 `onDigitalCrown(key, degree)` 监听数字表冠通道时，第 1 个参数 `key` 仍固定为 `KEY_HOME`（`degree` 正数为逆时针旋转、负数为顺时针旋转，旋转越快绝对值越大）。

## 3. 按键事件定义、触发时序与系统边界

### `@zos/interaction` 按键事件常量

| 事件常量 | 触发条件与时长阈值 | 触发时机与顺序 |
| --- | --- | --- |
| `KEY_EVENT_PRESS` | 按下实体按键 | 按下瞬间立即触发（每次按键必然触发）。 |
| `KEY_EVENT_RELEASE` | 松开实体按键 | 松开瞬间立即触发（每次按键必然触发，且在 `KEY_EVENT_CLICK` 等判定事件之前到达）。 |
| `KEY_EVENT_CLICK` | 按下并在 **800 ms 以内**松开 | 一次短按依次触发 `KEY_EVENT_PRESS` → `KEY_EVENT_RELEASE` → `KEY_EVENT_CLICK`。开启双击检测的按键在松开后会等待双击判定窗口结束后上报 `CLICK`（约 100–150 ms 延迟）。 |
| `KEY_EVENT_LONG_PRESS` | 持续按住达到 **800 ms** | 按住满 **800 ms** 时直接触发，无需等待松开；随后松开时触发 `KEY_EVENT_RELEASE`，不再触发 `KEY_EVENT_CLICK`。 |
| `KEY_EVENT_DOUBLE_CLICK` | 短时间内连续两次按下 | 上报支持情况随设备与固件版本而定。跨机型实现双击交互建议通过记录连续两次 `KEY_EVENT_CLICK` 的时间间隔自行判断。 |

### 监听生命周期与系统保留行为

- **单监听器机制**：`onKey` 与 `onDigitalCrown` 重复注册会覆盖上一次回调。页面销毁时请在 `onDestroy()` 中调用 `offKey()` 和 `offDigitalCrown()` 释放监听。
- **未处理按键返回 `false`**：回调返回 `true` 会拦截系统默认行为。未处理的按键请在兜底分支返回 `false`，以保留 `KEY_BACK` 返回上一页等系统默认操作。
- **息屏与 AOD 状态**：息屏或表盘 AOD 状态下，首次短按由系统用于点亮屏幕，不向小程序透传。
- **系统保留的按键动作**：**长按 5000 ms（5 秒）**（关机/重启菜单）、**长按 Back 键 8000 ms（8 秒）**（系统后台 RTC 时间保存）、**长按 12000 ms（12 秒）**（硬件强制重启）及系统锁屏状态由固件底层接管，小程序无法拦截。五键表左中键 `KEY_MIDDLE` 在系统层默认用于快捷启动（长按 1 秒锁定/解锁设备）；小程序前台页面可按需监听 `KEY_MIDDLE` 的 `KEY_EVENT_CLICK`（`API_LEVEL 5.0+`；兼顾旧版本构建时请先判断 `typeof KEY_MIDDLE === 'number'`）。
- **数字表冠起始防抖**：表冠静止超过 1 秒后开始旋转时，固件在连续 20 个周期（每周期 16 ms）上报变化值后开始响应滚动。
- **运动扩展（`data-widget`）隔离**：在 [运动扩展](../../workout-extension/intro.mdx) 中，实体按键由系统运动主应用管理（暂停/记圈/切页），`data-widget` 页面不支持自定义监听或拦截实体按键。

## 4. 代码示例

### 示例 1：兼容双/三键按键模式、四键与五键的 `onKey` 处理

该示例在自定义单屏页面中同时处理 `KEY_UP` / `KEY_DOWN`、`KEY_SELECT` / `KEY_HOME` 与五键 `KEY_MIDDLE`，并对未处理按键返回 `false` 以保留 `KEY_BACK` 默认返回。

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
          console.log('已确认:', OPTIONS[this.state.selectedIndex])
          return true
        }
        if (typeof KEY_MIDDLE === 'number' && key === KEY_MIDDLE) {
          this.state.selectedIndex = 0
          this.updateLabel()
          return true
        }
        // 未处理的按键请返回 false，以保留 KEY_BACK 的默认返回行为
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

### 示例 2：连续表冠角度监听与 `KEY_UP` / `KEY_DOWN` 兼容

表盘调节、缩放、计时器或音量滑块需要读取连续旋转角度时，可监听 `onDigitalCrown`，同时保留 `onKey` 的 `KEY_UP` / `KEY_DOWN` 处理以兼容四键手表以及开启系统按键模式的双/三键表冠手表。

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
          // 负数代表顺时针旋转（递增），正数代表逆时针旋转（递减）
          const step = Math.round(-degree / 15)
          if (step !== 0) {
            this.adjustValue(step)
          }
        }
      },
    })

    // 兼容四键表以及开启了系统按键模式的双/三键表冠手表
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

## 5. 佩戴手腕与按键/表冠朝向（`API_LEVEL 5.2+`）

从 `API_LEVEL 5.2` 开始，`@zos/settings` 新增了佩戴方向查询接口：

- [`getWearWrist()`](../../../reference/device-app-api/newAPI/settings/getWearWrist.mdx)：返回 `0`（左腕）、`1`（右腕）或 `null`（设备不支持）。
- [`getWearDirection()`](../../../reference/device-app-api/newAPI/settings/getWearDirection.mdx)：返回 `0`（按键/表冠在左侧）、`1`（按键/表冠在右侧）或 `null`（设备不支持）。

用户反转佩戴方向时，固件自动翻转屏幕显示和表冠旋转方向，无需自行对 `degree` 取反。仅当页面需要在屏幕边缘绘制指向物理键位的指示标签时，根据 `getWearDirection()` 调整贴边位置：

```js
import { getWearDirection } from '@zos/settings'

const side = getWearDirection()
if (side === 0) {
  console.log('将实体按键提示标签放在屏幕左侧边缘')
} else if (side === 1) {
  console.log('将实体按键提示标签放在屏幕右侧边缘')
} else {
  console.log('当前设备不支持佩戴方向设置')
}
```

## 相关文档

- [实体按键参考与 `keyType` 编码](../../../reference/related-resources/physical-keys.mdx)
- [`onKey`](../../../reference/device-app-api/newAPI/interaction/onKey.mdx) / [`offKey`](../../../reference/device-app-api/newAPI/interaction/offKey.mdx)
- [`onDigitalCrown`](../../../reference/device-app-api/newAPI/interaction/onDigitalCrown.mdx) / [`offDigitalCrown`](../../../reference/device-app-api/newAPI/interaction/offDigitalCrown.mdx)
- [`getDeviceInfo`](../../../reference/device-app-api/newAPI/device/getDeviceInfo.mdx)
- [`getSystemMode`](../../../reference/device-app-api/newAPI/settings/getSystemMode.mdx)
- [模拟器键盘模拟真机实体按键](../../tools/simulator/index.md#键盘模拟真机实体按键)

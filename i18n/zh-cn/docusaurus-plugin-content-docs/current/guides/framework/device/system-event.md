---
title: 系统事件
sidebar_label: 系统事件
---

## 介绍

从 API_LEVEL 3.0 起，系统级别的状态变更、健康传感器异常等场景进行整理，以「系统事件」的形式通知到[「设备应用服务」](./app-service.md)。

## 系统事件定义

| 系统事件 | 事件场景 | 其余参数 | API_LEVEL 版本 |
| --- | --- | --- | --- |
| `event:os.health.sleep_status` | 睡眠状态变更 | `status`: `fall sleep`（入睡） / `wake up`（睡醒） | 3.0 |
| `event:os.health.heart_rate_abnl` | 心率异常 | - | 3.0 |
| `event:os.health.stress_remind` | 舒压提醒 | - | 3.0 |
| `event:os.health.wear_status` | 佩戴状态变更 | `status`: `no wear`（未佩戴） / `wear still`（佩戴静止） / `wear motion`（佩戴运动） | 3.0 |
| `event:os.system.sleep_mode` | 睡眠模式开关 | `status`: `enter`（进入） / `exit`（退出） | 3.0 |
| `event:os.weather.sun_rise` | 日出 | - | 3.0 |
| `event:os.weather.sun_set` | 日落 | - | 3.0 |
| `event:os.weather.moon_rise` | 月出 | - | 3.0 |
| `event:os.weather.moon_set` | 月落 | - | 3.0 |

:::note
早期文档曾将 `event:os.health.stress_remind` 误写为 `event:os.helath.stress_remind`。订阅舒压提醒时请结合目标设备固件实际行为确认事件名。
:::

## 使用「设备应用服务」监听「系统事件」

### 配置系统事件

在 [小程序配置 app.json](../../../reference/app-json.mdx) 中的 module 进行配置，一个小程序指定一个「设备应用服务」来响应「系统事件」，`path` 路径是「设备应用服务」的路径。

编码过程中先注册「设备应用服务」，从注册的「设备应用服务」中，指定一个来响应「系统事件」，参考示例配置。

```json
{
  "module": {
    "app-service": {
      "services": ["app-service/demo_service"]
    },
    "app-event": {
      "path": "app-service/demo_service"
    }
  }
}
```

监听某一个系统事件需要在 `permissions` 权限数组中加入对应事件名称，比如想要监听日落事件，需要将事件名 `event:os.weather.sun_set` 添加至 `permissions` 数组中。

```json
{
  "permissions": ["event:os.weather.sun_set"],
  "module": {
    "app-service": {
      "services": ["app-service/demo_service"]
    },
    "app-event": {
      "path": "app-service/demo_service"
    }
  }
}
```

### 「设备应用服务」响应「系统事件」策略

当「系统事件」触发时，若对应「设备应用服务」未运行，系统会唤起该 `AppService` 并通过 `onInit(options)` 传入事件参数；若已在运行，则通过 `onEvent(options)` 传递。

```js
AppService({
  onInit(options) {
    // 处理事件参数
  }
})
```

```mermaid
flowchart LR
  Event["系统事件触发"] --> Dispatch["校验 app.json permissions 与 app-event"]
  Dispatch --> Running{"AppService 是否已在运行？"}
  Running -- 否 --> Init["唤起 AppService 并调用 onInit(options)"]
  Running -- 是 --> OnEvent["调用 AppService onEvent(options)"]
  Init --> Done["单次执行（<=600ms）后退出"]
  OnEvent --> Done
```

### options 数据格式

以类似 Web URI query 参数拼接的方式进行参数组织，参数之间以 `&` 进行分隔，键值之间用 `=` 分隔。

看两个例子：

- 日出事件：`event=event:os.weather.sun_rise`
- 进入睡眠模式：`event=event:os.system.sleep_mode&status=enter`

## 自定义事件

除了注册「设备应用服务」响应「系统事件」外，我们还将这套基于事件的通信机制进行了开放，允许开发者自定义系统事件，并进行事件派发，唤起响应「系统事件」的「设备应用服务」。

参考 [@zos/app emitCustomSystemEvent](../../../reference/device-app-api/newAPI/app/emitCustomSystemEvent.mdx)。

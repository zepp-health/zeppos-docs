---
title: API_LEVEL 5.2 新特性
sidebar_label: API_LEVEL 5.2 新特性
keywords:
  - API_LEVEL 5.2
  - setStatusPoint
  - private://
  - protected://
  - getWearWrist
  - getWearDirection
  - onRealtimeChange
  - IMG_STATUS
---

# API_LEVEL 5.2 新特性

若应用调用了 `API_LEVEL 5.2` 新增或扩展的接口，**必须在 `app.json` 中将 `runtime.apiVersion.minVersion` 设为 `"5.2"`（或 `"5.2.0"`）**，避免分发至旧固件导致运行异常。

## 应用状态点

`@zos/app` 新增 [setStatusPoint](../../reference/device-app-api/newAPI/app/setStatusPoint.mdx)，供存在运行中长服务（AppService）的小程序配置表盘状态点图标与状态文案（自定义图标由系统自动缩放，建议提供圆形图片）。

## 文件系统扩展逻辑路径（`private://` 与 `protected://`）

`@zos/fs` 方法签名不变，新增支持 `private://`（仅本应用可读写，禁止跨 `appId` 访问）与 `protected://`（受保护隐私文件仅允许目录/元数据操作，禁止 JS 打开或读写文件内容）。两者均无加密、禁止跨前缀 `renameSync`，并随小程序卸载一同删除。详见 [openSync](../../reference/device-app-api/newAPI/fs/openSync.mdx) 与 [statSync](../../reference/device-app-api/newAPI/fs/statSync.mdx)。

## 静默与无振动通知

`@zos/notification` 扩展 [notify](../../reference/device-app-api/newAPI/notification/notify.mdx)：

- `vibrate` 支持布尔值，传 `false` 可仅关闭本条通知的系统振动（适用于小程序需要自定义振动效果等场景）；
- 新增 `silence: true`，仅存入通知中心而不触发系统提醒策略（适用于结合应用自身静默通知设置等场景）。

## 传感器：实时气压高度、周 PAI 与环境光感持续监测

- `@zos/sensor` [Barometer](../../reference/device-app-api/newAPI/sensor/Barometer.mdx) 新增 `onRealtimeChange` / `offRealtimeChange`。
- `@zos/sensor` [Pai](../../reference/device-app-api/newAPI/sensor/Pai.mdx) 新增 `getWeekDaily()` 与 `getWeekTotal()`。
- `@zos/sensor` [Screen](../../reference/device-app-api/newAPI/sensor/Screen.mdx) 自 `API_LEVEL 5.2` 起关闭自动亮度后仍可监听 `onLightChange`，并开放 Lux 平滑滤波系数 `getRatio()` / `setRatio(ratio)`（取值 `0..100`，非屏幕缩放）。

## 佩戴手腕与按键方向设置

`@zos/settings` 新增 [getWearWrist](../../reference/device-app-api/newAPI/settings/getWearWrist.mdx) 与 [getWearDirection](../../reference/device-app-api/newAPI/settings/getWearDirection.mdx)（设备不支持时返回 `null`）。

## 系统键盘字符数限制

`@zos/ui` `createKeyboard`（[SYSTEM_KEYBOARD](../../reference/device-app-api/newAPI/ui/widget/SYSTEM_KEYBOARD.mdx)）新增 `minCnt`（默认 `0`）与 `maxCnt`（默认 `490`）。

## 表盘 `IMG_STATUS` 双图配置支持

表盘 [`IMG_STATUS`](../../watchface/api/hmUI/widget/IMG_STATUS.mdx) 控件自 `API_LEVEL 5.2` 起支持双图配置，面向三方代码表盘与 Watchface Maker 同步开放（在线表盘工具待接入）。

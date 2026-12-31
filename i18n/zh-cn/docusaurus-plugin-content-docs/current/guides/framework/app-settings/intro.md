---
title: 简介
sidebar_label: 简介
---

设置应用运行在 Zepp 移动端，具有 UI 交互的能力，支持调用 [Settings App API](../../../reference/app-settings-api/global.mdx)。

设置页既可挂载于普通小程序，也可挂载于运动扩展（`extType: "workout"` + `data-widget`）。对 `props.settingsStorage` 的写入会自动触发设置页重绘，并向伴生服务（`app-side`）触发 `'change'` 事件。详见 [ToDoList](../../../samples/app/toDoList.md)。

---
title: JavaScript 支持情况
sidebar_label: JavaScript 支持情况
---

## 运行限制

出于安全考虑，小程序中不允许动态执行 JS 代码，即：

- 不支持使用 `eval` 执行 JS 代码
- 不支持使用 `new Function` 创建函数
  - `new Function('return this')` 除外

## ECMAScript 支持

支持 ES6 语言特性。

## 可用全局对象

设置应用（`setting/index.js`）运行在独立的 JavaScript 运行环境中：

- **内置注入全局函数**：`AppSettingsPage`、`View`、`Section`、`Text`、`Link`、`Button`、`Image`、`Select`、`Slider`、`TextInput`、`Toggle`、`Toast`、`TextImageRow`、`Auth`。
- **可用标准 JS 与 Web API**：`Object`、`Array`、`Boolean`、`String`、`Number`、`Symbol`、`Date`、`RegExp`、`Error`、`Promise`、`Map`、`Set`、`JSON`、`Math`、`console`、`fetch`、`Headers`、`Request`、`Response`、`setTimeout`、`clearTimeout`、`setInterval`、`clearInterval`、`encodeURIComponent`、`decodeURIComponent`、`parseInt`、`parseFloat`、`isNaN`、`isFinite`、`navigator`。
- **模块导入**：仅支持 `import { gettext } from 'i18n'` 与相对路径项目文件（`./...`）。不要 `import` UI 组件或浏览器或第三方 UI 库。
- **不可用 API**：`window`、`document`、`localStorage`、`sessionStorage`、`URL`、`URLSearchParams`、全局 `settingsStorage`（须使用 `props.settingsStorage`），以及设备端 `@zos/*` / `hm*` API。

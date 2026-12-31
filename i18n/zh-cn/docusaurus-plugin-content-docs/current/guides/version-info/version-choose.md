---
title: 选择合适的 API 版本
sidebar_label: 选择合适的 API 版本
---

:::important
**`API_LEVEL` 是判断运行时能力与 API 兼容性的唯一技术真源**。产品宣传页上的 **Zepp OS 版本号（Zepp OS Version）** 仅作商业参考。请始终以 [设备基本信息](../../reference/related-resources/device-list.mdx) 中的 `API_LEVEL` 列为准。
:::

## 选型决策树

```mermaid
flowchart TD
  Start["确定目标设备范围"] --> Q1{"是否需要覆盖 Amazfit GTR 3 / Amazfit GTR 3 Pro / Amazfit GTS 3 / Amazfit Band 7 / Amazfit GTS 4 mini？"}
  Q1 -- "是" --> A1["API_LEVEL 1.0 → 参考 1.0 文档（--apilevel 1.0，hm* 全局 API）"]
  Q1 -- "否" --> Q2{"是否需要覆盖 Amazfit Bip 5 / Amazfit T-Rex 2 / Amazfit GTR Mini？"}
  Q2 -- "是" --> A2["API_LEVEL 2.0 / 2.1 → 参考最新版文档（--apilevel 2.0，@zos/* ESM，无 App Service）"]
  Q2 -- "否" --> Q3{"是否使用伴生服务 Side Service 或 @zeppos/zml？"}
  Q3 -- "否（纯表端小程序）" --> A3["API_LEVEL 3.0+ → 参考最新版文档（minVersion 3.0.0，@zos/* 模块化 API）"]
  Q3 -- "是（含伴生服务 / ZML）" --> A4["API_LEVEL 3.6+ → 参考最新版文档（minVersion 3.6.0，@zos/* + 最新版 @zeppos/zml）"]
```

## 目标 `API_LEVEL` 与参考文档对照表

| 目标 `API_LEVEL` | 参考文档版本 | API 形态与推荐通信栈 | `zeus create` 参数 | 代表机型 |
| ---------------- | ------------ | -------------------- | ------------------ | -------- |
| `1.0` | **`1.0`** 文档 | 旧版 `hm*` 全局 API（`hmUI`、`hmSensor`、`hmFS` 等） | `--apilevel 1.0` | Amazfit GTR 3、Amazfit GTR 3 Pro、Amazfit GTS 3、Amazfit Band 7、Amazfit GTS 4 mini |
| `2.0 / 2.1` | **`最新版`** 文档 | `@zos/*` ESM 模块化 API（不含 `App Service` 与 `configVersion: v3` `st/sr` 屏幕适配） | `--apilevel 2.0` | Amazfit GTR Mini、Amazfit Bip 5、Amazfit T-Rex 2 |
| `3.0 ~ 3.5` | **`最新版`** 文档 | `@zos/*` 模块化 API（兼容 `MessageBuilder` / 旧版 ZML） | `--apilevel 3.0` / `3.5` | Amazfit Bip 5 Unity、Amazfit Active Edge |
| `3.6+` | **`最新版`** 文档 | `@zos/*` 模块化 API + 默认推荐最新版 [`@zeppos/zml`](../tools/npm/zml.mdx) | `--apilevel 3.5` / `4.0` | Amazfit Active、Amazfit Balance、Amazfit GTR 4、Amazfit GTS 4、Amazfit T-Rex 3、Amazfit Active 2 (Round)、Amazfit Bip 6、Amazfit Balance 2、Amazfit Balance 3 |

:::note
`1.0` 使用旧版全局命名空间（`hm*`）；独立的 `v2（已废弃）` 文档平台版本已废弃且仅用于兼容旧链接——**`最新版`** 文档已包含 `API_LEVEL 2.0 / 2.1`（`@zos/*`）部分，直接查阅 **`最新版`** 即可。`App Service` 与 `configVersion: "v3"`（`st/sr` 屏幕适配规范）始于 `API_LEVEL 3.0+`（位于 `最新版`，同时涵盖全代际表盘与 Zepp OS 6.0 设计规范）。除非明确需要兼容 `1.0` 设备，新建小程序项目应直接基于 **`最新版`**（`API_LEVEL 3.0+`）开发。
:::

## `app.json` 中 `minVersion` 黄金取值规则

在 [app.json](../../reference/app-json.mdx) 中配置 `runtime.apiVersion.minVersion` 时，建议遵循以下基线规则：

- **纯表端小程序（不依赖伴生服务 / ZML）**：设为 `"minVersion": "3.0.0"`，以最大化覆盖现代 `@zos/*` 设备。
- **含伴生服务 / ZML 通信的小程序**：设为 `"minVersion": "3.6.0"`，并默认推荐使用最新版 [`@zeppos/zml`](../tools/npm/zml.mdx)。
- **调用更高版本特性**：**仅当**明确调用了更高 `API_LEVEL`（如 `4.0`、`4.2`、`5.0` 或 `5.2`）新增 API 时，才按需上调 `minVersion`，或在代码中配合运行时版本判断做降级处理。

## 相关参考

- [设备基本信息](../../reference/related-resources/device-list.mdx)
- [小程序配置（`app.json`）](../../reference/app-json.mdx)
- [API_LEVEL 兼容性说明](../framework/device/compatibility.md)

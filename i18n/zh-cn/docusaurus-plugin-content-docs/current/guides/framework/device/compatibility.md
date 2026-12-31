---
title: API_LEVEL 兼容性说明
sidebar_label: API_LEVEL 兼容性说明
---

## 介绍

Zepp OS 的开放能力（JS API）会不断扩充，同时能力也会不断增强，但在一些旧版本固件上并不会立即更新这些新的开放能力，此时就会出现 API 与固件版本不兼容的问题。

如何让程序兼容尽可能多的固件版本，简化开发者的适配工作，是 Zepp OS 团队的目标。

在 Zepp OS 2.0 中，我们推出了 `API_LEVEL` 的概念，是一套完整的 JS API 兼容性方案。

### 什么是 `API_LEVEL`

`API_LEVEL` 代表了某一固件版本对于 JS API 可用性的保证，其取值是 `[主版本].[次版本]` 这样的字符串，如 `2.0`。

下文会涉及 `API_LEVEL` 版本高低比较的情况，此处简单介绍 API_LEVEL 版本比较规则。

:::info
从左到右依次比较主版本号、次版本号的数值大小

例如 `3.1` > `3.0` > `2.98` > `2.1` > `2.0`
:::

从 Zepp OS 2.0 开始，所有 JS API 都会在文档顶部标注 `API_LEVEL`，如 [`showToast`](../../../reference/device-app-api/newAPI/interaction/showToast.mdx) 方法：

![showToast](/img/docs/guides/framework/showToast.jpg)

`API_LEVEL` 可以支持到具体参数或字段，如 API [`push`](../../../reference/device-app-api/newAPI/router/push.mdx) 的参数标明了版本字段。

![push](/img/docs/guides/framework/push.jpg)

举一个例子，GTR4 这款设备升级了固件版本 `3.10.11`，此固件版本的 `API_LEVEL` 为 `2.0`，代表 `API_LEVEL` 小于等于 `2.0` 的 JS API 在此固件上都可以使用。

:::tip
`API_LEVEL` 对开发者最大的好处在于，无需关心固件版本号、Zepp OS 版本号，只需要对 `API_LEVEL` 做出兼容性适配，这极大地简化了兼容性适配工作量。
:::

### 如何指定小程序最小支持的 `API_LEVEL`

对 [小程序配置 app.json](../../../reference/app-json.mdx) 中的 `apiVersion` 字段中的 `minVersion` 属性进行配置，即小程序最小支持的 `API_LEVEL`。

指定某一小程序的 `minVersion` 为 `2.0`，意味着此小程序可以运行在 `API_LEVEL` 大于等于 `2.0` 的固件版本上。

### 如何查看当前固件版本的 `API_LEVEL`

查询各设备的 Zepp OS 版本与 `API_LEVEL`，请参考 [搭载 Zepp OS 设备列表](../../../reference/related-resources/device-list.mdx)。运行时可在 `API_LEVEL 3.0+` 设备上通过 `@zos/device` 的 `getSystemInfo()` 读取当前 `API_LEVEL`。

查询真机设备的 `API_LEVEL`，请参考 [查询设备 API_LEVEL](../../../guides/tools/zepp-app.mdx#查询设备-api_level)。

:::caution
搭载 Zepp OS 1.0 版本的设备不支持 `API_LEVEL`，为 Zepp OS 1.0 设备开发小程序请在文档左上角版本切换器中切至 `1.0`。
:::

### 兼容性保证

自模块化 JS API（`API_LEVEL 2.0+`，目前已覆盖 `2.0 ~ 5.2+`）发布后，Zepp OS 1.0 JS API（`hm*`）进入维护阶段，原则上只做 bug 修复，不再提供新的能力。

使用 Zepp OS 1.0 JS API 开发的小程序仍可在兼容的新版本固件上正常运行。

:::tip
如果在后续某一 Zepp OS 版本出现对 Zepp OS 1.0 JS API 不兼容的情况，会提前告知开发者。

为了使用 Zepp OS 持续开放的最新能力，建议迁移至 `API_LEVEL 3.0+`，详情参考 [迁移指南](../../version-info/migration-guide.md)。
:::

:::caution
由于 Zepp OS 1.0 版本的固件不支持 `API_LEVEL`，使用 `API_LEVEL 2.0+` 模块化 `@zos/*` API 开发的小程序无法在 Zepp OS 1.0 设备上运行，应用市场也不会向 Zepp OS 1.0 设备分发指定 `API_LEVEL` 的小程序。
:::

所有支持 `API_LEVEL` 的固件版本（`2.0 ~ 5.2+`）均保证向下兼容性，即高版本 `API_LEVEL` 兼容低版本 `API_LEVEL` 小程序。

---
title: 开放平台运动与健康数据接入
sidebar_label: 开放平台数据接入
---

如果您的外部应用、平台或服务端业务需要获取**用户在 Zepp 服务端的运动与健康数据**（如运动与活动记录、睡眠、心率、HRV、血氧 SpO₂ 等），请通过 **Zepp Open Platform 开放平台**（`devopen.zepp.com`）申请接入。

## 区分三条开发者接入通道

请根据您的业务场景选择对应的平台与申请流程：

| 业务场景 | 申请平台 | 参考文档 |
| -------- | -------- | -------- |
| **获取 Zepp 服务端运动与健康数据**（经用户 OAuth 2.0 授权，通过 REST API 与 Webhook 接入） | [`devopen.zepp.com`](https://devopen.zepp.com/) | [Zepp Open Platform 文档](https://devopen.zepp.com/docs/getting-started/introduction) |
| **发布付费小程序或付费表盘**（Zepp Store 官方付费通道） | [`console.zepp.com`](https://console.zepp.com/) | [《企业开发者认证》](./enterprise-developer.md) |
| **开发免费小程序、表盘或运动扩展**（调用手表本地实时传感器 `@zos/sensor`） | [`console.zepp.com`](https://console.zepp.com/) | [《成为 Zepp OS 开发者》](../guides/become-developer.md) |

:::info 说明
开放平台运动与健康数据权限申请与 Zepp Store 付费小程序 / 表盘企业开发者认证相互独立，入口与审核流程不同，请按需分别申请。
:::

## 支持的数据类型

穿戴设备数据经 Zepp App 同步至 Zepp 服务端后，**仅在用户通过 OAuth 2.0 明确授权后**向接入方提供：

- 运动与活动记录
- 睡眠数据
- 心率与 HRV
- 血氧（SpO₂）
- 基础用户数据

## 接入申请流程

```mermaid
flowchart LR
  S1["1. 登录 devopen.zepp.com"] --> S2["2. 申请开放平台开发者"]
  S2 --> S3["3. 创建应用获取凭证"]
  S3 --> S4["4. 申请数据访问权限"]
  S4 --> S5["5. 对接 OAuth 2.0 与 API"]
```

1. **访问并登录平台**：打开 [Zepp Open Platform](https://devopen.zepp.com/)（`devopen.zepp.com`），注册或使用 Zepp 账号登录。
2. **申请开放平台开发者资格**：点击 **Apply to Become a Developer**，填写企业与联系人信息并同意开发者服务协议，提交后等待审核（通过后页面入口变为 **Admin Center**）。
3. **注册应用**：进入 **Admin Center → My Apps → Register App** 创建应用，获取 API 凭证（`App ID` 与 `App Secret`）。
4. **申请数据访问权限**：在 **Data Access** 页面选择已创建的应用、用户数据区域与所需数据项（如运动、睡眠、心率、用户数据等），填写数据用途说明并等待审核通过。
5. **对接授权与接口**：完成 OAuth 2.0 用户授权流程，并通过 REST API 与 Webhook 获取已授权数据。

## 官方文档与技术支持

- [Zepp Open Platform 介绍](https://devopen.zepp.com/docs/getting-started/introduction)
- [合作伙伴接入指南](https://devopen.zepp.com/docs/getting-started/partner-onboarding)
- [OAuth 2.0 授权说明](https://devopen.zepp.com/docs/authentication/oauth2-overview)
- **开放平台支持邮箱**：[`open-api-support@zepp.com`](mailto:open-api-support@zepp.com)

---
title: 成为 Zepp OS 开发者
sidebar_label: 成为 Zepp OS 开发者
---

本文档为新开发者提供完整的入驻指引：从统一 Zepp 账号准备，到配置开发与调试工具、登记 `appId`，以及将小程序、表盘或运动扩展提交至 Zepp 商店审核上架。

```mermaid
flowchart LR
  Account["1. 统一 Zepp 账号"] --> Onboard["2. 免费注册个人开发者"]
  Onboard --> Corp["3. 企业开发者认证（按需，目前仅限中国大陆）"]
  Onboard --> Tools["4. 配置开发与调试工具"]
  Tools --> Submit["5. 登记 appId 并提交审核"]
  Corp --> Submit
```

## 1. 统一 Zepp 账号与登录

以下 Zepp 工具与平台共享**同一个 Zepp 账号及数据区域**：

- **Zepp App**（手机端伴生应用）
- **[Zepp 开发者控制台](https://console.zepp.com/)**（`console.zepp.com`）
- **[表盘制作工具](https://watchface.zepp.com/)**（`watchface.zepp.com`）
- **Zepp OS 模拟器**
- **Zeus CLI**（`zeus login`）

:::caution 第三方授权登录用户须知
模拟器和 `zeus login` 暂**不支持**直接通过第三方授权（如 Apple、Google、微信等）登录。请先绑定邮箱并设置密码，详见 [三方授权登录的账号如何登录模拟器](./faq/third-party-login.md)。
:::

## 2. 免费注册全球个人开发者

全球开发者均可**免费**注册成为 Zepp OS 个人开发者，开发并发布免费小程序、表盘及运动扩展：

1. 访问 [Zepp 开发者控制台](https://console.zepp.com/)，使用 Zepp 账号登录。
2. 首次登录时阅读并确认开发者协议。
3. 中国大陆地区个人开发者进行实名认证时，推荐使用**支付宝实名认证**，流程更快捷。
4. 前往 **账号中心 → 账号信息 → 昵称** 设置商店展示的开发者昵称。
   - 昵称修改后，将在您下一次发起任意提审并审核通过时于应用/表盘商城生效更新。

## 3. 企业开发者认证（可选，目前仅限中国大陆）

:::important 地区限制说明
**受跨境财务结算限制**，企业开发者认证目前仅面向**中国大陆地区**注册的企业主体开放。中国大陆以外地区的开发者使用免费的**个人开发者**账号，即可在全球免费开发并发布小程序、表盘与运动扩展。小程序合规的第三方应用内付费方案（如 KiezelPay）可参考 [提交付费小程序或表盘](./faq/paid-app.md)。
:::

个人开发者可免费开发与发布所有免费作品。仅当您需要使用 **Zepp Store 官方付费通道**时，才需申请认证为**企业开发者**。

| 项目 | 个人开发者 | 企业开发者 |
| ---- | ---------- | ---------- |
| 开放认证地区 | 全球开放 | **目前仅限中国大陆**（中国大陆注册企业） |
| 注册费用 | 免费 | 免费（需提交审核） |
| 发布免费小程序 / 表盘 / 运动扩展 | 支持 | 支持 |
| Zepp Store 官方付费通道（非中国大陆地区） | 暂不支持 | 付费小程序企业入驻正常开放；付费表盘企业入驻当前暂停 |
| 付费档位与分成比例 | 不适用 | `$1.99 / $2.99 / $3.99`（`€1.99 / €2.99 / €3.99`）；扣除 Apple Store 和 Google Play 30% 佣金 + 15% Zepp OS 平台服务费 = **开发者实得 55%** |

:::info 区分付费开发者认证与运动数据开放平台
- **付费小程序 / 表盘企业认证**：完整三步流程、预计周期、支持银行、审核重点与专属技术与财务支持群，请查阅 [《企业开发者认证》](../distribute/enterprise-developer.md)。
- **Zepp 服务端运动与健康数据接入**：如需获取 Zepp 服务端运动与健康数据（而非发布付费小程序 / 表盘），请走 [《开放平台运动与健康数据接入》](../distribute/open-platform.md)（参考 [Zepp Open Platform 介绍](https://devopen.zepp.com/docs/getting-started/introduction)）。
:::

## 4. 配置开发与调试工具

账号准备就绪后，请使用**同一个账号**完成以下开发工具的配置与登录：

1. **Zepp App 开发者模式**：打开 Zepp App → **我的 → 设置 → 关于** → 连续点击 **Zepp 图标 7 次**，开启开发者模式以使用扫码真机预览。详见 [开发者模式](./tools/zepp-app.mdx)。
2. **Zeus CLI**：使用邮箱与密码执行 `zeus login`，即可使用 `zeus preview` 等账号关联命令。详见 [Zeus CLI](./tools/cli/index.md)。
3. **Zepp OS 模拟器**：使用同一邮箱与密码登录模拟器进行预览与日志调试。详见 [模拟器使用说明](./tools/simulator/index.md)。
4. **表盘开发（支持两种模式）**：
   - **在线表盘制作工具**：使用同一账号登录 [watchface.zepp.com](https://watchface.zepp.com/)，零代码可视化设计，导出的 `.zab` 表盘将自动同步至开发者控制台表盘列表。详见 [表盘制作工具](./tools/watchface/index.md)。
   - **代码方式开发表盘**：使用 `WatchFace()` 与 **Zeus CLI**（`zeus preview` / `zeus build`）编写 JS 代码表盘，适合需要自定义逻辑或交互的场景。详见 [表盘快速开始](../watchface/watchface-quick-start.mdx)。

## 5. 登记 `appId` 并提交审核

1. 获取唯一 `appId`：
   - **小程序、运动扩展与代码开发表盘**：在 [Zepp 开发者控制台](https://console.zepp.com/) 创建应用以登记获取 `appId`。
   - **在线表盘制作工具**：导出 `.zab` 安装包时会自动分配 `appId`。
2. 在 [`app.json`](../reference/app-json.mdx) 中将 `app.appId` 配置为已登记的 `appId`（CLI / 代码开发项目适用）。
3. 构建正式 `.zab` 安装包（`zeus build` 或表盘制作工具导出）并准备商店素材。
4. 按作品类型查阅对应发布文档：
   - **小程序**：[发布应用](../distribute/index.md)
   - **表盘**：[发布表盘](../distribute/watchface.md)
   - **运动扩展**：[发布运动扩展](./workout-extension/distribute.mdx)

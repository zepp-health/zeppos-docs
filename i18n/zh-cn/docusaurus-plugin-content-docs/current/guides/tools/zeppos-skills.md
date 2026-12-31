---
title: Zepp OS Agent Skills
sidebar_label: Zepp OS Agent Skills
keywords:
  - zeppos-skills
  - AI 编程助手
  - zeppos-mini-program
  - zeppos-workout-extension
  - zeppos-watchface-code
  - zeppos-bridge
  - pre_publish_check
---

## 简介

[Zepp OS Agent Skills](https://github.com/zepp-health/zeppos-skills) 是面向 AI 编程工具的官方零依赖技能包，兼容 Claude Code、Cursor、Codex、Antigravity、Windsurf 和 OpenCode 等支持 Agent Skills 规范的工具。

该技能包提供 `API_LEVEL` 分档路由、三端运行时隔离约束、[Zeus CLI](./cli/index.md) 联调工作流与本地提审前静态检查，帮助 AI 编程助手在上传 `.zab` 包至 [Zepp 开发者平台](https://console.zepp.com/) 前完成校验。

## 包含技能

| 技能 | 适用范围 | 运行依赖 |
| :--- | :--- | :--- |
| `zeppos-mini-program` | 小程序（`API_LEVEL 1.0–5.2` 路由、三端隔离、`@zeppos/zml`、项目创建与本地提审检查） | `Node.js >= 18` |
| `zeppos-workout-extension` | 运动扩展（`data-widget`，`API_LEVEL >= 3.6`）、自定义键盘（`API_LEVEL 4.2`）与负一屏快捷卡片（`AppWidget`） | `Node.js >= 18` |
| `zeppos-watchface-code` | 视觉表盘引导至 [表盘制作工具](https://watchface.zepp.com/)；代码表盘聚焦 `WatchFace()`、`show_level` 息屏状态与 `TIME` 传感器 | `Node.js >= 18` |
| `zeppos-bridge` | 公开 `@zeppos/zeus-cli` 调试闭环（`zeus dev`、`zeus preview`、`zeus bridge`）、日志落盘、截图与安装回执核验 | `Node.js >= 18`，可选 POSIX Python 3 |

## 安装方式

安装全部 4 个技能：

```sh
npx skills add zepp-health/zeppos-skills
```

按需安装单个技能：

```sh
npx skills add zepp-health/zeppos-skills --skill zeppos-mini-program
```

## 本地提审检查

3 个开发赛道技能均内置 `scripts/pre_publish_check.mjs`，可在提交前对照 [应用审核规范](../../distribute/review-guidelines.md) 静态校验 `app.json`、源码、图标与 `.zab` 安装包。执行 `npx skills add zepp-health/zeppos-skills` 后，请从所用 AI 编程助手的已安装技能目录运行 `pre_publish_check.mjs`（例如 `.agents/skills/zeppos-mini-program/scripts/pre_publish_check.mjs`）：

```sh
node .agents/skills/zeppos-mini-program/scripts/pre_publish_check.mjs /path/to/your-app --strict --json
```

## 相关资源

- GitHub 仓库：[zepp-health/zeppos-skills](https://github.com/zepp-health/zeppos-skills)
- 国内 CDN 镜像清单：`https://docs.zepp.com/llms/kit/manifest.json`
- AI 文档总导航：`https://docs.zepp.com/llms.txt`
- [快速开始](../quick-start.mdx)
- [Zeus CLI](./cli/index.md)

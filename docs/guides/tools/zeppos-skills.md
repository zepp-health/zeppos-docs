---
title: Zepp OS Agent Skills
sidebar_label: Zepp OS Agent Skills
keywords:
  - zeppos-skills
  - AI coding agent
  - zeppos-mini-program
  - zeppos-workout-extension
  - zeppos-watchface-code
  - zeppos-bridge
  - pre_publish_check
---

## Overview

[Zepp OS Agent Skills](https://github.com/zepp-health/zeppos-skills) is the official, zero-dependency skill bundle for AI coding agents such as Claude Code, Cursor, Codex, Antigravity, Windsurf, and OpenCode.

It provides deterministic routing across `API_LEVEL` tiers, three-end runtime boundaries, [Zeus CLI](./cli/index.md) debugging workflows, and local pre-publish checks before uploading `.zab` packages to [Zepp Developer Console](https://console.zepp.com/).

## Included Skills

| Skill | Scope | Runtime Requirements |
| :--- | :--- | :--- |
| `zeppos-mini-program` | Mini Programs (`API_LEVEL 1.0–5.2` routing, three-end isolation, `@zeppos/zml`, scaffolding, and local pre-publish checks) | `Node.js >= 18` |
| `zeppos-workout-extension` | Workout Extensions (`data-widget`, `API_LEVEL >= 3.6`), Custom Keyboard (`API_LEVEL 4.2`), and Shortcut Card (`AppWidget`) | `Node.js >= 18` |
| `zeppos-watchface-code` | Routes visual watchfaces to [Watchface Maker](https://watchface.zepp.com/); covers code watchfaces (`WatchFace()`, `show_level` AOD states, and `TIME` sensor) | `Node.js >= 18` |
| `zeppos-bridge` | Public `@zeppos/zeus-cli` debugging workflows (`zeus dev`, `zeus preview`, `zeus bridge`), log capture, screenshots, and install receipt verification | `Node.js >= 18`, optional POSIX Python 3 |

## Installation

Install all four skills:

```sh
npx skills add zepp-health/zeppos-skills
```

Install a single skill by name:

```sh
npx skills add zepp-health/zeppos-skills --skill zeppos-mini-program
```

## Local Pre-Publish Check

Each of the three development-track skills includes `scripts/pre_publish_check.mjs` to validate `app.json`, source files, icons, and `.zab` packages against the [App Review Guidelines](../../distribute/review-guidelines.md) before submission. After installing with `npx skills add zepp-health/zeppos-skills`, run `pre_publish_check.mjs` from your agent's installed skills directory (for example, `.agents/skills/zeppos-mini-program/scripts/pre_publish_check.mjs`):

```sh
node .agents/skills/zeppos-mini-program/scripts/pre_publish_check.mjs /path/to/your-app --strict --json
```

## Related Resources

- GitHub Repository: [zepp-health/zeppos-skills](https://github.com/zepp-health/zeppos-skills)
- Official CDN Mirror Manifest: `https://docs.zepp.com/llms/kit/manifest.json`
- AI Documentation Index: `https://docs.zepp.com/llms.txt`
- [Quick Start](../quick-start.mdx)
- [Zeus CLI](./cli/index.md)

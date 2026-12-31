> **[Context]** Runtime: Onboarding & Quick Start | App Kind: Mini Program / Watchface | Min API_LEVEL: 1.0 | Permission: None | Anti-Hallucination: Check target `API_LEVEL` before choosing `@zos/*` (2.0+; v3 `app.json` & `AppService` require 3.0+) vs legacy `hm*` globals (1.0 or Watchfaces).

# Onboarding & Quick Start Guides

## Introduction to Zepp OS

_Source: `docs/intro.mdx`_

Zepp OS is a health-focused operating system for smart wearables with a lightweight JavaScript development framework. Follow this documentation to build Mini Programs, Watch Faces, Workout Extensions, and Custom Keyboards for Zepp OS devices such as Amazfit Balance 3, Amazfit T-Rex 3, and Amazfit Active 2.

- **1,000+** Mini Programs on Amazfit Balance 3 (as of end of 2026)
- **5,000+** Watch faces in the Zepp App (as of end of 2026)
- **61M+** Mini Program downloads (FY2025 Form 20-F)

> **💡 Tip**
>
> API_LEVEL 5.2 is now available! Click to learn more about [API_LEVEL 5.2 New Features](https://docs.zepp.com/docs/guides/version-info/new-features-52/).

## AI-Assisted Development

Install the official Zepp OS Agent Skills (`zeppos-mini-program`, `zeppos-workout-extension`, `zeppos-watchface-code`, and `zeppos-bridge`) from [zepp-health/zeppos-skills](https://github.com/zepp-health/zeppos-skills):

```sh
npx skills add zepp-health/zeppos-skills
```

This documentation also provides `llms.txt` indexes alongside structured schemas, device specs, and TypeScript declarations so coding agents (such as Claude Code and Codex) can retrieve accurate `@zos/*` APIs and device parameters without version mix-ups:

- **[`/llms.txt`](https://docs.zepp.com/llms.txt)**: Site-wide index of clean Markdown files organized by track and module across `@zos/*` Device APIs, Side Service, Settings App, ZML, Watchfaces, Workout Extensions, Custom Keyboards, and store publishing guides.
- **[`/llms-full.txt`](https://docs.zepp.com/llms-full.txt)**: Mini Program full-stack single-file bundle (`@zos/*` Device APIs, Side/Settings, ZML, Workout & Samples; Watchface docs are in separate slices).
- **[`/schemas/app.schema.json`](https://docs.zepp.com/schemas/app.schema.json)**: Official JSON Schema for `app.json` validation and autocomplete.
- **[`/devices.json`](https://docs.zepp.com/devices.json)**: Released device matrix (`deviceSource`, screen shape/resolution, `API_LEVEL`, and recommended `minVersion`).
- **[`/typings/app-side.d.ts`](https://docs.zepp.com/typings/app-side.d.ts)** and **[`/typings/setting.d.ts`](https://docs.zepp.com/typings/setting.d.ts)**: Standalone TypeScript declarations for Side Service and Settings App runtimes.

## What You Can Build

- **Mini Programs (`API_LEVEL 3.0+`, `@zos/*`)**: Use watch sensors, UI widgets, and connectivity APIs (official samples include Osmo Action GPS remote, ToDoList, and Calories). See [Quick Start](https://docs.zepp.com/docs/guides/quick-start/), [Samples](https://docs.zepp.com/docs/samples/), and [app.json Configuration](https://docs.zepp.com/docs/reference/app-json/).
- **Watch Faces**: Design visually with [Watchface Maker](https://docs.zepp.com/docs/guides/tools/watchface/) or write `WatchFace()` JavaScript code (official samples include Timer and Color World). See [Watchface Quick Start](https://docs.zepp.com/docs/watchface/watchface-quick-start/) and [Watchface Design Specifications](https://docs.zepp.com/docs/designs/customization/watchface/).
- **Workout Extensions (`API_LEVEL 3.6+`, `data-widget`)**: Extend the native Workout app with custom live data views. See [Workout Extension Overview](https://docs.zepp.com/docs/guides/workout-extension/intro/) and [Quick Start](https://docs.zepp.com/docs/guides/workout-extension/quick-start/).
- **Custom Keyboards (`API_LEVEL 4.2+`)**: Build custom input widgets integrated into the system keyboard menu (such as the official T9 Keyboard sample). See [Custom Keyboard Overview](https://docs.zepp.com/docs/guides/keyboard/intro/) and [Quick Start](https://docs.zepp.com/docs/guides/keyboard/quick-start/).

## Bluetooth & Network Connectivity

- **Bluetooth Accessories (`Bluetooth LE`)**: Use `@zos/ble` (BLE Central) to scan and connect directly to compatible heart-rate straps, environmental sensors, and action cameras. See [BLE Central Guide](https://docs.zepp.com/docs/guides/framework/device/ble-central/) and [`mstStartScan` Reference](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/mstStartScan/).
- **Network Services (`Side Service` & `@zeppos/zml`)**: Route HTTPS requests through the companion Side Service using `Fetch API`, and sync settings via Settings App. See [Architecture](https://docs.zepp.com/docs/guides/architecture/arc/), [Side Service Guide](https://docs.zepp.com/docs/guides/framework/side-service/intro/), and [Fetch API Reference](https://docs.zepp.com/docs/reference/side-service-api/fetch/).

## Onboarding, Toolchain & Publishing

- **Account & Onboarding**: Start with [Become a Zepp OS Developer](https://docs.zepp.com/docs/guides/become-developer/) to set up your unified Zepp account, enable Developer Mode in the Zepp App, and configure development and debugging tools (**Corporate Developer Certification is currently available in Mainland China only**; individual developers can register for free globally).
- **Version Selection & Devices**: See [Version Overview](https://docs.zepp.com/docs/intro/version/), [Selecting the appropriate API version](https://docs.zepp.com/docs/guides/version-info/version-choose/), and [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/).
- **Toolchain (Windows, macOS, Linux)**: [Zeus CLI](https://docs.zepp.com/docs/guides/tools/cli/), [Zepp OS Simulator](https://docs.zepp.com/docs/guides/tools/simulator/), [On-Device Preview](https://docs.zepp.com/docs/guides/quick-start/preview/), and the [Zepp Developer Console](https://console.zepp.com/).
- **Distribution & Community**: [How to submit an App](https://docs.zepp.com/docs/distribute/), [How to submit a Watchface](https://docs.zepp.com/docs/distribute/watchface/), [Developer Community](https://docs.zepp.com/docs/guides/community/), [Design Specifications](https://docs.zepp.com/docs/designs/), and [FAQ](https://docs.zepp.com/docs/guides/faq/).

## Zepp User Health & Fitness Data Access

If your app or platform needs access to user health and fitness data stored in Zepp servers (activities & workouts, sleep, heart rate, HRV, and SpO₂—separate from on-watch real-time sensors), integrate through the **Zepp Open Platform** (`devopen.zepp.com`). Data is shared via REST APIs and Webhooks after OAuth 2.0 user authorization.

- Onboarding steps: `1. Create developer account → 2. Enterprise verification → 3. Register app → 4. Request data permissions → 5. Get API credentials`
- [Open Platform Access Guide](https://docs.zepp.com/docs/distribute/open-platform/) · [Zepp Open Platform Overview](https://devopen.zepp.com/docs/getting-started/introduction) · [Partner Onboarding](https://devopen.zepp.com/docs/getting-started/partner-onboarding) · [OAuth 2.0 Authorization](https://devopen.zepp.com/docs/authentication/oauth2-overview) · `open-api-support@zepp.com`

---

## Experience the Zepp OS Mini Program

_Source: `docs/intro/using.mdx`_

> **Page Retired**
>
> This page has been retired from the sidebar. Start with [Quick Start](https://docs.zepp.com/docs/guides/quick-start/) and [Become a Zepp OS Developer](https://docs.zepp.com/docs/guides/become-developer/) to set up your environment and run your first Mini Program.

---

## Version Overview

_Source: `docs/intro/version.mdx`_

## Documentation Switcher vs. `API_LEVEL` vs. Zepp OS Version

Zepp OS documentation involves three distinct version concepts. Knowing how they relate avoids switching to the wrong docs or misconfiguring `app.json`:

| Concept | What It Controls | Current Scope |
| --- | --- | --- |
| **Docs Switcher (Top-Left)** | Switches between active documentation and legacy archives | **`Latest`** covers Mini Programs (`API_LEVEL 2.0 ~ 5.2+`, `@zos/*`, including the `2.0 / 2.1` portion), Watchfaces (all generations, `WatchFace()` + `hmUI`), Workout Extensions, Custom Keyboards, and **Zepp OS 6.0 Design Guidelines**. **`1.0`** documents the legacy `API_LEVEL 1.0` (`hm*`) Mini Program stack. **`v2 (Deprecated)`** means the standalone `v2` documentation platform version is deprecated and kept for historical links only. |
| **Device `API_LEVEL`** | **Sole technical source of truth** for runtime APIs and `app.json` `minVersion` | `1.0`, `2.0 / 2.1`, `3.0`, `3.5`, `3.6`, `4.0`, `4.2`, `5.0`, `5.2` (higher `API_LEVEL` is backward-compatible with lower-version apps). |
| **Zepp OS Version** | Commercial system version & Design Guidelines edition (not used for API gating) | Design Guidelines default to **Zepp OS 6.0** ([Zepp OS 5.0 archived here](https://docs.zepp.com/docs/designs/v5/)). |

> **ℹ️ Info**
>
> `API_LEVEL` is the version number of Zepp OS's open capabilities, introduced since Zepp OS 2.0. Each device has a corresponding `API_LEVEL`, and newer devices typically support higher `API_LEVEL` while staying backward-compatible with lower-version applications.
>
> - Full compatibility rules: [API_LEVEL Compatibility](https://docs.zepp.com/docs/guides/framework/device/compatibility/)
> - Check each watch model's `API_LEVEL`: [Zepp OS Device List](https://docs.zepp.com/docs/reference/related-resources/device-list/)

## Which Documentation Version Should I Use?

- **`Latest` (Recommended for almost everyone)**: Stay on **`Latest`** for all Mini Programs (**`API_LEVEL 2.0 ~ 5.2+`**, including `2.0 / 2.1` `@zos/*` APIs), **Watchfaces** (across all Zepp OS generations), Workout Extensions, Custom Keyboards, and **Zepp OS 6.0 Design Guidelines**.
- **`1.0`**: Switch to **`1.0`** only when building Mini Programs specifically for `API_LEVEL 1.0` (`hm*` global APIs) devices such as Amazfit GTR 3, Amazfit GTR 3 Pro, Amazfit GTS 3, Amazfit Band 7, and Amazfit GTS 4 mini.
- **`v2 (Deprecated)`**: The **standalone `v2` documentation platform version** is deprecated and no longer maintained—it is kept solely for historical links. Because **`Latest`** already includes the `API_LEVEL 2.0 / 2.1` portion, read **`Latest`** directly even when targeting `API_LEVEL 2.0 / 2.1` devices (such as Amazfit Bip 5, Amazfit T-Rex 2, and Amazfit GTR Mini).
- Not sure which `API_LEVEL` to target? Read [Selecting the appropriate API version](https://docs.zepp.com/docs/guides/version-info/version-choose/).

## Version Information

- [Selecting the appropriate API version](https://docs.zepp.com/docs/guides/version-info/version-choose/)
- [API_LEVEL 5.2 New Features](https://docs.zepp.com/docs/guides/version-info/new-features-52/)
- [API_LEVEL 5.0 New Features](https://docs.zepp.com/docs/guides/version-info/new-features-50/)
- [API_LEVEL 4.2 New Features](https://docs.zepp.com/docs/guides/version-info/new-features-42/)
- [API_LEVEL 4.0 New Features](https://docs.zepp.com/docs/guides/version-info/new-features-40/)
- [Zepp OS 3.5 New Features](https://docs.zepp.com/docs/guides/version-info/new-features-35/)
- [Zepp OS 3.0 New Features](https://docs.zepp.com/docs/guides/version-info/new-features-30/)
- [Migrating from 1.0 / 2.0 to v3+](https://docs.zepp.com/docs/guides/version-info/migration-guide/)

---

## Become a Zepp OS Developer

_Source: `docs/guides/become-developer.md`_

This guide walks new developers through the complete onboarding path—from setting up a unified Zepp account to configuring development and debugging tools, registering an `appId`, and submitting Mini Programs, Watchfaces, or Workout Extensions to the Zepp Store.

```mermaid
flowchart LR
  Account["1. Unified Zepp Account"] --> Onboard["2. Free Individual Onboarding"]
  Onboard --> Corp["3. Corporate Certification (Optional, Mainland China Only)"]
  Onboard --> Tools["4. Configure Dev & Debug Tools"]
  Tools --> Submit["5. Register appId & Submit for Review"]
  Corp --> Submit
```

## 1. Unified Zepp Account & Login

The following Zepp tools and portals all share **one Zepp account and data region**:

- **Zepp App** (mobile companion app)
- **[Zepp Developer Console](https://console.zepp.com/)** (`console.zepp.com`)
- **[Watchface Maker](https://watchface.zepp.com/)** (`watchface.zepp.com`)
- **Zepp OS Simulator**
- **Zeus CLI** (`zeus login`)

> **Third-Party OAuth Login Users**
>
> The Simulator and `zeus login` do **not** support third-party OAuth login directly (such as Apple, Google, or WeChat). You must bind an email address and set a password first. See [How to log in to the Simulator with a third-party authorized login account](https://docs.zepp.com/docs/guides/faq/third-party-login/).

## 2. Free Global Individual Developer Onboarding

Anyone can register as a Zepp OS individual developer for **free** to build and publish free Mini Programs, Watchfaces, and Workout Extensions worldwide:

1. Open the [Zepp Developer Console](https://console.zepp.com/) and sign in with your Zepp account.
2. Confirm the developer agreement on first login.
3. For individual developers in Mainland China, we recommend using **Alipay real-name verification** for a faster verification process.
4. Configure your public store display nickname under **Account Center → Account Information → Nickname**.
   - Changes to your developer nickname take effect in the Zepp Store after your next submitted item passes review.

## 3. Corporate Developer Certification (Optional, Mainland China Only)

> **Regional Availability**
>
> Due to **cross-border financial settlement constraints**, Corporate Developer Certification is currently available only to enterprises legally registered in **Mainland China**. Developers outside Mainland China can use a free **Individual Developer** account to build and publish free Mini Programs, Watchfaces, and Workout Extensions globally. For permitted third-party in-app payment options for Mini Programs (such as KiezelPay), see [Submitting Paid Mini Programs or Watchfaces](https://docs.zepp.com/docs/guides/faq/paid-app/).

Individual Developer accounts cover all free apps and watchfaces. Apply for **Corporate Developer Certification** only when you need to use the **official Zepp Store paid channel**.

| Item | Individual Developer | Corporate Developer |
| ---- | -------------------- | ------------------- |
| Eligible registration region | Global | **Mainland China only** (enterprises registered in Mainland China) |
| Registration fee | Free | Free (review required) |
| Publish free Mini Programs / Watchfaces / Workout Extensions | Supported | Supported |
| Official Zepp Store paid channel (outside Mainland China stores) | Not supported | Paid Mini Program onboarding open; paid Watchface enterprise onboarding currently paused |
| Paid pricing tiers & revenue share | N/A | `$1.99 / $2.99 / $3.99` (`€1.99 / €2.99 / €3.99`); 30% Apple Store and Google Play commission + 15% Zepp OS platform service fee = **55% developer revenue** |

> **Full Guides: Paid Publishing vs Zepp Server Data Access**
>
> - **Paid Mini Programs / Watchfaces**: For the 3-step onboarding flow, timelines, supported corporate settlement banks, product-value review focus, and dedicated technical & financial support group, see [Corporate Developer Certification](https://docs.zepp.com/docs/distribute/enterprise-developer/).
> - **Zepp Server Workout & Health Data Access**: If your business needs OAuth 2.0 health/workout data from Zepp servers rather than Zepp Store paid app publishing, apply through [Zepp Open Platform Data Access](https://docs.zepp.com/docs/distribute/open-platform/) (see [Zepp Open Platform Docs](https://devopen.zepp.com/docs/getting-started/introduction)).

## 4. Configuring Development & Debugging Tools

Once your Zepp account is ready, enable the development tools using the **same account**:

1. **Zepp App Developer Mode**: Open the Zepp App → **Profile → Settings → About** → tap the **Zepp icon 7 times** to enable Developer Mode for QR-code real-device preview. See [Zepp App Developer Mode](https://docs.zepp.com/docs/guides/tools/zepp-app/).
2. **Zeus CLI**: Run `zeus login` with your email and password to enable `zeus preview` and account-linked commands. See [Zeus CLI](https://docs.zepp.com/docs/guides/tools/cli/).
3. **Zepp OS Simulator**: Sign in with the same email and password inside the Simulator to test and inspect logs. See [Simulator Guide](https://docs.zepp.com/docs/guides/tools/simulator/).
4. **Watchface Development (Two Modes)**:
   - **Online Watchface Maker**: Sign in to [watchface.zepp.com](https://watchface.zepp.com/) with the same account for visual, no-code watchface design; exported `.zab` watchfaces appear automatically in your Developer Console list. See [Watchface Maker](https://docs.zepp.com/docs/guides/tools/watchface/).
   - **Code-based Watchface Development**: Use `WatchFace()` and **Zeus CLI** (`zeus preview` / `zeus build`) to write custom JavaScript watchfaces with custom logic or interactions. See [Watchface Quick Start](https://docs.zepp.com/docs/watchface/watchface-quick-start/).

## 5. Registering `appId` & Submitting for Review

1. Obtain a unique `appId`:
   - **Mini Programs, Workout Extensions, and Code-based Watchfaces**: Create your entry in the [Zepp Developer Console](https://console.zepp.com/) to register an `appId`.
   - **Online Watchface Maker**: Watchface Maker assigns an `appId` automatically when exporting a `.zab` package.
2. Configure `app.appId` in [`app.json`](https://docs.zepp.com/docs/reference/app-json/) to match the registered `appId` (for CLI/code-based projects).
3. Build the release `.zab` package (`zeus build` or Watchface Maker export) and prepare store assets.
4. Follow the publishing guide for your app type:
   - **Mini Program**: [How to submit an App](https://docs.zepp.com/docs/distribute/)
   - **Watchface**: [How to submit a Watchface](https://docs.zepp.com/docs/distribute/watchface/)
   - **Workout Extension**: [How to submit a Workout Extension](https://docs.zepp.com/docs/guides/workout-extension/distribute/)

---

## Quick Start

_Source: `docs/guides/quick-start.mdx`_

> **ℹ️ Info**
>
> Before you begin, see [Become a Zepp OS Developer](https://docs.zepp.com/docs/guides/become-developer/) to set up your unified Zepp account and enable Developer Mode.

Build your first Zepp OS Mini Program, Workout Extension, or Watchface with AI in three steps: **install the CLI and official skills in one command**, **copy a tailored prompt into your AI coding assistant**, and **preview on your watch or simulator**.

> **Watchface Development Modes**
>
> Watchfaces support **two modes**: design visually with zero code in the online [Watchface Maker](https://docs.zepp.com/docs/guides/tools/watchface/), or develop custom JS watchfaces with code (`WatchFace()` + Zeus CLI) below.

## 1. Install CLI & AI Skills in One Command

Run this command in your terminal to install `@zeppos/zeus-cli` and the official Zepp OS Agent Skills:

```sh
npm i -g @zeppos/zeus-cli && npx skills add zepp-health/zeppos-skills
```

This installs the Zeus build CLI (`zeus`) along with the four official skills (`zeppos-mini-program`, `zeppos-workout-extension`, `zeppos-watchface-code`, and `zeppos-bridge`). If you only need the CLI or are in a restricted network environment, run `npm i -g @zeppos/zeus-cli` — the prompts in Step 2 link directly to [`/llms.txt`](https://docs.zepp.com/llms.txt) and [`/devices.json`](https://docs.zepp.com/devices.json) so any AI assistant works out of the box.

#### Don't have Node.js installed yet? (Requires Node.js >= 18)

Install the latest LTS release from [nodejs.org](https://nodejs.org/), or use `fnm` on macOS/Linux:

```sh
curl -o- https://fnm.vercel.app/install | bash
fnm install 24
node -v && npm -v
```

After installing Zeus CLI, confirm both versions:

```sh
node -v && zeus -v
```

For troubleshooting installation issues, see the [Environment Setup FAQ](https://docs.zepp.com/docs/guides/faq/env-setup/).

## 2. Copy AI Prompt & Build

Select a development track, pick or enter your target watch model, and paste the generated prompt into Cursor, Claude Code, Codex, Trae, Windsurf, or GitHub Copilot.

**Deterministic AI Build Workflow**

AI coding assistants should follow four steps for any Zepp OS starter project:

1. **Check environment**: verify `Node.js >= 18` (`node -v`) and `zeus -v` (`npm i -g @zeppos/zeus-cli` if missing).
2. **Resolve device truth**: fetch [`/devices.json`](https://docs.zepp.com/devices.json) to look up the watch model's `deviceSource`, screen shape/resolution, and exact `API_LEVEL`:
   - **Mini Program**: `API_LEVEL >= 3.6` uses `@zos/*` + `@zeppos/zml` (`minVersion: "3.0.0"` standalone, `"3.6.0"` if companion); `3.0 ~ 3.5` uses modular `@zos/*`; `2.0 / 2.1` uses modular `@zos/*` ESM (no `App Service` or `configVersion: "v3"` `st/sr` adaptation); `1.0` uses legacy `hm*` globals (never mix `hm*` and `@zos/*`).
   - **Workout Extension (`data-widget`)**: requires `API_LEVEL >= 3.6` (`minVersion: "3.6.0"`).
   - **JS Watchface**: uses verified `WatchFace()` + `hmUI` + explicit 3-state `show_level` (`ONLY_NORMAL` / `ONLY_AOD`) + `hmSensor.id.TIME` (avoid `createTimer` polling and unconfirmed `@zos/*` watchface imports).
3. **Load official contracts**: read [`/llms.txt`](https://docs.zepp.com/llms.txt) (and matching track `.md` slices), validate `app.json` against [`/schemas/app.schema.json`](https://docs.zepp.com/schemas/app.schema.json), and reference [`/typings/app-side.d.ts`](https://docs.zepp.com/typings/app-side.d.ts) or [`/typings/setting.d.ts`](https://docs.zepp.com/typings/setting.d.ts) when building companion Side Service or Settings UI.
4. **Non-interactive scaffold & verify build**:
   - Mini Program (`v3+`): `zeus create my-zepp-app --appType app --apilevel 4.0 --template Hello_World`
   - Workout Extension: `zeus create my-workout-ext --appType workout_extension --template Empty` (update `runtime.apiVersion` to `3.6.0` and configure `data-widget` per `app.schema.json`)
   - JS Watchface: generate `app.json` (`appType: "watchface"`) and `watchface/index.js` directly for the target device's `deviceSource` and resolution
   - Verify every project builds cleanly with `zeus build` producing a `.zab` package.

## 3. Preview on Watch or Simulator

- **Option A — Real Watch QR Preview (Recommended, no Simulator download required)**: Enable Developer Mode in the Zepp App, then run `zeus login` and `zeus preview` in your project directory and scan the QR code in the Zepp App. See [Preview on a Watch](https://docs.zepp.com/docs/guides/quick-start/preview/).
- **Option B — Desktop Simulator**: If you don't have a physical watch handy, install [Zepp OS Simulator](https://docs.zepp.com/docs/guides/tools/simulator/download/), download a virtual device image, and run `zeus dev`. See [Running Simulator](https://docs.zepp.com/docs/guides/quick-start/simulator-dev/).

## Manual Step-by-Step Guide

Prefer walking through each step manually? Use the traditional tutorial series below:

1. [Environmental Preparation](https://docs.zepp.com/docs/guides/quick-start/environment/)
2. [Creating a Project](https://docs.zepp.com/docs/guides/quick-start/create/)
3. [Running Simulator](https://docs.zepp.com/docs/guides/quick-start/simulator-dev/)
4. [Coding and Debugging](https://docs.zepp.com/docs/guides/quick-start/development/)
5. [Preview on a Watch](https://docs.zepp.com/docs/guides/quick-start/preview/)

The Zepp OS team also provides a video tutorial: [YouTube - Zepp OS Program Environment Setup and Development Beginner's Guide](https://www.youtube.com/watch?v=RPyTge0kjWQ).

```mdx-code-block
import LiteYouTubeEmbed from 'react-lite-youtube-embed';

<div className="video-container">
  <LiteYouTubeEmbed
    id="RPyTge0kjWQ"
    title="Zepp OS Program Environment Setup and Development Beginner's Guide"
  />
</div>
```

---

## 2. Creating a Project

_Source: `docs/guides/quick-start/create.mdx`_

In this step, we use the Zeus CLI command line tool to complete the project creation

## Creating Template Projects with the Zeus CLI

```sh
zeus create hello-world
```

[Image: CLI Interaction]

Follow the command line prompts as shown in the provided animation above.

After successful execution of the command, a new directory named `/hello-world` will be created. This confirms that your Mini Program project template has been successfully set up.

---

## 4. Coding and Debugging

_Source: `docs/guides/quick-start/development.mdx`_

In this step, we will accomplish the following tasks.

- Installing the Editor
- Modify the code to preview in real time in the simulator
- View logs on the Simulator's console

## Installing the Editor

We recommend using the VS Code editor; download it from [https://code.visualstudio.com/download](https://code.visualstudio.com/download).

Once installed, open the `hello-world` project in VS Code.

## Modify the code to preview in real time in the Simulator

First, run `zeus dev` in your terminal. Zeus CLI watches the project code, recompiles immediately on change, and refreshes the Mini Program preview in the Simulator in real time.

Modify `page/gt/home/index.page.js` as follows.

```js
import { createWidget, widget } from "@zos/ui";
import { log as Logger } from "@zos/utils";
import { TEXT_STYLE } from "zosLoader:./index.page.[pf].layout.js";

const logger = Logger.getLogger("helloworld");
Page({
  onInit() {
    // add log
    logger.log("test")
    logger.debug("page onInit invoked");
  },
  build() {
    logger.debug("page build invoked");
    createWidget(widget.TEXT, TEXT_STYLE);
  },
  onDestroy() {
    logger.debug("page onDestroy invoked");
  },
});
```

Modify `page/gt/home/index.page.r.layout.js` as follows.

```js
import { align, text_style } from "@zos/ui";
import { getText } from "@zos/i18n";
import { getDeviceInfo } from "@zos/device";
import { px } from "@zos/utils";

export const { width: DEVICE_WIDTH, height: DEVICE_HEIGHT } = getDeviceInfo();

export const TEXT_STYLE = {
  // modify value
  text: "Hello Zepp OS",
  x: px(42),
  y: px(200),
  w: DEVICE_WIDTH - px(42) * 2,
  h: px(100),
  color: 0xffffff,
  text_size: px(36),
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  text_style: text_style.WRAP,
};
```

Save the file, wait for the Simulator to refresh, and after the Mini Program reopens, we see that the text changes to `Hello Zepp OS` and the code change was successful.

[Image: simulator_helloworld]

## View logs on the Simulator's console

Statements printed using the `logger.log` API appear in the console. This is a very efficient way to debug a program.

[Image: Simulator Console log output]

---

## 1. Environmental Preparation

_Source: `docs/guides/quick-start/environment.mdx`_

In this section, we will complete the following environment preparations.

- Node.js (recommended LTS version)
- Zeus CLI

> **ℹ️ Info**
>
>
> If you run into any installation issues, it is recommended that you send the error message, operating system version, and the command you are currently running to AI for troubleshooting. This usually helps resolve the problem faster.
>

## Install Node.js

Visit the [Node.js Official website - Download](https://nodejs.org/en/download/package-manager).

It is recommended to use the official installer and install the LTS version.

If you are used to Node.js version managers, it is recommended that you follow the official command installation guide.

The following installation commands are excerpted from the official website. This is an example of using `fnm` to install Node.js on macOS. For installation methods on other platforms, please refer to the official guide.

```sh
# Download and install fnm:
curl -o- https://fnm.vercel.app/install | bash

# Download and install Node.js:
fnm install 24

# Verify the Node.js version:
node -v # Should print "v24.15.0".

# Verify the npm version:
npm -v # Should print "11.12.1".
```

> **ℹ️ Info**
>
>
> - In Windows, we recommend using the built-in `PowerShell` to execute commands as an administrator
> - It is recommended to use the built-in `Terminal` in macOS and Linux to execute commands
>

## Install Zeus CLI

[Zeus CLI](https://docs.zepp.com/docs/guides/tools/cli/) is a Zepp OS command-line toolset that we use to create, preview, compile, and build Zepp OS Mini Programs or Watchface projects.

Step one, execute the installation command at the terminal.

```sh
npm i @zeppos/zeus-cli -g
```

> **💡 Tip**
>
> If you encounter any issues while installing Zeus CLI, please see [Environment Installation FAQ](https://docs.zepp.com/docs/guides/faq/env-setup/).

Step two, check whether Zeus CLI is installed successfully. Execute the following command at the terminal. If the terminal displays a version number such as `1.10.8`, it means that the installation is successful.

```sh
zeus -v
```

---

## 5. Preview on a Watch

_Source: `docs/guides/quick-start/preview.mdx`_

In this section, we will accomplish the following tasks

- Install the Zepp App on your phone and register for a Zepp account.
  - Follow the prompts to complete the watch device binding
- Generate a Mini Program QR code by compiling with the `zeus preview` command
- Enable Developer Mode from within the Zepp App

## Install the Zepp App on your phone and register for a Zepp account

Scan the QR code with your mobile device to install the Zepp App.

[Image: download_zepp]

Register and log in to your Zepp account in the Zepp App and follow the instructions to bind your Zepp OS watch device.

## Generate a Mini Program QR code with `zeus preview`

Execute the `zeus preview` command from the root of the `hello-world` Mini Program.

A QR code is printed in the terminal after compilation completes.

## Enable Developer Mode from within the Zepp App

- Turn on
  - Go to "Profile" => "Settings" => "About" and tap the Zepp icon 7 times in a row until a pop-up window appears
- Turn off
  - Go to "Profile" => "Settings" and remove the Developer Mode option

[Image: devInfo.png]

Using the "Scan" function, you can scan the QR code to install it on your device.

[Image: installAppScanCode.png]

---

Congratulations 🎉🎉🎉, you have completed the first Zepp OS Mini Program creation, development, debugging, and preview process.

To learn more about the framework, API details, please refer to:

- [Overall Architecture](https://docs.zepp.com/docs/guides/architecture/arc/)
- [Folder Structure](https://docs.zepp.com/docs/guides/architecture/folder-structure/)
- [Framework Device](https://docs.zepp.com/docs/guides/framework/device/intro/)
- [Mini Program Configuration app.json](https://docs.zepp.com/docs/reference/app-json/)

For more tips on debugging Mini Program development, please refer to:

- [Debug Mini Program](https://docs.zepp.com/docs/guides/best-practice/debug/)

To learn about the release of Mini Program, please refer to:

- [How to submit an App](https://docs.zepp.com/docs/distribute/)

---

## 3. Running Simulator

_Source: `docs/guides/quick-start/simulator-dev.mdx`_

In this step, we will accomplish the following tasks

- Install Zepp OS Simulator
- Installation of Amazfit Balance Watch device Simulator
- Preview Zepp OS Mini Program on a Simulator

## Install and run the Zepp OS Simulator

According to the system version, download the corresponding Simulator installation package, follow the prompts to install, [Simulator download](https://docs.zepp.com/docs/guides/tools/simulator/download/).

After installation, run the Simulator and click the Simulator icon to run it.

Taking Windows as an example, double-clicking the Simulator icon can launch the Simulator.

[Image: simulator_icon.jpg]

> **ℹ️ Info**
>
> Simulator FAQ Reference [Simulator FAQ](https://docs.zepp.com/docs/guides/faq/simulator-faq/)

## Installation of watch device Simulator

After launching the Simulator, we will see a screen like the one shown below.

Click on the download button labeled "7" in the image below to enter the watch device Simulator download list screen and click on Download Amazfit Balance Simulator.

[Image: desk.png]

Now that you've opened a screen that contains all Amazfit devices, locate the "Balance" simulator and download it.

[Image: download.jpg]

Once the download is complete, launch the watch device simulator by clicking on the Simulator icon at the top or selecting Amazfit Balance in the Simulator drop-down box.

[Image: device_simulator.jpg]

For more information about the Simulator, please refer to [Guide to using the simulator](https://docs.zepp.com/docs/guides/tools/simulator/).

## Simulator Preview

Let's navigate to the `hello-world` directory using the terminal. Once there, run the [`zeus dev` compile preview command](https://docs.zepp.com/docs/guides/tools/cli/#zeus-dev-compilation-preview-simulator). This instructs the Zeus CLI to compile the project code and initiate a preview via the simulator.

```sh
zeus dev
```

Wait for the Mini Program to finish installing and preview our `hello-world` Mini Program in the Amazfit Balance Device Simulator.

[Image: hello world preview]

---

## Selecting the appropriate API version

_Source: `docs/guides/version-info/version-choose.md`_

> **❗ Important**
>
> **`API_LEVEL` is the sole technical source of truth** for runtime compatibility checks and API availability. The **Zepp OS Version** listed on product pages is for commercial reference only. Always verify target devices in [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/).

## Decision Tree

```mermaid
flowchart TD
  Start["Choose target devices"] --> Q1{"Must support Amazfit GTR 3 / Amazfit GTR 3 Pro / Amazfit GTS 3 / Amazfit Band 7 / Amazfit GTS 4 mini?"}
  Q1 -- "Yes" --> A1["API_LEVEL 1.0 → Refer to 1.0 docs (--apilevel 1.0, hm* globals)"]
  Q1 -- "No" --> Q2{"Must support Amazfit Bip 5 / Amazfit T-Rex 2 / Amazfit GTR Mini?"}
  Q2 -- "Yes" --> A2["API_LEVEL 2.0 / 2.1 → Refer to Latest docs (--apilevel 2.0, @zos/* ESM, no App Service)"]
  Q2 -- "No" --> Q3{"Uses companion Side Service or @zeppos/zml?"}
  Q3 -- "No (standalone watch app)" --> A3["API_LEVEL 3.0+ → Refer to Latest docs (minVersion 3.0.0, @zos/* APIs)"]
  Q3 -- "Yes (companion / ZML)" --> A4["API_LEVEL 3.6+ → Refer to Latest docs (minVersion 3.6.0, @zos/* + latest @zeppos/zml)"]
```

## Target `API_LEVEL` & Documentation Reference Table

| Target `API_LEVEL` | Which Docs to Refer To | API Style & Recommended Stack | `zeus create` Flag | Representative Devices |
| ------------------ | ---------------------- | ----------------------------- | ------------------ | ---------------------- |
| `1.0` | **`1.0`** docs | Legacy `hm*` globals (`hmUI`, `hmSensor`, `hmFS`, ...) | `--apilevel 1.0` | Amazfit GTR 3, Amazfit GTR 3 Pro, Amazfit GTS 3, Amazfit Band 7, Amazfit GTS 4 mini |
| `2.0 / 2.1` | **`Latest`** docs | Modular `@zos/*` ESM APIs (no `App Service` or `configVersion: v3` `st/sr` adaptation) | `--apilevel 2.0` | Amazfit GTR Mini, Amazfit Bip 5, Amazfit T-Rex 2 |
| `3.0 ~ 3.5` | **`Latest`** docs | Modular `@zos/*` APIs (`MessageBuilder` / legacy ZML compatibility) | `--apilevel 3.0` / `3.5` | Amazfit Bip 5 Unity, Amazfit Active Edge |
| `3.6+` | **`Latest`** docs | Modular `@zos/*` APIs + recommended latest [`@zeppos/zml`](https://docs.zepp.com/docs/guides/tools/npm/zml/) | `--apilevel 3.5` / `4.0` | Amazfit Active, Amazfit Balance, Amazfit GTR 4, Amazfit GTS 4, Amazfit T-Rex 3, Amazfit Active 2 (Round), Amazfit Bip 6, Amazfit Balance 2, Amazfit Balance 3 |

> **📝 Note**
>
> `1.0` uses legacy global namespaces (`hm*`). The standalone `v2 (Deprecated)` documentation platform version is deprecated and kept for historical links only — **`Latest`** already includes `API_LEVEL 2.0 / 2.1` (`@zos/*`) content, so refer to **`Latest`** directly. `App Service` and `configVersion: "v3"` (`st/sr` screen adaptation) start in `API_LEVEL 3.0+` under `Latest` (which also covers Watchfaces across all generations and Zepp OS 6.0 Design Guidelines). Unless `1.0` device coverage is explicitly required, new Mini Program projects should target `API_LEVEL 3.0+` using **`Latest`**.

## `minVersion` Sweet-Spot Rules (`app.json`)

Configure `runtime.apiVersion.minVersion` in [app.json](https://docs.zepp.com/docs/reference/app-json/) using these baseline rules:

- **Standalone Mini Programs (no Side Service / ZML)**: set `"minVersion": "3.0.0"` to maximize reach across modern `@zos/*` devices.
- **Companion / ZML Mini Programs**: set `"minVersion": "3.6.0"` and use the latest [`@zeppos/zml`](https://docs.zepp.com/docs/guides/tools/npm/zml/) release as the default recommended communication library.
- **Higher-version APIs**: raise `minVersion` **only** when your Mini Program calls an API introduced in a higher `API_LEVEL` (such as `4.0`, `4.2`, `5.0`, or `5.2`), or guard the call with runtime version checks.

## Related References

- [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/)
- [Mini Program Configuration (`app.json`)](https://docs.zepp.com/docs/reference/app-json/)
- [API_LEVEL Compatibility](https://docs.zepp.com/docs/guides/framework/device/compatibility/)

---

## Migrating from 1.0 / 2.0 to v3+

_Source: `docs/guides/version-info/migration-guide.md`_

## Introduction

This guide covers upgrading existing Zepp OS Mini Programs to **v3+ (`API_LEVEL 3.0+`)**.

> **💡 Tip**
>
> Before migrating, read [Selecting the appropriate API version](https://docs.zepp.com/docs/guides/version-info/version-choose/) and [API_LEVEL Compatibility](https://docs.zepp.com/docs/guides/framework/device/compatibility/) to confirm your target `minVersion`.

## 1. Upgrading from 2.0 / 2.1 to v3+ (API_LEVEL 3.0+)

If your project already uses `@zos/*` ESM modules (from 2.0 / 2.1), focus on these three modernization upgrades:

1. **Manifest & Screen Adaptation (`configVersion: "v3"`)**: Upgrade `app.json` to `"configVersion": "v3"` and switch from per-model `targets` to screen-shape adaptation using `st` (square) / `sr` (round) directories. See [Screen Adaptation Specification](https://docs.zepp.com/docs/guides/framework/device/screen-adaption/).
2. **Companion Communication (`@zeppos/zml`)**: Instead of manually copying `/shared/message.js` and `device-polyfill`, adopt the official [`@zeppos/zml`](https://github.com/zepp-health/zml) package (`BasePage` / `BaseSideService`, recommended for `API_LEVEL >= 3.6`).
3. **Background Execution & Modern UI**:
   - Use [App Service](https://docs.zepp.com/docs/guides/framework/device/app-service/) (`API_LEVEL 3.0+`) for headless background execution after the user leaves the Mini Program page.
   - Use [Flex Layout](https://docs.zepp.com/docs/guides/framework/device/layout/) (`API_LEVEL 4.0+`) for responsive UI layout and [LIST_VIEW](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/widget/LIST_VIEW/) (`API_LEVEL 5.0+`) for interactive composite lists.

## 2. Migrating from 1.0 Global `hm*` APIs to `@zos/*` ESM Modules

> **ℹ️ Info**
>
> To facilitate quick migration from Zepp OS 1.0, the Zepp OS team provides the command line tool [`@zeppos/zmt`](#migration-tools).

### Benefits of Migrating off 1.0 Global APIs

- Access to the latest open capabilities of Zepp OS
- The Zepp OS team guarantees API compatibility through `API_LEVEL` and ensures backward compatibility of `API_LEVEL` in subsequent version upgrades
- Developers do not need to care about the firmware version number and Zepp OS version number, they only need to make compatibility adaptations to `API_LEVEL`, which greatly simplifies the workload of compatibility adaptations

## Start migration

### Scope of influence

First, let's clarify the scope of the Zepp OS 2.0 JS API upgrade.

The upgraded Mini Program API only applies to Device App, i.e. the development mode for Settings App and Side Service is the same as in version 1.0 without modification.

The development language of the device application is JavaScript following the ES6 standard, and only code related to the ability to use the Zepp OS system needs to be changed.

As an example, in 1.0, Zepp OS system capabilities are exposed to the public through global variables such as `hmUI`, `hmApp`, etc. Anywhere system capabilities are used, changes need to be made.

### Migration ideas

The capabilities of the 2.0 JS API are a superset of the 1.0 JS API. All of the capabilities of the 1.0 JS API can be found in the 2.0 JS API in a corresponding way. There are different ways to upgrade the 1.0 JS API for different types of 1.0 JS APIs, which are divided into several categories below and handled in different ways.

#### Case 1: substitution by reference (only for `hmUI` and `hmBle` modules)

The `hmUI` and `hmBle` modules, for now, just transform the reference method and replace the reference method in the file header.

An example

```js title="v1.0page.js"
Page({
  build() {
    const text = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 96,
      y: 120,
      w: 288,
      h: 46,
      color: 0xffffff,
      text_size: 36,
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text_style: hmUI.text_style.NONE,
      text: 'HELLO ZEPPOS'
    })
  }
})
```

Add an ESM import statement at the top of the file.

```js title="v2.0page.js"
import * as hmUI from '@zos/ui'

Page({
  build() {
    const text = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 96,
      y: 120,
      w: 288,
      h: 46,
      color: 0xffffff,
      text_size: 36,
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text_style: hmUI.text_style.NONE,
      text: 'HELLO ZEPPOS'
    })
  }
})
```

#### Case 2: Method name substitution

A part of the method function remains unchanged, only the method name is modified, after adding the relevant method reference statement, the calling method name and parameters can be modified.

| 1.0 API                           | 2.0 API                 | 2.0 API Module     |
| --------------------------------- | ----------------------- | ------------------ |
| `hmApp.gotoHome`                  | `home`                  | `@zos/router`      |
| `hmApp.goBack`                    | `back`                  | `@zos/router`      |
| `hmApp.exit`                      | `exit`                  | `@zos/router`      |
| `hmApp.alarmCancel`               | `clearLaunchAppTimeout` | `@zos/router`      |
| `hmFS.open_asset`                 | `openAssetsSync`        | `@zos/fs`          |
| `hmFS.open`                       | `openSync`              | `@zos/fs`          |
| `hmFS.close`                      | `closeSync`             | `@zos/fs`          |
| `hmFS.remove`                     | `rmSync`                | `@zos/fs`          |
| `hmFS.rename`                     | `renameSync`            | `@zos/fs`          |
| `hmFS.mkdir`                      | `mkdirSync`             | `@zos/fs`          |
| `hmApp.setScreenKeep`             | `setWakeUpRelaunch`     | `@zos/display`     |
| `hmSetting.setScreenAutoBright`   | `setAutoBrightness`     | `@zos/display`     |
| `hmSetting.getScreenAutoBright`   | `getAutoBrightness`     | `@zos/display`     |
| `hmSetting.setBrightness`         | `setBrightness`         | `@zos/display`     |
| `hmSetting.getBrightness`         | `getBrightness`         | `@zos/display`     |
| `hmSetting.setScreenOff`          | `setScreenOff`          | `@zos/display`     |
| `hmSetting.setBrightScreenCancel` | `resetPageBrightTime`   | `@zos/display`     |
| `hmSetting.getUserData`           | `getProfile`            | `@zos/user`        |
| `hmSetting.getDiskInfo`           | `getDiskInfo`           | `@zos/device`      |
| `hmSetting.getDeviceInfo`         | `getDeviceInfo`         | `@zos/device`      |
| `hmSetting.getLanguage`           | `getLanguage`           | `@zos/settings`    |
| `hmSetting.getDateFormat`         | `getDateFormat`         | `@zos/settings`    |
| `hmSetting.getMileageUnit`        | `getDistanceUnit`       | `@zos/settings`    |
| `hmSetting.getWeightUnit`         | `getWeightUnit`         | `@zos/settings`    |
| `hmSetting.getWeightTarget`       | `getWeightTarget`       | `@zos/settings`    |
| `hmSetting.getSleepTarget`        | `getSleepTarget`        | `@zos/settings`    |
| `hmApp.registerGestureEvent`      | `onGesture`             | `@zos/interaction` |
| `hmApp.unregisterGestureEvent`    | `offGesture`            | `@zos/interaction` |
| `hmApp.registerKeyEvent`          | `onKey`                 | `@zos/interaction` |
| `hmApp.unregisterKeyEvent`        | `offKey`                | `@zos/interaction` |
| `hmApp.registerSpinEvent`         | `onDigitalCrown`        | `@zos/interaction` |
| `hmApp.unregisterSpinEvent`       | `offDigitalCrown`       | `@zos/interaction` |
| `hmApp.getPackageInfo`            | `getPackageInfo`        | `@zos/app`         |
| `hmSetting.getScreenType`         | `getScene`              | `@zos/app`         |
| `hmApp.setLayerY`                 | `scrollTo`              | `@zos/page`        |
| `hmApp.getLayerY`                 | `getScrollTop`          | `@zos/page`        |
| `hmUI.getScrollCurrentPage`       | `getSwiperIndex`        | `@zos/page`        |

An example

```js title="v1.0page.js"
hmApp.setLayerY(100)
const result = hmSetting.getUserData()
hmApp.gotoHome()
```

The replacement can be done quickly by comparing the table above, as well as the 2.0 API documentation.

```js title="v2.0page.js"
import { scrollTo } from '@zos/page'
import { home } from '@zos/router'
import { getProfile } from '@zos/user'

scrollTo({
  y: 100
})
const result = getProfile()
home()
```

#### Case 3: API capability upgrade, need to pay attention to parameters when replacing

Some methods have been enhanced with new parameters and can be called equivalently based on the functionality of the 2.0 API.

| 1.0 API                 | 2.0 Enhanced Capabilities API | 2.0 API Module     |
| ----------------------- | ----------------------- | ------------------ |
| `hmApp.setBrightScreen` | `setPageBrightTime`     | `@zos/display`     |
| `hmApp.stat`            | `statSync`              | `@zos/fs`          |
| `hmApp.open_asset`      | `openAssetsSync`        | `@zos/fs`          |
| `hmApp.open`            | `openSync`              | `@zos/fs`          |
| `hmApp.close`           | `closeSync`             | `@zos/fs`          |
| `hmApp.read`            | `readSync`              | `@zos/fs`          |
| `hmApp.write`           | `writeSync`             | `@zos/fs`          |
| `hmUI.showToast`        | `showToast`             | `@zos/interaction` |
| `hmUI.createDialog`     | `createModal`           | `@zos/interaction` |
| `hmUI.scrollToPage`     | `swipeToIndex`          | `@zos/page`        |
| `hmUI.setScrollView`    | `setScrollMode`         | `@zos/page`        |
| `hmApp.startApp`        | `launchApp`             | `@zos/router`      |
| `hmApp.gotoPage`        | `push`                  | `@zos/router`      |
| `hmApp.reloadPage`      | `replace`               | `@zos/router`      |
| `hmApp.gotoHome`        | `home`                  | `@zos/router`      |
| `hmApp.alarmNew`        | `setLaunchAppTimeout`   | `@zos/router`      |

#### Case 4: Module constants

Similar to the method name transformation in case 2, some constants need to be replaced similarly.

| 1.0 Constants                     | 2.0 Constants            | 2.0 Module         |
| --------------------------------- | ------------------------ | ------------------ |
| `hmSetting.screen_type.APP`       | `SCENE_APP`              | `@zos/app`         |
| `hmSetting.screen_type.WATCHFACE` | `SCENE_WATCHFACE`        | `@zos/app`         |
| `hmSetting.screen_type.SETTINGS`  | `SCENE_SETTINGS`         | `@zos/app`         |
| `hmSetting.screen_type.AOD`       | `SCENE_AOD`              | `@zos/app`         |
| `hmFS.O_RDONLY`                   | `O_RDONLY`               | `@zos/fs`          |
| `hmFS.O_WRONLY`                   | `O_WRONLY`               | `@zos/fs`          |
| `hmFS.O_RDWR`                     | `O_RDWR`                 | `@zos/fs`          |
| `hmFS.O_APPEND`                   | `O_APPEND`               | `@zos/fs`          |
| `hmFS.O_CREAT`                    | `O_CREAT`                | `@zos/fs`          |
| `hmFS.O_EXCL`                     | `O_EXCL`                 | `@zos/fs`          |
| `hmFS.O_TRUNC`                    | `O_TRUNC`                | `@zos/fs`          |
| `hmApp.gesture.UP`                | `GESTURE_UP`             | `@zos/interaction` |
| `hmApp.gesture.DOWN`              | `GESTURE_DOWN`           | `@zos/interaction` |
| `hmApp.gesture.LEFT`              | `GESTURE_LEFT`           | `@zos/interaction` |
| `hmApp.gesture.RIGHT`             | `GESTURE_RIGHT`          | `@zos/interaction` |
| `hmApp.key.BACK`                  | `KEY_BACK`               | `@zos/interaction` |
| `hmApp.key.SELECT`                | `KEY_SELECT`             | `@zos/interaction` |
| `hmApp.key.HOME`                  | `KEY_HOME`               | `@zos/interaction` |
| `hmApp.key.UP`                    | `KEY_UP`                 | `@zos/interaction` |
| `hmApp.key.DOWN`                  | `KEY_DOWN`               | `@zos/interaction` |
| `hmApp.key.SHORTCUT`              | `KEY_SHORTCUT`           | `@zos/interaction` |
| `hmApp.action.CLICK`              | `KEY_EVENT_CLICK`        | `@zos/interaction` |
| `hmApp.action.LONG_PRESS`         | `KEY_EVENT_LONG_PRESS`   | `@zos/interaction` |
| `hmApp.action.DOUBLE_CLICK`       | `KEY_EVENT_DOUBLE_CLICK` | `@zos/interaction` |
| `hmApp.action.RELEASE`            | `KEY_EVENT_RELEASE`      | `@zos/interaction` |
| `hmApp.action.PRESS`              | `KEY_EVENT_PRESS`        | `@zos/interaction` |

An example

```js title="v1.0page.js"
const fd = hmFS.open('test_file.txt', hmFS.O_RDWR | hmFS.O_CREAT)
```

Quickly complete the replacement against the table above, and against the 2.0 API documentation.

```js title="v2.0page.js"
import { openSync, closeSync, O_RDWR, O_CREAT } from '@zos/fs'

const fd = openSync({
  path: 'test.txt',
  flag: O_RDWR | O_CREAT
})

closeSync({ fd })
```

#### Case 5: Sensor Module

ZeppOS 2.0 sensor module is all `Class` type, the call method has changed significantly, eliminating the attribute access, all changed to method calls, here refer to the sensor documentation can be, a simple example.

```js title="v1.0page.js"
const battery = hmSensor.createSensor(hmSensor.id.BATTERY)

console.log(battery.current)
```

```js title="v2.0page.js"
import { Battery } from '@zos/sensor'

const battery = new Battery()
console.log(battery.getCurrent())
```

#### Case 6: `i18n` module

Direct Reference Replacement Example

```js title="v1.0page.js"
import { gettext } from 'i18n'

gettext('i18n_key')
```

```js title="v2.0page.js"
import { getText } from '@zos/i18n'

getText('i18n_key')
```

#### Case 7: Logging methods called from DeviceRuntimeCore

Direct Reference Replacement Example

```js title="v1.0page.js"
const logger = DeviceRuntimeCore.HmLogger.getLogger('app.js')

logger.log('app.js onCreate')
```

```js title="v2.0page.js"
import { log } from '@zos/utils'

const logger = log.getLogger('app.js')
logger.log('app.js onCreate')
```

#### Case 8: Globally used `px` and `assets` utility functions

In Zepp OS 2.0 these two methods need to be introduced from the `utils` module.

```js title="v1.0page.js"
px(480)

const assetsPathFunc = assets('img')
```

```js title="v2.0page.js"
import { px, assets } from '@zos/utils'

px(480)

const assetsPathFunc = assets('img')
```

#### Case 9: 1.0 timer timer module is deprecated and needs to be replaced with JS timer API

Refer to [setTimeout](https://docs.zepp.com/docs/reference/device-app-api/newAPI/global/setTimeout/).

#### Case 10: `hmFS.seek` is used

To facilitate developers' file system operations, the 2.0 API greatly enhances the ease of use of file system-related APIs.

It is recommended that the file logic be rewritten using the new API.

- [`readFileSync`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/fs/readFileSync/)
- [`writeFileSync`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/fs/writeFileSync/)
- [`readSync`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/fs/readSync/)
- [`writeSync`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/fs/writeSync/)

Or use the capabilities of [`LocalStorage`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/storage/localStorage/) directly to implement persistent key-value pair storage, supporting standard JSON objects.

#### Case 11: Message.js Bluetooth communication capability is used

In the Zepp OS 1.0 sample code, we provide the ability to communicate with Bluetooth via `/shared/message.js`.

In Zepp OS 2.0, the device app needs to update `/shared/message.js` and the Side Service still uses `/shared/message-side.js`.

Please refer to [Sample - ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/) for details.

## Migration Tools

A command line migration tool [`@zeppos/zmt`](https://www.npmjs.com/package/@zeppos/zmt) is provided to facilitate the migration efforts of developers.

Most of the above replacement work can be done automatically, and some of the logic that needs to be handled manually by the developer will be prompted on the command line.

```sh
npm i @zeppos/zmt -g

or

yarn global add @zeppos/zmt
```

Execute the migration tool script.

```sh
zmt -p /path/to/1.0 -o /path/to/2.0
```

For more information, please refer to [npm - @zeppos/zmt](https://www.npmjs.com/package/@zeppos/zmt).

---

## API_LEVEL 5.0 New Features

_Source: `docs/guides/version-info/new-features-50.md`_

API_LEVEL 5.0 adds composable list items, binary serialization, hardware-generated random values, and data partition storage queries. It also includes firmware optimizations for internationalization.

## LIST_VIEW list container

The new `LIST_VIEW` uses `GROUP` widgets as list items. Each item can contain text, images, `BUTTON`, `SLIDE_SWITCH`, and other non-container widgets, making it suitable for task and settings lists with controls inside each row.

Compared with `SCROLL_LIST`, which uses templates and data arrays, `LIST_VIEW` lets you create child widgets directly, handle their own callbacks, and update individual child widgets. There is no need to first define text and image templates in `item_config`.

See [LIST_VIEW](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/widget/LIST_VIEW/) for parameters and examples of creating items, adding buttons, and updating content within a row.

## Binary serialization

`@zos/utils` adds two pairs of APIs for converting between JS values and binary buffers. Choose the format based on how the data will be used, and pair each encoder with its corresponding decoder.

- [valueToBuffer](https://docs.zepp.com/docs/reference/device-app-api/newAPI/utils/valueToBuffer/) / [bufferToValue](https://docs.zepp.com/docs/reference/device-app-api/newAPI/utils/bufferToValue/): Use stable, reliable, and efficient serialization methods built into the JS engine. Recommended for application-local persistence; no buffer size estimate is needed.
- [cborEncode](https://docs.zepp.com/docs/reference/device-app-api/newAPI/utils/cborEncode/) / [cborDecode](https://docs.zepp.com/docs/reference/device-app-api/newAPI/utils/cborDecode/): Convert between JS values and CBOR buffers for data exchange that requires the CBOR format.

## Hardware-generated random values

`@zos/crypto` adds [getRandomValues](https://docs.zepp.com/docs/reference/device-app-api/newAPI/crypto/getRandomValues/), which fills a supplied `Uint8Array` with hardware-generated random values and returns the same array object. Use it when application logic needs random bytes.

## Data partition storage information

`@zos/device` adds [getDataDiskInfo](https://docs.zepp.com/docs/reference/device-app-api/newAPI/device/getDataDiskInfo/) to query the total, free, and used capacity of the `data://` data partition in bytes. Applications can check free space before downloading or saving large files.

The query covers the entire data partition, rather than storage used by the current application. Check `isSuccess` before reading the capacity fields.

## Local file transfer (`LocalTransferFile`)

`@zos/ble` adds [LocalTransferFile](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ble/LocalTransferFile/), paired with the Side Service global [localTransferFile](https://docs.zepp.com/docs/reference/side-service-api/local-transfer-file/), for sending large files from the phone Side Service to the device over high-bandwidth transport channels (`AUTO` / `BT` / `WIFI` / `FTP` / `HTTP`).

## Five-key device support

`@zos/interaction` expands physical key support for five-key watches (for example, Amazfit Balance 3 and Amazfit Balance Ultra):

- Adds `KEY_MIDDLE` (`API_LEVEL 5.0`) for the left-middle physical key.

For hardware diagrams, `keyType` encodings, and the distinction between System Button Mode (`getSystemMode().button`, 2/3-key crown watches only) and native 4/5-key watches, see [Physical Keys, Digital Crown, and Button Mode](https://docs.zepp.com/docs/guides/framework/device/physical-keys-and-button-mode/) and [Physical keys](https://docs.zepp.com/docs/reference/related-resources/physical-keys/).

## Internationalization improvements

Internationalization processing is optimized in the firmware. Existing internationalization code can continue using the same APIs without modification.

---

## API_LEVEL 5.2 New Features

_Source: `docs/guides/version-info/new-features-52.md`_

Apps that call any new or extended API introduced in `API_LEVEL 5.2` **must set `runtime.apiVersion.minVersion` to `"5.2"` (or `"5.2.0"`)** in `app.json` so they are only distributed to compatible firmware.

## App Status Point

`@zos/app` adds [setStatusPoint](https://docs.zepp.com/docs/reference/device-app-api/newAPI/app/setStatusPoint/) so Mini Programs with an active App Service can configure a status point icon and status text (custom icons are auto-scaled; circular assets are recommended).

## Logical filesystem paths (`private://` and `protected://`)

`@zos/fs` keeps existing method signatures and extends logical path support with `private://` (app-private read/write, cross-`appId` access denied) and `protected://` (metadata/directory operations only; JS file content open/read/write denied). Both path schemes are unencrypted, forbid cross-scheme `renameSync`, and are deleted on app uninstall. See [openSync](https://docs.zepp.com/docs/reference/device-app-api/newAPI/fs/openSync/) and [statSync](https://docs.zepp.com/docs/reference/device-app-api/newAPI/fs/statSync/).

## Silent & vibration-free notifications

`@zos/notification` extends [notify](https://docs.zepp.com/docs/reference/device-app-api/newAPI/notification/notify/):

- `vibrate` accepts a boolean (`false` disables system vibration for this notification only, for example when a Mini Program defines a custom vibration pattern).
- `silence: true` stores the notification in the notification center without triggering system alert reminders (for example, for app-level silent notification settings).

## Sensors: real-time Barometer, weekly PAI, and ambient light monitoring

- `@zos/sensor` [Barometer](https://docs.zepp.com/docs/reference/device-app-api/newAPI/sensor/Barometer/) adds `onRealtimeChange` / `offRealtimeChange`.
- `@zos/sensor` [Pai](https://docs.zepp.com/docs/reference/device-app-api/newAPI/sensor/Pai/) adds `getWeekDaily()` and `getWeekTotal()`.
- `@zos/sensor` [Screen](https://docs.zepp.com/docs/reference/device-app-api/newAPI/sensor/Screen/) supports `onLightChange` even when auto-brightness is turned off, and exposes Lux smoothing filter weights via `getRatio()` / `setRatio(ratio)` (`0..100`, not screen zoom).

## Wearing wrist & button direction settings

`@zos/settings` adds [getWearWrist](https://docs.zepp.com/docs/reference/device-app-api/newAPI/settings/getWearWrist/) and [getWearDirection](https://docs.zepp.com/docs/reference/device-app-api/newAPI/settings/getWearDirection/) (returning `null` on unsupported watches).

## System keyboard character count limits

`@zos/ui` `createKeyboard` ([SYSTEM_KEYBOARD](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/widget/SYSTEM_KEYBOARD/)) adds `minCnt` (default `0`) and `maxCnt` (default `490`).

## Watchface `IMG_STATUS` dual-image support

The watchface [`IMG_STATUS`](https://docs.zepp.com/docs/watchface/api/hmUI/widget/IMG_STATUS/) widget adds dual-image configuration support starting in `API_LEVEL 5.2` for third-party code watchfaces and Watchface Maker (Maker UI integration pending).

---

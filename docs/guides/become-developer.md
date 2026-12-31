---
title: Become a Zepp OS Developer
sidebar_label: Become a Zepp OS Developer
---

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

:::caution Third-Party OAuth Login Users
The Simulator and `zeus login` do **not** support third-party OAuth login directly (such as Apple, Google, or WeChat). You must bind an email address and set a password first. See [How to log in to the Simulator with a third-party authorized login account](./faq/third-party-login.md).
:::

## 2. Free Global Individual Developer Onboarding

Anyone can register as a Zepp OS individual developer for **free** to build and publish free Mini Programs, Watchfaces, and Workout Extensions worldwide:

1. Open the [Zepp Developer Console](https://console.zepp.com/) and sign in with your Zepp account.
2. Confirm the developer agreement on first login.
3. For individual developers in Mainland China, we recommend using **Alipay real-name verification** for a faster verification process.
4. Configure your public store display nickname under **Account Center → Account Information → Nickname**.
   - Changes to your developer nickname take effect in the Zepp Store after your next submitted item passes review.

## 3. Corporate Developer Certification (Optional, Mainland China Only)

:::important Regional Availability
Due to **cross-border financial settlement constraints**, Corporate Developer Certification is currently available only to enterprises legally registered in **Mainland China**. Developers outside Mainland China can use a free **Individual Developer** account to build and publish free Mini Programs, Watchfaces, and Workout Extensions globally. For permitted third-party in-app payment options for Mini Programs (such as KiezelPay), see [Submitting Paid Mini Programs or Watchfaces](./faq/paid-app.md).
:::

Individual Developer accounts cover all free apps and watchfaces. Apply for **Corporate Developer Certification** only when you need to use the **official Zepp Store paid channel**.

| Item | Individual Developer | Corporate Developer |
| ---- | -------------------- | ------------------- |
| Eligible registration region | Global | **Mainland China only** (enterprises registered in Mainland China) |
| Registration fee | Free | Free (review required) |
| Publish free Mini Programs / Watchfaces / Workout Extensions | Supported | Supported |
| Official Zepp Store paid channel (outside Mainland China stores) | Not supported | Paid Mini Program onboarding open; paid Watchface enterprise onboarding currently paused |
| Paid pricing tiers & revenue share | N/A | `$1.99 / $2.99 / $3.99` (`€1.99 / €2.99 / €3.99`); 30% Apple Store and Google Play commission + 15% Zepp OS platform service fee = **55% developer revenue** |

:::info Full Guides: Paid Publishing vs Zepp Server Data Access
- **Paid Mini Programs / Watchfaces**: For the 3-step onboarding flow, timelines, supported corporate settlement banks, product-value review focus, and dedicated technical & financial support group, see [Corporate Developer Certification](../distribute/enterprise-developer.md).
- **Zepp Server Workout & Health Data Access**: If your business needs OAuth 2.0 health/workout data from Zepp servers rather than Zepp Store paid app publishing, apply through [Zepp Open Platform Data Access](../distribute/open-platform.md) (see [Zepp Open Platform Docs](https://devopen.zepp.com/docs/getting-started/introduction)).
:::

## 4. Configuring Development & Debugging Tools

Once your Zepp account is ready, enable the development tools using the **same account**:

1. **Zepp App Developer Mode**: Open the Zepp App → **Profile → Settings → About** → tap the **Zepp icon 7 times** to enable Developer Mode for QR-code real-device preview. See [Zepp App Developer Mode](./tools/zepp-app.mdx).
2. **Zeus CLI**: Run `zeus login` with your email and password to enable `zeus preview` and account-linked commands. See [Zeus CLI](./tools/cli/index.md).
3. **Zepp OS Simulator**: Sign in with the same email and password inside the Simulator to test and inspect logs. See [Simulator Guide](./tools/simulator/index.md).
4. **Watchface Development (Two Modes)**:
   - **Online Watchface Maker**: Sign in to [watchface.zepp.com](https://watchface.zepp.com/) with the same account for visual, no-code watchface design; exported `.zab` watchfaces appear automatically in your Developer Console list. See [Watchface Maker](./tools/watchface/index.md).
   - **Code-based Watchface Development**: Use `WatchFace()` and **Zeus CLI** (`zeus preview` / `zeus build`) to write custom JavaScript watchfaces with custom logic or interactions. See [Watchface Quick Start](../watchface/watchface-quick-start.mdx).

## 5. Registering `appId` & Submitting for Review

1. Obtain a unique `appId`:
   - **Mini Programs, Workout Extensions, and Code-based Watchfaces**: Create your entry in the [Zepp Developer Console](https://console.zepp.com/) to register an `appId`.
   - **Online Watchface Maker**: Watchface Maker assigns an `appId` automatically when exporting a `.zab` package.
2. Configure `app.appId` in [`app.json`](../reference/app-json.mdx) to match the registered `appId` (for CLI/code-based projects).
3. Build the release `.zab` package (`zeus build` or Watchface Maker export) and prepare store assets.
4. Follow the publishing guide for your app type:
   - **Mini Program**: [How to submit an App](../distribute/index.md)
   - **Watchface**: [How to submit a Watchface](../distribute/watchface.md)
   - **Workout Extension**: [How to submit a Workout Extension](./workout-extension/distribute.mdx)

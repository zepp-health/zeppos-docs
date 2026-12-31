---
title: App Review Guidelines
sidebar_position: 2
sidebar_label: App Review Guidelines
---

Public review standards for **Mini Programs** and **Workout Extensions** submitted through the [Zepp Developer Console](https://console.zepp.com/). Watchfaces follow a separate channel—see [How to submit a Watchface](./watchface.md).

:::tip Pre-check with AI Agent Skills before submitting
Install the official [zepp-health/zeppos-skills](https://github.com/zepp-health/zeppos-skills) (`npx skills add zepp-health/zeppos-skills`) to run the zero-dependency local checker `pre_publish_check.mjs` across `app.json`, source files, icons, and `.zab` packages before uploading.
:::

For console steps, see [How to submit an App](./index.md) and [Workout Extension Publishing](../guides/workout-extension/distribute.mdx). For account setup, see [Become a Zepp OS Developer](../guides/become-developer.md).

## 1. Channel, Category & Package {#submission-channel}

- **Correct channel**: Do not submit Watchface packages (`appType: "watchface"`) through the Mini Program channel—use [How to submit a Watchface](./watchface.md).
- **Workout Extension category**: Standard Mini Programs (no `data-widget`) must not select **Workout Extension** or carry its top icon badge; standalone Workout Extensions (`data-widget` without `page`) must select **Workout Extension**. Hybrid apps (`page` + `data-widget`) may use a standard category.
- **Valid `.zab` package**: Ensure the archive parses cleanly with valid `app.json`, declared pages, side-service entries (if used), and matching Console `appId`. See [app.json Configuration](../reference/app-json.mdx).

## 2. Naming, Branding & Uniqueness {#naming-and-branding}

- **Consistent name**: Match the app name across Console, `app.json`, and localized i18n configs.
- **No duplicates**: Do not duplicate another developer's published app name or submit multiple reskinned/functionally duplicate apps under one account.
- **No official brands or IP infringement**: Do not use `Zepp`, `Zepp OS`, or `Amazfit` (including compounds) in third-party app, package, or developer names, and do not use unauthorized third-party trademarks or content.

## 3. Localization & Global Distribution {#localization}

- **Global distribution requirements**: Provide complete English (`en`) store materials (name, short/detailed descriptions, screenshots) and set `"defaultLanguage": "en-US"` in `app.json` for all device targets.
- **Locale completeness**: Every selected language must have complete, non-placeholder text, and store metadata, screenshots, and packaged i18n app/widget names must match the declared locale.
- **Recommended**: Include a working user feedback/support email in the app description.

## 4. App Icons {#icons}

- **Store icon (Console)**: `240 × 240 px` PNG, circular silhouette, transparent outside the circle (no solid background, dark border, or rounded-rectangle plate).
- **Watch icon (inside `.zab`)**: Circular silhouette with a transparent safe area, clean rendering (no jagged edges, clipping, or square/pure-black backplate). See [Icon Design Specifications](../designs/visual/icons.md) and [FAQ about App Icon](../guides/faq/icon-faq.md).
- **Consistency & originality**: Store and watch icons must match the same app identity; replace default template icons.
- **Workout Extension badge**: The store overlays a badge at the top of the icon—keep key elements away from the top edge, and always upload the clean original icon (especially when switching back to a standard category).

## 5. Store Preview Screenshots {#screenshots}

- **Format & content**: `360 × 360 px` PNG capturing real UI from the submitted version (no product photos, posters, or nonexistent screens).
- **Screen shapes**: Circular screens require a transparent background matching the circular silhouette; rectangular/square screens require a valid `360 × 360 px` PNG (display framing is handled by the App Store; centering cleanly is recommended).
- **Quantity & language**: Required for submitted shapes (**3+ per shape** recommended); visible text must match the store listing language.

## 6. Functionality, UI & Adaptation {#functionality-and-ui}

- **Stable & complete**: No blank/black/white screens or load failures across launch, pages, or settings; no placeholder-only or unfinished builds.
- **Multi-screen adaptation**: Fit all declared screen shapes and localized text lengths with no clipping, overlap, or misalignment. See [Design Checklist](../designs/self-checklist.md) and [Multi-screen Adaptation](../guides/best-practice/multi-screen-adaption.mdx).
- **Interactions**: Touch, scrolling, crown/physical keys, swipe-right back/exit, and companion settings must respond reliably.

## 7. Pricing & Payment Disclosure {#payment-disclosure}

- **Accurate payment type**: Match `Free`, `Paid`, or `In-App Purchase` to actual behavior. Apps requiring payment after a trial or via external unlock must select `In-App Purchase` (not `Free`).
- **Required disclosures**: For in-app purchases or external unlock (e.g., KiezelPay), clearly state in each language's detailed description: (1) payment/activation method, (2) free trial duration or explicitly no free trial (not required), and (3) free vs. paid scope plus any external subscription, account, or hardware dependencies.
- **Official paid channel**: Requires corporate developer certification and stricter review standards—see [Submitting Paid Mini Programs or Watchfaces](../guides/faq/paid-app.md) and [Become a Zepp OS Developer](../guides/become-developer.md).

## 8. Security, Privacy & Compliance {#security-and-compliance}

- **No hardcoded secrets**: Never embed production API keys, tokens, or private keys in device or `app-side` packages—use a backend proxy or user-supplied settings keys.
- **Transport & code safety**: Use HTTPS for network requests; do not download or execute undisclosed remote code.
- **Privacy & permissions**: Provide an accurate privacy statement covering data handling and SDKs; request only needed permissions.
- **Content & qualifications**: No prohibited, deceptive, spam, hidden, test-account, or reviewer-only content in public listings; disclose external AI/model services and submit required qualifications for regulated service categories or health/medical/financial claims (see [How to submit an App](./index.md)).

## Resubmitting {#resubmitting}

Check every rejection reason in the Console, fix the affected package/metadata/assets and re-verify on target devices or simulator, then resubmit via **Edit** (or **Version Upgrade** for approved apps).

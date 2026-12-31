---
title: Life Cycle
sidebar_label: Life Cycle
---

As shown in the picture:

```mermaid
flowchart TD
  A["app.js: onCreate(params)"] --> P1_init["Page 1: onInit(params)"]
  P1_init --> P1_build["Page 1: build()"]
  P1_build --> P1_destroy["Page 1: onDestroy()"]
  P1_destroy --> PN_init["Page N: onInit(params)"]
  PN_init --> PN_build["Page N: build()"]
  PN_build --> PN_destroy["Page N: onDestroy()"]
  PN_destroy --> Z["app.js: onDestroy()"]
```

## Description

- App onCreate
  - Initialize the app global data for use by all pages. (Note: You can't draw the UI here, you haven't loaded the page yet)
  - Function signature `(params: string) => void`, where `params` is passed by the `params` parameter in [`launchApp`](../../../reference/device-app-api/newAPI/router/launchApp.mdx)
- Page onInit
  - Page initialization
  - Function signature `(params?: string | object) => void`, where `params` is passed from [`push`](../../../reference/device-app-api/newAPI/router/push.mdx) or [`replace`](../../../reference/device-app-api/newAPI/router/replace.mdx)
- Page build
  - Drawing UI
  - Function signature `() => void`
- Page onDestroy
  - Destroy page
  - Function signature `() => void`
- App onDestroy
  - Destroy app
  - Function signature `() => void`

:::info
The life cycle of SecondaryWidget and Shortcut Cards is extended with `onResume` and `onPause` based on Page, see [Register SecondaryWidget and Shortcut Cards](secondary-widget.md)
:::

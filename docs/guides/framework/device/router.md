---
title: Routing
sidebar_label: Routing
---

The routing function can be implemented through the [Routing Module API](../../../reference/device-app-api/newAPI/router/push.mdx), mainly by the following methods.

- [`push`](../../../reference/device-app-api/newAPI/router/push.mdx)
- [`back`](../../../reference/device-app-api/newAPI/router/back.mdx)
- [`exit`](../../../reference/device-app-api/newAPI/router/exit.mdx)
- [`replace`](../../../reference/device-app-api/newAPI/router/replace.mdx)
- [`home`](../../../reference/device-app-api/newAPI/router/home.mdx)

:::tip Design Specifications (Zepp OS 6.0)
For navigation hierarchy, swipe-back rules, and page transitions, see [Switching Pages](../../../designs/structure/switching-pages.md).
:::

## Example

There are two pages `pageA` and `pageB`.

Currently at `pageA`, the `push` API is called and goes to `pageB`, at which point the page lifecycle is executed in the following order.

- pageA `onDestroy`
- pageB `onInit`
- pageB `build`

At this point, it stays on the `pageB` page, calls the `back` API, and returns to `pageA`, with the following lifecycle execution sequence.

- pageB `onDestroy`
- pageA `onInit`
- pageA `build`

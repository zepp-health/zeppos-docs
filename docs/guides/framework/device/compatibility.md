---
title: API_LEVEL Compatibility
sidebar_label: API_LEVEL Compatibility
---

## Introduction

Zepp OS's open capabilities (JS API) are constantly being expanded and enhanced, but these new open capabilities are not immediately updated on some older firmware versions, which can lead to incompatibility between the API and the firmware version.

It is the goal of the Zepp OS team to make the program compatible with as many firmware versions as possible and to simplify the adaptation work for developers.

In Zepp OS 2.0, we introduced the concept of `API_LEVEL`, a complete JS API compatibility scheme.

### What is `API_LEVEL`?

`API_LEVEL` represents the guarantee of JS API availability for a given firmware version and takes the value `[primary version]. [secondary version]` as a string such as `2.0`.

The following section will cover the case of `API_LEVEL` version comparison, so here is a brief description of the API_LEVEL version comparison rules.

:::info
Compare the magnitude of the values of the primary and secondary version numbers from left to right

For example `3.1` > `3.0` > `2.98` > `2.1` > `2.0`
:::

Starting with Zepp OS 2.0, all JS APIs are marked with `API_LEVEL` at the top of the document, such as the [`showToast`](../../../reference/device-app-api/newAPI/interaction/showToast.mdx) method.

![showToast](/img/docs/guides/framework/showToast.jpg)

`API_LEVEL` can be supported to specific parameters or fields, such as API [`push`](../../../reference/device-app-api/newAPI/router/push.mdx) with parameters marked with version fields

![push](/img/docs/guides/framework/push.jpg)

For example, the GTR4 device is upgraded with firmware version `3.10.11`, the `API_LEVEL` of this firmware version is `2.0`, which means that JS APIs with `API_LEVEL` less than or equal to `2.0` can be used on this firmware.

:::tip
The biggest advantage of `API_LEVEL` for developers is that they don't need to care about firmware version number or Zepp OS version number, but only need to make compatibility adaptations to `API_LEVEL`, which greatly simplifies the workload of compatibility adaptations.
:::

### How to specify the minimum supported `API_LEVEL` for a Mini Program

Configure the `minVersion` property in the `apiVersion` field in [Mini Program Configuration](../../../reference/app-json.mdx), which is the minimum supported `API_LEVEL` for the Mini Program.

Specifying that the `minVersion` of a Mini Program is `2.0` means that the Mini Program can run on firmware versions with `API_LEVEL` greater than or equal to `2.0`.

### How to check the `API_LEVEL` of the current firmware version

To check the Zepp OS version and `API_LEVEL` of each device, refer to [List of devices with Zepp OS](../../../reference/related-resources/device-list.mdx). At runtime, you can read the device's `API_LEVEL` via `@zos/device` (`getSystemInfo()` on `API_LEVEL 3.0+`).

To query a real device's `API_LEVEL` directly in the Zepp App, see [Query the device API LEVEL](../../../guides/tools/zepp-app.mdx#query-the-device-api-level).

:::caution
Devices running Zepp OS 1.0 do not support `API_LEVEL`. To develop a Mini Program for Zepp OS 1.0 devices, switch the documentation version switcher to `1.0`.
:::

### Compatibility Guarantee

Since the release of the modular Zepp OS JS API (`API_LEVEL 2.0+`, currently spanning `2.0 ~ 5.2+`), Zepp OS 1.0 JS API (`hm*`) has entered maintenance mode and receives only critical bug fixes.

Mini Programs developed using the Zepp OS 1.0 JS API continue to run on newer firmware versions that maintain backward compatibility.

:::tip
If a future Zepp OS release introduces any incompatibility with Zepp OS 1.0 JS APIs, developers will be notified in advance.

We recommend migrating from `1.0` / `2.0` to `API_LEVEL 3.0+` to take advantage of modern Zepp OS capabilities. See [Migration Guide](../../version-info/migration-guide.md) for details.
:::

:::caution
Because Zepp OS 1.0 firmware does not support `API_LEVEL`, Mini Programs built with `API_LEVEL 2.0+` modular `@zos/*` APIs cannot run on Zepp OS 1.0 devices, and the App Store will not distribute them to 1.0 devices.
:::

Every firmware release with `API_LEVEL` support (`2.0 ~ 5.2+`) maintains backward compatibility: newer `API_LEVEL` versions remain compatible with Mini Programs targeting lower `API_LEVEL` versions.

---
title: API_LEVEL 5.2 New Features
sidebar_label: API_LEVEL 5.2 New Features
keywords:
  - API_LEVEL 5.2
  - setStatusPoint
  - private://
  - protected://
  - getWearWrist
  - getWearDirection
  - onRealtimeChange
  - IMG_STATUS
---

# API_LEVEL 5.2 New Features

Apps that call any new or extended API introduced in `API_LEVEL 5.2` **must set `runtime.apiVersion.minVersion` to `"5.2"` (or `"5.2.0"`)** in `app.json` so they are only distributed to compatible firmware.

## App Status Point

`@zos/app` adds [setStatusPoint](../../reference/device-app-api/newAPI/app/setStatusPoint.mdx) so Mini Programs with an active App Service can configure a status point icon and status text (custom icons are auto-scaled; circular assets are recommended).

## Logical filesystem paths (`private://` and `protected://`)

`@zos/fs` keeps existing method signatures and extends logical path support with `private://` (app-private read/write, cross-`appId` access denied) and `protected://` (metadata/directory operations only; JS file content open/read/write denied). Both path schemes are unencrypted, forbid cross-scheme `renameSync`, and are deleted on app uninstall. See [openSync](../../reference/device-app-api/newAPI/fs/openSync.mdx) and [statSync](../../reference/device-app-api/newAPI/fs/statSync.mdx).

## Silent & vibration-free notifications

`@zos/notification` extends [notify](../../reference/device-app-api/newAPI/notification/notify.mdx):

- `vibrate` accepts a boolean (`false` disables system vibration for this notification only, for example when a Mini Program defines a custom vibration pattern).
- `silence: true` stores the notification in the notification center without triggering system alert reminders (for example, for app-level silent notification settings).

## Sensors: real-time Barometer, weekly PAI, and ambient light monitoring

- `@zos/sensor` [Barometer](../../reference/device-app-api/newAPI/sensor/Barometer.mdx) adds `onRealtimeChange` / `offRealtimeChange`.
- `@zos/sensor` [Pai](../../reference/device-app-api/newAPI/sensor/Pai.mdx) adds `getWeekDaily()` and `getWeekTotal()`.
- `@zos/sensor` [Screen](../../reference/device-app-api/newAPI/sensor/Screen.mdx) supports `onLightChange` even when auto-brightness is turned off, and exposes Lux smoothing filter weights via `getRatio()` / `setRatio(ratio)` (`0..100`, not screen zoom).

## Wearing wrist & button direction settings

`@zos/settings` adds [getWearWrist](../../reference/device-app-api/newAPI/settings/getWearWrist.mdx) and [getWearDirection](../../reference/device-app-api/newAPI/settings/getWearDirection.mdx) (returning `null` on unsupported watches).

## System keyboard character count limits

`@zos/ui` `createKeyboard` ([SYSTEM_KEYBOARD](../../reference/device-app-api/newAPI/ui/widget/SYSTEM_KEYBOARD.mdx)) adds `minCnt` (default `0`) and `maxCnt` (default `490`).

## Watchface `IMG_STATUS` dual-image support

The watchface [`IMG_STATUS`](../../watchface/api/hmUI/widget/IMG_STATUS.mdx) widget adds dual-image configuration support starting in `API_LEVEL 5.2` for third-party code watchfaces and Watchface Maker (Maker UI integration pending).

---
title: "System Events"
sidebar_label: "System Events"
---

## Introduction

Starting from API_LEVEL 3.0, system-level state changes, health sensor alerts, and other events are delivered as **System Events** to an [App Service](./app-service.md).

## System Event Definitions

| System Event | Scenario | Other Params | API_LEVEL |
| --- | --- | --- | --- |
| `event:os.health.sleep_status` | Sleep state change | `status`: `fall sleep` / `wake up` | 3.0 |
| `event:os.health.heart_rate_abnl` | Abnormal heart rate | - | 3.0 |
| `event:os.health.stress_remind` | Stress relief alert | - | 3.0 |
| `event:os.health.wear_status` | Wearing status change | `status`: `no wear` / `wear still` / `wear motion` | 3.0 |
| `event:os.system.sleep_mode` | Sleep mode switch | `status`: `enter` / `exit` | 3.0 |
| `event:os.weather.sun_rise` | Sunrise | - | 3.0 |
| `event:os.weather.sun_set` | Sunset | - | 3.0 |
| `event:os.weather.moon_rise` | Moonrise | - | 3.0 |
| `event:os.weather.moon_set` | Moonset | - | 3.0 |

:::note
Earlier documentation misspelled `event:os.health.stress_remind` as `event:os.helath.stress_remind`. Verify the exact event string against your target watch firmware when subscribing to stress relief alerts.
:::

## Listening to System Events with App Service

### Configuring System Events

Configure the module in [app.json](../../../reference/app-json.mdx). A Mini Program specifies one `App Service` to respond to System Events via `module["app-event"].path`.

First register the App Service under `module["app-service"].services`, then reference that path in `module["app-event"].path`:

```json
{
  "module": {
    "app-service": {
      "services": ["app-service/demo_service"]
    },
    "app-event": {
      "path": "app-service/demo_service"
    }
  }
}
```

To subscribe to a System Event, developers need to add its event name to the `permissions` array. For example, to listen for the sunset event, add `event:os.weather.sun_set`:

```json
{
  "permissions": ["event:os.weather.sun_set"],
  "module": {
    "app-service": {
      "services": ["app-service/demo_service"]
    },
    "app-event": {
      "path": "app-service/demo_service"
    }
  }
}
```

### App Service Response Policy

When a System Event fires, the system wakes the registered `AppService` and passes the event parameters in `options` to `onInit(options)` (if the service is not running), or to `onEvent(options)` (if it is already running).

```js
AppService({
  onInit(options) {
    // Handle event payload
  }
})
```

```mermaid
flowchart LR
  Event["System Event Fires"] --> Dispatch["Check app.json permissions & app-event"]
  Dispatch --> Running{"AppService Running?"}
  Running -- No --> Init["Invoke AppService onInit(options)"]
  Running -- Yes --> OnEvent["Invoke AppService onEvent(options)"]
  Init --> Done["Single execution (<=600ms) then exit"]
  OnEvent --> Done
```

### `options` Data Format

Parameters are formatted like URL query strings, separated by `&` with `=` between keys and values.

Examples:

- Sunrise event: `event=event:os.weather.sun_rise`
- Entering sleep mode: `event=event:os.system.sleep_mode&status=enter`

## Custom Events

In addition to system-defined events, Zepp OS allows Mini Programs to define and dispatch custom events to wake the configured `App Service`.

See [`@zos/app emitCustomSystemEvent`](../../../reference/device-app-api/newAPI/app/emitCustomSystemEvent.mdx).

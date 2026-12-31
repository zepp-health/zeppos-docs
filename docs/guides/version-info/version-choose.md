---
title: Selecting the appropriate API version
sidebar_label: Selecting the appropriate API version
---

:::important
**`API_LEVEL` is the sole technical source of truth** for runtime compatibility checks and API availability. The **Zepp OS Version** listed on product pages is for commercial reference only. Always verify target devices in [Device Basic Information](../../reference/related-resources/device-list.mdx).
:::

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
| `3.6+` | **`Latest`** docs | Modular `@zos/*` APIs + recommended latest [`@zeppos/zml`](../tools/npm/zml.mdx) | `--apilevel 3.5` / `4.0` | Amazfit Active, Amazfit Balance, Amazfit GTR 4, Amazfit GTS 4, Amazfit T-Rex 3, Amazfit Active 2 (Round), Amazfit Bip 6, Amazfit Balance 2, Amazfit Balance 3 |

:::note
`1.0` uses legacy global namespaces (`hm*`). The standalone `v2 (Deprecated)` documentation platform version is deprecated and kept for historical links only — **`Latest`** already includes `API_LEVEL 2.0 / 2.1` (`@zos/*`) content, so refer to **`Latest`** directly. `App Service` and `configVersion: "v3"` (`st/sr` screen adaptation) start in `API_LEVEL 3.0+` under `Latest` (which also covers Watchfaces across all generations and Zepp OS 6.0 Design Guidelines). Unless `1.0` device coverage is explicitly required, new Mini Program projects should target `API_LEVEL 3.0+` using **`Latest`**.
:::

## `minVersion` Sweet-Spot Rules (`app.json`)

Configure `runtime.apiVersion.minVersion` in [app.json](../../reference/app-json.mdx) using these baseline rules:

- **Standalone Mini Programs (no Side Service / ZML)**: set `"minVersion": "3.0.0"` to maximize reach across modern `@zos/*` devices.
- **Companion / ZML Mini Programs**: set `"minVersion": "3.6.0"` and use the latest [`@zeppos/zml`](../tools/npm/zml.mdx) release as the default recommended communication library.
- **Higher-version APIs**: raise `minVersion` **only** when your Mini Program calls an API introduced in a higher `API_LEVEL` (such as `4.0`, `4.2`, `5.0`, or `5.2`), or guard the call with runtime version checks.

## Related References

- [Device Basic Information](../../reference/related-resources/device-list.mdx)
- [Mini Program Configuration (`app.json`)](../../reference/app-json.mdx)
- [API_LEVEL Compatibility](../framework/device/compatibility.md)

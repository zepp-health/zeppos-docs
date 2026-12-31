---
title: The configuration of watchface
sidebar_label: The configuration of watchface
---

import Content from '../reference/app-json.mdx'

## Watchface-Specific Configuration

A watchface project uses `app.appType: "watchface"` and declares its entry under `targets.<target>.module.watchface`.

### `module.watchface` fields

| Property     | Type                 | Required | Description |
| ------------ | -------------------- | -------- | ----------- |
| `path`       | `string`             | YES      | Entry script path without `.js` extension (for example, `"watchface/index"`) |
| `main`       | `number`             | YES      | Main watchface flag; set to `1` |
| `editable`   | `number`             | NO       | `1` if the watchface supports customization/edit mode, `0` otherwise |
| `lockscreen` | `number`             | NO       | `1` if the watchface includes an Always-On Display (AOD) layout, `0` otherwise |
| `photoscreen`| `number`             | NO       | `1` for photo watchfaces that allow users to pick custom background photos |
| `preview`    | `Array<string>` | NO       | Array of preview image paths used for photo watchfaces or editable background previews |

### Multi-language preview icons

Provide localized preview images via `i18n.<locale>.icon`:

```json
{
  "i18n": {
    "en-US": {
      "appName": "Classic Watchface",
      "icon": "preview_en.png"
    },
    "zh-CN": {
      "appName": "经典表盘",
      "icon": "preview_sc.png"
    }
  }
}
```

### Photo watchface configuration

For photo watchfaces, set `photoscreen: 1`, declare `preview`, and optionally provide a localized foreground overlay preview (`i18n.<locale>.frontend_icon`):

```json
{
  "targets": {
    "common": {
      "module": {
        "watchface": {
          "path": "watchface/index",
          "main": 1,
          "editable": 0,
          "lockscreen": 1,
          "photoscreen": 1,
          "preview": ["images/preview.png"]
        }
      }
    }
  },
  "i18n": {
    "en-US": {
      "frontend_icon": "images/frontend_en.png"
    }
  }
}
```

### Editable background watchface configuration

For editable watchfaces offering selectable background styles, list the preview assets in `module.watchface.preview` and optionally add `i18n.<locale>.frontend_icon`:

```json
{
  "targets": {
    "common": {
      "module": {
        "watchface": {
          "path": "watchface/index",
          "main": 1,
          "editable": 1,
          "lockscreen": 1,
          "preview": ["images/bg_1.png", "images/bg_2.png"]
        }
      }
    }
  },
  "i18n": {
    "en-US": {
      "frontend_icon": "images/frontend_en.png"
    }
  }
}
```

## General `app.json` Reference

<Content/>

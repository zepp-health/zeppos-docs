---
title: 表盘配置
sidebar_label: 表盘配置
---

import Content from '../reference/app-json.mdx'

## 表盘专有配置

表盘项目需将 `app.appType` 设为 `"watchface"`，并在 `targets.<target>.module.watchface` 下声明入口与特性。

### `module.watchface` 字段

| 属性          | 类型                 | 是否必填 | 说明 |
| ------------- | -------------------- | -------- | ---- |
| `path`        | `string`             | 是       | 入口脚本路径（不含 `.js` 后缀，例如 `"watchface/index"`） |
| `main`        | `number`             | 是       | 主表盘标识，固定填 `1` |
| `editable`    | `number`             | 否       | 是否支持表盘编辑：`1` 支持，`0` 不支持 |
| `lockscreen`  | `number`             | 否       | 是否支持息屏（AOD）模式：`1` 支持，`0` 不支持 |
| `photoscreen` | `number`             | 否       | 是否为照片表盘：`1` 是，`0` 否 |
| `preview`     | `Array<string>` | 否       | 预览图路径数组，用于照片表盘或可编辑背景预览 |

### 多语言预览图

通过 `i18n.<locale>.icon` 为不同语言提供对应预览图：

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

### 照片表盘配置

照片表盘需设置 `photoscreen: 1` 并配置 `preview`，同时可按语言补充前景图层预览 `i18n.<locale>.frontend_icon`：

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
    "zh-CN": {
      "frontend_icon": "images/frontend_sc.png"
    }
  }
}
```

### 可编辑背景表盘配置

提供多套可切换背景的表盘可在 `module.watchface.preview` 中列出各背景预览图，并按需配置 `i18n.<locale>.frontend_icon`：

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
    "zh-CN": {
      "frontend_icon": "images/frontend_sc.png"
    }
  }
}
```

## 通用 `app.json` 参考

<Content/>

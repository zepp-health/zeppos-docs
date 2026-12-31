> **[Context]** Runtime: Project Manifest (`app.json`) | App Kind: Mini Program / Watchface | Min API_LEVEL: 1.0 | Permission: Declared in `permissions[]` | Anti-Hallucination: Validate against `/schemas/app.schema.json`; gate capabilities by `API_LEVEL`, not OS version.

# app.json Manifest Reference

## Mini Program Configuration

_Source: `docs/reference/app-json.mdx`_

The `app.json` file in the root of the Mini Program provides global configuration of the whole program.

## Configuration items

| Properties      | Type            | Required | Description                                                                                                                                                                                                         | Minimum Version |
| --------------- | --------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| configVersion   | `string`        | YES      | Configuration file version number, supports the following values: `v3` (current) and `v1` (deprecated). All features labeled `v3` in this article require `configVersion: "v3"` to work properly. | -               |
| app             | `object`        | YES      | Mini Program configuration information.                                                                                                                                                                             | -               |
| runtime         | `object`        | YES      | Mini Program runtime settings.                                                                                                                                                                                      | -               |
| permissions     | `Array<string>` | YES      | List of Mini Program permissions.                                                                                                                                                                                   | -               |
| targets         | `object`        | YES      | Build Mini Program installer setup.                                                                                                                                                                                 | -               |
| i18n            | `object`        | YES      | Mini Program internationalization configuration.                                                                                                                                                                    | -               |
| defaultLanguage | `string`        | YES      | The default language setting for the Mini Program. This value is used as the language of the program when the system cannot find a suitable language to set the program. This value is not recommended to be empty. | -               |
| debug           | `boolean`       | NO       | Mini Program debugging function, supports the following values: `true` Enable debugging function; `false` Default value. Turn off the debugging function.                                                           | -               |

### configVersion

configVersion is the version of the JSON file and is used for parsing distinctions. The format is lowercase v + a number, e.g., v3.

Examples are as follows:

```js
{
  "configVersion": "v3"
}
```

### app

`app` indicates program configuration information.

| Properties  | Type            | Required | Description                                                                                                                                                  | Minimum Version |
| ----------- | --------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| appId       | `number`        | YES      | The Mini Program "id", "id" is the unique identification of the Mini Program.                                                                                | v2              |
| appName     | `string`        | YES      | Mini Program Name.                                                                                                                                           | v2              |
| appType     | `string`        | YES      | Mini Program type. Supported values: `app` (Mini Program) and `watchface` (watchface).                                                                       | v2              |
| extType     | `string`        | NO       | Extension package classification. Set `"workout"` for Workout Extension packages so the Developer Console automatically assigns the Workout Extensions category (default `"none"`). | v3              |
| version     | `object`        | YES      | Mini Program version information.                                                                                                                            | v2              |
| icon        | `string`        | NO       | The path to the Mini Program icon. See [Design Specifications - app icons](https://docs.zepp.com/docs/designs/visual/icons/#app-icons). If omitted, the default icon is used.      | v2              |
| vender      | `string`        | YES      | Developer Name.                                                                                                                                              | v2              |
| venderId    | `number`        | NO       | Developer id.                                                                                                                                                | -               |
| cover       | `Array<string>` | NO       | Preview images for Mini Program display. Typically used for watchfaces.                                                                                      | -               |
| description | `string`        | YES      | Short description of the Mini Program.                                                                                                                       | v2              |

#### version: object

`version` indicates the version information of the Mini Program.

| Properties | Type     | Required | Description                                                                                                                                                        | Minimum Version |
| ---------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| code       | `number` | YES      | Mini Program version number. Starts from `1` by default. Note: Each version should be larger than the previous one (for example, `12`, `13`, `2001`). | -               |
| name       | `string` | YES      | Semantic version of the Mini Program. It is recommended that versions be recorded in the format x.x.x. For example: `1.0.1`.                                       | -               |

Examples are as follows:

```js
{
  "app": {
    "appId": 1000089,
    "appName": "······",
    "appType": "app",
    "version": {
      "code": 5,
      "name": "0.0.5"
    },
    "icon": "logo.png",
    "vender": "······",
    "description": "······"
    }
}
```

### runtime: object

`runtime` indicates the Mini Program runtime configuration.

| Properties | Type     | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Minimum Version |
| ---------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| apiVersion | `object` | YES      | Runtime API Versions.                                                                                                                                                                                                                                                                                                                                                                                                                                                        | v2              |
| type       | `number` | NO       | The loader type for loading Mini Programs at runtime, supporting the following values: `0` Current value and default value. It indicates that the Mini Program is loaded with the JS engine interpreter, with the suffix `.js`; `1` indicates that the Mini Program is loaded with the C interpreter, with the suffix `.c`; `2` indicates that the Mini Program is loaded with the JS engine bytecode interpreter, with the suffix `.bin`; `3` is reserved by the system (do not use in third-party apps). | v2              |

#### apiVersion: object

`apiVersion` indicates API version information, Minimum Version, Target Version, Adopted Version, etc.

When the APP-side Mini Program installs or upgrades the device-side Mini Program via Bluetooth, you need to get the JS-SDK version number of the device-side Mini Program, and then further compare it with this field.

| Properties | Type     | Required | Description                                                                                                                                                           | Minimum Version |
| ---------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| minVersion | `string` | YES      | Minimum required runtime version (required). Determines the minimum runtime API version the Mini Program needs; if `v <= minVersion`, it cannot be upgraded or installed. | v2              |
| compatible | `string` | NO       | Compatible version, optional.                                                                                                                                         | v2              |
| target     | `string` | NO       | This is the version of the target SDK, runtime, optionally.                                                                                                           | v2              |

Examples are as follows:

```js
{
  "runtime": {
    "apiVersion": {
      "compatible": "3.0.0",
      "target": "5.0.0",
      "minVersion": "3.0.0"
    },
    "type": 0
  }
}
```

### permissions: Array

`permissions` indicates a list of permissions, if the user applies for a permission that is not in the list, the application is invalid, `permissions` supports dynamic application of permissions.

```js
{
  "permissions": []
}
```

### targets: object

The targets allow you to distinguish between devices to pass in different build configurations.

> **⚠️ Caution**
>
> The key name of the targets object is the name of the subdirectory in the /assets directory, which needs to be consistent, see [directory structure](https://docs.zepp.com/docs/guides/architecture/folder-structure/).

| Properties  | Type            | Required | Description                                                                                                  | Minimum Version |
| ----------- | --------------- | -------- | ------------------------------------------------------------------------------------------------------------ | --------------- |
| module      | `object`        | YES      | Mini Program function module configuration.                                                                  | v2              |
| platforms   | `Array<object>` | YES      | Mini Program running platform device selection.                                                              | v2              |
| designWidth | `number`        | YES      | The design width of the current view, adjusted using the px runtime; this value depends on the design drafts | v2              |

You can name each key in `targets` freely. Using device names is recommended so each target has its own build configuration:

```js
{
  "targets": {
    "balance-2": {
      "module": {
        // ...
      }
    },
    "active-2-round": {
      "module": {
        // ...
      }
    },
    "bip-6": {
      "module": {
        // ...
      }
    }
  }
}
```

### module: object

| Properties       | Type     | Required                                     | Description                                      | Minimum Version |
| ---------------- | -------- | -------------------------------------------- | ------------------------------------------------ | --------------- |
| shortcut         | `object` | NO, only valid if `appType` is `app`.        | The description of jumping to the Mini Program.  | v2              |
| page             | `object` | YES for standard Mini Programs when `appType` is `app` (unless using `shortcut` or a standalone `data-widget` Workout Extension). | The configuration of page in Device App module . | v2              |
| app-widget       | `object` | NO                                           | Deprecated on 3.0+; prefer `secondary-widget`. The configuration of Shortcut Cards. | v2              |
| secondary-widget | `object` | NO                                           | The configuration of SecondaryWidget.            | v2              |
| watch-widget     | `object` | NO                                           | The configuration of watchface component module. | v2              |
| watchface        | `object` | YES, required when `appType` is `watchface`. | The configuration of watchface module.           | v2              |
| app-side         | `object` | NO                                           | The configuration of the Side Service (`app-side`) module. | v2              |
| setting          | `object` | NO                                           | The configuration of Settings App module.        | v2              |
| app-service      | `object` | NO                                           | The configuration of Background Service.         | v3              |
| app-event        | `object` | NO                                           | Deprecated; use `app-service` instead. The configuration of System Event Listening. | v3              |
| data-widget      | `object` | NO                                           | The configuration of Workout Extension and system feature extension modules (`API_LEVEL 3.6+`; see [Workout Extension](https://docs.zepp.com/docs/guides/workout-extension/quick-start/) and [Custom Keyboard](https://docs.zepp.com/docs/guides/keyboard/quick-start/)). | v3              |

Examples are as follows:

```json
{
  "module": {
    "page": {
      "pages": ["page/balance-2/index"]
    },
    "app-side": {
      "path": "app-side/index"
    },
    "setting": {
      "path": "setting/index"
    },
    "app-widget": {
      "widgets": [
        {
          "path": "app-widget/index",
          "icon": "icon.png",
          "name": "app-widget-demo",
          "runtime": {
            "type": "js"
          }
        }
      ]
    },
    "secondary-widget": {
      "widgets": [
        {
          "path": "secondary-widget/index",
          "icon": "icon.png",
          "preview": "preview.png",
          "name": "secondary-widget-demo",
          "runtime": {
            "type": "js"
          }
        }
      ]
    }
  }
}
```

#### shortcut: object

`shortcut` indicates the description of jumping to the Mini Program. This attribute is mutually exclusive with the `page` attribute and will not exist together in a package.

| Properties  | Type     | Required                         | Description                                                              | Minimum Version |
| ----------- | -------- | -------------------------------- | ------------------------------------------------------------------------ | --------------- |
| scheme      | `string` | YES                              | Protocol type: Support type dapp.                                        | v2              |
| appLangType | `number` | YES                              | Jump to target Mini Program type: `0`: js Mini Program; `1`: native app. | v2              |
| appId       | `number` | Required if `appLangType` is js. | The appid of the Mini Program.                                           | v2              |
| path        | `string` | YES                              | File's path/native app's name.                                           | v2              |
| params      | `string` | NO                               | The parameters for jumping.                                              | v2              |

#### page: object

`page` indicates the configuration of page in Device App module. This attribute is mutually exclusive with the `shortcut` attribute and will not exist in a package.

| Properties | Type            | Required | Description                                                              | Minimum Version |
| ---------- | --------------- | -------- | ------------------------------------------------------------------------ | --------------- |
| pages      | `Array<string>` | YES      | Page path, at least one; the default is the first Mini Program entrance. | v2              |

#### app-widget: object

The `app-widget` represents a third-party App component.

| Properties | Type            | Required | Description                  | Minimum Version |
| ---------- | --------------- | -------- | ---------------------------- | --------------- |
| widgets    | `Array<string>` | YES      | Component path, can be none. | v2              |

#### watch-widget: object

`watch-widget` represents the watchface component.

| Properties | Type            | Required | Description                  | Minimum Version |
| ---------- | --------------- | -------- | ---------------------------- | --------------- |
| widgets    | `Array<string>` | YES      | Component path, can be none. | v2              |

#### watchface: object

`watchface` represents the watchface.

| Properties  | Type     | Required                                   | Description                                        | Minimum Version |
| ----------- | -------- | ------------------------------------------ | -------------------------------------------------- | --------------- |
| path        | `string` | YES                                        | The path of watchface.                             | v2              |
| main        | `number` | NO(If you don't add it, the default is 1.) | The watchface which displays in home page.(0:none) | v2              |
| editable    | `number` | NO(If you don't add it, the default is 0.) | Editable watchface (0: not supported)              | v2              |
| lockscreen  | `number` | NO(If you don't add it, the default is 0.) | Lock screen(0:none)                                | v2              |
| photoscreen | `number` | NO(If you don't add it, the default is 0.) | Photo watchface (0: not supported)                 | v2              |

#### app-side: object

`app-side` represents a Side Service.

| Properties | Type     | Required | Description               | Minimum Version |
| ---------- | -------- | -------- | ------------------------- | --------------- |
| path       | `string` | NO       | The path of Side Service. | v2              |

#### setting: object

`setting` represents the page of Settings App.

| Properties | Type     | Required | Description               | Minimum Version |
| ---------- | -------- | -------- | ------------------------- | --------------- |
| path       | `string` | YES      | The path of Settings App. | v2              |

#### data-widget: object

`data-widget` configures system extension modules such as Workout Extensions (`API_LEVEL 3.6+`) and Custom Keyboards (`API_LEVEL 4.2+`).

| Properties | Type            | Required | Description                                                                                                  | Minimum Version |
| ---------- | --------------- | -------- | ------------------------------------------------------------------------------------------------------------ | --------------- |
| widgets    | `Array<object>` | YES      | Array of extension widget manifests (currently max length `1` per `appId`).                                  | v3              |

Each item in `widgets` supports:

| Properties      | Type            | Required | Description                                                                                                                                    |
| --------------- | --------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| path            | `string`        | YES      | Entry script path of the `DataWidget`, e.g. `"data-widget/common/index"`.                                                                      |
| name            | `string`        | YES      | Display name of the extension (or language key for Custom Keyboard). Localized via `i18n.<locale>["data-widget"].widgets[0].name`.             |
| icon            | `string`        | YES      | Extension icon path.                                                                                                                           |
| window.isPinned | `number`        | NO       | Workout Extension floating top time/battery bar toggle: `0` shows the floating bar; `1` hides it for full-screen drawing.                      |
| runtime.ability | `Array<object>` | YES      | Capability bindings. Each object specifies `type` (`1`: Workout Extension, `2`: Custom Keyboard), `subType` (`Array<number>`, `[]` = all), and optional `name`. |

#### platforms: object

`platforms` indicates the target platform selection. Need to follow the developer to choose the type: `target.platforms` specification to take the value specification.

The value reference of `deviceSource` [List of ZeppOS-enabled Devices](https://docs.zepp.com/docs/reference/related-resources/device-list/)

| Properties   | Type     | Required   | Description                                                                                                                                                                                                 | Minimum Version |
| ------------ | -------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| name         | `string` | NO         | Device description, named by the developer.                                                                                                                                                                 | v2              |
| deviceSource | `number` | YES, v3 NO | Device identifier (`deviceSource`).                                                                                                                                                                          | v2              |
| st           | `string` | NO         | Screen shape, support `s`, `r`, `b`, Refer to [Screen Adaptation](https://docs.zepp.com/docs/guides/framework/device/screen-adaption/) for details                                                                                | v3              |
| sr           | `string` | NO         | The resolution of the screen, the format is `w` + number, such as `w480` means the screen width 480 px, for details refer to [Screen Adaptation](https://docs.zepp.com/docs/guides/framework/device/screen-adaption/) for details | v3              |

Examples are as follows:

```js
{
  "platforms": [
    {
      "name": "balance-2",
      "deviceSource": 9568512,
      "st": "r",
      "sr": "w480"
    },
    {
      "name": "balance-2",
      "deviceSource": 9568513,
      "st": "r",
      "sr": "w480"
    }
  ]
}
```

#### designWidth

`designWidth` indicates the design width, provided to the global `px` function as the size calculation base, refer to [Screen Adaptation](https://docs.zepp.com/docs/guides/best-practice/multi-screen-adaption/).

```js
{
  "designWidth": 390
}
```

### i18n: object

The `i18n` role is to configure multilingual processing.

The abbreviations of the corresponding codes for each country region, refer to [Multilingual Mapping](https://docs.zepp.com/docs/reference/related-resources/language-list/).

Examples are as follows:

```js
{
  "i18n": {
    "en-US": {
      "appName": "······"
    },
    "es-ES": {
      "appName": "······"
    }
  }
}
```

### defaultLanguage: string

Examples are as follows:

```js
{
  "defaultLanguage": "zh-CN"
}
```

## Complete app.json example

Take the `app.json` of the sample application Calories as an example:

> **⚠️ Caution**
>
> This example uses `configVersion: "v3"` and configures `deviceSource` entries for Amazfit Balance 2, Amazfit Active 2 (Round), and Amazfit Bip 6.
>
> To support additional devices, add matching `targets` entries (or use `st` / `sr` screen-spec matching) using the values in [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/).

```js
{
  "configVersion": "v3",
  "app": {
    "appId": 1000000,
    "appName": "Calories",
    "appType": "app",
    "version": {
      "code": 1,
      "name": "1.0.0"
    },
    "icon": "icon.png",
    "vender": "Zepp Health",
    "description": ""
  },
  "permissions": [],
  "runtime": {
    "apiVersion": {
      "compatible": "3.0.0",
      "target": "5.0.0",
      "minVersion": "3.0.0"
    }
  },
  "targets": {
    "balance-2": {
      "module": {
        "page": {
          "pages": [
            "page/r/index",
            "page/r/foodList"
          ]
        }
      },
      "platforms": [
        {
          "name": "balance-2",
          "deviceSource": 9568512,
          "st": "r",
          "sr": "w480"
        },
        {
          "name": "balance-2",
          "deviceSource": 9568513,
          "st": "r",
          "sr": "w480"
        },
        {
          "name": "balance-2",
          "deviceSource": 9568515,
          "st": "r",
          "sr": "w480"
        }
      ],
      "designWidth": 480
    },
    "active-2-round": {
      "module": {
        "page": {
          "pages": [
            "page/r/index",
            "page/r/foodList"
          ]
        }
      },
      "platforms": [
        {
          "name": "active-2-round",
          "deviceSource": 8913152,
          "st": "r",
          "sr": "w466"
        },
        {
          "name": "active-2-round",
          "deviceSource": 8913153,
          "st": "r",
          "sr": "w466"
        },
        {
          "name": "active-2-round",
          "deviceSource": 8913155,
          "st": "r",
          "sr": "w466"
        }
      ],
      "designWidth": 480
    },
    "bip-6": {
      "module": {
        "page": {
          "pages": [
            "page/s/index",
            "page/s/foodList"
          ]
        }
      },
      "platforms": [
        {
          "name": "bip-6",
          "deviceSource": 9765120,
          "st": "s",
          "sr": "w390"
        },
        {
          "name": "bip-6",
          "deviceSource": 9765121,
          "st": "s",
          "sr": "w390"
        },
        {
          "name": "bip-6",
          "deviceSource": 10158337,
          "st": "s",
          "sr": "w390"
        }
      ],
      "designWidth": 390
    }
  },
  "i18n": {
    "zh-CN": {
      "appName": "卡路里"
    },
    "ar-EG": {
      "appName": "السعرات الحرارية"
    },
    "ca-ES": {
      "appName": "Calories"
    },
    "cs": {
      "appName": "Kalorie"
    },
    "da-DK": {
      "appName": "Kalorier"
    },
    "de-DE": {
      "appName": "Kalorien"
    },
    "el": {
      "appName": "Θερμίδες"
    },
    "en-US": {
      "appName": "Calories"
    },
    "es-ES": {
      "appName": "Calorías"
    },
    "fi": {
      "appName": "Kalorit"
    },
    "fr-FR": {
      "appName": "Calories"
    },
    "he": {
      "appName": "קלוריות"
    },
    "hi": {
      "appName": "कैलोरी"
    },
    "hu-HU": {
      "appName": "Kalória"
    },
    "id-ID": {
      "appName": "Kalori"
    },
    "it-IT": {
      "appName": "Calorie"
    },
    "ja-JP": {
      "appName": "カロリー"
    },
    "ko-KR": {
      "appName": "칼로리"
    },
    "mr": {
      "appName": "कॅलरीज"
    },
    "nb-NO": {
      "appName": "Kalorier"
    },
    "nl": {
      "appName": "Calorieën"
    },
    "pl-PL": {
      "appName": "Kalorie"
    },
    "pt": {
      "appName": "Calorias"
    },
    "pt-BR": {
      "appName": "Calorias"
    },
    "ro": {
      "appName": "Calorii"
    },
    "ru-RU": {
      "appName": "Калории"
    },
    "sk": {
      "appName": "Kalórie"
    },
    "sr": {
      "appName": "Калорије"
    },
    "sv-SE": {
      "appName": "Kalorier"
    },
    "th-TH": {
      "appName": "แคลอรี"
    },
    "tr-TR": {
      "appName": "Kalori"
    },
    "uk": {
      "appName": "Калорії"
    },
    "vi": {
      "appName": "Calo"
    },
    "zh-TW": {
      "appName": "卡路里"
    }
  },
  "defaultLanguage": "en-US"
}
```

---

## The configuration of watchface

_Source: `docs/watchface/app-json.md`_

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

---

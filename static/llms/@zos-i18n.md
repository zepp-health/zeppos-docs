> **[Context]** Runtime: Device (`@zos/i18n`) | App Kind: Mini Program / Watchface | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: Import from `@zos/i18n`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/i18n

I18n

## getText

### Import

```js
import { getText } from '@zos/i18n'
```

### Typings

- Description: Get the corresponding string from the internationalization resource file (.po) based on the internationalization key
- Signature: `function getText(key: getText.Key): getText.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the corresponding string from the internationalization resource file (.po) based on the internationalization key.

## Type

```ts
function getText(key: Key): Result
```

## Parameters

### Key

| Type                | Description              |
| ------------------- | ------------------------ |
| `string` | Internationalization key |

### Result

| Type                | Description                                           |
| ------------------- | ----------------------------------------------------- |
| `string` | The string corresponding to the internationalized key |

## Example

```js
import { getText } from '@zos/i18n'

getText('name')
```

---

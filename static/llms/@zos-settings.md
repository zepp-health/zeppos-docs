> **[Context]** Runtime: Device (`@zos/settings`) | App Kind: Mini Program / Watchface | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: Import from `@zos/settings`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/settings

System Settings

## Constants

| Constant | Description | API_LEVEL |
|----------|-------------|-----------|
| `DATE_FORMAT_YMD` | year-month-day | — |
| `DATE_FORMAT_DMY` | day-month-year | — |
| `DATE_FORMAT_MDY` | month-day-year | — |
| `TIME_FORMAT_12` | 12-hour format | 2.1 |
| `TIME_FORMAT_24` | 24-hour format | 2.1 |
| `DISTANCE_UNIT_METRIC` | metric system | — |
| `DISTANCE_UNIT_IMPERIAL` | imperial system | — |
| `WEIGHT_UNIT_KILOGRAM` | Kilogram | — |
| `WEIGHT_UNIT_JIN` | Jin | — |
| `WEIGHT_UNIT_POUND` | Pound | — |
| `WEIGHT_UNIT_STONE` | Stone | — |
| `TEMPERATURE_UNIT_CENTIGRADE` | Celsius temperature | — |
| `TEMPERATURE_UNIT_FAHRENHEIT` | Fahrenheit temperature | — |
| `FONT_SIZE_LEVEL_TINY` | Tiny font size level | 4.1 |
| `FONT_SIZE_LEVEL_SMALL` | Small font size level | 4.1 |
| `FONT_SIZE_LEVEL_MEDIUM` | Medium font size level | 4.1 |
| `FONT_SIZE_LEVEL_LARGE` | Large font size level | 4.1 |
| `FONT_SIZE_LEVEL_XLARGE` | Extra-large font size level | 4.1 |
| `FONT_SIZE_LEVEL_XXLARGE` | Double extra-large font size level | 4.1 |

## getDateFormat

### Import

```js
import { getDateFormat, DATE_FORMAT_YMD } from '@zos/settings'
```

### Typings

- Description: Get the current system date format
- Constants: `dateFormat`
- Signature: `function getDateFormat(): getDateFormat.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the current system date format.

## Type

```ts
function getDateFormat(): Result
```

## Parameters

### Result

| Type                | Description                                |
| ------------------- | ------------------------------------------ |
| `number` | Date format; see the date format constants |

## Constants

### Date format constants

| Constant          | Description    | API_LEVEL |
| ----------------- | -------------- | --------- |
| `DATE_FORMAT_YMD` | year-month-day | 2.0       |
| `DATE_FORMAT_DMY` | day-month-year | 2.0       |
| `DATE_FORMAT_MDY` | month-day-year | 2.0       |

## Example

```js
import { getDateFormat, DATE_FORMAT_YMD } from '@zos/settings'

const currentDateFormat = getDateFormat()

if (currentDateFormat === DATE_FORMAT_YMD) {
  console.log('date format is YYYY-MM-DD')
}
```

---

## getDistanceUnit

### Import

```js
import { getDistanceUnit, DISTANCE_UNIT_METRIC } from '@zos/settings'
```

### Typings

- Description: Returns whether the current distance unit is metric or imperial. This method is to get the units set by the user, not to represent the units of the data, the data units refer to the interface description of the corresponding data
- Constants: `distanceUnit`
- Signature: `function getDistanceUnit(): getDistanceUnit.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Returns whether the current distance unit is metric or imperial. This method is to get the units set by the user, not to represent the units of the data, the data units refer to the interface description of the corresponding data.

## Type

```ts
function getDistanceUnit(): Result
```

## Parameters

### Result

| Type                | Description                                    |
| ------------------- | ---------------------------------------------- |
| `number` | Distance unit; see the distance unit constants |

## Constants

### Distance unit constants

| Constant                 | Description     | API_LEVEL |
| ------------------------ | --------------- | --------- |
| `DISTANCE_UNIT_METRIC`   | metric system   | 2.0       |
| `DISTANCE_UNIT_IMPERIAL` | imperial system | 2.0       |

## Example

```js
import { getDistanceUnit, DISTANCE_UNIT_METRIC } from '@zos/settings'

const distanceUnit = getDistanceUnit()

if (distanceUnit === DISTANCE_UNIT_METRIC) {
  console.log('metric')
}
```

---

## getFontSizeInfo

### Import

```js
import { getFontSizeInfo, FONT_SIZE_LEVEL_MEDIUM } from '@zos/settings'
```

### Typings

- Description: Get the current system font size and display scaling information
- API_LEVEL: 4.1
- Constants: `fontSizeLevel`
- Signature: `function getFontSizeInfo(): getFontSizeInfo.Result`

> Start from API_LEVEL `4.1` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the current system font size and display scaling information.

## Type

```ts
function getFontSizeInfo(): Result
```

## Parameters

### Result

| Property     | Type                | Description                                                       | API_LEVEL |
| ------------ | ------------------- | ----------------------------------------------------------------- | --------- |
| curSizeLevel | `number` | Current system font size level; see the font size level constants | 4.1       |
| DPIFactor    | `number` | DPI scale factor used to convert `dp` values to screen pixels     | 4.1       |
| PiScaler     | `number` | Scale factor for font and pixel sizing                            | 4.1       |

## Constants

### Font size level constants

| Constant                  | Description                        | API_LEVEL |
| ------------------------- | ---------------------------------- | --------- |
| `FONT_SIZE_LEVEL_TINY`    | Tiny font size level               | 4.1       |
| `FONT_SIZE_LEVEL_SMALL`   | Small font size level              | 4.1       |
| `FONT_SIZE_LEVEL_MEDIUM`  | Medium font size level             | 4.1       |
| `FONT_SIZE_LEVEL_LARGE`   | Large font size level              | 4.1       |
| `FONT_SIZE_LEVEL_XLARGE`  | Extra-large font size level        | 4.1       |
| `FONT_SIZE_LEVEL_XXLARGE` | Double extra-large font size level | 4.1       |

## Example

```js
import { getFontSizeInfo, FONT_SIZE_LEVEL_MEDIUM } from '@zos/settings'

const fontSizeInfo = getFontSizeInfo()
if (fontSizeInfo.curSizeLevel === FONT_SIZE_LEVEL_MEDIUM) {
  console.log(fontSizeInfo.DPIFactor, fontSizeInfo.PiScaler)
}
```

---

## getLanguage

### Import

```js
import { getLanguage } from '@zos/settings'
```

### Typings

- Description: Get the current system language setting
- Signature: `function getLanguage(): getLanguage.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the current system language setting.

## Type

```ts
function getLanguage(): Result
```

## Parameters

### Result

| Type                | Description                                          |
| ------------------- | ---------------------------------------------------- |
| `number` | Please see the Multilingual Mapping for more details |

## Example

```js
import { getLanguage } from '@zos/settings'

const languageCode = getLanguage()
console.log(languageCode)
```

---

## getSleepTarget

### Import

```js
import { getSleepTarget } from '@zos/settings'
```

### Typings

- Description: Get the sleep target set by the user
- Signature: `function getSleepTarget(): getSleepTarget.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the sleep target set by the user.

## Type

```ts
function getSleepTarget(): Result
```

## Parameters

### Result

| Type                | Description                                       |
| ------------------- | ------------------------------------------------- |
| `number` | User-set sleep target, default is `0`, in minutes |

## Example

```js
import { getSleepTarget } from '@zos/settings'

const sleepTarget = getSleepTarget()
console.log(sleepTarget)
```

---

## getSystemInfo

### Import

```js
import { getSystemInfo } from '@zos/settings'
```

### Typings

- Description: Get system related information
- API_LEVEL: 2.1
- Signature: `function getSystemInfo(): getSystemInfo.Result`

> Start from API_LEVEL `2.1` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get system related information.

## Type

```ts
function getSystemInfo(): Result
```

## Parameters

### Result

| Property        | Type                | Description             | API_LEVEL |
| --------------- | ------------------- | ----------------------- | --------- |
| osVersion       | `string` | Zepp OS System Version  | 2.1       |
| firmwareVersion | `string` | Device firmware version | 2.1       |
| minAPI          | `string` | API_LEVEL version       | 2.1       |

## Example

```js
import { getSystemInfo } from '@zos/settings'

const { minAPI } = getSystemInfo()
console.log(minAPI)
```

---

## getSystemMode

### Import

```js
import { getSystemMode } from '@zos/settings'
```

### Typings

- Description: Get the system mode setting information
- API_LEVEL: 3.0
- Signature: `function getSystemMode(): getSystemMode.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the system mode setting information.

## Type

```ts
function getSystemMode(): Result
```

## Parameters

### Result

| Property         | Type                 | Description                                                                                                                                                                                                                                        | API_LEVEL |
| ---------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| DND              | `boolean` | State of Do Not Disturb Mode                                                                                                                                                                                                                       | 3.0       |
| sleep            | `boolean` | State of Sleep Mode                                                                                                                                                                                                                                | 3.0       |
| theater          | `boolean` | State of Theater Mode                                                                                                                                                                                                                              | 3.0       |
| systemLock       | `boolean` | State of Screen Lock Mode                                                                                                                                                                                                                          | 3.0       |
| lowTemperature   | `boolean` | State of Low Temperature Mode                                                                                                                                                                                                                      | 3.0       |
| powerSaving      | `boolean` | State of Power Saving Mode                                                                                                                                                                                                                         | 3.0       |
| ultraPowerSaving | `boolean` | State of Clock Mode                                                                                                                                                                                                                                | 3.0       |
| button           | `boolean` | State of System Button Mode. When enabled on supported two-key/three-key crown devices, rotating the crown emits `KEY_UP`/`KEY_DOWN` key events instead of `onDigitalCrown`, and `KEY_HOME`/`KEY_SHORTCUT` are remapped to `KEY_SELECT`/`KEY_BACK` | 3.0       |
| accessibleSwitch | `boolean` | State of Accessible                                                                                                                                                                                                                                | 3.0       |

## Example

```js
import { getSystemMode } from '@zos/settings'

const mode = getSystemMode()
console.log(mode)
```

---

## getTemperatureUnit

### Import

```js
import { getTemperatureUnit, TEMPERATURE_UNIT_CENTIGRADE } from '@zos/settings'
```

### Typings

- Description: Get the temperature units set by the user
- API_LEVEL: 2.1
- Constants: `temperatureUnit`
- Signature: `function getTemperatureUnit(): getTemperatureUnit.Result`

> Start from API_LEVEL `2.1` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the temperature units set by the user.

## Type

```ts
function getTemperatureUnit(): Result
```

## Parameters

### Result

| Type                | Description                                                   |
| ------------------- | ------------------------------------------------------------- |
| `number` | Temperature units, value reference temperature unit constants |

## Constants

### Temperature unit constants

| Constant                      | Description            | API_LEVEL |
| ----------------------------- | ---------------------- | --------- |
| `TEMPERATURE_UNIT_CENTIGRADE` | Celsius temperature    | 2.0       |
| `TEMPERATURE_UNIT_FAHRENHEIT` | Fahrenheit temperature | 2.0       |

## Example

```js
import { getTemperatureUnit, TEMPERATURE_UNIT_CENTIGRADE } from '@zos/settings'

const temperatureUnit = getTemperatureUnit()

if (temperatureUnit === TEMPERATURE_UNIT_CENTIGRADE) {
  console.log('centigrade')
}
```

---

## getTimeFormat

### Import

```js
import { getTimeFormat, TIME_FORMAT_24 } from '@zos/settings'
```

### Typings

- Description: Get the current system time format, 12-hour format or 24-hour format
- API_LEVEL: 2.1
- Constants: `hourFormat`
- Signature: `function getTimeFormat(): getTimeFormat.Result`

> Start from API_LEVEL `2.1` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the current system time format, 12-hour format or 24-hour format.

## Type

```ts
function getTimeFormat(): Result
```

## Parameters

### Result

| Type                | Description                                |
| ------------------- | ------------------------------------------ |
| `number` | Hour format; see the hour format constants |

## Constants

### Hour format constants

| Constant         | Description    | API_LEVEL |
| ---------------- | -------------- | --------- |
| `TIME_FORMAT_12` | 12-hour format | 2.1       |
| `TIME_FORMAT_24` | 24-hour format | 2.1       |

## Example

```js
import { getTimeFormat, TIME_FORMAT_24 } from '@zos/settings'

const timeFormat = getTimeFormat()

if (timeFormat === TIME_FORMAT_24) {
  console.log('time format is 24-hour format')
}
```

---

## getWearDirection

### Import

```js
import { getWearDirection } from '@zos/settings'
```

### Typings

- Description: Get the side where the watch button is located; for devices with a digital crown, this corresponds to the crown side
- API_LEVEL: 5.2
- Signature: `function getWearDirection(): getWearDirection.Result`

> Start from API_LEVEL `5.2` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the side where the watch button is located; for devices with a digital crown, this corresponds to the crown side.

## Type

```ts
function getWearDirection(): Result
```

## Parameters

### Result

| Type                          | Description                                                                                                                                                                                                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `number\|null` | Side where the watch button is located; for devices with a digital crown, this corresponds to the crown side. `0`: left side, `1`: right side; defaults to `1` when the setting has not been saved; returns `null` when the device does not support wearing direction settings |

## Example

```js
import { getWearDirection } from '@zos/settings'

const direction = getWearDirection()
if (direction === null) {
  console.log('wear direction setting unsupported')
} else if (direction === 0) {
  console.log('button/crown on the left side')
} else {
  console.log('button/crown on the right side')
}
```

---

## getWearWrist

### Import

```js
import { getWearWrist } from '@zos/settings'
```

### Typings

- Description: Get the current wearing wrist
- API_LEVEL: 5.2
- Signature: `function getWearWrist(): getWearWrist.Result`

> Start from API_LEVEL `5.2` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the current wearing wrist.

## Type

```ts
function getWearWrist(): Result
```

## Parameters

### Result

| Type                          | Description                                                                                                                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `number\|null` | Wearing wrist. `0`: left wrist, `1`: right wrist; defaults to `0` when the setting has not been saved; returns `null` when the device does not support wearing wrist settings |

## Example

```js
import { getWearWrist } from '@zos/settings'

const wrist = getWearWrist()
if (wrist === null) {
  console.log('wear wrist setting unsupported')
} else if (wrist === 1) {
  console.log('right wrist')
} else {
  console.log('left wrist')
}
```

---

## getWeightTarget

### Import

```js
import { getWeightTarget } from '@zos/settings'
```

### Typings

- Description: Get the weight target set by the user
- Signature: `function getWeightTarget(): getWeightTarget.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the weight target set by the user.

## Type

```ts
function getWeightTarget(): Result
```

## Parameters

### Result

| Type                | Description                            |
| ------------------- | -------------------------------------- |
| `number` | User-set weight target, default is `0` |

## Example

```js
import { getWeightTarget } from '@zos/settings'

const weightTarget = getWeightTarget()
console.log(weightTarget)
```

---

## getWeightUnit

### Import

```js
import { getWeightUnit, WEIGHT_UNIT_KILOGRAM } from '@zos/settings'
```

### Typings

- Description: Gets the weight unit set by the user
- Constants: `weightUnit`
- Signature: `function getWeightUnit(): getWeightUnit.Result`

> Start from API_LEVEL `2.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Gets the weight unit set by the user.

## Type

```ts
function getWeightUnit(): Result
```

## Parameters

### Result

| Type                | Description                                |
| ------------------- | ------------------------------------------ |
| `number` | Weight unit; see the weight unit constants |

## Constants

### Weight unit constants

| Constant               | Description | API_LEVEL |
| ---------------------- | ----------- | --------- |
| `WEIGHT_UNIT_KILOGRAM` | Kilogram    | 2.0       |
| `WEIGHT_UNIT_JIN`      | Jin         | 2.0       |
| `WEIGHT_UNIT_POUND`    | Pound       | 2.0       |
| `WEIGHT_UNIT_STONE`    | Stone       | 2.0       |

## Example

```js
import { getWeightUnit, WEIGHT_UNIT_KILOGRAM } from '@zos/settings'

const weightUnit = getWeightUnit()

if (weightUnit === WEIGHT_UNIT_KILOGRAM) {
  console.log('Kilogram')
}
```

---

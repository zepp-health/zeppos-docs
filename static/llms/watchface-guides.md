> **[Context]** Runtime: Watchface (Isolated Track) | App Kind: Watchface | Min API_LEVEL: 1.0 | Permission: None | Anti-Hallucination: Code watchfaces use `WatchFace()` with `hmUI`/`hmSensor`/`hmSetting` (do NOT import `@zos/*` Mini Program APIs); prefer Watchface Maker for visual design.

# Watchface Guides (Isolated Track)

## Quick Start

_Source: `docs/watchface/watchface-quick-start.mdx`_

The effect of running the Watchface.

[Image: watchface_preview]

Developers can experience more Watchfaces in the "Watchfaces" in the Zepp App.

> **ℹ️ Info**
>
> Before signing in to Watchface Maker or submitting a watchface, see [Become a Zepp OS Developer](https://docs.zepp.com/docs/guides/become-developer/). For visual layout, typography, and always-on display standards, see [Watchface Design Specifications](https://docs.zepp.com/docs/designs/customization/watchface/) and [Always-On Display (AOD) Design Specifications](https://docs.zepp.com/docs/designs/customization/screen-off-mode/).

## Choose a creation workflow

We provide two ways to build Watchfaces:

1. **Watchface Maker (recommended for designers and fast visual creation)**: create a watchface visually in your browser with no coding required.
2. **JS Code Watchface (Zeus CLI)**: write programmatic watchfaces with full control over layout, dynamic data updates, and AOD rendering.

### Track 1: Watchface Maker (no-code)

Create a Watchface online in your browser via [Watchface Maker](https://watchface.zepp.com/) (visual interactive interface).

[Image: effects]

> **ℹ️ Info**
>
> Watchface Maker requires no programming experience and supports visual layout, AOD configuration, and preview export. See [Watchface Maker - Instructions](https://docs.zepp.com/docs/guides/tools/watchface/).

### Track 2: JS Code Watchface (Zeus CLI)

> **API paradigm boundary**
>
> Across all device `API_LEVEL` generations, JS Code Watchfaces exclusively use the global `WatchFace({ ... })` constructor together with **`hmUI` / `hmSensor` watchface APIs**. Mini Program `API_LEVEL 2.0+` `@zos/*` module syntax does not apply to watchfaces—do **not** import `@zos/*` modules in watchface code.
>
> Any `API_LEVEL` version noted in watchface documentation (such as `API_LEVEL 2.0` or `5.2`) indicates only that the target device must support that `API_LEVEL` to use the watchface feature.
>
> Using an AI coding agent (such as Claude Code or Codex)? Install the official code-watchface skill via `npx skills add zepp-health/zeppos-skills --skill zeppos-watchface-code` ([GitHub](https://github.com/zepp-health/zeppos-skills)).

#### 1. Create and preview a project

Make sure [Environment Preparation](https://docs.zepp.com/docs/guides/quick-start/environment/) and `@zeppos/zeus-cli` are ready, then run:

```bash
zeus create my-watchface
# Select project type: WATCHFACE
cd my-watchface
zeus dev      # Preview in the Simulator
zeus preview  # Preview on a real watch
```

Typical directory layout:

```text
my-watchface/
├── app.json
├── assets/
└── watchface/
    └── index.js
```

For watchface-specific `app.json` options (`module.watchface`, `editable`, `lockscreen`, `photoscreen`, `preview`, and `i18n`), see [The configuration of watchface](https://docs.zepp.com/docs/watchface/app-json/).

#### 2. Minimal runnable `watchface/index.js`

This example demonstrates:

- The `WatchFace({ onInit, build, onDestroy })` lifecycle.
- Three-state `show_level` layering (`ONLY_NORMAL`, `ONLY_AOD`, `ONLY_EDIT`).
- Low-power minute updates via `hmSensor.id.TIME` (`MINUTEEND`) instead of high-frequency `timer.createTimer` polling.
- Visibility hooks via `hmUI.widget.WIDGET_DELEGATE` (`resume_call` / `pause_call`).

```js
WatchFace({
  onInit() {
    this.timeSensor = null
    this.onMinuteChange = null
    this.timeWidget = null
    this.aodWidget = null
  },

  build() {
    this.initView()
    this.initDelegate()
    this.initTimeUpdates()
  },

  initView() {
    const commonStyle = {
      x: 80,
      y: 200,
      w: 320,
      h: 80,
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V
    }

    // Normal bright-screen view
    this.timeWidget = hmUI.createWidget(hmUI.widget.TEXT, {
      ...commonStyle,
      text: '10:09',
      text_size: 64,
      color: 0xffffff,
      show_level: hmUI.show_level.ONLY_NORMAL
    })

    // Always-On Display (AOD) view: black background, minimal white pixels
    this.aodWidget = hmUI.createWidget(hmUI.widget.TEXT, {
      ...commonStyle,
      text: '10:09',
      text_size: 64,
      color: 0xcccccc,
      show_level: hmUI.show_level.ONLY_AOD
    })

    // Edit-mode overlay indicator
    hmUI.createWidget(hmUI.widget.TEXT, {
      x: 120,
      y: 320,
      w: 240,
      h: 40,
      text: 'Editable',
      text_size: 24,
      color: 0x00e676,
      align_h: hmUI.align.CENTER_H,
      show_level: hmUI.show_level.ONLY_EDIT
    })
  },

  initDelegate() {
    hmUI.createWidget(hmUI.widget.WIDGET_DELEGATE, {
      resume_call: () => {
        this.updateTime()
      },
      pause_call: () => {}
    })
  },

  initTimeUpdates() {
    this.timeSensor = hmSensor.createSensor(hmSensor.id.TIME)
    this.onMinuteChange = () => {
      this.updateTime()
    }
    this.updateTime()
    this.timeSensor.addEventListener(this.timeSensor.event.MINUTEEND, this.onMinuteChange)
  },

  updateTime() {
    if (!this.timeSensor) return
    const hh = String(this.timeSensor.hour).padStart(2, '0')
    const mm = String(this.timeSensor.minute).padStart(2, '0')
    const label = `${hh}:${mm}`
    if (this.timeWidget) {
      this.timeWidget.setProperty(hmUI.prop.TEXT, label)
    }
    if (this.aodWidget) {
      this.aodWidget.setProperty(hmUI.prop.TEXT, label)
    }
  },

  onDestroy() {
    if (this.timeSensor && this.onMinuteChange) {
      this.timeSensor.removeEventListener(this.timeSensor.event.MINUTEEND, this.onMinuteChange)
    }
  }
})
```

For full watchface widget and sensor references, browse **Watchface API** in the sidebar. For visual asset rules, AOD pixel budgets, and preview dimensions, see [Watchface Specification](https://docs.zepp.com/docs/watchface/specification/).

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

## Watchface Specification

_Source: `docs/watchface/specification.md`_

Watchface is the core experience element of smart wearable devices and the most commonly used function of users. The Watchface not only has the time display ability of traditional watches, but also has the function of displaying different kinds of data. The design of the Watchface needs to meet the individual needs of users and match different scenes.

[Image: Watchface example]

## Compose
### Time
Hour, minute and second
- Numbers, pointers.
- The display order of the hands is the second hand at the top, the minute hand at the middle layer and the hour hand at the bottom layer.

[Image: Hour, minute and second]

Morning and Afternoon
- Words

Week
- Picture, pointer, progress.

[Image: Week]

Day, Month, Year
- Picture, pointer, progress.
- For example, the Watchface displays the year, the year/month/day must be displayed together, and the display does not support separate display of the year.

[Image: date]

Lunar
- Text
- Can be configured separately festival/solar coordinates

### Sports
Step number
- Icons, pictures, numbers, pointers, progress.
- Step number display: the maximum 5 digits are "00000".
- Target step number display: the maximum number of 5 digits is "00000".

[Image: sports]

Distance
- Icons, numbers.
- Distance display: the maximum 4 digits are "0.00" and "00.0".

[Image: distance]

Calorie
- Icons, pictures, numbers, pointers, progress.
- Calorie number display: the maximum 4 digits are "0000".

[Image: calorie]

Stand
- Icons, pictures, numbers, pointers, progress.
- Current standing display: Maximum 2 digits "00".
- Standing target display: 12 hours (fixed)

### Health
Heart rate
- It consists of icons, pictures, numbers, pointers and progress.
- Number display of heart rate: the maximum 3 digits are "000".

[Image: heart rate]

PAI
- Icons, pictures, numbers, pointers, progress.
- PAI digital display (maximum 3 digits "000").

[Image: PAI]

### Weather
Temperature
- Icons, pictures, numbers, pointers, progress.
- Real-time temperature display: maximum 5 digits "-000°".
- Minimum temperature display: maximum 5 digits "-000°".
- Maximum temperature display: maximum 5 digits "-000°".

[Image: temperature]

Ultraviolet ray
- Icons, pictures, numbers, pointers, progress.
- Ultraviolet digital display: maximum 2 digits "00".

[Image: ultraviolet ray]

Humidity
- Icons, pictures, numbers, pointers, progress.
- Digital display of humidity: maximum 4 digits "000%".

[Image: humidity]

Air quality
- Icons, pictures, numbers, pointers, progress.
- Air quality digital display: the maximum 3 digits are "000".
- Air quality cannot be displayed in non-Chinese areas. Replace with humidity.

[Image: air quality]

Sunrise and sunset
- Icons, pictures, numbers, pointers, progress.
- Current time display: maximum 5 digits "00:00".
- Sunrise time display: maximum 5 digits "00:00".
- Sunset time display: maximum 5 digits "00:00"

[Image: sunrise and sunset]

Moon phase
- Picture
- 7/13/30 pictures of moon phases

Air pressure
- Icons, pictures, numbers, pointers, progress.
- Air pressure display: maximum 5 digits "00000".

### System
Battery
- Icons, pictures, numbers, pointers, progress.
- Number display: the maximum 4 digits are "100%".

[Image: battery]

System state
- Icon.
- Do not disturb, Bluetooth, lock screen, alarm clock (switch state must be designed).

[Image: system state]

## Safe area
Leave a safe distance of 2px at the edge. And the display areas of status points and offline voice are reserved at the top and bottom, and no important information is placed.

[Image: safe area]

## Always-on display (AOD)

[Image: Always-on display (AOD) overview]

> ① Watch face A  ② Watch face A in AOD mode  ③ Watch face B  ④ Watch face B in AOD mode

Always-on display (AOD) keeps essential information such as the time visible in low-power mode so users can check it without raising their wrist. These guidelines apply to devices that support AOD.

Always-on display styles fall into two categories: **follow current watch face** and **user-selected style**. Design the matching AOD style separately. See also [Always-on display (AOD) design guidelines](https://docs.zepp.com/docs/designs/customization/screen-off-mode/).

### Design principles

- **Hands and digits**: Avoid displaying a second hand or digital seconds.
- **Hour markers**: Keep basic time markers where helpful for legibility.
- **Asset consistency**: Keep hand and numeral asset dimensions identical to those of the active watch face.
- **Transition stability**: Minimize element position shifts between AOD and normal modes to prevent visual jumping.
- **Additional data**: Beyond the time, include extra data as needed (such as steps, date, weather, battery level, or heart rate).

### Digital watch faces

[Image: Digital watch face AOD examples]

> ① Watch face  ② AOD example A  ③ AOD example B

- **Time digits**:
  - Use an outlined style with pure white (`#FFFFFF`) strokes.
  - Seconds: Remove the seconds digits.
- **Background**: Remove gradient fills and large background images, and set the background to pure black (`#000000`).
- **Color rules**: Limit the number of colors and make sure at least one RGB channel is `>= 128` (for example, `R:0, G:0, B:128`). If you use gray, keep all RGB channel values `> 153` (for example, `R:160, G:160, B:160`).
- **Large-area elements**: When any RGB channel exceeds `182` (for example, `R:120, G:120, B:200`), convert large filled shapes into outlines with a stroke width of `6 px` or less. Elements whose RGB values are all below `182` do not require outlining.

[Image: Digital watch face color and large-area element examples]

> ① Incorrect: all RGB values are below 128  ② Correct  ③ Incorrect: large-area element has an RGB channel above 182  ④ Correct

### Analog watch faces

[Image: Analog watch face AOD examples]

> ① Watch face  ② AOD example A  ③ AOD example B

- **Hands**:
  - Use pure white (`#FFFFFF`) so the hands remain clearly legible.
  - Remove the second hand.
  - Hand styling: Retain structural highlights and shadows on the hands.
  - Outer edge: Add a `1–2 px` black outline around the hands to separate overlapping hands and distinguish hands from the data layer.
- **Background**: Remove gradient fills and large background images, and set the background to pure black (`#000000`).
- **Markers**: Keep dial markers inside the safe area.
- **Color rules**: Limit the number of colors and make sure at least one RGB channel is `>= 128` (for example, `R:0, G:0, B:128`). If you use gray, keep all RGB channel values `> 153` (for example, `R:160, G:160, B:160`).
- **Large-area elements**: When any RGB channel exceeds `182` (for example, `R:120, G:120, B:200`), convert large filled shapes into outlines with a stroke width of `6 px` or less. Elements whose RGB values are all below `182` do not require outlining.

[Image: Analog watch face color and large-area element examples]

> ① Incorrect: all RGB values are below 128  ② Correct  ③ Incorrect: large-area element has an RGB channel above 182  ④ Correct

## Default data
Preview Watchface chart and default data when making Watchface should be input according to the following specifications

**time**
- Number/pointer time: 10:09:36
10:09:36 (the angle of the second hand can be chosen by yourself, avoiding the main elements and avoiding occlusion)
Hour: 304 degrees (the hour hand follows the minute change, not the second hand)
Minute: 54 degrees (minute hand does not follow the second change)
Seconds: 216 degrees (as long as the second hand does not make a full turn, the angle can be adjusted at will, and the minute hand does not need to be changed)
- Date: 02/08

**Health**
- Calories: 280 kcal
- Heart rate: 86 beats/min, 86 bpm
- Steps: 8670 steps
- Distance: 5.30

**Weather**
- Weather: 22°C / -108°F (unit supports switching between Fahrenheit and Celsius)
- Humidity: 42%
- AQI (Air Quality Index): 26
- UVI (ultraviolet): 4
- Sunrise: 06:30 and sunset: 06:30

**System**
- Battery: 75%

## Week and month abbreviation specification

| Type | Title case | All caps | Title case with period (.) | Abbreviation 1 | Abbreviation 2 |
|:--|:--|:--|:--|:--|:--|
|week|1. Monday   2. Tuesday  3. Wednesday 4. Thursday 5. Friday 6. Saturday 7. Sunday|1. MONDAY 2. TUESDAY 3. WEDNESDAY 4. THURSDAY 5. FRIDAY 6. SATURDAY 7. SUNDAY|1. Mon. 2. Tue./Tues. 3. Wed. 4. Thu./Thur./Thurs. 5. Fri. 6. Sat. 7. Sun.|1. MON 2. TUE/TUES 3. WED 4. THU/THUR/THURS 5. FRI 6. SAT 7. SUN|1. Mo. 2. Tu. 3. We. 4. Th. 5. Fr. 6. Sa. 7. Su.|
|month|1. January 2. February 3. March 4. April 5. May 6. June 7. July 8. August 9. September 10. October 11. November 12. December|1. JANUARY 2. FEBRUARY 3. MARCH 4. APRIL 5. MAY 6. JUNE 7. JULY 8. AUGUST 9. SEPTEMBER 10. OCTOBER 11. NOVEMBER 12. DECEMBER|1. Jan. 2. Feb. 3. Mar. 4. Apr. 5. May 6. Jun. 7. Jul. 8. Aug. 9. Sep./Sept. 10. Oct. 11. Nov. 12. Dec.|1. JAN 2. FEB 3. MAR 4. APR 5. MAY 6. JUN 7. JUL 8. AUG 9. SEP/SEPT 10. OCT 11. NOV 12. DEC|None|

## Naming rule
Continuous elements must end with 0~9 to ensure correct reading and writing.

### Basic data
| Type | Name | Description |
|:--|:--|:--|
|time|time_# ("#" sequence 0~9)|When the digit font style for hour/minute/second is the same, name them uniformly.|
|   |hour_#, minute_#, second_#|When hour/minute/second digit font styles differ, name them separately.|
|pointer|hour, minute, second|When hour/minute/second are hands, name them separately.|
|number|font_#_(0~9)|e.g. "font_power_1"|
|empty data " - - "|#_invalid|e.g. "heart_invalid"|
|separator " / "|slash|Commonly used for date and temperature separators, e.g. "12/04"|
|separator " - "|negative|Commonly used for date separators and negative temperatures, e.g. "12-04"|
|separator " : "|colon|Commonly used as a time separator, e.g. "10:09"|
|separator " . "|dot|Commonly used as a duration/decimal separator, e.g. "1:30.27"|
|separator " % "|percent|Commonly used for battery percentage, e.g. "100%"|
|morning|am_#||
|afternoon|pm_#||
|month|month_#_(jan~dec)||
|year|year_#||
|background|bg||
|linear progress|#_line||
|circular progress|#_circle||
|custom progress|#_stage_(0~10)||
|application preview picture|preview_#|"#" language classification: Simplified Chinese (sc), Traditional Chinese (tc), English (en)|
|watch preview|preview_#|"#" language classification: Simplified Chinese (sc), Traditional Chinese (tc), English (en)|

### Type data
| Type | Name | Description | Custom progress | Maximum digits |
|:--|:--|:--|:--|:--|
|heart rate|heart||6 segments|3 digits (000)|
|calorie|calorie||10 segments|4 digits (0000)|
|pai|pai||10 segments|3 digits (000)|
|step|step||10 segments|5 digits (00000)|
|distance|distance|||5 digits (00000)|
|weather|Cloudy: 0 Shower: 1 Snow shower: 2 Sunny: 3 Overcast: 4 Light rain: 5 Light snow: 6 Moderate rain: 7 Moderate snow: 8 Heavy snow: 9 Heavy rain: 10 Sandstorm: 11 Sleet: 12 Fog: 13 Haze: 14 Thundershower: 15 Snowstorm: 16 Dust: 17 Extraordinary rainstorm: 18 Rain with hail: 19 Thundershowers with hail: 20 Heavy rainstorm: 21 Sand blowing: 22 Strong sandstorm: 23 Rainstorm: 24 Unknown weather: 25 Cloudy at night: 26 Shower at night: 27 Clear night: 28|The image must correspond to the number.|||
|temperature|temperature||10 segments|3 digits (000)|
|humidity|humidity||10 segments|3 digits (000)|
|ultraviolet ray|uvi||10 segments|2 digits (00)|
|air quality|aqi||6 segments|3 digits (000)|
|sunrise|sunrise||||
|sunset|sunset||||
|battery|power||10 segments|3 digits (000)|
|Bluetooth|connect/disconnect||||
|lock Screen|lock / unlock||||
|alarm clock|clock / unclock||||
|dnd|DNDoff / DNDopen||||

## Image slicing specification
### Element
- Keep the image cutout dimensions consistent for elements of the same type, with at least a 2px safe margin.
- Pointer: The width of a hand cutout must be odd and the height is unlimited. The red color block marks the hand's rotation center point.

[Image: pointer]

### Preview image
Each watchface must provide a preview image.

|Device resolution|Thumbnail size|
|:--|:--|
|480\*480|324\*324|
|466\*466|314\*314|
|454\*454|306\*306|
|416\*416|280\*280|
|432\*514|294\*350|
|390\*450|266\*307|
|402\*476|273\*316|
|320\*380|200\*238|
|302\*320|202\*214|
|306\*354|210\*242|

---

## Watchface Design Resources

_Source: `docs/watchface/design-resources.md`_

## Watchface resource packages
The following source files are sample resource packages (including directory structure and sliced image assets) for creating a watchface.

[DataTechnology.zip](https://upload-cdn.zepp.com/20220221/DataTechnology.zip)
[Elegant&Versatile.zip](https://upload-cdn.zepp.com/20220221/Elegant&Versatile.zip)
## Always-On Display (AOD) resources
The following guidance helps watchface designers review Always-On Display (AOD) layout and implementation details.
You can also refer directly to the [Always-On Display design specification](https://docs.zepp.com/docs/designs/customization/screen-off-mode/).

## Watchface icons
The following source file contains reference icons for watchface data fields. You can extract vector icons using Adobe Illustrator or Sketch.

<!-- [AvailableIcons.sketch](https://upload-cdn.zepp.com/20220221/AvailableIcons.sketch) -->
[AvailableIcons.pdf](https://upload-cdn.zepp.com/20220330/9a68d37032809935afb34f3bea14e212.pdf)

---

## Overview

_Source: `docs/guides/tools/watchface/index.md`_

[Watchface Maker](https://watchface.zepp.com) is a Watchface design tool developed by Zepp Health. With this tool, users can design Watchfaces for multiple series of smartwatches.

As the tool function iterates, the Watchface design of more watch products is also supported. The Watchface Maker provides a simple and intuitive way to make the Watchface, and after the design is complete, it can be installed into the watch device by [install through scanning QR code](https://docs.zepp.com/docs/guides/tools/watchface/guides/scanCode/) for real device preview.

[Image: effects]

## Watchface design

- [Watchface design specification](https://docs.zepp.com/docs/designs/customization/watchface/)
- [Watchface Design Resources](https://docs.zepp.com/docs/watchface/design-resources/)

---

## Background

_Source: `docs/guides/tools/watchface/guides/background.md`_

## Add background

Create a new Watchface (or edit an existing Watchface), add the "Background - Background" module from the top toolbar of the Watchface maker, and select "Background" in the left menu

[Image: addBackground]

Select from the "Background Type" drop-down box on the right menu

|                                 Watch face    Type                                    | Background Type  |
|  --------------------------------------------------------------------------  | --------- |
| ZeppOS                                                      |   [Image: backgroundZeppOStype]   |
| Non-ZeppOS                                                 |   [Image: backgroundNoZeppOStype]    |

### Image background

#### Material

Background image less than or equal to the size of the Watchface

#### Operation

Upload the image in the right menu

[Image: backgroundImgType]

#### Preview and use

See [Install through scanning QR code](https://docs.zepp.com/docs/guides/tools/watchface/guides/scanCode/)

### Solid background
#### Material

None

#### Operation

Modify "Color Value" in the right menu

[Image: backgroundChoosePureColor]

#### Preview and use

See [Install through scanning QR code](https://docs.zepp.com/docs/guides/tools/watchface/guides/scanCode/)

### Editable background

> Only ZeppOS Watchface support editable background

#### Material

Prepare relevant materials according to the prompts on the right menu

1. Prepare the corresponding number of background images and their corresponding preview images. There may be placeholder images of some controls in the background image, so a relatively pure preview image can be provided for selection. Of course, you can also use the background image directly as a preview image

2. Prepare an image that highlights the background image when selecting the background

3. Prepare an image that highlights the selection information when selecting the background

[Image: backgroundChooseTypeEdit]

#### Operation

1. Select "Number of background pictures" in the right menu

2. Upload the corresponding material

[Image: backgroundEditDone]

#### Preview

1. After all options are set and the material is uploaded, you can switch the Watchface background through the preview option at the bottom

[Image: backgroundChangePreview]

2. See [Install through scanning QR code](https://docs.zepp.com/docs/guides/tools/watchface/guides/scanCode/)

#### Use

1. Install the Watchface with editable background controls on your device via the developer mode of the Zepp APP

2. Long press the Watchface and click the edit button below to enter the edit mode

3. Tap the screen to switch the Watchface background

4. Press the side button of the watch to apply the current Watchface background

[Image: backgroundChooseWatchFace]

[Image: backgroundChangeBg]

## Add scale

Create a new Watchface (or edit an existing Watchface), add the "Background - Scale" module from the top toolbar of the Watchface maker, and select "Scale" in the left menu

[Image: backgroundAddScale]

### Material

Image of scales less than or equal to the size of the Watchface

### Operation

Upload the image in the right menu

[Image: backgroundScaleImg]

### Preview and use

See [Install through scanning QR code](https://docs.zepp.com/docs/guides/tools/watchface/guides/scanCode/)

## Note

1. The background should be placed at the bottom of the Watchface (you can drag and drop to change the hierarchy order)

[Image: bgBottom]

---

## Create a Watchface

_Source: `docs/guides/tools/watchface/guides/create.md`_

# Create a Watchface

Here's a simple Watchface, "Art Ideas-Hi", with the following effects:

## Preparations

1. A computer with an internet browser ([Google Chrome](https://www.google.com/chrome))
2. Prepare your sliced design assets (see [Watchface Design Resources](https://docs.zepp.com/docs/watchface/design-resources/) or templates in [Watchface Maker](https://watchface.zepp.com/))
3. Go to [Watchface Maker](https://watchface.zepp.com/) and complete developer registration
4. Sign in

## Start

### 1. Create a new Watchface

1. Visit [https://watchface.zepp.com/](https://watchface.zepp.com/)
2. Click the **New** button in the top navigation bar to open the creation page
3. Enter the watchface name, select the watchface type, resolution ([Device Resolution Information](https://docs.zepp.com/docs/reference/related-resources/device-list/)), and supported languages, and upload preview images for each supported language
4. Click **Create**. You will be taken to the watchface editor page.

[Image: create.png]

### 2.Add a background picture

1. Click "Background" to select "Background" in the pop-up drop-down menu
2. Tap the "Background" module that was just added to the left side of the screen
3. Upload the background picture in the configuration panel on the right

[Image: addBg.png]

### 3. Add heart rate

1. Select **Workout & Health** -> **Heart Rate** to add the Heart Rate module
2. Configure the no-data placeholder image (shown when no data is available) and 10 digit images (`0`–`9`) in the right configuration panel
3. Preview the digits in the center canvas, set position to `(110, 80)`, and align horizontally to center

[Image: addHr.png]

### 4. Add pointer time

1. Click **Time** and select **Pointer Time** from the drop-down menu
2. Click **Pointer Time** -> **Hour Hand** in the left panel, then upload the hour hand image (e.g., `pointer/hour.png` from your asset pack) in the right configuration panel
3. Enter the following coordinate information in the configuration panel on the right:

- Center of Watchface rotation - The center point of the entire Watchface, the current Watchface resolution is 454 x 454, so the center coordinate of the Watchface rotation is (227, 227)
- Pointer rotation center - the coordinates of the rotation point on the pointer picture, reference to the figure below can be seen that the pointer rotation center coordinates of the current pointer are (25, 227)

<p>

</p>

Similarly, we configure the minute hand and the second hand in turn, so that we can adjust the preview value of the minute and second hand when adjusting the panel on the right, with the following effect:

[Image: addPointer.png]

### 5. Save the Watchface

Click the "Save" button on the page to save the current Watchface configuration

---

## Date

_Source: `docs/guides/tools/watchface/guides/date.md`_

## **Add "Date"**

Create a new Watchface(or edit an existing Watchface), select "Date - Date" in the component bar above, then select "Date" in the left action bar.

[Image: DateAddMonth.png]

### Add "Month"

- In the Action Panel located at your right-hand-side window, select "Independent" in the section titled "Primary-secondary Relationship".
- Upload the image to the section "No data".

[Image: DateAddMonth.png]

- Select "Number" in the "Display Method" section.
- In the "Digital Slice" section, select "Use New Slice".
- Upload the desired digital slice image, and then set the coordinates to (316, 232).

[Image: DateAddNumber.png]

- Upload the data type image.
- Set the coordinates to (344, 232).
- After the operation, you should be able to preview the monthly data.

[Image: DateMonthPreview.png]

### Add "Day"

Following the previous similar setup, let's also add the "Day" feature into the watchface.

- Upload the image to the "No data" section.
- In the "Digital Slice" section, select "Use Uploaded Slice."

[Image: DayAddNumber.png]

- Set the coordinates to (348, 232).
- Other parameters can default.
- This way, the "date" is made.

[Image: DayPreview.png]

- "Year" setting is similar to "Day", which is not displayed here.

### Other Settings

- Set "Alignment" to "Left Align"、 "Align Center" or "Right Align".
- Spacing (between number and number、number and unit), here is 0.
- Configure the "Format" (Whether to use zero padded numbers), here use zero padded numbers.
- Can add "Unit Image", here is empty.

[Image: DateOther.png]

- Can add "Follow", after following, "Digital Slice"、"Alignment"、"Spacing" cannot be edited and follow the previous component.

[Image: DateFollow.png]

- Can change "Display Method" to "Image", except the following settings: "Alignment"、"Spacing"、"Format" can not be edit, other settings are similar to "Display Method" - "Number".

[Image: DateMethod.png]

## **Add "Week"**

let us set up the "Week".

- Select "Date - Week" in the component bar above.

[Image: DateAddWeek.png]

### Add "Image"

- Select "Image" in "Week" on the left.
- Upload seven days-per-week pictures from Monday to Sunday.
- Set the coordinates to (44, 167)
- You can switch to the "Week Preview" to see the effect.

[Image: DateWeekPreview.png]

### Add "Pointer Progress"

- Select "Pointer Progress" in "Week" on the left.
- Upload "Pointer Image"(Make sure the image pointer is pointing up).
- Set the "Watchface Center of Rotation" to (44, 167), the "Pointer Center of Rotation" to (19, 59), the "Pointer Range" from 10 to 140.

[Image: DatePointer.png]

- You can switch to the "Pointer Progress Preview" to see the effect.

[Image: DatePointerPreveiw.png]

### Other Settings

- Can upload "Bottom Layer Image" as background for "Pointer Image".

## **Note**

None

---

## Editable Component

_Source: `docs/guides/tools/watchface/guides/editable-component.md`_

The Editable Component allows watch face data fields to be switched on the device. By long-pressing on the watch face to enter edit mode and tapping the pencil icon, users can switch between different data items (Heart Rate, Steps, Calories) by sliding or tapping on the data editing page. After exiting edit mode, the watch face displays the real data from the selected type.

## Goal

Use the provided resource pack to create an editable watch face from scratch.

**Final result**: A round watch face that supports switching between **Heart Rate, Steps, and Calories** data items, including pointer clock, date, editable component, and background image.

<div className="editable-component-image-row">
  [Image: Editable watch face displaying steps]
  [Image: Editable watch face displaying calories]
  [Image: Editable watch face calorie data field]
</div>

## Resource List

Resource pack: [assets.zip](https://upload-cdn.zepp.com/watchface-maker/20260708/assets.zip)

```
assets/
├── images/
│   ├── preview.png        # Watch face preview image (480×480)
│   ├── font/              # Digit images (11 images: 0-9 + default placeholder for no data)
│   ├── pointer/           # Pointer images (hour h / minute m / progress pointer_progress)
│   ├── date/              # Date number images (0-9)
│   ├── img/
│   │   └── bg.png         # Watch face background image (480×480)
│   ├── edit/
│   │   ├── select.png     # Edit mode selection state background
│   │   ├── tip.png        # Component switch tip text background
│   │   ├── mask100.png    # Mask layer - fully opaque
│   │   └── mask70.png     # Mask layer - 70% opaque
│   ├── widgetText/        # Data item icons
│   │   ├── step.png
│   │   ├── cal.png
│   │   └── heart.png
│   └── widgetPreview/     # Edit mode data item preview images
│       ├── steps.png
│       ├── cal.png
│       └── hr.png
```

## Step 1: Create a Watch Face

Go to the [Watchface Maker](https://watchface.zepp.com) and navigate to the watch face creation page.

1. Fill in the watch face name, e.g. "custom data field"
2. Click the Create button to enter the main designer page

[Image: Create a watch face]

## Step 2: Configure Background

1. Select the "Background" component from the component dropdown menu and add it
2. In the left layer tree, click "Background" and configure in the right panel:
   - **Display Type**: Select `Image Background`
   - **Background Image**: Upload `assets/images/img/bg.png`

[Image: Configure the image background]

## Step 3: Configure Date

1. Select the "Date" component from the component dropdown menu and add it
2. In the left layer tree, click the added "Date", check "Day", then configure in the right panel:
   - **Number Images**: Batch upload `assets/images/date/0.png` ~ `9.png`
   - **Display Position**: x: 357, y: 231

[Image: Configure the date component]

## Step 4: Configure Editable Component

### Add Editable Component

Select "Editable" / "Editable Component" from the component dropdown menu and add it.

### Configure Switchable Data Fields

1. Click the "Editable Component" in the left layer area and check the sub-components to enable switching:
   - **Heart Rate** with its display forms: **Data**, **Icon**, **Pointer Progress**

   [Image: Select switchable data fields]

2. Configure the sub-component data:

   **Digital Text (Data)**

   | Parameter | Value |
   |---|---|
   | No data | Upload `none.png` |
   | Font images | Upload `assets/images/font/0.png` ~ `9.png` |
   | Position | Heart Rate (216, 120) |
   | Alignment | center |

   > **Note**: The digital text configuration for other data items (Calories, Steps) is the same as Heart Rate. The same set of digit images can be reused.

   **Icon**

   | Parameter | Value |
   |---|---|
   | HEART_RATE icon | `assets/images/widgetText/heart.png` |
   | Position | x: 189, y: 152 |

   **Pointer Progress**

   | Parameter | Value |
   |---|---|
   | Center X | 240 |
   | Center Y | 334 |
   | Pointer image | Upload `assets/images/pointer/pointer_progress.png` |
   | Pointer image rotation anchor | x: 16, y: 80 |
   | Start angle | 0 |
   | End angle | 360 |

   [Image: Configure pointer progress]

   > **Note**: All data items share the same pointer progress configuration. The same pointer image is used for all three data items.

3. Repeat the same operation for Calories and Steps. The text component coordinates differ when centered because the data items have different digit lengths:

   **Digital Text (Data)**

   | Parameter | Value |
   |---|---|
   | No data | Upload `none.png` |
   | Font images | Use the Heart Rate digit images already uploaded, or upload `assets/images/font/0.png` ~ `9.png` |
   | Position | Calories (208, 120), Steps (200, 120) |
   | Alignment | center |

   [Image: Reuse uploaded digit images]

### Configure Edit Mode Display Elements

Select the top-level Editable Component in the left layer tree, then click "Edit" in the toolbar above the preview area to switch to edit preview mode. Configure the following parameters in the right panel:

[Image: Edit mode overview]

[Image: Edit mode settings]

1. **Touch Area**

   Upload the data component selection state background image `assets/images/edit/select.png`. Width and height are auto-filled based on the image dimensions.

   | Parameter | Value |
   |---|---|
   | Position X | 184 |
   | Position Y | 102 |
   | Width (auto-detected) | 113 |
   | Height (auto-detected) | 80 |

2. **Tip Label**

   Upload the background image for displaying the component name `assets/images/edit/tip.png`.

   | Parameter | Value |
   |---|---|
   | Label position X | 199 |
   | Label position Y | 63 |

3. **Configure Default Watch-Side Data**

   In **Watch-Side Display Configuration** > **Default Data**, select a data item as the type initially shown on the watch (e.g. Heart Rate).

4. **Data Preview Images**

   Each data item displays a preview image on the edit mode canvas. Upload the corresponding widgetPreview images:

   | Data Item | Preview Image File |
   |---|---|
   | STEP | `assets/images/widgetPreview/steps.png` |
   | CALORIE | `assets/images/widgetPreview/cal.png` |
   | HEART_RATE | `assets/images/widgetPreview/hr.png` |

### Add Mask Layer

In the left layer tree, click "Component Mask" and configure:

| Parameter | Value |
|---|---|
| Mask layer image (fully opaque) | `assets/images/edit/mask100.png` |
| Mask image (70% opaque) | `assets/images/edit/mask70.png` |

[Image: Configure the component mask]

**Purpose of mask layers:**
- **Mask layer image** (mask100): Fully opaque overlay outside the editable component, with a cutout for the editable area
- **Mask image** (mask70): 70% opaque overlay outside the selected component, with a cutout for the editable area

## Step 5: Add Pointer Clock

Click "Run" in the toolbar above the preview area to switch to run preview mode.

1. Select the "Pointer Time" component from the component dropdown menu and add it
2. In the left layer tree, check ☑️ "Hour Hand" / "Minute Hand", then configure in the right panel:

   **Hour Hand**

   | Parameter | Value |
   |---|---|
   | Center position | x: 240, y: 240 |
   | Pointer image | `assets/images/pointer/h.png` |
   | Pointer image rotation anchor | x: 33, y: 240 |

   **Minute Hand**

   | Parameter | Value |
   |---|---|
   | Center position | x: 240, y: 240 |
   | Pointer image | `assets/images/pointer/m.png` |
   | Pointer origin | x: 27, y: 240 |

[Image: Configure the pointer clock]

## Step 6: On-Device Verification

1. Click the "Run on device" button

   [Image: Run the watch face on a device]

2. Upload the preview image `assets/images/preview.png`

   [Image: Upload the watch face preview image]

3. [Install to the device by scanning the QR code](https://docs.zepp.com/docs/guides/tools/watchface/guides/scanCode/)

---

## Review the release

_Source: `docs/guides/tools/watchface/guides/publish.md`_

> **Page Moved**
>
> See [How to submit a Watchface](https://docs.zepp.com/docs/distribute/watchface/) for the complete watchface review and publishing guide.

---

## Install through scanning QR code

_Source: `docs/guides/tools/watchface/guides/scanCode.md`_

## Generate QR code

First we select a Watchface in the tool, click the "Install" button in the upper right corner

[Image: install.png]

wait for the QR code to be generated

[Image: installPcQr.png]

## Installation

1. Open the Zepp App and go to "Profile"

2. Select the device, scroll down the page to the bottom, then select "Developer Mode"

3. Click the icon on the top right corner to scan

4. Click install and you can see the Watchface you created on your device

[Image: installAppScanCode.png]
[Image: installAppDone.png]

## Caution

1. The currently created Watchface need to support the devices paired within the Zepp App

2. The account logged in the App needs to be the same as the account currently logged in

3. Zepp App version 6.6.0 or above is required

4. If _Developer Mode_ is not found， See [Developer Mode](https://docs.zepp.com/docs/guides/tools/zepp-app/).

---

## Connect Simulator

_Source: `docs/guides/tools/watchface/guides/simulator.md`_

# Connect simulator
By connecting to the simulator, it is easy to preview the created Watchface. You can also adjust the parameters and see the data display effect in real time.

## Simulator setup
Please refer to [Simulator Download](https://docs.zepp.com/docs/guides/tools/simulator/download/)

## Simulator use

1. Click the "Simulator" button to start the simulator

[Image: simulator_open.png]

2. Click the "Simulator" button at the top right of the page

[Image: watchface_simulator_connect_button.png]

3. Click on "Connect" in the Simulator window that pops up

[Image: watchface_simulator_connect.png]

4. At this point, you can see the Watchface we made in the Simulator page

[Image: simulator_apps.png]

A preview window of this Watchface also appears

<p>

</p>

## Simulator parameter adjustment

Now, let's preview the Watchface display effect by adjusting the simulator parameters.

1. We adjusted the heart rate data to 128

[Image: simulator_change_params.png]

2. You can see the effect on the simulator

<p>

</p>

[More simulator interface](https://docs.zepp.com/docs/guides/tools/simulator/)

---

## Watchface Test

_Source: `docs/guides/tools/watchface/guides/test.md`_

# Watchface Test

## Preparation

1. Enable Developer Bridge mode, see [Developer Bridge Mode](https://docs.zepp.com/docs/guides/tools/watchface/guides/guides/faq/developer-bridge-mode/) for version requirements and enabling steps

2. Log in with **same account** in the [Watchface maker interface](https://watchface.zepp.com), simulator, Zepp APP

3. The device supported by the current Watchface in the Watchface maker interface, the device selected by the simulator, the device bound to the Zepp APP should be the **same**

## Testing

### Simulator test

Open the [Simulator](https://docs.zepp.com/docs/guides/tools/watchface/guides/guides/tools/simulator/), click the "Simulator" button in the upper left corner to open the watch simulator window, click the "Bridge" button at the top to open the Developer Bridge mode

[Image: bridgeSimulator.png]

Select a finished Watchface in the Watchface maker interface, click the "Bridge" button in the upper right corner, and the Bridge interface will pop up

[Image: bridgeToolBtn.png]

Click the "Connect" button, and the status will change to "Connected", that means, the simulator and the Watchface tool are successfully connected. Select the "Action" to be performed, such as "Install the Watchface", click the "Execute" button, and wait for the Watchface to be installed to the simulator

[Image: bridgeSimulatorConnect.png]
[Image: bridgeSimulatorConnectSuccess.png]

After the installation is complete, you can see the Watchface you created on the simulator

[Image: simulatorRun.png]

In the simulator, you can refer to [Debugger](https://docs.zepp.com/docs/guides/tools/simulator/#sensors) to configure parameters such as heart rate and power

### Device Test

Open the developer mode of Zepp APP, click the + button in the upper right corner to expand the collapsed menu, click "Bridge" to open the Developer Bridge mode

Select a finished Watchface in the Watchface tool, click the "Bridge" button in the upper right corner, and the Bridge interface will pop up

[Image: bridgeToolBtn.png]

Click the "Connect" button, the status will change to "Connected", that is, the connection between the APP and the Watchface tool is successful. Select the "Action" to be executed, such as "Install the Watchface", click the "Execute" button, and wait for the Watchface to be transferred to the APP

[Image: bridgeAppConnect.png]
[Image: bridgeAppConnectSuccess.png]

After the installation is complete, you can see the Watchface you created on your watch

[Image: appInstallSuccess]
[Image: watchInstallSucess]

## Note

1. If the connection to the simulator or APP fails, or there is no device or simulator to connect to, please refer to [Developer Bridge Mode](https://docs.zepp.com/docs/guides/tools/watchface/guides/guides/faq/developer-bridge-mode/) for configuration

2. For more simulator related information, please refer to [Simulator](https://docs.zepp.com/docs/guides/tools/watchface/guides/guides/tools/simulator/)

---

## Text

_Source: `docs/guides/tools/watchface/guides/text.md`_

Create a new Watchface (or edit an existing Watchface), in the toolbar at the top of the Watchface maker, select the "Component - Text" module, and select "Text" in the left menu

[Image: addText.png]

## Normal text

Add the relevant assets in the right action bar

- Modify the "Placement" coordinates to (100,40)
- Modify "Dimension" width "W" to 100, height "H" to 40
- Modify the content of "Text Field" to Time
- "Color", "Text Appearance" can be modified, keep the default value here

[Image: textNormalPreview.png]

## Tag text

Select "Component - Text" in the top menu, add new text component, select this component

- Modify the coordinates of "Placement" to (190,113)
- Modify the "Alignment", "Horizontal align" and "Vertical align" are both configured as "Center"
- Modify "Text Field", click "Tag"

[Image: textAddTag.png]

- In the pop-up, delete the default value, click the "`[HOUR_24_Z]`" tag, enter ":", then click the "`[MIN_Z]`" tag, click "OK" to save the content

[Image: textDialog.png]

- Modify "Font Size" in "Text Appearance" to 24
- See the effect in the workspace

[Image: textTagPreview.png]

## Note

1. On the Watchface, when the actual width of the text is greater than the set width, the text rotates in a carousel way
2. Tag text, support multiple tags, tags and text at the same time

---

## Time

_Source: `docs/guides/tools/watchface/guides/time.md`_

## Digital Time

Create a new Watchface(or edit an existing Watchface), select "Time - Digital Time" in the component bar above, then select "Digital Time" in the left action bar

[Image: timeAddNumber.png]

### Add "Hr"

- Select "Hr", add the relevant assets in the right action bar

[Image: timeHrChoose.png]

- Add an image by clicking the "+" above "upload image"
- After uploading images, they will appear below, numbered sequentially
- Set the coordinates to (155, 76)

[Image: timeAddNumber.png]

- Set "Alignment" to "Left Align"

[Image: timeAlign.png]

- Spacing (between number and number、number and unit), set it to 0
- Configure the "format" (Whether to use zero padded numbers), use zero padded numbers now
- Can add "Unit Image", here is empty

[Image: timeFormatter.png]

- Add a "Data Type Image" and set the coordinates to (235, 94)

[Image: timeNumberType.png]

- Change the "Hour Hand Preview" value to see the effect in the workspace

[Image: timeHrChangePreview.png]

### Add "Min"、"Sec"

- Select "Min" in the left action bar and set it up similarly to "Hr"
- Note that for the images here, you can use ones that have already been uploaded

[Image: timeNumberUseUploaded.png]

- Set the coordinates to (245,76), see the effect in the workspace

[Image: timeNumberPreview.png]

- "Sec" setting is similar to "Hr",which is not displayed here

### Add "AM/PM"

- Select "AM/PM" in the left action bar

[Image: timeApmChoose.png]

- For "Language", select "English"

[Image: timeApmLanguage.png]

- Upload the corresponding images and change both the AM and PM coordinates to (149,156), change the "AM/PM Preview" value to see the effect in the workspace

[Image: timeApmPreview.png]

### Add "Follow"

- "Hr"、"Min"、"Sec"，the latter component can follow the previous component

[Image: timeFollow.png]

- After following, the component of "Digital Slice"、"Alignment"、"Spacing" cannot be edited and follow the previous component

[Image: timeFollowPreview.png]

## Pointer Time

Create a new Watchface(or edit an existing Watchface), select "Time - Pointer Time" in the component bar above, then select "Pointer Time" in the left action bar

[Image: timeAddPoint.png]

### Add "Hr"

First select "Hour Hand", add the relevant assets in the right action bar

- Upload a picture of the hour hand
- Set the "Watchface Center of Rotation" coordinates to (240,240)
- Set "Pointer Center of Rotation" to (33,164)

[Image: timePointHr.png]

>Center of Watchface rotation - The center point of the entire Watchface, example: the current Watchface resolution is 480 x 480, so the center coordinate of the Watchface rotation is (240, 240)
>
>Pointer rotation center - the coordinates of the rotation point on the pointer picture, reference to the figure below

[Image: timePointCenter.png]

### Add "Minute Hand"、"Second Hand"

- Similarly, add the "Minute Hand" and "Second Hand"
- Select "Second Hand", set the "Watchface Center of Rotation" coordinates to (240,240), "Pointer Center of Rotation" coordinates to (33,212)

[Image: timePointMin.png]

- Select "Second Hand", set the "Watchface Center of Rotation" coordinates to (240,240) and set the "Pointer Center of Rotation" coordinates to (17,233)

[Image: timePointSec.png]

- After adding these, you can select any pointer to preview it

[Image: timePointPreview.png]

## Note

None

---

## WatchFace Maker

_Source: `docs/guides/faq/watchface-maker.md`_

## Q1: What is the difference between choosing a single language and multiple languages when creating a Watchface?

Select **Single Language** if the watchface supports only one language. Select **Multi-Language** if it supports Simplified Chinese, Traditional Chinese, and English. Single-language watchfaces only require one set of language assets, whereas multi-language watchfaces require assets for all 3 languages.

## Q2: Does the preview image of the Watchface support modifications?

Yes. Open the watchface editor page and click the edit icon next to the watchface name in the upper-left corner to update the preview image.

## Q3: What do "Independent" and "Follow" mean in the parent-child relationship?

**Independent** sets the element's coordinates separately. **Follow** keeps the element positioned immediately after the preceding data item as a group.

## Q4: How are digit image resources uploaded in Watchface Maker?

In the digit image panel, choose **Use New Images** and upload images named in order for `0`–`9`. All 10 digit images must have identical dimensions; otherwise, the upload will fail.

## Q5: If digit elements share the same style, do I need to upload them repeatedly?

No. In the digit image selector on the right configuration panel, choose **Use Uploaded Images** to reuse digit images you have already uploaded.

## Q6: What does the center of rotation of the Watchface mean?

It is normally the geometric center of the watchface canvas (for example, `(240, 240)` on a `480 × 480` watchface). For an off-center sub-dial, enter the actual `(x, y)` center coordinate where the hand should pivot on the watchface.

## Q7: What does the center of rotation of the hand (pointer) mean?

It is the anchor coordinate `(x, y)` **within the hand image itself** that aligns with the watchface's rotation center and acts as the pivot point when rotating.

## Q8: How is the layer order of data modules adjusted on the Watchface?

Drag modules up or down in the left-side layer panel to adjust their stacking order.

## Q9: How should the ring radius and ring width parameters be filled in?

**Ring radius** is the distance from the center of the ring to the centerline of the stroke; **ring width** is the stroke thickness in pixels. Adjust both values in the right-side configuration panel while checking the live preview.

## Q10: What is the difference between "Single Display" and "Continuous Display" in image progress?

**Single Display** shows only the single image frame corresponding to the current progress step (for example, one indicator icon per range). **Continuous Display** cumulatively displays frames from the start up to the current progress step.

## Q11: What is a no-data placeholder image?

When a module has no data available, the no-data placeholder image is displayed instead. It is required for modules such as Heart Rate, Weather, and Humidity.

## Q12: How should system status icons be prepared?

For system statuses such as Do Not Disturb, Bluetooth, and Lock, draw the inactive ("off") state on the background image if needed, and upload the active ("on") state icon to the status component.

## Q13: What if exporting reports that the file is too large?

If you see `"Watchface is too big"`, check:
1. Reduce the dimensions or frame count of image progress bars.
2. Simplify complex AOD/Always-On dial scale graphics and reduce unnecessary high-resolution images.

## Q14: What if scanning the QR code fails to download the watchface?

Open **Supported Watches** in the Watchface Maker editor and confirm that the watch model bound to your Zepp App is listed as supported before scanning again.

## Q15: How do I configure the temperature unit image for Zepp OS Watchfaces?

Because Watchface Maker does not currently separate Celsius and Fahrenheit unit images, upload the degree symbol `°` as the temperature unit image. Use the same image height as your temperature digit images for clean alignment.

## Q16: How do I configure the distance unit image for Zepp OS Watchfaces?

Because distance units and values follow the user's Zepp App settings, do not bake the distance unit into the background image. Upload separate unit images for kilometers (`km`) and miles (`mi`) in the distance module's unit configuration.

---

## Basketball

_Source: `docs/samples/watchface/basketball.md`_

## Introduction
[basketball](https://github.com/zepp-health/zeppos-samples/tree/main/watchface/1.0/basketball) — complete code watchface sample built with Watchface `hmUI / hmSensor` APIs.

> **Watchface Generation Note**
>
> This walkthrough links to a `1.0` code watchface sample (`hmUI / hmSensor`). For Mini Programs, use `@zos/*` APIs instead (never mix `hm*` and `@zos/*`).

[Image: basketball_image]

---

## ColorWorld

_Source: `docs/samples/watchface/colorWorld.md`_

## Introduction
[ColorWorld](https://github.com/zepp-health/zeppos-samples/tree/main/watchface/1.0/color-world) — complete code watchface sample built with Watchface `hmUI / hmSensor` APIs.

> **Watchface Generation Note**
>
> This walkthrough links to a `1.0` code watchface sample (`hmUI / hmSensor`). For Mini Programs, use `@zos/*` APIs instead (never mix `hm*` and `@zos/*`).

[Image: color_world_image]

---

## Timer

_Source: `docs/samples/watchface/timer.md`_

## Introduction

[Timer](https://github.com/zepp-health/zeppos-samples/tree/main/watchface/1.0/timer) — complete code watchface sample built with Watchface `hmUI / hmSensor` APIs.

> **Watchface Generation Note**
>
> This walkthrough links to the `1.0` watchface code sample (`hmUI / hmSensor`). A `3.0` sample structure is also available at [`watchface/3.0/timer`](https://github.com/zepp-health/zeppos-samples/tree/main/watchface/3.0/timer). For Mini Programs, use `@zos/*` APIs instead (never mix `hm*` and `@zos/*`).

[Image: timer_image]

---

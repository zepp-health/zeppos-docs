---
title: Watchface Specification
---
Watchface is the core experience element of smart wearable devices and the most commonly used function of users. The Watchface not only has the time display ability of traditional watches, but also has the function of displaying different kinds of data. The design of the Watchface needs to meet the individual needs of users and match different scenes.

![Watchface example](/img/zh-cn/docs/watchface/specification/wfExample.png)

## Compose
### Time
Hour, minute and second
- Numbers, pointers.
- The display order of the hands is the second hand at the top, the minute hand at the middle layer and the hour hand at the bottom layer.

![Hour, minute and second](/img/zh-cn/docs/watchface/specification/hms.png)

Morning and Afternoon
- Words

Week
- Picture, pointer, progress.

![Week](/img/zh-cn/docs/watchface/specification/week.png)

Day, Month, Year
- Picture, pointer, progress.
- For example, the Watchface displays the year, the year/month/day must be displayed together, and the display does not support separate display of the year.

![date](/img/zh-cn/docs/watchface/specification/ymd.png)

Lunar
- Text
- Can be configured separately festival/solar coordinates

### Sports
Step number
- Icons, pictures, numbers, pointers, progress.
- Step number display: the maximum 5 digits are "00000".
- Target step number display: the maximum number of 5 digits is "00000".

![sports](/img/zh-cn/docs/watchface/specification/sport.png)

Distance
- Icons, numbers.
- Distance display: the maximum 4 digits are "0.00" and "00.0".

![distance](/img/zh-cn/docs/watchface/specification/distance.png)

Calorie
- Icons, pictures, numbers, pointers, progress.
- Calorie number display: the maximum 4 digits are "0000".

![calorie](/img/zh-cn/docs/watchface/specification/calories.png)

Stand
- Icons, pictures, numbers, pointers, progress.
- Current standing display: Maximum 2 digits "00".
- Standing target display: 12 hours (fixed)

### Health
Heart rate
- It consists of icons, pictures, numbers, pointers and progress.
- Number display of heart rate: the maximum 3 digits are "000".

![heart rate](/img/zh-cn/docs/watchface/specification/heartrate.png)

PAI
- Icons, pictures, numbers, pointers, progress.
- PAI digital display (maximum 3 digits "000").

![PAI](/img/zh-cn/docs/watchface/specification/pai.png)

### Weather
Temperature
- Icons, pictures, numbers, pointers, progress.
- Real-time temperature display: maximum 5 digits "-000°".
- Minimum temperature display: maximum 5 digits "-000°".
- Maximum temperature display: maximum 5 digits "-000°".

![temperature](/img/zh-cn/docs/watchface/specification/temperature.png)

Ultraviolet ray
- Icons, pictures, numbers, pointers, progress.
- Ultraviolet digital display: maximum 2 digits "00".

![ultraviolet ray](/img/zh-cn/docs/watchface/specification/uvi.png)

Humidity
- Icons, pictures, numbers, pointers, progress.
- Digital display of humidity: maximum 4 digits "000%".

![humidity](/img/zh-cn/docs/watchface/specification/humidity.png)

Air quality
- Icons, pictures, numbers, pointers, progress.
- Air quality digital display: the maximum 3 digits are "000".
- Air quality cannot be displayed in non-Chinese areas. Replace with humidity.

![air quality](/img/zh-cn/docs/watchface/specification/airQuality.png)

Sunrise and sunset
- Icons, pictures, numbers, pointers, progress.
- Current time display: maximum 5 digits "00:00".
- Sunrise time display: maximum 5 digits "00:00".
- Sunset time display: maximum 5 digits "00:00"

![sunrise and sunset](/img/zh-cn/docs/watchface/specification/sun.png)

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

![battery](/img/zh-cn/docs/watchface/specification/battery.png)

System state
- Icon.
- Do not disturb, Bluetooth, lock screen, alarm clock (switch state must be designed).

![system state](/img/zh-cn/docs/watchface/specification/system.png)

## Safe area
Leave a safe distance of 2px at the edge. And the display areas of status points and offline voice are reserved at the top and bottom, and no important information is placed.

![safe area](/img/zh-cn/docs/watchface/specification/safeArea.png)

## Always-on display (AOD)

![Always-on display (AOD) overview](/img/design/v6/aod-overview.webp)

> ① Watch face A  ② Watch face A in AOD mode  ③ Watch face B  ④ Watch face B in AOD mode

Always-on display (AOD) keeps essential information such as the time visible in low-power mode so users can check it without raising their wrist. These guidelines apply to devices that support AOD.

Always-on display styles fall into two categories: **follow current watch face** and **user-selected style**. Design the matching AOD style separately. See also [Always-on display (AOD) design guidelines](../designs/customization/screen-off-mode.md).

### Design principles

- **Hands and digits**: Avoid displaying a second hand or digital seconds.
- **Hour markers**: Keep basic time markers where helpful for legibility.
- **Asset consistency**: Keep hand and numeral asset dimensions identical to those of the active watch face.
- **Transition stability**: Minimize element position shifts between AOD and normal modes to prevent visual jumping.
- **Additional data**: Beyond the time, include extra data as needed (such as steps, date, weather, battery level, or heart rate).

### Digital watch faces

![Digital watch face AOD examples](/img/design/v6/aod-digital-examples.webp)

> ① Watch face  ② AOD example A  ③ AOD example B

- **Time digits**:
  - Use an outlined style with pure white (`#FFFFFF`) strokes.
  - Seconds: Remove the seconds digits.
- **Background**: Remove gradient fills and large background images, and set the background to pure black (`#000000`).
- **Color rules**: Limit the number of colors and make sure at least one RGB channel is `>= 128` (for example, `R:0, G:0, B:128`). If you use gray, keep all RGB channel values `> 153` (for example, `R:160, G:160, B:160`).
- **Large-area elements**: When any RGB channel exceeds `182` (for example, `R:120, G:120, B:200`), convert large filled shapes into outlines with a stroke width of `6 px` or less. Elements whose RGB values are all below `182` do not require outlining.

![Digital watch face color and large-area element examples](/img/design/v6/aod-digital-color-rules.webp)

> ① Incorrect: all RGB values are below 128  ② Correct  ③ Incorrect: large-area element has an RGB channel above 182  ④ Correct

### Analog watch faces

![Analog watch face AOD examples](/img/design/v6/aod-analog-examples.webp)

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

![Analog watch face color and large-area element examples](/img/design/v6/aod-analog-color-rules.webp)

> ① Incorrect: all RGB values are below 128  ② Correct  ③ Incorrect: large-area element has an RGB channel above 182  ④ Correct

## Default data
Preview Watchface chart and default data when making Watchface should be input according to the following specifications<br/>

**time**
- Number/pointer time: 10:09:36
10:09:36 (the angle of the second hand can be chosen by yourself, avoiding the main elements and avoiding occlusion)<br/>
Hour: 304 degrees (the hour hand follows the minute change, not the second hand)<br/>
Minute: 54 degrees (minute hand does not follow the second change)<br/>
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
|week|1. Monday <br/> 2. Tuesday<br/> 3. Wednesday<br/>4. Thursday<br/>5. Friday<br/>6. Saturday<br/>7. Sunday|1. MONDAY<br/>2. TUESDAY<br/>3. WEDNESDAY<br/>4. THURSDAY<br/>5. FRIDAY<br/>6. SATURDAY<br/>7. SUNDAY|1. Mon.<br/>2. Tue./Tues.<br/>3. Wed.<br/>4. Thu./Thur./Thurs.<br/>5. Fri.<br/>6. Sat.<br/>7. Sun.|1. MON<br/>2. TUE/TUES<br/>3. WED<br/>4. THU/THUR/THURS<br/>5. FRI<br/>6. SAT<br/>7. SUN|1. Mo.<br/>2. Tu.<br/>3. We.<br/>4. Th.<br/>5. Fr.<br/>6. Sa.<br/>7. Su.|
|month|1. January<br/>2. February<br/>3. March<br/>4. April<br/>5. May<br/>6. June<br/>7. July<br/>8. August<br/>9. September<br/>10. October<br/>11. November<br/>12. December|1. JANUARY<br/>2. FEBRUARY<br/>3. MARCH<br/>4. APRIL<br/>5. MAY<br/>6. JUNE<br/>7. JULY<br/>8. AUGUST<br/>9. SEPTEMBER<br/>10. OCTOBER<br/>11. NOVEMBER<br/>12. DECEMBER|1. Jan.<br/>2. Feb.<br/>3. Mar.<br/>4. Apr.<br/>5. May<br/>6. Jun.<br/>7. Jul.<br/>8. Aug.<br/>9. Sep./Sept.<br/>10. Oct.<br/>11. Nov.<br/>12. Dec.|1. JAN<br/>2. FEB<br/>3. MAR<br/>4. APR<br/>5. MAY<br/>6. JUN<br/>7. JUL<br/>8. AUG<br/>9. SEP/SEPT<br/>10. OCT<br/>11. NOV<br/>12. DEC|None|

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
|weather|Cloudy: 0<br/>Shower: 1<br/>Snow shower: 2<br/>Sunny: 3<br/>Overcast: 4<br/>Light rain: 5<br/>Light snow: 6<br/>Moderate rain: 7<br/>Moderate snow: 8<br/>Heavy snow: 9<br/>Heavy rain: 10<br/>Sandstorm: 11<br/>Sleet: 12<br/>Fog: 13<br/>Haze: 14<br/>Thundershower: 15<br/>Snowstorm: 16<br/>Dust: 17<br/>Extraordinary rainstorm: 18<br/>Rain with hail: 19<br/>Thundershowers with hail: 20<br/>Heavy rainstorm: 21<br/>Sand blowing: 22<br/>Strong sandstorm: 23<br/>Rainstorm: 24<br/>Unknown weather: 25<br/>Cloudy at night: 26<br/>Shower at night: 27<br/>Clear night: 28|The image must correspond to the number.|||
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

![pointer](/img/zh-cn/docs/watchface/specification/pointer.png)

### Preview image
Each watchface must provide a preview image.<br/>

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

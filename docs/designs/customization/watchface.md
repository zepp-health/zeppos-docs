---
sidebar_label: Watch faces
---

# Watch faces

The watch face is the primary screen for checking the time and key data. Balance legibility with personal expression and the needs of different activities.

For design and production details, see [Watch face configuration](../../watchface/app-json.md) in the Zepp OS developer documentation.

## Design principles

Legibility: Make the time and key data easy to find through a clear visual hierarchy.

Variety: Offer different layouts, styles, and combinations of data.

Interaction: Use the crown, gestures, and sensors supported by the device where they serve a purpose.

## Anatomy

### Analog faces

Minimal classic: Combine a watchface background, data fields, and hands. Use simple shapes to keep the face functional.

![Watch faces](/img/design/v6/a2c4eb8a6756.webp)

Realistic classic: Use light, shadow, and material textures to give the watchface background, data fields, and hands an elegant finish.

![Watch faces](/img/design/v6/2a0f15e9309e.webp)

Realistic sport: Use prominent hands, clean lines, and a range of data fields against the watchface background to create an athletic look.

![Watch faces](/img/design/v6/e9ca0265d466.webp)

Data-focused: Combine a watchface background, hands, and data fields with large charts that make watch metrics easy to read.

![Watch faces](/img/design/v6/23c2c6968f7c.webp)

Illustrated background: Add a playful image behind the watchface, hands, and data fields.

![Watch faces](/img/design/v6/4fee023817f1.webp)

### Digital faces

Realistic: Use familiar materials, textures, light, and shadow to give the digital face a tactile appearance.

![Watch faces](/img/design/v6/9a89c77b5bd0.webp)

Illustrated: Use illustrations or photographs to set the mood and add visual interest.

![Watch faces](/img/design/v6/f440c2363b90.webp)

Typographic: Make the time the focal point with expressive numeral styles.

![Watch faces](/img/design/v6/d9cc1b662410.webp)

Data-rich: Group several metrics so users can find important information at a glance.

![Watch faces](/img/design/v6/777efcfd5ed5.webp)

### Time

**Hours, minutes, and seconds**

- Numerals or hands.
- To overlap numeral images, use negative spacing.
- Stack the second hand above the minute hand and the hour hand below both.

![Watch faces](/img/design/v6/4f17eea358c8.webp)

**AM and PM**

- Text.

**Day of the week**

- Text, hand, or progress indicator.

![Watch faces](/img/design/v6/17d4fc047a4a.webp)

**Year, month, and day**

- Numerals, hand, or progress indicator.
- Always show the month and day with the year. Displaying the year alone is not supported. Use the date order for the target locale.

![Watch faces](/img/design/v6/c6f2b39859a7.webp)

### Activity

**Steps**

- Icon, numerals, hand, and progress indicator.
- Step count: Up to five digits, for example “00000”.
- Step goal: Up to five digits, for example “00000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

![Watch faces](/img/design/v6/2f4db638c9aa.webp)

**Distance**

- Icon and numerals.
- Distance: Up to three digits, for example “0.00” or “00.0”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

![Watch faces](/img/design/v6/b58381f4f448.webp)

**Energy expenditure**

- Icon, numerals, hand, and progress indicator.
- Energy expenditure: Up to four digits, for example “0000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

![Watch faces](/img/design/v6/3e62e6bfb640.webp)

**Standing**

- Icon, numerals, hand, and progress indicator.
- Standing hours: Up to two digits, for example “00”.
- Standing goal: Fixed at 12 hours.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

![Watch faces](/img/design/v6/4c4c28e57968.webp)

### Health

**Heart rate**

- Icon, numerals, hand, and progress indicator.
- Heart rate: Up to three digits, for example “000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

![Watch faces](/img/design/v6/c98f8ecf311f.webp)

**PAI** 

- Icon, numerals, hand, and progress indicator.
- PAI: Up to three digits, for example “000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

![Watch faces](/img/design/v6/4af2be710dda.webp)

**Weight**

- Icon, numerals, hand, and progress indicator.
- Weight: Up to three digits, for example “000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

![Watch faces](/img/design/v6/915bba892bca.webp)

**Training load**

- Icon, numerals, hand, and progress indicator.
- Training load: Up to four digits, for example “0000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

![Watch faces](/img/design/v6/06c417a85c84.webp)

### Weather

**Temperature**

- Icon, numerals, hand, and progress indicator.
- Current temperature: Up to three digits, for example “-000°”.
- Low temperature: Up to three digits, for example “-000°”.
- High temperature: Up to three digits, for example “-000°”.
- Show “--” if no data is available.

![Watch faces](/img/design/v6/d57bd3340ed6.webp)

**UV index**

- Icon, numerals, hand, and progress indicator.
- UV level: Up to two digits, for example “00”.
- Show “--” if no data is available.

![Watch faces](/img/design/v6/cfe0fdc7f8eb.webp)

**Humidity**

- Icon, numerals, hand, and progress indicator.
- Humidity: Up to three digits, for example “000%”.
- Show “--” if no data is available.

![Watch faces](/img/design/v6/2728b30ac94c.webp)

**Air quality**

- Icon, numerals, hand, and progress indicator.
- Air quality: Up to three digits, for example “000”.
- Show humidity instead in regions where air quality data is unavailable.
- Show “--” if no data is available.

![Watch faces](/img/design/v6/e561bce3e8ac.webp)

**Sunrise and sunset**

- Icon, numerals, hand, and progress indicator.
- Current time: Up to four digits, for example “00:00”.
- Sunrise: Up to four digits, for example “00:00”.
- Sunset: Up to four digits, for example “00:00”.
- Show “--” if no data is available.

![Watch faces](/img/design/v6/80db25d5995f.webp)

**Moon phase**

- Use a set of 7, 13, or 30 moon phase images.

![Watch faces](/img/design/v6/bcaaacdbc681.webp)

**Air pressure**

- Icon, numerals, hand, and progress indicator.
- Air pressure: Up to five digits, for example “00000”.
- Show “--” if no data is available.

![Watch faces](/img/design/v6/5f7d45227b61.webp)

### System

**Battery level**

- Icon, numerals, hand, and progress indicator.
- Battery level: Up to three digits, for example “100%”.

![Watch faces](/img/design/v6/5ea5ea772b61.webp)

**System status**

Icon.

- Provide distinct icons for Do Not Disturb, Bluetooth, lock, and alarm states. Show the actual state, such as whether Bluetooth is connected or an alarm is set.

![Watch faces](/img/design/v6/5f4878519c27.webp)

**Compass**

Show the direction the watch is pointing.

Display the heading in degrees and as a compass direction.

![Watch faces](/img/design/v6/7882ec0e8747.webp)

**Alarm**

- Icon.
- Show the next alarm using the system’s 12- or 24-hour setting, for example “08:00” or “12:00”.
- Show “--” if no data is available.

![Watch faces](/img/design/v6/a368fecd1c24.webp)

Breathing

Icon.

![Watch faces](/img/design/v6/0f15aeabd5e2.webp)

**Countdown timer**

- Icon, numerals, hand, and progress indicator.
- Show the current countdown, for example “00:36”.
- Show “--” if no data is available.

![Watch faces](/img/design/v6/e50716773824.webp)

## Visual specifications

- Every watch face must display the time. Use hands, numerals, or both.
- Reference sizes are 480 × 480 px for round screens and 390 × 450 px for rectangular screens. The minimum font size is 22 px. Lines must be at least 1 px thick.
- Leave 2 px of clearance around the edge of the watch face. The status dot measures 34 px and sits 8 px from the top. New Launcher briefly displays status messages on the watch face. Even after they disappear, keep key information out of the status area at the top and the voice prompt area at the bottom, as shown below.

![Watch faces](/img/design/v6/0101b4ec7699.webp)

- Support English, Simplified Chinese, and Traditional Chinese. Fall back to English when the device language is not supported by the face.
- Watch face previews must show 10:09. Use plausible values for other data and follow the relevant display rules.

For low-power display requirements, see [Always-on display (AOD)](./screen-off-mode.md).

---
sidebar_label: Typography
---

# Typography

Zepp OS uses three typeface families—Noto Sans, Zepp OS Number, and Zepp OS Number Condensed—and you should choose among them based on text type and usage scenario.

- Noto Sans
- Zepp OS Number
- Zepp OS Number Condensed

![Typography](/img/design/v6/86c8a68a9f04.webp)

**Noto Sans**

Noto Sans is the system default typeface, available in Regular and Medium weights, and is suited to general text such as titles, body text, labels, and supporting information. Regular is used for body text and supporting information; Medium is used for titles or short text that needs emphasis.

![Typography](/img/design/v6/ebda40b861be.webp)

**Zepp OS Number**

Zepp OS Number is the key numeric typeface, available in Regular and Bold weights, and is suited to health and activity data such as heart rate and step count. Use it only for numbers and their units or symbols, not for titles or long text.

![Typography](/img/design/v6/f565ab78f625.webp)

![Typography](/img/design/v6/48fcc6d9c4e1.webp)

> ① Heart rate value in the Heart Rate app, using the Zepp OS Number typeface
> 
> ② Step count value in the Today's Activity app, using the Zepp OS Number typeface

**Zepp OS Number Condensed**

Zepp OS Number Condensed is a narrow numeric typeface, available in Regular and Bold weights, and is suited to key data that is space-constrained during workouts, shown side by side, or needs to be scanned quickly, such as pace, distance, and duration. Use it only when you need to increase the amount of information per unit of space; do not choose it solely because of a 'sport scenario'.

![Typography](/img/design/v6/7d4533b1afb3.webp)

![Typography](/img/design/v6/5ffa82d06576.webp)

> ① During a workout, data information uses the Zepp OS Number Condensed typeface for clearer number recognition and information emphasis.
> 
> ② After a workout, use the Zepp OS Number Condensed typeface to draw attention to key results.

## Font sizes
Zepp OS offers six system font sizes.

The following values are based on a round screen of 480 × 480 px and 323 ppi as a reference. Devices with other sizes and pixel densities should call the corresponding font styles and adaptation rules.

| Text styles | xSmall | Small | Default | Medium | Large | xLarge |
|-|-|-|-|-|-|-|
| Supporting text 2 (caption2) | 20 | 22 | 24 | 26 | 29 | 31 |
| Supporting text 1 (caption1) | 22 | 25 | 28 | 31 | 34 | 36 |
| Subtitle (subtitle) | 26 | 29 | 32 | 35 | 38 | 42 |
| Body text (body) | 29 | 32 | 36 | 40 | 43 | 47 |
| Title 2 (title2) | 32 | 36 | 40 | 44 | 48 | 52 |
| Large title (largeTitle) | 41 | 43 | 48 | 53 | 58 | 62 |

## Line height

To ensure the complete display of multilingual text and maintain a consistent reading rhythm, the line height of Noto Sans is divided into three categories according to the vertical space required by each writing system.

① Regular-height text  Line height = font size × 1.16

Scripts in this category have structures close to English, including the Latin alphabet (except Vietnamese), Greek, Cyrillic, Hebrew, Armenian, and Georgian.

② Text requiring expanded line height  Line height = font size × 1.32

Scripts in this category have taller glyph structures that need extra vertical space, commonly found in South Asian, Southeast Asian, and some East Asian writing systems.

③ CJK text  Line height = font size × 1.25

Chinese, Japanese, and Korean are dense square scripts. Although their characters have a large visual footprint, their vertical requirements differ from those of tall scripts and need to be set separately to maintain the rhythm and breathing room between blocks of text.

- See the table below for the classification of currently supported languages:

| Category | Language | Font line height |
|-|-|-|
| Regular-height text | English, Spanish, German, French, Italian, Portuguese (Brazil/Portugal), Dutch, Hungarian, Czech, Polish, Slovak, Turkish, Russian, Ukrainian, Serbian, Hebrew, Romanian | 116% |
| Text requiring expanded line height | Arabic, Hindi, Thai, Vietnamese | 132% |
| CJK text | Simplified Chinese, Traditional Chinese (Hong Kong, China), Traditional Chinese (Taiwan, China), Japanese, Korean | 125% |

![Typography](/img/design/v6/a98ad0514547.webp)

- When Zepp OS Number and Zepp OS Number Condensed display numbers on a single line, the line height is set to font size × 1.00. When they include units, superscripts, or are mixed with other typefaces, check the top and bottom edges according to the actual glyphs to avoid clipping.

![Typography](/img/design/v6/10dec355ceb5.webp)

To download Zepp OS fonts, see [Design resources](../download.md#font).

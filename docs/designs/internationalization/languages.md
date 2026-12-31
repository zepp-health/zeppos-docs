---
sidebar_label: Language and text
---

# Language and text

## Default fonts and language fallback

Use fonts supported by Zepp OS. When the target language is unavailable, follow the system fallback to English. Start with English layouts if useful, then test every supported language. Handle missing glyphs separately from missing translations.

![Language and text](/img/design/v6/68033b37cbff.webp)

## Letter case

Use locale-aware case conversion. Do not rely on capitalization alone to convey essential information. For English titles and labels, follow the capitalization rules in Basic elements.

## Punctuation

Follow the target language’s conventions for punctuation and line breaks.

Special symbols

| **Name** | **Symbol** |
|-|-|
| Degree | ° |
| Arcminute | ′ |
| Arcsecond | ″ |

## Units

Localize units according to user settings, regional conventions, and the type of data. Always convert the value and unit together. The table shows metric and nonmetric examples; configure temperature, energy, and swimming distance separately.

| **Measurement** | **Metric (English)** | **Metric (Chinese)** | **Nonmetric (English)** | **Nonmetric (Chinese)** |
|-|-|-|-|-|
| Distance | km | 公里 | mi | 英里 |
| Speed | km/h  | 公里/时 | mph | 英里/时 |
| Stride length | cm | 厘米 | in | 英寸 |
| Swimming distance | m | 米 | yd | 码 |
| Energy expenditure | kcal | 千卡 | kcal | 千卡 |
| Temperature | ℃ | 摄氏度 | ℉ | 华氏度 |

## Text styling

Do not rely on italics or underlining to convey essential meaning. Choose emphasis that remains legible in the target script. Keep links visually identifiable.

![Language and text](/img/design/v6/ef1a6c335542.webp)

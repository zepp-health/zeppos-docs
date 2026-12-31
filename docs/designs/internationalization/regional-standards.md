---
sidebar_label: Regional conventions
---

# Regional conventions

## First day of the week

Use the regional setting for the first day of the week and honor the user’s preference where supported. The layouts below illustrate starting days, not region mappings. Maintain settings by region and consult Unicode CLDR Week Data.

| **Example layout** | **First day of the week** | **Configuration** |
|-|-|-|
| Monday start | Monday | Regional settings |
| Sunday start | Sunday | Regional settings |
| Saturday start | Saturday | Regional settings |

![Regional conventions](/img/design/v6/eea34272c8c4.webp)

> ① Monday start
> 
> ② Sunday start
> 
> ③ Saturday start

## Date formats

| **Example date order (not specific to a locale)** | **Chinese date examples** |
|-|-|
| Year/month/day (2020/03/12) | Year/month/day (2020 年 3 月 12 日) |
| Two-digit year/month/day (20/03/12) |  |
| Month/day (03/12) | Month/day (3 月 12 日) |

## Time

Respect the user’s 12- or 24-hour preference. Localize day-period labels, their position, capitalization, and spacing. Localize date order and separators as well. The date examples illustrate output, not format strings; the correct tokens depend on the library.

| **24-hour clock** | **00:00** | **00:01** | **09:01** | **12:00** | **12:01** | **21:01** | **23:59** |
|-|-|-|-|-|-|-|-|
| **12-hour clock (Simplified and Traditional Chinese)** | 上午 12:00  | 上午 12:01 | 上午 9:01 | 下午 12:00 | 下午 12:01 | 下午 9:01 | 下午 11:59 |
| **12-hour clock (English examples)** | 12:00 AM | 12:01 AM  | 9:01 AM | 12:00 PM | 12:01 PM | 9:01 PM | 11:59 PM |

> Use the locale’s spacing between the time and the day-period marker. Do not assume a space is always required.

Localization examples

| Sample | French  <br/>(FR) | German  <br/>(DE) | Spanish (ES) | Italian  <br/>(IT) | Brazilian Portuguese  <br/>(PT-BR) | Russian  <br/>(RU) | Polish  <br/>(PL) | Ukrainian  <br/>(UK) | Japanese  <br/>(JA) | Korean  <br/>(KO) | Arabic  <br/>(AR) | Turkish  <br/>(TR) | Hebrew  <br/>(HE) | Thai  <br/>(TH) | Vietnamese  <br/>(VI) | Czech  <br/>(CS) | Indonesian  <br/>(ID) | Greek  <br/>(EL) | Serbian  <br/>(SR_RS) | Catalan  <br/>(ca-ES) |
|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|
|  9 AM | 9:00 | 9:00 | 9:00 a. m.  <br/>or  <br/>9:00 | 9:00 AM | 9:00 | 9:00 | 9:00 | 9:00 | 9:00 AM | 오전 9시  <br/>or  <br/>9 am | 9:00 صباحًا | 9:00 ÖÖ | 9:00 | 9:00 น. | 9:00 SA | 9:00 | 9:00 pagi  <br/>or  <br/>9:00 | 9:00 π.μ. | 9:00 | 9:00 |
|  9 PM | 21:00 | 21:00 | 9:00 p. m.  <br/>or  <br/>21:00 | 9:00 PM | 21:00 | 21:00 | 21:00 | 21:00 | 9:00 PM | 오후 9시  <br/>or  <br/>9 pm | 9:00 مساءً | 9:00 ÖS | 21:00 | 21:00 น. | 9:00 CH | 21:00 | 9:00 sore  <br/>or  <br/>21:00 | 9:00 μ.μ. | 21:00 | 21:00 |
|  | 24-hour example | 24-hour example | Both hour cycles are supported  <br/>User-selectable | 12-hour example | 24-hour example | 24-hour example | 24-hour example | 24-hour example | 12-hour example | 12-hour example | 12-hour example | 12-hour example | 24-hour example | 24-hour example | 12-hour example | 24-hour example | Both hour cycles are supported  <br/>User-selectable | 12-hour example | 24-hour example | 24-hour example |

These examples show common regional formats, not the only supported hour cycle. When the user changes the hour cycle, apply the appropriate regional format.

**Abbreviated time display**

Omit AM or PM only when the context makes the time of day clear. Keep it when ambiguity matters, such as when setting an alarm or scheduling an appointment.

| **24-hour clock** | **00:00** | **00:01** | **09:01** | **12:00** | **12:01** | **21:01** | **23:59** |
|-|-|-|-|-|-|-|-|
| **12-hour clock (Simplified and Traditional Chinese)** | 12:00  | 12:01 | 9:01 | 12:00 | 12:01 | 9:01 | 11:59 |
| **12-hour clock (English examples)** | 12:00 | 12:01  | 9:01 | 12:00 | 12:01 | 9:01 | 11:59 |

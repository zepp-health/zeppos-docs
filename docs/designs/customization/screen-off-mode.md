---
sidebar_label: Always-on display (AOD)
---

# Always-on display (AOD)

![Always-on display (AOD) overview](/img/design/v6/aod-overview.webp)

> ① Watch face A  ② Watch face A in AOD mode  ③ Watch face B  ④ Watch face B in AOD mode

Always-on display (AOD) keeps essential information such as the time visible in low-power mode so users can check it without raising their wrist. These guidelines apply to devices that support AOD.

Always-on display styles fall into two categories:

- **Follow current watch face**: Uses the AOD style designed for the active watch face.
- **User-selected style**: Lets users pick any standalone AOD style based on personal preference.

Design the matching AOD style separately. For asset slicing and naming requirements, see [Watchface asset slicing specification](../../watchface/specification.md#image-slicing-specification).

## Design principles

- **Hands and digits**: Avoid displaying a second hand or digital seconds.
- **Hour markers**: Keep basic time markers where helpful for legibility.
- **Asset consistency**: Keep hand and numeral asset dimensions identical to those of the active watch face.
- **Transition stability**: Minimize element position shifts between AOD and normal modes to prevent visual jumping.
- **Additional data**: Beyond the time, include extra data as needed (such as steps, date, weather, battery level, or heart rate).

## Digital watch faces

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

## Analog watch faces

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

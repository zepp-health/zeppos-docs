---
sidebar_label: Color
---

# Color

Color communicates meaning, establishes hierarchy, and helps people recognize a brand. The Zepp OS palette draws on nature and everyday life: soft light, translucent materials, and varied hues give the interface a light, warm appearance. This section defines color roles, use cases, naming, and usability requirements.

## Design principles

- Use natural base colors for warmth. Draw on the rhythm and energy of movement for accents that highlight key metrics, progress, and changes in state.
- Give different features distinct theme colors so that apps remain recognizable and offer a range of visual styles.
- Consider how users interpret each color. Keep the palette of an app icon consistent with the pages it opens.
- Test colors in the situations where people will use the watch.

## System colors

System colors communicate hierarchy, interaction states, and system feedback. They include accent colors, warning colors, control colors, and colors for basic graphics.

![Color](/img/design/v6/483481abe147.webp)

**Examples**

![Color](/img/design/v6/b830edcabb12.webp)

![Color](/img/design/v6/22f5fffff5e4.webp)

> ① Switch
> 
> ② Delete button

## Text colors

Use semantic text colors to distinguish levels of information and interaction states in titles, body text, supporting text, and button labels.

![Color](/img/design/v6/901159f4a8d8.webp)

**Usage example:**

![Color](/img/design/v6/1f451a7d79c8.webp)

## Auxiliary colors

Auxiliary colors supplement system colors for data visualization and specific feature scenarios.

![Color](/img/design/v6/3890489e3564.webp)

**Usage example:**

![Color](/img/design/v6/184ef4160e00.webp)

## Sport icon colors

Defines the colors of icons for different sport types, mainly used in sport-related features.

![Color](/img/design/v6/9061f08d7996.webp)

**Usage example:**

![Color](/img/design/v6/839119e605e4.webp)

![Color](/img/design/v6/9635bf64d8a0.webp)

> ① White icon asset for outdoor running
> 
> ② Color value of the sport type assigned in code
> 
> ③ Run/walk sport colors: color_sport_run&walk
> 
> ④ ⑤ Final result of the outdoor running icon

## Color state changes

The color of a page element should change with its own properties or state, such as the pressed or disabled state.

- When a control is pressed, use the unified pressed-state color to reduce the overall brightness of the control by 28.6% (by adjusting opacity, applying an overlay, or replacing the color); after release or cancellation, restore the default state.

![Color](/img/design/v6/8ccc489fdaf6.webp)

> ① ② List: default state
> 
> ③ ④ List: pressed state

- For the 'disabled state', reduce the overall brightness of the control by 30–50%, and for highlighted controls, replace the highlight color with a grayscale color.

![Color](/img/design/v6/f80738a1d638.webp)

![Color](/img/design/v6/b8b683312dee.webp)

> ① Radio button: default state
> 
> ② Radio button: disabled state

## Color naming and usage
Page elements should call colors by semantic role rather than referencing color values directly; use the unified naming format `color_<category>_<role>`. Use lowercase names with underscores between words, for example outdoor_running, so that design files and code use consistent naming.

- For 'system colors' and 'text colors':

![Color](/img/design/v6/6f6f6dfe7469.webp)

> ① Fixed prefixes color_sys and color_text
> 
> ② Color meaning/purpose, for example warning, link, page_bg

- For 'sport icon colors':

![Color](/img/design/v6/44796e5c8574.webp)

> ① Fixed prefix color_sport
> 
> ② Sport type, for example dancing, outdoor running

- For 'auxiliary colors':

![Color](/img/design/v6/9b2aeb89f023.webp)

> ① Fixed prefix color_aux
> 
> ② Color index, for example 01, 02

## Color usability
To ensure information readability and the complete display of visual elements, follow these principles when using colors:

- Avoid using low-grayscale colors over large areas (RGB values between 1 and 46).

![Color](/img/design/v6/b9233ddef88c.webp)

> ① Do not let RGB values fall between 1 and 46

- Avoid gradients with an excessively wide span. In addition, test the colors you use on a real device to ensure they display correctly.

![Color](/img/design/v6/4b3f8b6198e8.webp)

> ① Do not use gradients with an excessively wide span.

- Use a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text, icons, and essential control boundaries. Don’t rely on color alone to communicate a state or result. For exceptions, see [Accessibility](../accessibility/index.md).

![Color](/img/design/v6/a06c4246d491.webp)

> ① Button label: button background = 12.63
> 
> ② Button label: button background = 1.74
> 
> ③ Normal text must have a contrast ratio of at least 4.5:1 against its background. Large text requires at least 3:1.

## App feature theme colors
Give each feature a distinct theme color. Use it consistently in the app icon and in related screen elements, such as feature icons, buttons, and illustrations.

**Usage example: Set different theme colors for different app feature pages**

![Color](/img/design/v6/8f309b15a68a.webp)

![Color](/img/design/v6/bcf6c44f94f7.webp)

> ① ② Sport features: buttons use green
> 
> ③ Alarm feature: buttons use blue-green
> 
> ④ Calendar feature: the selected date state uses red

**Usage example: App feature icons and their feature pages maintain continuity and consistency in color usage.**

![Color](/img/design/v6/dc1d2a3071ea.webp)

> ① Alarm feature button
> 
> ② Alarm app icon

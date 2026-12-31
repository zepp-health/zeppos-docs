---
sidebar_label: Sliders
---

# Sliders

A slider adjusts a value within a continuous range or preset scale. The current position represents the selected value, and the two ends of the track represent the range boundaries.

## Design principles

Give sliders a clearly defined touch target that’s easy to use. On devices with a digital crown, users must be able to turn the crown to adjust the slider. You can also support adjustment with hardware buttons where appropriate.

Provide clear feedback: when the user interacts, distinguish different states through progress, icons, and color, giving clear and timely feedback.

## Continuous slider

Use a continuous slider for settings that do not require precision and are mainly based on subjective feeling, allowing users to make more meaningful adjustments—for example, a volume slider.

![Sliders](/img/design/v6/31f3ef6cf21e.webp)

### Visual specifications

- The volume icon's state and color change as you drag the slider: the icon shows four levels—high, medium, low, and mute—and its color value changes uniformly from #000000 to #999999 as you drag.
- Slider base color: color_sys_button_bg; lit color: color_sys_normal graphic

![Sliders](/img/design/v6/aa133580e72b.webp)

## Slider with an additional action

Pair a slider with a button for a related setting. For example, drag the slider to adjust brightness and tap the button to turn auto brightness on or off.

![Sliders](/img/design/v6/d8df4f64715a.webp)

### Visual specifications

Auto brightness button: ① Default: use color_sys_item bg, or color_sys_button_bg on rectangular screens. ② Pressed: reduce the button’s overall brightness by 28.6%. ③ Active: use color_sys_key.

![Sliders](/img/design/v6/45a8e5ce0b88.webp)

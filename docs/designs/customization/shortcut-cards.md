---
sidebar_label: Shortcut Cards
---

# Shortcut Cards

Shortcut cards are visual containers on the Negative Screen that present an app's core features or important information.

## Design principles

- **Lightweight and practical**: Help users check information quickly and complete simple tasks directly, with fewer navigation steps. Focus on the information and features that matter most to users. Avoid secondary features and promotional content.
- **Clear at a glance**: Help users find information or complete an action within a few seconds. Arrange text, images, and controls clearly within the card's limited space.

## Composition

A shortcut card can include a background, text, controls, and rich media.

Background: Use the system color `color_sys_item_bg` by default. Custom colors or textures can also be used to convey additional meaning.

![Shortcut card background examples](/img/design/v6/376fa03dfffc.webp)

> ① Default system background color
>
> ② Color that conveys meaning
>
> ③ Textured background using brand colors and graphics

Text: Titles, subtitles, and descriptive text.

![Shortcut card text examples](/img/design/v6/da285225895d.webp)

Rich media: Elements such as charts, icons, and audio playback.

![Shortcut card rich media examples](/img/design/v6/fa54b4db6ae7.webp)

> ① Card with a chart
>
> ② Card with graphics
>
> ③ Card with audio playback

Controls: Interactive elements such as buttons, switches, and selectors.

![Shortcut card control examples](/img/design/v6/d52ab4a27e8b.webp)

> ① Card with a button
>
> ② Card with a switch
>
> ③ Card with selection controls

## Visual guidelines

- The minimum height of a shortcut card is `120 px`. The maximum height is `240 px` on round-screen devices and `290 px` on rectangular-screen devices. Measure card height from the top edge to the bottom edge, including top and bottom padding. Exclude the information area above the card and the spacing between cards.

![Shortcut card maximum height specification](/img/design/v6/5a3b70084410.webp)

> ① Round screen (`480 × 480 px`): Maximum card height is `240 px`.
>
> ② Rectangular screen (`390 × 450 px`): Maximum card height is `290 px`.

![Shortcut card minimum height specification](/img/design/v6/70cdae630123.webp)

> ① Round screen: Minimum card height is `120 px`.
>
> ② Rectangular screen: Minimum card height is `120 px`.

- Use `14 px` of padding on all four sides of every shortcut card, including cards in an empty state. Measure padding from the card edge to the content area. Keep the sizes and spacing of elements within the content area unchanged.

![Shortcut card padding specification](/img/design/v6/e4708c29fcea.webp)

- Focus the layout on core content. Use concise titles and body text. Shorten long text first, then choose an appropriate display method, such as truncation with an ellipsis or scrolling, for the context. For details, see [Design for multiple languages](../internationalization/interface-layouts.md#design-for-multiple-languages).

![Shortcut card text truncation example](/img/design/v6/ff88be41b740.webp)

![Shortcut card multi-line text example](/img/design/v6/59085f68d43d.webp)

![Shortcut card text scrolling example](/img/design/v6/e8886676f987.gif)

## Content layout

Choose a layout that suits the information or features your card presents. Use the corresponding templates as a starting point, and adapt them to your content.

### Plain text

![Plain text layout: title with supporting text](/img/design/v6/c311d523b00d.webp)

> ① Title with supporting text, such as calendar events and to-do items

![Plain text layout: title with large numbers](/img/design/v6/1fd273f7cdde.webp)

> ② Title with large numbers, such as flight information and pollen allergy indices

### Combinations

![Combination layout: text with icons or images](/img/design/v6/8acc7351d0ac.webp)

> ③ Text with icons or images, such as call history and weather

![Combination layout: text with charts](/img/design/v6/4271fb5ba834.webp)

> ④ Text with charts, such as sleep status, air pressure trends, and temperature

![Combination layout: text with controls](/img/design/v6/53d4ad1c38c5.webp)

> ⑤ Text with controls, such as breathing exercises, alarms, and to-do items

![Combination layout: vertically arranged equal information](/img/design/v6/0555ef7a16ed.webp)

> ⑥ Vertically arranged information of equal importance, such as workout records and weather metrics

![Combination layout: horizontally arranged equal information](/img/design/v6/9e97e66e36f2.webp)

> ⑦ Horizontally arranged information of equal importance, such as recent workouts, today's activity, and timers

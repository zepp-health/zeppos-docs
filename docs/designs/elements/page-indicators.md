---
sidebar_label: Page indicators
---

# Page indicators

## Scrollbar

### Definition

A scrollbar is a control that indicates the current position on a long vertically scrolling page.

![Page indicators](/img/design/v6/08649be0b509.webp)

### Usage guidelines
- When content overflows the display area, the scrollbar appears on entering the page; it hides after 2 seconds of inactivity and reappears on touch or crown interaction.
- The length of the track ② is fixed; the length of the thumb ① varies with the ratio of the visible area to the content—the longer the content, the shorter the thumb.

![Page indicators](/img/design/v6/499921586283.webp)

![Page indicators](/img/design/v6/6b75aab9e3c2.webp)

### Visual specifications
- On round screens, the scrollbar track spans 50°. The thumb spans at least 5°. Highlight the thumb in blue when users turn the crown or press a hardware button. Keep its default color during touch input.
- On rectangular screens, the ratio of the scrollbar track height to the screen height is 1:3.303. The minimum thumb height is 14 px. At this height, the thumb appears as a dot.
- Scrollbar color name: color_sys_scrollbar; background bar color name: color_sys_scrollbar bg.

![Page indicators](/img/design/v6/fa21a348a2c9.webp)

![Page indicators](/img/design/v6/993b55b4718a.webp)

## Horizontal page navigation

### Definition

A page indicator shows the number of horizontally arranged pages in a group and the current position.

### Usage guidelines
- When a group contains multiple horizontal pages, show page indicator dots at the top.
- Each dot represents one page in the group. Users can swipe left or right to switch pages. Whether they can also turn the digital crown to switch pages depends on how the feature is designed.

![Page indicators](/img/design/v6/3f0defd4226f.webp)

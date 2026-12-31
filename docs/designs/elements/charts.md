---
sidebar_label: Charts
---

# Charts

Charts present the values, distribution, trends, and relationships of data to help users understand information quickly.

## Components

A chart may contain ① a value axis, ② data graphics, ③ gridlines, ④ reference lines, ⑤ a time axis, and ⑥ data markers; choose according to the chart type and reading needs.

![Charts](/img/design/v6/3afea52c1ff7.webp)

## Line chart

A line chart shows trends in values over time or other continuous variables by connecting data points.

- Use horizontal gridlines to distinguish values when emphasizing the value scale

![Charts](/img/design/v6/ee694cea001b.webp)

- Use vertical gridlines to distinguish values when emphasizing time

![Charts](/img/design/v6/306b97881de3.webp)

![Charts](/img/design/v6/557679e8a5bd.webp)

- Keep line width and data marker size consistent across charts of the same type; different data series may use different colors. When using a fill gradient, keep it in the same color family as the corresponding line.

![Charts](/img/design/v6/4556cc0d2a08.webp)

## Bar chart

A bar chart compares values across categories or time intervals by the length of the bars, and is suited to comparing discrete data.

Choose the most appropriate time axis based on the time granularity.

- 24 bars

![Charts](/img/design/v6/8f1900193696.webp)

![Charts](/img/design/v6/2e811da8b498.webp)

- 7 bars

![Charts](/img/design/v6/1dbb64eee98c.webp)

![Charts](/img/design/v6/f8cbca33bd24.webp)

- Bar width and spacing should be consistent, and bar height should be mapped by a uniform value scale. Leave clear gaps between bars.

![Charts](/img/design/v6/bf85348813ec.webp)

## Pointer indicator

The pointer indicator shows the current value and the range it falls in.

![Charts](/img/design/v6/aaa787e5612f.webp)

![Charts](/img/design/v6/4c4b4e89bf48.webp)

## Usage guidelines

### General chart guidelines

- When gridlines are shown, the first and last labels on the time axis should align with the corresponding ticks or gridlines.

![Charts](/img/design/v6/4819d9e4f485.webp)

- The time axis should show the corresponding time format for different time systems (SC: Simplified Chinese, TC: Traditional Chinese, JP: Japanese).

![Charts](/img/design/v6/394da3ed785b.webp)

- ① The value axis and time axis should keep a consistent style.

![Charts](/img/design/v6/db85c67764e5.webp)

- Charts should change width and height according to usage, remain visually centered overall, and have some breathing room.

![Charts](/img/design/v6/7e62913344bb.webp)

- When no data is available, you can retain meaningful axes, tick marks, and gridlines. Use a consistent no-data message or placeholder. Never plot missing values as zero. Avoid connecting points across gaps unless the data supports doing so.

![Charts](/img/design/v6/9617627a2aba.webp)

> ① No data is available and the specific value cannot be obtained, so it should not be displayed.

### Semantic colors

The same metric or interval should use a consistent color meaning and reference the corresponding color name. Device display adaptation is managed by the unified color specification; color values should not be changed arbitrarily within an individual chart.

- Heart rate zones

![Charts](/img/design/v6/be7db7885062.webp)

- VO₂ max

![Charts](/img/design/v6/782a5ac276ce.webp)

- Training load

![Charts](/img/design/v6/7c7297b0ebf1.webp)

- Sleep

![Charts](/img/design/v6/f3c8f102a6a8.webp)

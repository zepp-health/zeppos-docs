---
sidebar_label: Cards
---

# Cards

A card groups related information and actions around one topic. It can contain text, icons, charts, and controls.

## Design principles
Keep each card focused on the key information and actions for its topic.

Establish a clear hierarchy so the most important information or action is easy to find.

If the card has no separate controls, the whole card can be tappable. If it contains buttons or switches, define separate targets to prevent conflicting actions.

## Anatomy

Cards can contain text, media, buttons, and other interface elements.

Text: Titles, subtitles, and descriptions.

![Cards](/img/design/v6/893c3c328a5a.webp)

Media: Icons, graphics, or charts.

![Cards](/img/design/v6/5c5cae028dca.webp)

Actions: Buttons and actionable icons.

![Cards](/img/design/v6/cb0c7db4b007.webp)

## Removing cards

On cards that support swipe-to-delete, swipe left to reveal the Delete button, then tap it to remove the card. The button is as tall as the card. See [Motion](../visual/animations.md).

Shortcut cards: Tap Edit at the bottom of the page, then tap Remove card above the card you want to remove. With hardware buttons, select Remove card and press SELECT. At least one card must remain. If you try to remove the last card, the watch displays “Can’t remove any more cards.” Tap Done or press BACK to exit edit mode.

![Cards](/img/design/v6/790a3769c93e.webp)

## Visual specifications

- Each card must fit on one screen. On round screens, cards must be at least 120 px high.
- Use 14 px of padding on all four sides of each card.
- Leave 16 px of vertical space between adjacent cards.
- On round screens, leave 22 px between each side of the card and the corresponding screen edge.

![Cards](/img/design/v6/baaaea3310cb.webp)

![Cards](/img/design/v6/534ef000312b.webp)

- Adapt the layout to the card’s content. Clearly distinguish the action area, if any, from the content area.

![Cards](/img/design/v6/70b2296fc4e0.webp)

Limit shortcut card titles to one line.

![Cards](/img/design/v6/e11b2e99af20.webp)

① If the title fits on one line, display it in full.

② If the title exceeds one line, truncate it with an ellipsis (…).

Scroll text that does not fit the card when wrapping is unsuitable and the full text is necessary.

![Cards](/img/design/v6/f7fb679cef33.webp)

Alarm cards support one line of text.

① Display text in full if it fits on one line.

② Scroll the text if it exceeds the available width.

![Cards](/img/design/v6/c83b8dc088cc.gif)

Phone contact cards support one line of text.

① Display text in full if it fits on one line.

② Scroll the text if it exceeds the available width.

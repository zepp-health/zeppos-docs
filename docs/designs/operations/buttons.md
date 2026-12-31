---
sidebar_label: Buttons
---

# Buttons

A button triggers a specific action; its icon or label should help users anticipate the result.

## Design principles
- Buttons should be clear and easy to understand, helping users quickly grasp their intent.
- Provide feedback for button interactions to reduce unnecessary actions and improve efficiency.
- Give buttons an adequate touch target. If a button looks small, you can enlarge its touch target. It must not overlap adjacent controls.
- Avoid using too many buttons. Control the number of buttons on a page, focus on the most important actions, and manage priority and complexity.
- Keep button order consistent across similar pages and adapt it to the reading direction of the interface language.

## Button types
Different button types have distinct styles to suit information delivery and action guidance needs in different scenarios. The main types are:

- Arc button
- Pill button
- Circular button
- Icon button
- Text button

## Arc button
An arc button floats fixed at the bottom of the screen and does not move with page scrolling; it has a strong informational role. Note: Arc buttons apply only to round screens.

![Buttons](/img/design/v6/83d65cb4394e.webp)

> ① The arc button floats above the interface content
> 
> ② Example: an arc button with a single action, used to inform in a dialog.
> 
> ③ Example: an arc button with two actions, used on a confirmation page.

## Pill button
Pill buttons carry general actions and, by usage scenario, are divided into ① standard, ② emphasized, and ③ ④ warning buttons. When a page needs to offer multiple action options at once, pill buttons are recommended.

![Buttons](/img/design/v6/f42e03fba022.webp)

> ① Standard button
> 
> ② Emphasized button
> 
> ③ Warning button (standard)
> 
> ④ Warning button (emphasized)

- Use text or icons to represent the action or function a button carries. For common, easily understood, unambiguous meanings, an icon may be used; for more complex or uncommon actions, text is recommended.

![Buttons](/img/design/v6/1e71d18abd13.webp)

> ① Standard button (icon type)
> 
> ② Emphasized button (text type)
> 
> ③ Warning button (text type)

- A pill button can stay fixed in place or scroll with the page.

![Buttons](/img/design/v6/82fe2578c4a1.webp)

## Circular button
Circular buttons suit smaller screen spaces. Use an icon to represent the action; avoid text inside a circular button. Circular buttons come in multiple sizes—choose a size based on the action's level in the page information to emphasize or de-emphasize it.

![Buttons](/img/design/v6/b66400683e13.webp)

![Buttons](/img/design/v6/a356fb815e6b.webp)

> ① Circular buttons of different sizes
> 
> ② Circular buttons of the same size on round screens
> 
> ③ Circular buttons of the same size on rectangular screens

## Icon button
An icon button uses an icon to represent an action and suits space-constrained scenarios with clear meaning; keep it clearly distinct from non-interactive icons.

![Buttons](/img/design/v6/6e09cc17df0f.webp)

![Buttons](/img/design/v6/51a3135cf7df.webp)

## Text button
A text button is typically used for actions that need to be de-emphasized, such as information entry points or secondary actions.

![Buttons](/img/design/v6/02b7cc0f5554.webp)

> ① Example: a text button
> 
> ② Example: a pill button
> 
> ③ Example: a circular button

## Usage guidelines
- Choose the appropriate button form based on the level of the action, taking into account screen space and interface layout.
- For common, easily understood, unambiguous meanings, prefer an icon; for more complex or uncommon actions, text is recommended.
- When a page contains actions at multiple levels, different button types may be combined.
- By usage scenario, buttons are divided into standard, emphasized, and warning types, each with a distinct color scheme.

![Buttons](/img/design/v6/a3613a68ab0b.webp)

> ① ② Standard button examples
> 
> ③ ④ Emphasized button examples
> 
> ⑤ ⑥ Warning button examples

- Except for text buttons, limit button labels to two lines. Shorten the label first. If it still doesn’t fit, truncate it with an ellipsis (…).

![Buttons](/img/design/v6/a9ead13a6770.webp)

> ① Illustration of the maximum character count
> 
> ② Truncated display style

## Visual specifications
- Keep button labels on one line whenever possible. Use no more than two lines. Truncate overflowing text with an ellipsis (…).

![Buttons](/img/design/v6/76264672b3ad.webp)

> ① Do: Single-line button text
> 
> ② Do: Two-line button text
> 
> ③ Don't: Button text exceeding 2 lines

![Buttons](/img/design/v6/449be8744638.webp)

> ① Example: button text content
> 
> ② Correct: truncate text exceeding 2 lines with an ellipsis at the end
> 
> ③ Incorrect: showing 3 lines of text on a button

- If a feature defines a theme color, set the background of the emphasized button to that theme color.

![Buttons](/img/design/v6/e9a5b4fefdac.webp)

> ① The measure button of the blood oxygen feature uses the feature's theme red
> 
> ② The snooze button of the alarm feature uses the feature's theme blue-green

- Buttons have three interaction states: default, disabled, and pressed.

![Buttons](/img/design/v6/8081cc4aaf3a.webp)

> ① Pill button in default state
> 
> ② Pill button in disabled state
> 
> ③ Pill button in pressed state

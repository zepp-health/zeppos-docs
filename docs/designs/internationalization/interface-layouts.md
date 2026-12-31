---
sidebar_label: Layout
---

# Layout

## Separate text from images

Keep text editable. If text appears over an image, place it on a separate layer rather than embedding it in the image.

![Layout](/img/design/v6/896dc303ef95.webp)

## Design for multiple languages

Text length and glyph height vary by language. Allow layouts to expand, wrap text, and adjust line height. Define when each layout should truncate or scroll.

**Allow room for text expansion**

Leave room in the English layout for longer translations. Verify the result with pseudolocalization and target-language testing.

![Layout](/img/design/v6/6cad3de9883b.webp)

**When text exceeds its container width, choose a strategy that fits the context:**

1. Truncate with an ellipsis (…)
2. Scroll horizontally
3. Wrap to a limited number of lines
4. Wrap without a line limit

**Truncating with an ellipsis**

When a summary cannot wrap or scroll, truncate it with an ellipsis (…). Provide a way to read the full text where appropriate.

![Layout](/img/design/v6/ee65a065bdfe.webp)

> ① An ellipsis (…) indicates that more text is available.
> 
> ② Example: The status bar title “Watch face & Time” is truncated to “Watch face & …”.

**Scrolling text**

Use horizontal scrolling when the text must be readable in full and cannot wrap.

![Layout](/img/design/v6/75a679cb60cd.webp)

> ① Scrolling text
> 
> ② On the barometer page, the French title “Pression atmosphérique” scrolls horizontally when it exceeds the available width.

For scrolling parameters, see [Motion — Scrolling text](../visual/animations.md#scrolling-text).

**Wrapping with a line limit**

Set the maximum number of lines to suit the container and its context.

![Layout](/img/design/v6/16523cfc5d99.webp)

> ① App list: App names can wrap to two lines.
> 
> ② Settings: Setting names can wrap to three lines.

**Wrapping without a line limit**

If the container has no length limit, wrap the text so that users can read it in full. Keep the wording concise even when space is available.

![Layout](/img/design/v6/0561e5e33561.webp)

> ① Message on an error page
> 
> ② Full notification text

**Wrapping long words**

Break lines between words whenever possible. Avoid splitting individual words.

![Layout](/img/design/v6/b6005541f93c.webp)

> ① Example app name: Fréquence Cardiaque
> 
> ② Break the line between words.
> 
> ③ Avoid splitting a word.

For exceptionally long words, use the target language’s hyphenation rules where supported. For URLs, code, and other strings that cannot be hyphenated, choose wrapping, scrolling, or truncation according to context.

![Layout](/img/design/v6/3f35f0a7e944.webp)

> ① Example: Microminiaturization
> 
> ② Follow the language’s hyphenation rules. Do not insert hyphens manually at arbitrary line breaks.

## Right-to-left layouts

Adapt reading order and navigation for right-to-left (RTL) scripts. Preserve the correct direction of embedded numbers, Latin text, and proper names.

![Layout](/img/design/v6/8f970d81b2e5.webp)

> ① When the interface direction changes, preserve the direction of untranslated text and numbers, even within a phrase.
> 
> ② Adapt forward and back actions to RTL navigation.
> 
> ③ Move nondirectional icons without mirroring their shapes.
> 
> ④ Adapt icons that indicate reading or navigation direction. Do not automatically mirror icons that indicate a fixed physical direction.
> 
> ⑤ A translated label in an RTL script reads from right to left.

### Examples

**Volume slider**

Verify the layout and direction of increasing volume against the system’s RTL rules. Do not mirror a speaker icon solely because the language changes: it does not indicate reading or navigation direction.

![Layout](/img/design/v6/58f76c4e9440.webp)

> ① Left-to-right (LTR) layout   ② RTL layout. Check icons, layout, and the direction in which values increase separately.

**Switches**

In RTL layouts, move the switch from the right side of the list item or card to the left. Mirror the thumb position as well: the thumb is on the left when the switch is on and on the right when it’s off.

![Layout](/img/design/v6/0f81457514d3.webp)

> ① On (LTR)   ② Off (LTR)   ③ On (RTL)   ④ Off (RTL)

**Floating buttons**

Mirror the positions of adjacent icons.

![Layout](/img/design/v6/5c40baf1d852.webp)

> ① Icons in an LTR layout   ② Icons in an RTL layout

**Scrollbars**

Place the scrollbar on the left side of the page.

![Layout](/img/design/v6/053e7fef3857.webp)

**Quick replies**

Adapt the input field, cursor, and delete control for RTL. Use bidirectional text handling to display text and emoji in their proper order. Do not reverse the character or emoji sequence.

![Layout](/img/design/v6/aeafe488abd6.webp)

> ① Tap an emoji   ② Enter text   ③ Content exceeds the screen width

**Top status bar (rectangular screens)**

Mirror the positions of the time and page title.

![Layout](/img/design/v6/cb1f02204530.webp)

> ① LTR layout   ② RTL layout

**Progress indicators**

Clocks still run clockwise. Do not mirror an indicator of elapsed time to match reading direction. Adapt other progress indicators according to their meaning and the system rules.

![Layout](/img/design/v6/8447a541ec89.webp)

![Layout](/img/design/v6/f95b259f3595.webp)

> ① For progress unrelated to time, follow the control’s meaning and system rules. Mirroring is not always appropriate.

**Symbols and units**

Use locale-aware number formatting for digits, percent signs, plus and minus signs, and units. Check mixed-direction text. Never implement RTL by reversing strings.

![Layout](/img/design/v6/a86bb9424f1a.webp)

> ① Format the value and unit for the target locale. Do not reverse the unit text.

![Layout](/img/design/v6/7dabef482bb8.webp)

> ② The locale determines the position and spacing of the percent sign. Neither “%46” nor “46%” applies to all locales.

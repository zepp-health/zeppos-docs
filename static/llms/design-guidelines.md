> **[Context]** Runtime: UI/UX Design Specifications (Zepp OS 6.0) | App Kind: Mini Program / Watchface | Min API_LEVEL: 1.0 | Permission: None | Anti-Hallucination: Reflects current Zepp OS 6.0 design guidelines only (`docs/designs/v5/**` legacy archive is excluded).

# Zepp OS 6.0 Design Guidelines

## Zepp OS 6.0 Design Guidelines

_Source: `docs/designs/index.md`_

> **Version Note**
>
> This section documents the **Zepp OS 6.0** design guidelines. For previous specifications, see [Zepp OS 5.0 legacy design specifications](https://docs.zepp.com/docs/designs/v5/).

Zepp OS is a health management system for smartwatches. It puts health at the center of the watch experience and supports mini programs through ZMPF, its lightweight app development framework.

These guidelines bring design and development guidance together so teams can build consistent, high-quality apps and avoid duplicating work.

**Design guidelines:** Explore interface hierarchy and navigation, interaction, visual design, templates, basic elements, customization, internationalization, and accessibility. Use the design checklist to review your work.

**[Design resources](https://docs.zepp.com/docs/designs/download/):** Download official font resources.

---

## Interface framework

_Source: `docs/designs/structure/interface-framework.md`_

[Image: Interface framework]

The diagram centers on the watch face. Lines show navigation paths, not display layers. To open Notification Center from Quick Access, tap the notification card. You can’t swipe sideways to open it.

## The watch face and adjacent pages

The table shows the default New Launcher layout. Button actions apply to four- and five-button watches. Users can customize what a short press of SELECT or BACK does on the watch face.

| Destination | From the watch face | Back to the watch face |
| --- | --- | --- |
| Workout list | Swipe right or press SELECT. | Swipe left or press BACK. |
| App list | Swipe left or press BACK. | Swipe right or press BACK. |
| Quick Access | When notifications are present, swipe down or press UP. | Swipe up or press DOWN. |
| Control Center | When there are no notifications or notifications are off, swipe down or press UP. | Press BACK. |
| Shortcut cards | Swipe up or press DOWN. | On the first card, swipe down or press UP. |

Users can’t swipe horizontally in a loop between the workout and app lists or vertically in a loop between Control Center and shortcut cards. Match the transition direction to the page’s position relative to the watch face.

## Quick Access and Notification Center

When notifications are present, swipe down or press UP in Quick Access to open Control Center. Tap the notification card or press SELECT to open Notification Center with the latest notification in view, still collapsed. Users can also tap the notification dot on the watch face to open Notification Center.

Leaving Control Center: Swipe up or press DOWN. If there are notifications at that point, Quick Access opens. Otherwise, the watch face appears.

Leaving Notification Center: Swipe down or press UP to return to Quick Access. At the end of the notification list, swipe up again or press DOWN to return to the watch face.

When notifications are off, Control Center replaces Quick Access. The system hides the entry to Notification Center and the notification dot.

Press BACK in Notification Center, Quick Access, Control Center, or shortcut cards to return to the watch face. While editing Control Center or shortcut cards, pressing BACK only exits edit mode.

---

## Page hierarchy and types

_Source: `docs/designs/structure/page-types.md`_

Display layers determine which page appears in front when pages overlap. Navigation levels describe parent–child relationships. The table groups pages by display layer, content, and purpose. From back to front, the layers are L1 (content), L2 (overlays), and L3 (topmost system layer).

<table><thead><tr><th>Display layer</th><th>Page type</th><th>Swipe right to go back or dismiss</th><th>Return to watch face</th><th>Description</th><th>Examples</th></tr></thead><tbody><tr><td>L3</td><td>Persistent page</td><td>Not supported</td><td>Not supported</td><td>Use for tasks that cannot be interrupted. The page stays visible until the task ends. The task determines which page appears next.</td><td>Update in progress</td></tr><tr><td rowspan="4">L2</td><td>Task dialog</td><td>Not supported</td><td rowspan="4">Dismisses the current dialog without returning to the watch face</td><td>Use for important tasks that require immediate attention. The dialog interrupts the current activity and can be dismissed only after the user completes the required action.</td><td>Alarm</td></tr><tr><td>Alert dialog</td><td>Not supported</td><td>Prompts the user to choose an option or confirm an action based on their current state or the outcome of an action.</td><td>Battery life warning</td></tr><tr><td>Notification dialog</td><td>Supported</td><td>Shows a notification or system status without requiring a response. Notification dialogs don’t appear when notifications are off.</td><td>Goal reached</td></tr><tr><td>System-wide message</td><td>Supported</td><td>Briefly shows a full-screen status message. Missing the message does not affect the current task or its outcome.</td><td>New record</td></tr><tr><td rowspan="3">L1</td><td>Standard page</td><td>Supported</td><td rowspan="2">Supported</td><td>Use for most main app pages.</td><td>Health apps, mini programs, and lifestyle apps</td></tr><tr><td>Ongoing activity page</td><td>Not supported</td><td>Shows a task or state that continues over time, such as a timer or a workout.</td><td>Timer running, workout in progress</td></tr><tr><td>Base layer</td><td>/</td><td>/</td><td>The watch face is the starting point for system navigation. Users can move from the watch face to adjacent system pages.</td><td>Watch face and shortcut cards</td></tr></tbody></table>

---

## Page relationships and transitions

_Source: `docs/designs/structure/switching-pages.md`_

## Peer pages

Peer pages share a navigation level. Examples include moving horizontally between workout pages and vertically between content pages.

[Image: Peer page transition]

## Parent and child pages

- Open a child page to explore content one level deeper.
- Going back from a child page returns to its parent.

## Sequential flows

Move forward or back through a fixed sequence of steps, such as setting height and then weight.

## Navigating across levels

Users can go directly to a page at another navigation level. Unless otherwise specified, going back returns to the starting page. For example, if users open a specific app page from the watch face, going back returns to the watch face.

- Unless otherwise specified, going back returns directly to the watch face when users touch and hold a control in Control Center to open a page or open a page that supports going back from the status list. Neither Control Center nor the status list reopens.

[Image: Parent-child page transition]

## Overlay pages

The example below shows how a persistent page appears over the current page.

[Image: Overlay page entry transition]

---

## Usage guidelines

_Source: `docs/designs/structure/usage-specifications.md`_

- Within a display layer, the most recently opened page appears in front. A page on a lower layer cannot cover one on a higher layer.
- Pages that support swiping right to go back or dismiss slide in from the right. For Launcher pages, the transition direction depends on the page’s position relative to the watch face. See [Interface framework](https://docs.zepp.com/docs/designs/structure/interface-framework/).
- Persistent pages appear over the current page. Users can’t swipe right to go back or dismiss them. See [Overlay pages](https://docs.zepp.com/docs/designs/structure/switching-pages/#overlay-pages) for the entry transition.
- For dialog definitions and usage guidelines, see [Dialogs](https://docs.zepp.com/docs/designs/template/pop-up-windows/).

---

## Digital crown

_Source: `docs/designs/interaction/digital-crown.md`_

Turn the digital crown to scroll, switch options, or adjust values. Apps can provide feedback when the crown starts or stops turning.

## Design principles

- At low rotation speeds, content should scroll continuously and smoothly with the crown, without jumping.
- When scrolling stops, match the deceleration animation to the crown’s rotation speed just before it stopped.
- Crown rotation should feel roughly the same across pages.
- In the app list, respond promptly to deliberate turns of the crown and keep the page steady during accidental movements.

## General page rules

- Lists

<table><thead><tr><th>List style</th><th>Description</th><th>Scroll direction</th><th>Snap to nearest element</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th><th>Deliberate rotation</th></tr></thead><tbody><tr><td>[Image: Digital crown]</td><td>Support crown scrolling. When rotation stops, center the nearest item.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Supported</td><td>Adjust as needed. Provisional setting: two screenfuls per full turn.</td><td>Required</td><td>Supported</td><td>No</td><td></td></tr></tbody></table>

- Long pages

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Snap to nearest element</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Continuous long page</td><td>[Image: Digital crown]</td><td>Content scrolls smoothly within the page.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Not supported</td><td>Adjust as needed. Provisional setting: two screenfuls per full turn.</td><td>Required</td><td>Supported</td><td>No</td></tr><tr><td>Paginated long page</td><td>[Image: Digital crown]</td><td>Support crown input and snap to the nearest page when rotation stops. Allow continuous scrolling when there are more than two pages.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Supported</td><td>Adjust as needed. Provisional setting: two screenfuls per full turn.</td><td>Required</td><td>Supported</td><td></td></tr><tr><td>Horizontally paginated long page</td><td>[Image: Digital crown]</td><td>Users can’t turn the crown to switch pages in this layout.</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr></tbody></table>

- Dialogs

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Snap to nearest element</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Dialog with side-by-side buttons</td><td>[Image: Digital crown]</td><td>Support crown scrolling when the content doesn’t fit on one screen.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Not supported</td><td>Adjust as needed. Provisional setting: two screenfuls per full turn.</td><td>Required</td><td>Supported</td><td>No</td></tr><tr><td>Single-button dialog</td><td>[Image: Digital crown]</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Two-button dialog</td><td>[Image: Digital crown]</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Three-button dialog</td><td>[Image: Digital crown]</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>

- Pickers

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Snap to nearest element</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Time picker</td><td>[Image: Digital crown]</td><td>Time, date, and goal pickers: Select the topmost available control first. If the controls are side by side, select the leftmost one. The crown adjusts only the selected control. Swiping on another control selects it and adjusts its value in the same gesture.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Supported</td><td>Adjust as needed. Provisional setting: ten items per full turn.</td><td>Required</td><td>Not supported</td><td>No</td></tr></tbody></table>

- Sliders

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Slider</td><td>[Image: Digital crown]</td><td>Use a slider to adjust a value such as volume or brightness. Users can swipe up or down anywhere on the screen to adjust the slider. On devices with a digital crown, users must be able to turn the crown to adjust the slider. You can also support adjustment with hardware buttons where appropriate.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>One full turn covers the entire range (100%).</td><td>Required</td><td>Not supported</td><td>No</td></tr></tbody></table>

- Horizontal pickers

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Horizontal picker</td><td>[Image: Digital crown]</td><td>Use a horizontal picker to browse and select items such as watch faces.</td><td>Turning the crown upward has the same effect as swiping left. Preserve this relationship even after a change of screen orientation.</td><td>One full turn advances ten items.</td><td>Required</td><td>Supported</td><td>No</td></tr></tbody></table>

---

## Gyroscope and accelerometer

_Source: `docs/designs/interaction/gyroscope-accelerometer.md`_

Combine accelerometer and gyroscope data to identify posture, movement, and activity. For example, a workout app can recognize indoor cycling, outdoor running, or yoga in real time.

## Design principles

- Translate sensor readings into feedback that users understand. For example, a sleep app can summarize sleep patterns from measurements.
- Do not rely on movements that are hard to repeat reliably as the primary input for complex or fine operations; offer a touch or hardware button alternative.

---

## Hardware buttons

_Source: `docs/designs/interaction/physical-buttons.md`_

The number of hardware buttons varies by device. Use them to control power, go back, confirm a selection, or launch a shortcut.

## Design principles

- Provide clear visual feedback in response to hardware button interactions.
- Keep the default behavior of similar buttons consistent. Let users customize shortcuts, and avoid assigning multiple actions to a button if that could cause confusion.

## Naming

Button configurations depend on the number of hardware buttons on the watch. Use the following naming rules in the interface:

- If a button has a printed label, keep the interface name consistent with the printed label, such as SELECT or BACK.
- If a button has no printed label, name it by position, such as the upper button, lower button, or side button. Do not name a button after a software feature that changes with the context.

A hardware button can be a standard button that doesn’t turn or a digital crown that users can turn and press. Pressing the crown works like pressing a standard button. Use these names:

- One button: side button. Depending on the model, it’s a standard button or a digital crown.
- Two buttons: upper and lower buttons. Depending on the model, the upper button is a standard button or a digital crown.
- Three buttons: upper button (sport button), middle button, and lower button; the middle button is the digital crown.
- Four buttons: SELECT, BACK, UP, and DOWN. All four are standard buttons. There’s no digital crown.
- Five buttons: SELECT, BACK, middle button, UP, and DOWN; the SELECT button doubles as the digital crown.

## Usage guidelines

For a short press, press and release the button quickly. For a long press, hold it for the specified duration. For a double press, press it twice in quick succession. When the screen is off or in always-on display (AOD) mode, hold a button with an assigned shortcut for 1 second to wake the screen and open the destination in one action.

Apps can customize short presses and 1-second holds. Unless an app specifies otherwise, use the following defaults.

### Two buttons: button mode

| Action | JS app |
| --- | --- |
| Press the upper button | Confirm the current selection. |
| Press the lower button | Go back one level. |
| Hold the lower button for 1 second | Return to the watch face. |

### Four buttons

These are the default actions in New Launcher. Some watches label SELECT as SEL.

| Short press | Watch face | Other pages |
| --- | --- | --- |
| SELECT | Open the workout list (customizable). | Confirm the current selection. |
| BACK | Open the app list (customizable). | Exit edit mode first if editing. On other standard pages, go back one level. |
| UP | Open Quick Access if there are notifications. Otherwise, or if notifications are off, open Control Center. | Go to the previous item, scroll up, or operate a picker. |
| DOWN | Open shortcut cards. | Go to the next item, scroll down, or operate a picker. |

**Press and hold**

| Hold for 1 second | Action |
| --- | --- |
| SELECT | Run the assigned shortcut. |
| BACK | Return to the watch face. |
| UP | Turn on the LED flashlight if available. Otherwise, run the assigned shortcut. |
| DOWN | Run the assigned shortcut. |

### Five buttons

These are the default actions in New Launcher. SELECT doubles as the digital crown.

| Short press | Watch face | Other pages |
| --- | --- | --- |
| SELECT | Open the workout list (customizable). | Confirm the current selection. |
| BACK | Open the app list (customizable). | Exit edit mode first if editing. On other standard pages, go back one level. |
| UP | Open Quick Access if there are notifications. Otherwise, or if notifications are off, open Control Center. | Move up or go to the previous item. Increase the value on a value setting page. |
| DOWN | Open shortcut cards. | Move down or go to the next item. Decrease the value on a value setting page. |
| Middle button | Run the assigned shortcut. | Run the assigned shortcut. |

**Press and hold**

| Hold for 1 second | Action |
| --- | --- |
| SELECT | Run the assigned shortcut. |
| BACK | Return to the watch face. |
| UP | On watches with an LED flashlight, turn it on. This shortcut can’t be customized. On other watches, run the assigned shortcut. |
| DOWN | Run the assigned shortcut. |
| Middle button | Lock or unlock the watch outside a workout. During a workout, use the configured lock behavior. |

---

## Touch input

_Source: `docs/designs/interaction/screen-touch-control.md`_

Users interact with onscreen content and controls by tapping, swiping, or touching and holding.

## Design principles

- Make standard gestures work consistently across devices.
- Avoid assigning nonstandard actions to standard gestures.

## Usage guidelines

### Tap

Tap a control to perform its action. For example, tap an app icon to open the app.

### Swipe

A swipe is a gesture in which a finger touches the screen and then moves in a direction. On wearables, swipes commonly switch pages or browse the content of the current page.

- Switch pages: Swipe right on the watch face to open the workout list or left to open the app list. Swipe in the opposite direction to return to the watch face.
- Browse part of a page: Swipe horizontally in a scrollable region of a page to see more content without switching pages. For example, swipe in the hourly forecast area of Weather to see forecasts for different times of day.
- Browse a long page: When content exceeds one screen, swipe up or down in the content area to scroll through the current page and see more content.

### Edge swipe

Swipe inward from the edge of the screen to open a system feature or return to the previous page.

- Swipe up to view shortcut cards. Swipe down to open Quick Access if there are notifications. If there are none or notifications are off, swiping down opens Control Center directly.
- On app pages that support swiping right to go back, swipe right from the left edge of the screen to return to the parent page.

### Touch and hold

To touch and hold, keep your finger still on an onscreen item until it responds.

- Use a consistent hold duration of 1 second. The watch performs the action as soon as that time elapses.

[Image: Touch input]

---

## Motion

_Source: `docs/designs/visual/animations.md`_

Zepp OS motion centers on nature and space, helping users understand interface changes and complete actions through physics-based movement, clear hierarchy transitions, and moderate feedback.

**Natural**: Follow the physical laws of nature and perceive changes in real-world elements, so users can recognize, understand, and accept them more quickly.

**Spatial**: Use motion to build a sense of visual depth, reinforce page structure and parent-child relationships, and establish a sense of space and order, giving users a more direct understanding of the connections between interfaces.

**Transparent**: The best motion is motion the user barely notices—subtle and unobtrusive, perceived only when needed, simple and moderate, and perfectly balanced.

## Design principles
### Natural and smooth

Motion should remain continuous, with speed and trajectory matching user expectations; avoid sudden starts, stops, or changes in direction.

[Image: Motion]

### Clear hierarchy

Motion should accurately express page hierarchy and navigation direction, enabling users to judge where content enters from and exits to.

[Image: Motion]

### Stay restrained

Wearable devices have limited display space and performance, so motion should be simple and moderate and avoid too many simultaneous dynamic elements. Motion duration must not block actions, and decorative motion must not interfere with reading information.

[Image: Motion]

## Illustration motion

Illustration motion explains processes, gives feedback on states, or provides guidance, helping users understand features and flows.

- Waiting motion

Waiting motion gives feedback on measurement or loading progress, reducing uncertainty during the wait.

[Image: Motion]

- Celebration motion

Celebration motion provides positive feedback when a goal is achieved or a key process completes.

[Image: Motion]

- Guidance motion

Guidance motion explains how to perform an action and helps users complete tasks; it should not replace necessary text instructions.

[Image: Motion]

## Control motion

Control motion provides feedback on state changes and the results of user actions. For example, it can show when an item is selected, deselected, or deleted, or when a toast appears.

- Radio button

[Image: Motion]

- Checkbox

[Image: Motion]

- Card deletion

[Image: Motion]

- App deletion

[Image: Motion]

- List drag

[Image: Motion]

- Toast

[Image: Motion]

## Page motion

Use motion to show page hierarchy and the direction of navigation. Reverse the entry transition when users retrace the same path. In New Launcher, each page moves according to its position relative to the watch face. The workout list slides in from the left and exits to the left. The app list slides in from the right and exits to the right.

[Image: Motion]

## Scrolling text

If text doesn’t fit and can’t wrap, you can scroll it horizontally in a loop. Move the text one screen width every 6,800 ms (about 71 px/s on a 480 px wide screen). After each cycle, return the text to its starting position and pause for 2,000 ms before scrolling again.

[Image: Motion]

Apply a fade-out mask to the end of the scrolling text.

[Image: Motion]

> ① Use a square mask with sides equal to the height of one line of text (a).
>
> ② In a square of side length a, apply a horizontal gradient from opaque black on the right to transparent on the left.

## Usage guidelines

### Motion duration

Match the duration to the extent of the change and the pace of the task. Avoid animations that are too fast to notice or so slow that they delay user actions.

Choose one of the four durations below based on the type and scope of the change. For longer animations, increase the duration in 100 ms increments.

Use these durations as a guide:

[Image: Motion]

- Minimum (100 ms): Use when controls appear or disappear.
- Short (200 ms): Use for simple interactions, such as selecting one or more options.
- Standard (300 ms): Use for toasts, page transitions, and deletion animations.
- Long (400 ms): Use for charts and indicators.
- Custom duration: Use for animated illustrations or icons that need to show a complete sequence, such as how to put on a watch.

[Image: Motion]

### Easing curves

Objects in the real world need time to accelerate or decelerate; interface motion uses easing curves to simulate this change, making starts and stops more natural.

- Position motion

Position motion uses ease-in-out, cubic-bezier(0.42, 0, 0.58, 1).

[Image: Motion]

- Entrance motion

Entrance motion uses ease-out, cubic-bezier(0, 0, 0.58, 1).

[Image: Motion]

- Exit motion

Exit motion uses ease-in, cubic-bezier(0.42, 0, 1, 1).

[Image: Motion]

---

## Color

_Source: `docs/designs/visual/color.md`_

Color communicates meaning, establishes hierarchy, and helps people recognize a brand. The Zepp OS palette draws on nature and everyday life: soft light, translucent materials, and varied hues give the interface a light, warm appearance. This section defines color roles, use cases, naming, and usability requirements.

## Design principles

- Use natural base colors for warmth. Draw on the rhythm and energy of movement for accents that highlight key metrics, progress, and changes in state.
- Give different features distinct theme colors so that apps remain recognizable and offer a range of visual styles.
- Consider how users interpret each color. Keep the palette of an app icon consistent with the pages it opens.
- Test colors in the situations where people will use the watch.

## System colors

System colors communicate hierarchy, interaction states, and system feedback. They include accent colors, warning colors, control colors, and colors for basic graphics.

[Image: Color]

**Examples**

[Image: Color]

[Image: Color]

> ① Switch
>
> ② Delete button

## Text colors

Use semantic text colors to distinguish levels of information and interaction states in titles, body text, supporting text, and button labels.

[Image: Color]

**Usage example:**

[Image: Color]

## Auxiliary colors

Auxiliary colors supplement system colors for data visualization and specific feature scenarios.

[Image: Color]

**Usage example:**

[Image: Color]

## Sport icon colors

Defines the colors of icons for different sport types, mainly used in sport-related features.

[Image: Color]

**Usage example:**

[Image: Color]

[Image: Color]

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

[Image: Color]

> ① ② List: default state
>
> ③ ④ List: pressed state

- For the 'disabled state', reduce the overall brightness of the control by 30–50%, and for highlighted controls, replace the highlight color with a grayscale color.

[Image: Color]

[Image: Color]

> ① Radio button: default state
>
> ② Radio button: disabled state

## Color naming and usage
Page elements should call colors by semantic role rather than referencing color values directly; use the unified naming format `color_<category>_<role>`. Use lowercase names with underscores between words, for example outdoor_running, so that design files and code use consistent naming.

- For 'system colors' and 'text colors':

[Image: Color]

> ① Fixed prefixes color_sys and color_text
>
> ② Color meaning/purpose, for example warning, link, page_bg

- For 'sport icon colors':

[Image: Color]

> ① Fixed prefix color_sport
>
> ② Sport type, for example dancing, outdoor running

- For 'auxiliary colors':

[Image: Color]

> ① Fixed prefix color_aux
>
> ② Color index, for example 01, 02

## Color usability
To ensure information readability and the complete display of visual elements, follow these principles when using colors:

- Avoid using low-grayscale colors over large areas (RGB values between 1 and 46).

[Image: Color]

> ① Do not let RGB values fall between 1 and 46

- Avoid gradients with an excessively wide span. In addition, test the colors you use on a real device to ensure they display correctly.

[Image: Color]

> ① Do not use gradients with an excessively wide span.

- Use a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text, icons, and essential control boundaries. Don’t rely on color alone to communicate a state or result. For exceptions, see [Accessibility](https://docs.zepp.com/docs/designs/accessibility/).

[Image: Color]

> ① Button label: button background = 12.63
>
> ② Button label: button background = 1.74
>
> ③ Normal text must have a contrast ratio of at least 4.5:1 against its background. Large text requires at least 3:1.

## App feature theme colors
Give each feature a distinct theme color. Use it consistently in the app icon and in related screen elements, such as feature icons, buttons, and illustrations.

**Usage example: Set different theme colors for different app feature pages**

[Image: Color]

[Image: Color]

> ① ② Sport features: buttons use green
>
> ③ Alarm feature: buttons use blue-green
>
> ④ Calendar feature: the selected date state uses red

**Usage example: App feature icons and their feature pages maintain continuity and consistency in color usage.**

[Image: Color]

> ① Alarm feature button
>
> ② Alarm app icon

---

## Typography

_Source: `docs/designs/visual/font.md`_

Zepp OS uses three typeface families—Noto Sans, Zepp OS Number, and Zepp OS Number Condensed—and you should choose among them based on text type and usage scenario.

- Noto Sans
- Zepp OS Number
- Zepp OS Number Condensed

[Image: Typography]

**Noto Sans**

Noto Sans is the system default typeface, available in Regular and Medium weights, and is suited to general text such as titles, body text, labels, and supporting information. Regular is used for body text and supporting information; Medium is used for titles or short text that needs emphasis.

[Image: Typography]

**Zepp OS Number**

Zepp OS Number is the key numeric typeface, available in Regular and Bold weights, and is suited to health and activity data such as heart rate and step count. Use it only for numbers and their units or symbols, not for titles or long text.

[Image: Typography]

[Image: Typography]

> ① Heart rate value in the Heart Rate app, using the Zepp OS Number typeface
>
> ② Step count value in the Today's Activity app, using the Zepp OS Number typeface

**Zepp OS Number Condensed**

Zepp OS Number Condensed is a narrow numeric typeface, available in Regular and Bold weights, and is suited to key data that is space-constrained during workouts, shown side by side, or needs to be scanned quickly, such as pace, distance, and duration. Use it only when you need to increase the amount of information per unit of space; do not choose it solely because of a 'sport scenario'.

[Image: Typography]

[Image: Typography]

> ① During a workout, data information uses the Zepp OS Number Condensed typeface for clearer number recognition and information emphasis.
>
> ② After a workout, use the Zepp OS Number Condensed typeface to draw attention to key results.

## Font sizes
Zepp OS offers six system font sizes.

The following values are based on a round screen of 480 × 480 px and 323 ppi as a reference. Devices with other sizes and pixel densities should call the corresponding font styles and adaptation rules.

| Text styles | xSmall | Small | Default | Medium | Large | xLarge |
|-|-|-|-|-|-|-|
| Supporting text 2 (caption2) | 20 | 22 | 24 | 26 | 29 | 31 |
| Supporting text 1 (caption1) | 22 | 25 | 28 | 31 | 34 | 36 |
| Subtitle (subtitle) | 26 | 29 | 32 | 35 | 38 | 42 |
| Body text (body) | 29 | 32 | 36 | 40 | 43 | 47 |
| Title 2 (title2) | 32 | 36 | 40 | 44 | 48 | 52 |
| Large title (largeTitle) | 41 | 43 | 48 | 53 | 58 | 62 |

## Line height

To ensure the complete display of multilingual text and maintain a consistent reading rhythm, the line height of Noto Sans is divided into three categories according to the vertical space required by each writing system.

① Regular-height text  Line height = font size × 1.16

Scripts in this category have structures close to English, including the Latin alphabet (except Vietnamese), Greek, Cyrillic, Hebrew, Armenian, and Georgian.

② Text requiring expanded line height  Line height = font size × 1.32

Scripts in this category have taller glyph structures that need extra vertical space, commonly found in South Asian, Southeast Asian, and some East Asian writing systems.

③ CJK text  Line height = font size × 1.25

Chinese, Japanese, and Korean are dense square scripts. Although their characters have a large visual footprint, their vertical requirements differ from those of tall scripts and need to be set separately to maintain the rhythm and breathing room between blocks of text.

- See the table below for the classification of currently supported languages:

| Category | Language | Font line height |
|-|-|-|
| Regular-height text | English, Spanish, German, French, Italian, Portuguese (Brazil/Portugal), Dutch, Hungarian, Czech, Polish, Slovak, Turkish, Russian, Ukrainian, Serbian, Hebrew, Romanian | 116% |
| Text requiring expanded line height | Arabic, Hindi, Thai, Vietnamese | 132% |
| CJK text | Simplified Chinese, Traditional Chinese (Hong Kong, China), Traditional Chinese (Taiwan, China), Japanese, Korean | 125% |

[Image: Typography]

- When Zepp OS Number and Zepp OS Number Condensed display numbers on a single line, the line height is set to font size × 1.00. When they include units, superscripts, or are mixed with other typefaces, check the top and bottom edges according to the actual glyphs to avoid clipping.

[Image: Typography]

To download Zepp OS fonts, see [Design resources](https://docs.zepp.com/docs/designs/download/#font).

---

## Icons

_Source: `docs/designs/visual/icons.md`_

Zepp OS provides icon types for different scenarios. This section defines the usage scenarios, composition, styling, sizes, and asset export rules for icons.

## Design principles

Icons follow lightweight, friendly design principles. Use simple geometric forms, reduce irrelevant detail, and ensure they remain clear and recognizable at different sizes.

## Icon types

- System app icons
- Weather icons
- General feature icons
- Button icons
- Sport icons
- Third-party app icons
- Emoji

## System app icons

System app icons represent system features and typically serve as entry points into an app or feature.

- Use a 124 × 124 px canvas for circular app icons. Leave a 2 px transparent margin on all sides.

[Image: Icons]

> ① App icon content size
>
> ② Transparent safe area
>
> ③ Final app icon size

- An app icon consists of a main graphic and a backplate. Depending on visual expression needs, the backplate can serve as a color background or participate in the overall icon composition as a graphic element.

[Image: Icons]

[Image: Icons]

> ① Backplate used as a color background
>
> ② Backplate used as a graphic element in the overall composition

**Design example:**

[Image: Icons]

> ① App icon content size
>
> ② Transparent safe area
>
> ③ Final app icon size

**Usage example:**

[Image: Icons]

> App icons in the app list.

**Asset export:**

- Size reference table:

<table><thead><tr><th><b>Device resolution</b></th><th><b>480 × 480 px</b></th><th><b>466 × 466 px</b></th><th><b>454 × 454 px</b></th><th><b>416 × 416 px</b></th><th><b>390 × 450 px</b></th></tr></thead><tbody><tr><td>Base design size</td><td colspan="5">124 × 124 px</td></tr><tr><td>Exported asset size</td><td colspan="5">124 × 124 px</td></tr><tr><td></td><td colspan="5">Note: Design icons on a 124 × 124 px canvas. You must leave a 2 px transparent margin on all sides. Export each icon at the sizes required for the target devices.</td></tr></tbody></table>

- Format: PNG, with the surrounding blank areas transparent.

## Weather icons
Use familiar weather symbols for current conditions and forecasts. Weather icons come in large, regular, and small sizes. Minimize overlap in regular and small icons so they remain legible on the watch.

**Design example:**

[Image: Icons]

[Image: Icons]

[Image: Icons]

> ① Weather icon (large)
>
> ② Weather icon (regular)
>
> ③ Weather icon (small)

**Usage example:**

[Image: Icons]

> ① Weather icon (large)
>
> ② Weather icon (regular)

**Icon asset export:**

- Size reference table:

<table><thead><tr><th><b>Device resolution</b></th><th><b>480 × 480 px</b></th><th><b>466 × 466 px</b></th><th><b>454 × 454 px</b></th><th><b>416 × 416 px</b></th><th><b>390 × 450 px</b></th></tr></thead><tbody><tr><td>Large</td><td>112 × 112 px</td><td>109 × 109 px</td><td>106 × 106 px</td><td>98 × 98 px</td><td>-</td></tr><tr><td>Regular</td><td>64 × 64 px</td><td>63 × 63 px</td><td>61 × 61 px</td><td>56 × 56 px</td><td>64 × 64 px</td></tr><tr><td>Small</td><td>-</td><td>-</td><td>-</td><td>-</td><td>52 × 52 px</td></tr><tr><td></td><td colspan="5">Note: Icons must include blank transparent safe area (2 px on each side).</td></tr></tbody></table>

- Format: PNG, with the surrounding blank areas transparent.

## General feature icons

General feature icons convey features, states, or supporting information, and come in regular, medium, and extra-small sizes.

**Usage example:**

[Image: Icons]

[Image: Icons]

> ① Settings page: list icon (regular)
>
> ② Temperature page: thermometer icon (regular)

[Image: Icons]

> ① Sun and Moon page: sunrise/sunset time icon (medium)
>
> ② Training effect page: heart rate icon (medium)

**Icon asset export:**

- Size reference table:

<table><thead><tr><th><b>Device resolution</b></th><th><b>480 × 480 px</b></th><th><b>466 × 466 px</b></th><th><b>454 × 454 px</b></th><th><b>416 × 416 px</b></th><th><b>390 × 450 px</b></th></tr></thead><tbody><tr><td>Regular</td><td>64 × 64 px</td><td>63 × 63 px</td><td>61 × 61 px</td><td>56 × 56 px</td><td>64 × 64 px</td></tr><tr><td>Medium</td><td>52 × 52 px</td><td>51 × 51 px</td><td>50 × 50 px</td><td>46 × 46 px</td><td>52 × 52 px</td></tr><tr><td>Extra-small</td><td>32 × 32 px</td><td>32 × 32 px</td><td>31 × 31 px</td><td>28 × 28 px</td><td>32 × 32 px</td></tr><tr><td></td><td colspan="5">Note: Icons must include blank transparent safe area (2 px on each side).</td></tr></tbody></table>

- Format: PNG, with the surrounding blank areas transparent.

## Button icons
Button icons represent the actions triggered by buttons, and come in regular, medium, small, and extra-small sizes.

**Usage example:**

[Image: Icons]

> ① Refresh button icon (regular)
>
> ② Confirm button icon (medium)

[Image: Icons]

> ① Add button icon on the right of a list (medium)
>
> ② Download button (medium)

[Image: Icons]

> Watch face edit button icon (small)

[Image: Icons]

> ① Explanation button icon after text information (extra-small)

**Icon asset export:**

- Size reference table:

<table><thead><tr><th><b>Device resolution</b></th><th><b>480 × 480 px</b></th><th><b>466 × 466 px</b></th><th><b>454 × 454 px</b></th><th><b>416 × 416 px</b></th><th><b>390 × 450 px</b></th></tr></thead><tbody><tr><td>Regular</td><td>64 × 64 px</td><td>63 × 63 px</td><td>61 × 61 px</td><td>56 × 56 px</td><td>64 × 64 px</td></tr><tr><td>Medium</td><td>52 × 52 px</td><td>51 × 51 px</td><td>50 × 50 px</td><td>46 × 46 px</td><td>52 × 52 px</td></tr><tr><td>Small</td><td>40 × 40 px</td><td>39 × 39 px</td><td>38 × 38 px</td><td>35 × 35 px</td><td>40 × 40 px</td></tr><tr><td>Extra-small</td><td>32 × 32 px</td><td>32 × 32 px</td><td>31 × 31 px</td><td>28 × 28 px</td><td>32 × 32 px</td></tr><tr><td></td><td colspan="5">Note: Icon sizes must include blank transparent safe area (2 px on each side).</td></tr></tbody></table>

- Format: PNG, with the surrounding blank areas transparent.

## Sport icons
Sport icons represent different sports. Use large icons for workout start buttons, medium icons in the workout list, and regular icons in the workout record list.

[Image: Icons]

> ① Large
>
> ② Medium
>
> ③ Regular

**Usage example:**

[Image: Icons]

> ① Pre-workout page: large sport icon on the start button
>
> ② Workout list: medium sport icons to the left of each item
>
> ③ Workout record list page: regular sport icon on the left of list items

**Icon asset export:**

- Size reference table:

| Device resolution | 480 × 480 px | 466 × 466 px | 454 × 454 px | 416 × 416 px | 390 × 450 px |
| --- | --- | --- | --- | --- | --- |
| Large | 160 × 160 px | 156 × 156 px | 152 × 152 px | 139 × 139 px | 160 × 160 px |
| Medium | 124 × 124 px | 120 × 120 px | 117 × 117 px | 107 × 107 px | 124 × 124 px |
| Regular | 64 × 64 px | 63 × 63 px | 61 × 61 px | 56 × 56 px | 64 × 64 px |

Note:

1. Icon sizes must include blank transparent safe area (2 px on each side).
2. Export icons in solid white (`#FFFFFF`) and apply each sport’s color in code. See [Color — Sport icon colors](https://docs.zepp.com/docs/designs/visual/color/#sport-icon-colors).

- Format: PNG, with the surrounding blank areas transparent.

## Third-party app icons {#app-icons}
Third-party app icons should clearly convey the app's feature, brand, or service information, use a visual language consistent with Zepp OS system app icons, and provide size assets for both device and phone app stores as specified.

Third-party app icons are full circles with blank transparent safe area reserved inside (2 px on each side), and the main graphic must not extend beyond the backplate area.

[Image: Icons]

> ① The main content should not extend beyond the backplate area

Icons should avoid pure-black backplates and should not contain transparent areas or opacity.

[Image: Icons]

> ① Do not use a pure-black backplate
>
> ② Do not include transparent areas in the backplate
>
> ③ Do not include opacity

Icon assets should be exported as PNG images that include blank transparent safe area.

[Image: Icons]

> ① Add 2 px of blank transparent safe area around the backplate
>
> ② The backplate should be circular; avoid other shapes
>
> ③ Non-icon areas should remain blank and transparent

**Icon asset export:**

- **Size reference table:**

<table><thead><tr><th><b>Device resolution</b></th><th><b>480 × 480 px</b></th><th><b>466 × 466 px</b></th><th><b>454 × 454 px</b></th><th><b>416 × 416 px</b></th><th><b>390 × 450 px</b></th></tr></thead><tbody><tr><td>Base design size</td><td colspan="5">124 × 124 px</td></tr><tr><td>App icon</td><td>248 × 248 px</td><td>248 × 248 px</td><td>248 × 248 px</td><td>124 × 124 px</td><td>248 × 248 px</td></tr><tr><td>App store icon</td><td>240 × 240 px</td><td>240 × 240 px</td><td>240 × 240 px</td><td>240 × 240 px</td><td>240 × 240 px</td></tr><tr><td></td><td colspan="5">Note:<ol><li>Design icons on a 124 × 124 px canvas. You must leave a 2 px transparent margin on all sides. Export each icon at the sizes required for the target devices.</li><li>Provide both device icons and large icons for display in app stores.</li></ol></td></tr></tbody></table>

- **Format: PNG, with the surrounding blank areas transparent.**

## Emoji
Emoji complement text by conveying emotion, tone, or meaning. Zepp OS uses Google’s [Noto Emoji](https://github.com/googlefonts/noto-emoji). Check the license terms before using these assets.

**Usage example:**

[Image: Icons]

> ① Emoji picker interface

**Icon asset export:**

- **Size reference table:**

<table><thead><tr><th><b>Device resolution</b></th><th><b>480 × 480 px</b></th><th><b>466 × 466 px</b></th><th><b>454 × 454 px</b></th><th><b>416 × 416 px</b></th><th><b>390 × 450 px</b></th></tr></thead><tbody><tr><td>Emoji</td><td>64 × 64 px</td><td>63 × 63 px</td><td>61 × 61 px</td><td>56 × 56 px</td><td>64 × 64 px</td></tr><tr><td></td><td colspan="5"><b>Note: Icon sizes must include blank transparent safe area (2 px on each side).</b></td></tr></tbody></table>

- **Format: PNG, with the surrounding blank areas transparent.**

---

## Illustrations

_Source: `docs/designs/visual/illustrations.md`_

Illustrations explain information, present states, and guide actions in a graphical way, improving the comprehensibility of content.

## Design principles

Illustrations follow lightweight, friendly, and effective design principles. Simplify graphics and shape combinations, maintain an approachable and moderate emotional expression, and ensure the meaning is clear and easy to understand without interfering with users' ability to recognize information and complete actions.

## Illustration types

Choose a status illustration, an instructional illustration, or a badge to suit the context.

Choose a large, medium, or small illustration based on the page hierarchy and the importance of the information.

## Status illustrations

Status illustrations describe the current state of a page and provide necessary explanation, emotional reassurance, or visual cues.

**Important notice**

Used to present important notices in the system or an app; may use color illustrations or a combination of color and grayscale illustrations.

[Image: Illustrations]

> ① Use an illustration combining color and gray to indicate a notice of a specific important event.
>
> ② Use a color illustration to indicate important status information

[Image: Illustrations]

[Image: Illustrations]

> ③ System: low battery notice (medium).
>
> ④ Sport: notice that battery life will decrease after monitoring is enabled (medium).

**Feature notice**

Used for in-app feature notices; color illustrations.

Small illustrations may be used when you need to highlight page content or actions.

[Image: Illustrations]

[Image: Illustrations]

[Image: Illustrations]

> ① Sun and Moon: sunrise notice (medium).
>
> ② Alarm: wake-up notice (small).

**Usage notice**

Used for notices in abnormal states; grayscale illustrations.

[Image: Illustrations]

[Image: Illustrations]

[Image: Illustrations]

> ① World Clock: daylight saving time expired notice (medium).
>
> ② Sport: notice to sync workout data (medium).

## Instructional illustrations
Instructional illustrations prompt the next action or give feedback on the result of an action, helping users understand the current progress.

[Image: Illustrations]

Use a large illustration when a small one cannot show the guidance content completely and clearly.

[Image: Illustrations]

When a static illustration is not enough to explain a process or state change, use an animated illustration.

[Image: Illustrations]

## Badges

Badges present the achievement of sport, health, or milestone goals, providing positive feedback and motivation.

[Image: Illustrations]

## Usage guidelines

- The base visual style of system illustrations is a white graphic style ①.
- For empty-state illustrations in apps, use the gray graphic style ②;
- An animated instructional illustration can include full-screen decorative motion in the background. It must not distract from key information or interfere with actions.

[Image: Illustrations]

> ① Base visual style of system illustrations
>
> ② App empty-state illustrations

- On rectangular screens, account for the status bar; illustrations for in-app pages do not need a title.

[Image: Illustrations]

> ④ Base visual style of system illustrations on rectangular screens
>
> ⑤ App empty-state illustrations on rectangular screens

## Visual specifications

The exported size of the main illustration is ③, with blank transparent safe area reserved inside.

The base drawing area of the main illustration is ①, and graphic content should generally be kept within the reserved area shown in ②. To balance visual weight, the graphic may extend appropriately, but the edges of the exported asset must keep a 2 px safety distance; see ③ for the final export size.

[Image: Illustrations]

> ① Base drawing area of the main illustration
>
> ② Reserved area of the main illustration
>
> ③ Final export size of the main illustration

---

## Cards

_Source: `docs/designs/template/cards.md`_

A card groups related information and actions around one topic. It can contain text, icons, charts, and controls.

## Design principles
Keep each card focused on the key information and actions for its topic.

Establish a clear hierarchy so the most important information or action is easy to find.

If the card has no separate controls, the whole card can be tappable. If it contains buttons or switches, define separate targets to prevent conflicting actions.

## Anatomy

Cards can contain text, media, buttons, and other interface elements.

Text: Titles, subtitles, and descriptions.

[Image: Cards]

Media: Icons, graphics, or charts.

[Image: Cards]

Actions: Buttons and actionable icons.

[Image: Cards]

## Removing cards

On cards that support swipe-to-delete, swipe left to reveal the Delete button, then tap it to remove the card. The button is as tall as the card. See [Motion](https://docs.zepp.com/docs/designs/visual/animations/).

Shortcut cards: Tap Edit at the bottom of the page, then tap Remove card above the card you want to remove. With hardware buttons, select Remove card and press SELECT. At least one card must remain. If you try to remove the last card, the watch displays “Can’t remove any more cards.” Tap Done or press BACK to exit edit mode.

[Image: Cards]

## Visual specifications

- Each card must fit on one screen. On round screens, cards must be at least 120 px high.
- Use 14 px of padding on all four sides of each card.
- Leave 16 px of vertical space between adjacent cards.
- On round screens, leave 22 px between each side of the card and the corresponding screen edge.

[Image: Cards]

[Image: Cards]

- Adapt the layout to the card’s content. Clearly distinguish the action area, if any, from the content area.

[Image: Cards]

Limit shortcut card titles to one line.

[Image: Cards]

① If the title fits on one line, display it in full.

② If the title exceeds one line, truncate it with an ellipsis (…).

Scroll text that does not fit the card when wrapping is unsuitable and the full text is necessary.

[Image: Cards]

Alarm cards support one line of text.

① Display text in full if it fits on one line.

② Scroll the text if it exceeds the available width.

[Image: Cards]

Phone contact cards support one line of text.

① Display text in full if it fits on one line.

② Scroll the text if it exceeds the available width.

---

## Content layouts

_Source: `docs/designs/template/content-layout.md`_

Choose a layout based on the information hierarchy, content length, and available actions. Make the text easy to read and the next action clear.

## Types

- Basic layout: Use a single paragraph, multiple paragraphs, or a mix of text and images.

[Image: Content layouts]

> ① Single paragraph
>
> ② Multiple paragraphs
>
> ③ Multiple paragraphs with illustrations

- **Add a floating or pill button to text or mixed-media layouts when an action is needed.**

[Image: Content layouts]

> ① One paragraph with a pill button
>
> ② App icon and explanation with a floating button
>
> ③ Illustrated feature introduction with multiple paragraphs and a pill button

## Visual specifications

- Use one or more paragraphs, with images where useful.
- Aim for titles of no more than three lines. Split longer content into a short title and detailed body text.

[Image: Content layouts]

> ① Use a one-line title with a multiline body.
>
> ② Avoid using the title style for the entire explanation.

- Reserve 120 px at the bottom of round screens and 60 px on rectangular screens.

[Image: Content layouts]

## Examples

**Introducing or explaining a feature**

Use one or more paragraphs, with illustrations where useful. Images supplement the explanation; they do not replace essential text.

[Image: Content layouts]

> ① Single-paragraph feature description
>
> ② Multiparagraph explanation

**Guiding users through an action**

Combine instructions with an action button to explain the feature and guide users to the next step.

[Image: Content layouts]

> ① Bluetooth calling disabled: a single paragraph with multiple pill buttons.

[Image: Content layouts]

> ① One-tap measurement app icon and description with a pill button

[Image: Content layouts]

> ① Phone app icon and title
>
> ② Phone app contact icon, title, and description
>
> ③ World clock app icon and title with a floating button

---

## Empty states

_Source: `docs/designs/template/empty-pages.md`_

An empty state explains why a page has no content yet, no data, or unavailable content. Offer a next step when there is one.

## Design goals
- Explain the state and its cause.
- Provide a specific next action if the user can resolve the situation.

## Types
- **An actionable empty state explains the situation and offers a control, such as a button, for the next step.**

[Image: Empty states]

> ① Phone app icon and title
>
> ② Contact icon in the Phone app, with a title and description
>
> ③ World clock app icon and title with a floating button

## Usage guidelines
- **No data**

Choose only the elements needed to explain the state: a placeholder, message, illustration or icon, and an optional action. Do not stack them all by default.

[Image: Empty states]

> ① Explain the state or guide the user to the next action.
>
> ② For a chart with no data, show the grid or indicator background. Follow the chart specification for the time axis and scale.

- **Guiding the next action**

Use a message, illustration, and optional action. Make the next step clear in both the image and the wording. Keep everything visible on one screen.

[Image: Empty states]

## Visual specifications

- Use gray illustrations for an app’s initial state.
- Limit empty-state text to two lines and fit the entire state on one screen.

[Image: Empty states]

---

## Lists

_Source: `docs/designs/template/list.md`_

## Standard lists

A standard list presents related information or actions in a linear sequence.

### Anatomy

The information area on the left can contain an icon, title, and supporting text. The action area on the right can contain a button, switch, status, or navigation indicator.

[Image: Lists]

### Read-only lists

A read-only item displays information. It does not open another page or contain interactive controls.

[Image: Lists]

### Interactive lists

An interactive item opens another page or performs an action. Combine an icon and text with a navigation indicator, switch, or single- or multiple-selection control.

[Image: Lists]

A switch in a cascading list reveals or hides related items, giving users access to more information or actions when needed.

[Image: Lists]

### Supporting text

Group headings: Keep a fixed top inset and wrap longer headings.

[Image: Lists]

[Image: Lists]

When a group heading is the first item, set the spacing above and below it to zero.

[Image: Lists]

Explanatory text: Keep a fixed bottom inset and allow the text to wrap. The text is not interactive.

[Image: Lists]

### Usage guidelines

- Tap a list item to view details or perform an action.
- List items on the same page can vary in type and height. Leave 8 px between adjacent items.

[Image: Lists]

- Place the list title according to the screen shape.

[Image: Lists]

> ① Round screen: Place the title above the list.
>
> ② Rectangular screen: Place the title in the status bar.

- Keep the title above the supporting information and apply their respective styles consistently.

[Image: Lists]

> ① Use the highlighted text color for the title.
>
> ② Use gray for supporting information and set it one type size smaller than the title.
>
> ③ Do not interchange title and supporting text styles.

[Image: Lists]

> ① To emphasize a value, use it as the title.
>
> ② Do not place the emphasized value in the secondary position.

Leave enough space below the list for the last item to scroll to the center of the screen.

[Image: Lists]

> ① Allow the last item to scroll to the vertical center of the screen.
>
> ② Set the bottom space based on the screen height and the space occupied when the last item is centered.
>
> ③ If the last item is taller than 164 px, leave at least 120 px below it. Center any information button vertically in this area.

[Image: Lists]

> ① On rectangular screens, leave 60 px below the last item.
>
> ② If the bottom area contains an information button, make the area 88 px high.

## Feature lists

A feature list provides a linear set of entry points to apps, workouts, or other features.

### Anatomy

Place the icon on the left and the name on the right.

### App list

Show each app’s icon and name.

[Image: Lists]

### Workout list

Show each workout type’s icon and name.

[Image: Lists]

### Usage guidelines

- Tap an item to open its feature.
- Use the same icon-and-name arrangement throughout the list.
- Allow up to two lines for the name. Truncate any remaining text with an ellipsis (…).

[Image: Lists]

> ① Correct: The full name fits on one or two lines.
>
> ② Incorrect: The name spans more than two lines.

---

## Dialogs

_Source: `docs/designs/template/pop-up-windows.md`_

A dialog appears over the current page to show information that needs attention, report an outcome, or guide the user through a task.

## Design principles
Stay relevant. Show only information and actions that relate to the current task.

Be clear. Keep the wording concise and make the task evident.

Limit interruptions. Choose the presentation according to the urgency and impact of the message.

## Dialog types
Choose a presentation for the purpose: handling a task, confirming a change in state, showing a notification, or providing brief feedback.

The table summarizes the interaction rules.

<table><thead><tr><th>Dialog category</th><th>Page type</th><th>Display duration</th><th>Display after the screen has been off for 10 seconds</th><th>Swipe right to dismiss</th><th>Available actions</th><th>Long content</th></tr></thead><tbody><tr><td>Task handling</td><td>Task dialog Task</td><td>No time limit</td><td>Shown</td><td>Not supported</td><td>Button actions</td><td>Not supported</td></tr><tr><td>State change</td><td>Alert dialog Alert</td><td>No time limit</td><td>Shown</td><td>Not supported</td><td>Button actions</td><td>Supported</td></tr><tr><td>Notification</td><td>Notification dialog Notify</td><td>No time limit</td><td>Follow system behavior (return to the watch face or ongoing activity).</td><td>Supported</td><td>Button actions or none</td><td>Supported</td></tr><tr><td rowspan="3">Informational feedback</td><td>System-wide message</td><td>At least 2 seconds; configurable</td><td>Follow system behavior</td><td>Supported</td><td>None</td><td>Not supported</td></tr><tr><td>Drawer</td><td>Dismiss after 6 seconds Dismiss on an UP or DOWN button press</td><td>Follow system behavior</td><td>Not supported</td><td>None</td><td>Not supported</td></tr><tr><td>Toast</td><td>Dismiss after 3 seconds</td><td>Follow system behavior</td><td>Not supported</td><td>None</td><td>Not supported</td></tr></tbody></table>

### Task dialogs

A system-initiated task dialog interrupts the current flow for an important task that requires immediate attention. Users can continue only after taking the required action.

[Image: Dialogs]

### Alert dialogs

Use an alert dialog when a state change or outcome requires a choice or confirmation. It can accommodate longer content.

[Image: Dialogs]

### Notification dialogs

Notification dialogs show system or app status, support long text, and require no response. Notifications also appear in Notification Center. While Quick Access is open, new notifications update the notification card without opening a separate dialog. Notification dialogs don’t appear when notifications are off.

[Image: Dialogs]

Large-image notification for a milestone

[Image: Dialogs]

### System-wide messages

A system-wide message briefly displays low-priority status information in full screen. Missing the message must not affect the outcome of the task. You can set how long the message stays on screen before it disappears automatically. Users can also swipe right to dismiss it.

[Image: Dialogs]

### Drawers

A drawer slides in from the screen edge to show an update directly related to the task in progress. A translucent background reduces the interruption. Set a display duration or allow manual dismissal. Full-screen drawers do not support font size adjustment.

A drawer consists of a background, title, icon, value, and unit.

[Image: Dialogs]

### Toasts

A toast gives immediate feedback without blocking the current action or requiring a response.

[Image: Dialogs]

## Visual specifications

- On round screens, center the illustration, title, and body text. On rectangular screens, left-align body text. Follow the template spacing and leave safe margins on both sides.

[Image: Dialogs]

- Center the illustration and body text, then move them up 54 px.

[Image: Dialogs]

- Long text on round screens

Allow long text to wrap.

Leave a safe margin between the illustration and the top edge. Aim for a title of no more than three lines; split longer content.

Center the text horizontally.

[Image: Dialogs]

[Image: Dialogs]

- Retain the status bar for persistent dialogs and dialogs triggered within an app.

[Image: Dialogs]

- Use no more than four pill buttons in a dialog.

[Image: Dialogs]

---

## Charts

_Source: `docs/designs/elements/charts.md`_

Charts present the values, distribution, trends, and relationships of data to help users understand information quickly.

## Components

A chart may contain ① a value axis, ② data graphics, ③ gridlines, ④ reference lines, ⑤ a time axis, and ⑥ data markers; choose according to the chart type and reading needs.

[Image: Charts]

## Line chart

A line chart shows trends in values over time or other continuous variables by connecting data points.

- Use horizontal gridlines to distinguish values when emphasizing the value scale

[Image: Charts]

- Use vertical gridlines to distinguish values when emphasizing time

[Image: Charts]

[Image: Charts]

- Keep line width and data marker size consistent across charts of the same type; different data series may use different colors. When using a fill gradient, keep it in the same color family as the corresponding line.

[Image: Charts]

## Bar chart

A bar chart compares values across categories or time intervals by the length of the bars, and is suited to comparing discrete data.

Choose the most appropriate time axis based on the time granularity.

- 24 bars

[Image: Charts]

[Image: Charts]

- 7 bars

[Image: Charts]

[Image: Charts]

- Bar width and spacing should be consistent, and bar height should be mapped by a uniform value scale. Leave clear gaps between bars.

[Image: Charts]

## Pointer indicator

The pointer indicator shows the current value and the range it falls in.

[Image: Charts]

[Image: Charts]

## Usage guidelines

### General chart guidelines

- When gridlines are shown, the first and last labels on the time axis should align with the corresponding ticks or gridlines.

[Image: Charts]

- The time axis should show the corresponding time format for different time systems (SC: Simplified Chinese, TC: Traditional Chinese, JP: Japanese).

[Image: Charts]

- ① The value axis and time axis should keep a consistent style.

[Image: Charts]

- Charts should change width and height according to usage, remain visually centered overall, and have some breathing room.

[Image: Charts]

- When no data is available, you can retain meaningful axes, tick marks, and gridlines. Use a consistent no-data message or placeholder. Never plot missing values as zero. Avoid connecting points across gaps unless the data supports doing so.

[Image: Charts]

> ① No data is available and the specific value cannot be obtained, so it should not be displayed.

### Semantic colors

The same metric or interval should use a consistent color meaning and reference the corresponding color name. Device display adaptation is managed by the unified color specification; color values should not be changed arbitrarily within an individual chart.

- Heart rate zones

[Image: Charts]

- VO₂ max

[Image: Charts]

- Training load

[Image: Charts]

- Sleep

[Image: Charts]

---

## Loading

_Source: `docs/designs/elements/loading.md`_

A loading indicator is used when a task is not yet complete and the result cannot be shown immediately, providing continuous feedback that the system is working. When progress can be measured, use determinate progress feedback; when it cannot, use a looping loading animation.

## Usage guidelines
During loading, use a smooth, continuous looping animation to show that the task is still in progress; when the task completes or fails, end the loading promptly and provide feedback on the result.

## Visual specifications
Place the loading indicator at the visual center of the content area. On rectangular screens, center it in the content area, then move it up 18 px.

[Image: Loading]

---

## Page indicators

_Source: `docs/designs/elements/page-indicators.md`_

## Scrollbar

### Definition

A scrollbar is a control that indicates the current position on a long vertically scrolling page.

[Image: Page indicators]

### Usage guidelines
- When content overflows the display area, the scrollbar appears on entering the page; it hides after 2 seconds of inactivity and reappears on touch or crown interaction.
- The length of the track ② is fixed; the length of the thumb ① varies with the ratio of the visible area to the content—the longer the content, the shorter the thumb.

[Image: Page indicators]

[Image: Page indicators]

### Visual specifications
- On round screens, the scrollbar track spans 50°. The thumb spans at least 5°. Highlight the thumb in blue when users turn the crown or press a hardware button. Keep its default color during touch input.
- On rectangular screens, the ratio of the scrollbar track height to the screen height is 1:3.303. The minimum thumb height is 14 px. At this height, the thumb appears as a dot.
- Scrollbar color name: color_sys_scrollbar; background bar color name: color_sys_scrollbar bg.

[Image: Page indicators]

[Image: Page indicators]

## Horizontal page navigation

### Definition

A page indicator shows the number of horizontally arranged pages in a group and the current position.

### Usage guidelines
- When a group contains multiple horizontal pages, show page indicator dots at the top.
- Each dot represents one page in the group. Users can swipe left or right to switch pages. Whether they can also turn the digital crown to switch pages depends on how the feature is designed.

[Image: Page indicators]

---

## Progress

_Source: `docs/designs/elements/progress.md`_

A progress indicator shows how much of a task is complete and helps users estimate how much longer they’ll need to wait.

## Design goals

- Clear status: State which task is in progress and how far it has advanced.
- Clear expectation: When the information is reliable, provide the remaining time or the reason for the wait to reduce uncertainty during the wait.

## Linear progress bar

Shows the progress of a task

[Image: Progress]

[Image: Progress]

## Circular progress bar

Shows the progress of a task.

[Image: Progress]

On rectangular screens, a linear progress bar may be used depending on the layout; the meaning and feedback of task progress should remain consistent.

[Image: Progress]

## Text progress indicator

Use text to describe task progress, such as the completion ratio, the number of items completed, or the current step.

[Image: Progress]

[Image: Progress]

---

## Top status bar

_Source: `docs/designs/elements/status-bars.md`_

The top status bar shows information such as the page title, time, and battery level.

[Image: Top status bar]

## Usage guidelines
- System pages such as Control Center, Notification Center, and shortcut cards don’t show the app’s top status bar. The status area at the bottom of Quick Access and Control Center shows information such as connection status. It’s separate from the top status bar. On pages such as pickers and the calculator, decide whether to show the top status bar based on available space and how users interact with the page.

[Image: Top status bar]

- On special pages (such as workout app pages), the top status bar shows battery information to tell users the current device battery status.

[Image: Top status bar]

- Title text should be concise and clear; if it is too long, truncate it with an ellipsis ('...').

[Image: Top status bar]

## Visual specifications
Lay out the title and clock according to the corresponding device's minimum safe margins. The top status bar is fixed at the top of the screen and displayed above the page content.

[Image: Top status bar]

---

## Text

_Source: `docs/designs/elements/text.md`_

## Design principles

**Meaningful**: Text should help users make a choice, take action, or understand the current state.

**Concise and natural**: Use short, accurate, context-appropriate text to help users understand information and complete tasks.

## Titles

### Main title

- The main title summarizes the content or function of the current page.

[Image: Text]

- Main page titles in English use title case: capitalize the first letter of major words; retain the standard spelling of proper nouns.

[Image: Text]

> ① Title bar text on a round screen
>
> ② Top status bar text on a rectangular screen

### Subtitle

- When the main title alone does not fully describe the page, add a subtitle to provide additional information.

[Image: Text]

> ① The subtitle should be styled at a lower level than the main title to distinguish the information hierarchy

- English subtitles use sentence case: capitalize the first word and retain the standard spelling of proper nouns.

[Image: Text]

> ① Regular words
>
> ② Proper nouns

## Body text

Explanatory and instructional body text should be displayed in full; when space is limited, wrapping or scrolling is allowed. Summary content such as message previews may be truncated according to the corresponding template, with an entry point for viewing the full content.

- Descriptive text, introduction.

[Image: Text]

- Message content

[Image: Text]

### Label text

- English label text uses sentence case: capitalize the first word and retain the standard spelling of proper nouns; avoid unnecessary all-caps.

[Image: Text]

[Image: Text]

## Supporting text

- For the formatting of times, dates, weekdays, and units, see [Internationalization](https://docs.zepp.com/docs/designs/internationalization/).
- For chart labels, see [Charts](https://docs.zepp.com/docs/designs/elements/charts/).

## Writing principles

Copy should be concise, accurate, and appropriate to the context. Keep names, states, and action wording consistent for the same feature.

| **Rule** | **Good example** | **Poor example** |
|-|-|-|
| Use as few words as possible while remaining accurate | Save changes? | Do you want to save your changes? |
| Express the key point that needs to be conveyed | Signing in, please wait. | Your phone needs to communicate with our server to sign in to your account. This may take up to 5 minutes. |
| Use words familiar to users | Generating record… | Buffering… |
| Use numerals | You have 3 messages | You have three messages |
| Keep forms of address and narrative point of view consistent. | Change preferences in 'My Account' | You can change your preferences in your account |
| State the task status accurately | Message sent | Message sending |
| State the goal and the method | To delete a photo from this album, drag it to the trash | Drag the photo to the trash to delete it from this album |
| Button labels state the action directly without repeating the control type; when instructional text references a button, use the same name as shown in the interface. | Tap 'Continue' | Tap the 'Continue' button |

---

## Title bars

_Source: `docs/designs/elements/title-bar.md`_

A page title bar identifies the current page and may contain a main title and supporting information; a section heading divides content groups within a page.

[Image: Title bars]

## Types

Standard page title bar: contains the main title and corresponding supporting information (if any)

[Image: Title bars]

List page title bar: contains the main title and corresponding supporting information (if any)

[Image: Title bars]

Section heading: contains the main title and corresponding supporting information (if any)

[Image: Title bars]

## Visual specifications

- Keep the distance ① from the top edge to the text in a standard page title bar fixed.

[Image: Title bars]

- The display width of the page title text widens with the curvature of the round screen at the top, so that content fits fully in the limited screen space.

[Image: Title bars]

- Keep the spacing ① between the section heading and the divider above it fixed. For the gap ② below the title, use a fixed value on rectangular screens and adjust it to the layout on round screens.

[Image: Title bars]

---

## Buttons

_Source: `docs/designs/operations/buttons.md`_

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

[Image: Buttons]

> ① The arc button floats above the interface content
>
> ② Example: an arc button with a single action, used to inform in a dialog.
>
> ③ Example: an arc button with two actions, used on a confirmation page.

## Pill button
Pill buttons carry general actions and, by usage scenario, are divided into ① standard, ② emphasized, and ③ ④ warning buttons. When a page needs to offer multiple action options at once, pill buttons are recommended.

[Image: Buttons]

> ① Standard button
>
> ② Emphasized button
>
> ③ Warning button (standard)
>
> ④ Warning button (emphasized)

- Use text or icons to represent the action or function a button carries. For common, easily understood, unambiguous meanings, an icon may be used; for more complex or uncommon actions, text is recommended.

[Image: Buttons]

> ① Standard button (icon type)
>
> ② Emphasized button (text type)
>
> ③ Warning button (text type)

- A pill button can stay fixed in place or scroll with the page.

[Image: Buttons]

## Circular button
Circular buttons suit smaller screen spaces. Use an icon to represent the action; avoid text inside a circular button. Circular buttons come in multiple sizes—choose a size based on the action's level in the page information to emphasize or de-emphasize it.

[Image: Buttons]

[Image: Buttons]

> ① Circular buttons of different sizes
>
> ② Circular buttons of the same size on round screens
>
> ③ Circular buttons of the same size on rectangular screens

## Icon button
An icon button uses an icon to represent an action and suits space-constrained scenarios with clear meaning; keep it clearly distinct from non-interactive icons.

[Image: Buttons]

[Image: Buttons]

## Text button
A text button is typically used for actions that need to be de-emphasized, such as information entry points or secondary actions.

[Image: Buttons]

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

[Image: Buttons]

> ① ② Standard button examples
>
> ③ ④ Emphasized button examples
>
> ⑤ ⑥ Warning button examples

- Except for text buttons, limit button labels to two lines. Shorten the label first. If it still doesn’t fit, truncate it with an ellipsis (…).

[Image: Buttons]

> ① Illustration of the maximum character count
>
> ② Truncated display style

## Visual specifications
- Keep button labels on one line whenever possible. Use no more than two lines. Truncate overflowing text with an ellipsis (…).

[Image: Buttons]

> ① Do: Single-line button text
>
> ② Do: Two-line button text
>
> ③ Don't: Button text exceeding 2 lines

[Image: Buttons]

> ① Example: button text content
>
> ② Correct: truncate text exceeding 2 lines with an ellipsis at the end
>
> ③ Incorrect: showing 3 lines of text on a button

- If a feature defines a theme color, set the background of the emphasized button to that theme color.

[Image: Buttons]

> ① The measure button of the blood oxygen feature uses the feature's theme red
>
> ② The snooze button of the alarm feature uses the feature's theme blue-green

- Buttons have three interaction states: default, disabled, and pressed.

[Image: Buttons]

> ① Pill button in default state
>
> ② Pill button in disabled state
>
> ③ Pill button in pressed state

---

## Selection and status indicators

_Source: `docs/designs/operations/selection-and-status-indicators.md`_

Selection and status indicators let users choose from a set of predefined options.

## Radio buttons

Radio buttons are used to select one option from a group. When you tap another option, the new option becomes selected and the previous one is automatically deselected; tapping an already selected option does not deselect it.

[Image: Selection and status indicators]

### Visual specifications
- Four radio button states: ① selected, ② unselected, ③ selected (disabled), ④ unselected (disabled)

[Image: Selection and status indicators]

Place radio buttons consistently on the right side of the list

[Image: Selection and status indicators]

## Checkboxes

Checkboxes let users choose zero, one, or multiple options. Tap an unchecked checkbox to check it; tap it again to uncheck it. Each checkbox changes independently.

[Image: Selection and status indicators]

### Visual specifications

Four checkbox states: ① checked, ② unchecked, ③ checked (disabled), ④ unchecked (disabled)

[Image: Selection and status indicators]

- Place checkboxes consistently on the right side of the list

[Image: Selection and status indicators]

## Completion status controls

Use a completion status control to mark an item, such as a task, as complete or incomplete. Tap once to mark the item as complete. Tap again to mark it as incomplete.

[Image: Selection and status indicators]

### Visual specifications

A completion status control has two states: ① Complete and ② Incomplete.

[Image: Selection and status indicators]

---

## Sliders

_Source: `docs/designs/operations/sliders.md`_

A slider adjusts a value within a continuous range or preset scale. The current position represents the selected value, and the two ends of the track represent the range boundaries.

## Design principles

Give sliders a clearly defined touch target that’s easy to use. On devices with a digital crown, users must be able to turn the crown to adjust the slider. You can also support adjustment with hardware buttons where appropriate.

Provide clear feedback: when the user interacts, distinguish different states through progress, icons, and color, giving clear and timely feedback.

## Continuous slider

Use a continuous slider for settings that do not require precision and are mainly based on subjective feeling, allowing users to make more meaningful adjustments—for example, a volume slider.

[Image: Sliders]

### Visual specifications

- The volume icon's state and color change as you drag the slider: the icon shows four levels—high, medium, low, and mute—and its color value changes uniformly from #000000 to #999999 as you drag.
- Slider base color: color_sys_button_bg; lit color: color_sys_normal graphic

[Image: Sliders]

## Slider with an additional action

Pair a slider with a button for a related setting. For example, drag the slider to adjust brightness and tap the button to turn auto brightness on or off.

[Image: Sliders]

### Visual specifications

Auto brightness button: ① Default: use color_sys_item bg, or color_sys_button_bg on rectangular screens. ② Pressed: reduce the button’s overall brightness by 28.6%. ③ Active: use color_sys_key.

[Image: Sliders]

---

## Switches

_Source: `docs/designs/operations/switches.md`_

A switch toggles a single setting on or off.

[Image: Switches]

## Usage guidelines
Use switches to turn a feature on or off, not to choose between distinct options. Enabled and disabled describe whether the control accepts input, not whether the feature is on or off.

[Image: Switches]

- Switch actions should provide timely feedback; show the final state once the setting succeeds. When there is a processing delay, provide feedback that it is in progress or has failed.
- If a switch controls an important feature or setting, add a prompt (such as a dialog) asking for confirmation.

## Visual specifications
- A switch control has four states. A switch in the disabled state keeps its state and does not respond to user actions.

[Image: Switches]

> ① On
>
> ② Off
>
> ③ On (disabled)
>
> ④ Off (disabled)

- Place switches on the right side of list items or cards in left-to-right (LTR) layouts and on the left in right-to-left (RTL) layouts. The examples below show an LTR layout.

[Image: Switches]

---

## Numeric input

_Source: `docs/designs/input/digit-input.md`_

Numeric input provides users with a visual way to enter number-related information.

## Design goals

Provide a simple and effective way to input numeric information, helping users enter data efficiently and complete tasks.

Provide clear visual feedback during user actions to guide input.

## Types

- Unlock control
- Dial pad control
- Calculator tool

[Image: Numeric input]

[Image: Numeric input]

## Usage guidelines

When wrist lock is enabled and the watch detects that it has been removed, the device enters a locked state. To unlock, the user taps number keys to enter the password; each character is briefly shown for 500 ms and then replaced by a mask.

[Image: Numeric input]

## Visual specifications

- When you tap a dial pad or unlock number key, the character appears on a background and scales up to 1.26× its original size; on release, it returns to the default style. Pressed-state background color: #FFFFFF at 20%

[Image: Numeric input]

- When you tap a calculator circular button, the button scales up to 1.26× its original size; on release, it returns to the default style.

[Image: Numeric input]

> Pressed-state background color changes as follows:
>
> ① Number button in pressed state: color changes from #333333 to #666666
>
> ② Symbol button in pressed state: color changes from #666666 to #999999
>
> ③ Equals button in pressed state: color changes from #0986D4 to #3A9EDD

- On the calculator, after a symbol button is confirmed, the lit state tells the user which operation is currently in use.

[Image: Numeric input]

---

## Keyboard

_Source: `docs/designs/input/keyboard.md`_

Use the system keyboard to enter text and emoji. It supports English letters, numbers, special characters, emoji, and voice input.

## Input methods

Alphabetic keyboard: Enter letters.

[Image: Keyboard]

Numeric and symbol keyboard: Enter numbers and special characters.

[Image: Keyboard]

Emoji keyboard: Select and insert emoji.

[Image: Keyboard]

Voice input: Convert speech to text.

[Image: Keyboard]

## Visual specifications

### Font sizes

① Entered text: at least 36 px.

② Letter labels on keys: at least 40 px.

### Key touch targets

Use the following minimum touch target sizes (width × height).

- Letter keys: 44 × 77 px on round screens and 39 × 77 px on rectangular screens.
- Backspace key: 76 × 88 px.
- Bottom action buttons: 64 × 64 px.

[Image: Keyboard]

## Emoji touch targets

Each emoji must have a touch target of at least 68 × 68 px on both round and rectangular screens.

[Image: Keyboard]

## Usage guidelines

Touch and hold a supported key to see alternate characters.

[Image: Keyboard]

When dictated text reaches the maximum width, wrap it onto a new line and move earlier lines up.

[Image: Keyboard]

[Image: Keyboard]

Touch and hold the input method icon to switch input methods.

[Image: Keyboard]

Developer documentation: [System keyboard API](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/widget/SYSTEM_KEYBOARD/)

---

## Quick replies

_Source: `docs/designs/input/quick-replies.md`_

Quick replies let users respond quickly by selecting preset text or emoji.

## Design goals

Reduce input effort and help users reply quickly.

## Types

- Quick text reply
- Emoji reply

[Image: Quick replies]

[Image: Quick replies]

## Usage guidelines

When you tap an emoji, the graphic scales up to 1.26× its original size; on release, it returns to the default style.

[Image: Quick replies]

---

## Pickers

_Source: `docs/designs/input/selectors.md`_

## Data picker

A data picker is used to select one or a set of parameter values from predefined options.

### Design principles
**Reasonable**

- Provide sensible defaults: reasonable default options convey the right information, reduce the number of actions, and improve efficiency.
- Arrange options in numeric, chronological, or otherwise familiar logical order, and provide reasonable default values.

**Simple**

- Simple descriptions: keep text inside the picker (titles, descriptive text) clear and concise for quick understanding; use internationally recognized abbreviations for option units.
- Keep individual options short and easy to understand; present complex options in a list or similar form. It is recommended that a single page contain no more than 3 picker options.

[Image: Pickers]

### Types

Number picker: a picker made up of numeric options

[Image: Pickers]

Combined multi-option picker: a picker made up of numeric and text options

[Image: Pickers]

### Usage guidelines

- Tap a column to select it, then swipe up or down or turn the crown to change its value. You can also swipe directly within a column to select it and adjust its value in one gesture.

[Image: Pickers]

[Image: Pickers]

> ① Default state  ② Selected state

- Tap a column to select it, then swipe up or down or turn the crown to change the selected option. You can also swipe directly within a column to select it and change the option in one gesture.

[Image: Pickers]

- Use internationally recognized abbreviations for option units.

[Image: Pickers]

### Visual specifications

- Center the picker between the content above and below it. Use up to five columns for single-digit options, three for two-digit options, and two for three-digit options.
- Option numeral font: Zepp OS Number; color names: default color_text_title, selected color_sys_key

[Image: Pickers]

## Page picker

A page picker lets users browse and select a page.

[Image: Pickers]

### Usage guidelines

Swipe left or right, or turn the crown to browse candidate pages; tap to confirm the current selection, such as choosing a watch face to edit.

[Image: Pickers]

### Visual specifications

- The page preview ① has a 2 px outer stroke; color name: color_sys_item bg

[Image: Pickers]

- Keep the spacing between candidate pages consistent on rectangular and round screens.

[Image: Pickers]

---

## Always-on display (AOD)

_Source: `docs/designs/customization/screen-off-mode.md`_

[Image: Always-on display (AOD) overview]

> ① Watch face A  ② Watch face A in AOD mode  ③ Watch face B  ④ Watch face B in AOD mode

Always-on display (AOD) keeps essential information such as the time visible in low-power mode so users can check it without raising their wrist. These guidelines apply to devices that support AOD.

Always-on display styles fall into two categories:

- **Follow current watch face**: Uses the AOD style designed for the active watch face.
- **User-selected style**: Lets users pick any standalone AOD style based on personal preference.

Design the matching AOD style separately. For asset slicing and naming requirements, see [Watchface asset slicing specification](https://docs.zepp.com/docs/watchface/specification/#image-slicing-specification).

## Design principles

- **Hands and digits**: Avoid displaying a second hand or digital seconds.
- **Hour markers**: Keep basic time markers where helpful for legibility.
- **Asset consistency**: Keep hand and numeral asset dimensions identical to those of the active watch face.
- **Transition stability**: Minimize element position shifts between AOD and normal modes to prevent visual jumping.
- **Additional data**: Beyond the time, include extra data as needed (such as steps, date, weather, battery level, or heart rate).

## Digital watch faces

[Image: Digital watch face AOD examples]

> ① Watch face  ② AOD example A  ③ AOD example B

- **Time digits**:
  - Use an outlined style with pure white (`#FFFFFF`) strokes.
  - Seconds: Remove the seconds digits.
- **Background**: Remove gradient fills and large background images, and set the background to pure black (`#000000`).
- **Color rules**: Limit the number of colors and make sure at least one RGB channel is `>= 128` (for example, `R:0, G:0, B:128`). If you use gray, keep all RGB channel values `> 153` (for example, `R:160, G:160, B:160`).
- **Large-area elements**: When any RGB channel exceeds `182` (for example, `R:120, G:120, B:200`), convert large filled shapes into outlines with a stroke width of `6 px` or less. Elements whose RGB values are all below `182` do not require outlining.

[Image: Digital watch face color and large-area element examples]

> ① Incorrect: all RGB values are below 128  ② Correct  ③ Incorrect: large-area element has an RGB channel above 182  ④ Correct

## Analog watch faces

[Image: Analog watch face AOD examples]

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

[Image: Analog watch face color and large-area element examples]

> ① Incorrect: all RGB values are below 128  ② Correct  ③ Incorrect: large-area element has an RGB channel above 182  ④ Correct

---

## Shortcut Cards

_Source: `docs/designs/customization/shortcut-cards.md`_

Shortcut cards are visual containers on the Negative Screen that present an app's core features or important information.

## Design principles

- **Lightweight and practical**: Help users check information quickly and complete simple tasks directly, with fewer navigation steps. Focus on the information and features that matter most to users. Avoid secondary features and promotional content.
- **Clear at a glance**: Help users find information or complete an action within a few seconds. Arrange text, images, and controls clearly within the card's limited space.

## Composition

A shortcut card can include a background, text, controls, and rich media.

Background: Use the system color `color_sys_item_bg` by default. Custom colors or textures can also be used to convey additional meaning.

[Image: Shortcut card background examples]

> ① Default system background color
>
> ② Color that conveys meaning
>
> ③ Textured background using brand colors and graphics

Text: Titles, subtitles, and descriptive text.

[Image: Shortcut card text examples]

Rich media: Elements such as charts, icons, and audio playback.

[Image: Shortcut card rich media examples]

> ① Card with a chart
>
> ② Card with graphics
>
> ③ Card with audio playback

Controls: Interactive elements such as buttons, switches, and selectors.

[Image: Shortcut card control examples]

> ① Card with a button
>
> ② Card with a switch
>
> ③ Card with selection controls

## Visual guidelines

- The minimum height of a shortcut card is `120 px`. The maximum height is `240 px` on round-screen devices and `290 px` on rectangular-screen devices. Measure card height from the top edge to the bottom edge, including top and bottom padding. Exclude the information area above the card and the spacing between cards.

[Image: Shortcut card maximum height specification]

> ① Round screen (`480 × 480 px`): Maximum card height is `240 px`.
>
> ② Rectangular screen (`390 × 450 px`): Maximum card height is `290 px`.

[Image: Shortcut card minimum height specification]

> ① Round screen: Minimum card height is `120 px`.
>
> ② Rectangular screen: Minimum card height is `120 px`.

- Use `14 px` of padding on all four sides of every shortcut card, including cards in an empty state. Measure padding from the card edge to the content area. Keep the sizes and spacing of elements within the content area unchanged.

[Image: Shortcut card padding specification]

- Focus the layout on core content. Use concise titles and body text. Shorten long text first, then choose an appropriate display method, such as truncation with an ellipsis or scrolling, for the context. For details, see [Design for multiple languages](https://docs.zepp.com/docs/designs/internationalization/interface-layouts/#design-for-multiple-languages).

[Image: Shortcut card text truncation example]

[Image: Shortcut card multi-line text example]

[Image: Shortcut card text scrolling example]

## Content layout

Choose a layout that suits the information or features your card presents. Use the corresponding templates as a starting point, and adapt them to your content.

### Plain text

[Image: Plain text layout: title with supporting text]

> ① Title with supporting text, such as calendar events and to-do items

[Image: Plain text layout: title with large numbers]

> ② Title with large numbers, such as flight information and pollen allergy indices

### Combinations

[Image: Combination layout: text with icons or images]

> ③ Text with icons or images, such as call history and weather

[Image: Combination layout: text with charts]

> ④ Text with charts, such as sleep status, air pressure trends, and temperature

[Image: Combination layout: text with controls]

> ⑤ Text with controls, such as breathing exercises, alarms, and to-do items

[Image: Combination layout: vertically arranged equal information]

> ⑥ Vertically arranged information of equal importance, such as workout records and weather metrics

[Image: Combination layout: horizontally arranged equal information]

> ⑦ Horizontally arranged information of equal importance, such as recent workouts, today's activity, and timers

---

## Watch faces

_Source: `docs/designs/customization/watchface.md`_

The watch face is the primary screen for checking the time and key data. Balance legibility with personal expression and the needs of different activities.

For design and production details, see [Watch face configuration](https://docs.zepp.com/docs/watchface/app-json/) in the Zepp OS developer documentation.

## Design principles

Legibility: Make the time and key data easy to find through a clear visual hierarchy.

Variety: Offer different layouts, styles, and combinations of data.

Interaction: Use the crown, gestures, and sensors supported by the device where they serve a purpose.

## Anatomy

### Analog faces

Minimal classic: Combine a watchface background, data fields, and hands. Use simple shapes to keep the face functional.

[Image: Watch faces]

Realistic classic: Use light, shadow, and material textures to give the watchface background, data fields, and hands an elegant finish.

[Image: Watch faces]

Realistic sport: Use prominent hands, clean lines, and a range of data fields against the watchface background to create an athletic look.

[Image: Watch faces]

Data-focused: Combine a watchface background, hands, and data fields with large charts that make watch metrics easy to read.

[Image: Watch faces]

Illustrated background: Add a playful image behind the watchface, hands, and data fields.

[Image: Watch faces]

### Digital faces

Realistic: Use familiar materials, textures, light, and shadow to give the digital face a tactile appearance.

[Image: Watch faces]

Illustrated: Use illustrations or photographs to set the mood and add visual interest.

[Image: Watch faces]

Typographic: Make the time the focal point with expressive numeral styles.

[Image: Watch faces]

Data-rich: Group several metrics so users can find important information at a glance.

[Image: Watch faces]

### Time

**Hours, minutes, and seconds**

- Numerals or hands.
- To overlap numeral images, use negative spacing.
- Stack the second hand above the minute hand and the hour hand below both.

[Image: Watch faces]

**AM and PM**

- Text.

**Day of the week**

- Text, hand, or progress indicator.

[Image: Watch faces]

**Year, month, and day**

- Numerals, hand, or progress indicator.
- Always show the month and day with the year. Displaying the year alone is not supported. Use the date order for the target locale.

[Image: Watch faces]

### Activity

**Steps**

- Icon, numerals, hand, and progress indicator.
- Step count: Up to five digits, for example “00000”.
- Step goal: Up to five digits, for example “00000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

[Image: Watch faces]

**Distance**

- Icon and numerals.
- Distance: Up to three digits, for example “0.00” or “00.0”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

[Image: Watch faces]

**Energy expenditure**

- Icon, numerals, hand, and progress indicator.
- Energy expenditure: Up to four digits, for example “0000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

[Image: Watch faces]

**Standing**

- Icon, numerals, hand, and progress indicator.
- Standing hours: Up to two digits, for example “00”.
- Standing goal: Fixed at 12 hours.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

[Image: Watch faces]

### Health

**Heart rate**

- Icon, numerals, hand, and progress indicator.
- Heart rate: Up to three digits, for example “000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

[Image: Watch faces]

**PAI**

- Icon, numerals, hand, and progress indicator.
- PAI: Up to three digits, for example “000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

[Image: Watch faces]

**Weight**

- Icon, numerals, hand, and progress indicator.
- Weight: Up to three digits, for example “000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

[Image: Watch faces]

**Training load**

- Icon, numerals, hand, and progress indicator.
- Training load: Up to four digits, for example “0000”.
- Show “--” if no data is available. Show 0 if the measured or accumulated value is zero.

[Image: Watch faces]

### Weather

**Temperature**

- Icon, numerals, hand, and progress indicator.
- Current temperature: Up to three digits, for example “-000°”.
- Low temperature: Up to three digits, for example “-000°”.
- High temperature: Up to three digits, for example “-000°”.
- Show “--” if no data is available.

[Image: Watch faces]

**UV index**

- Icon, numerals, hand, and progress indicator.
- UV level: Up to two digits, for example “00”.
- Show “--” if no data is available.

[Image: Watch faces]

**Humidity**

- Icon, numerals, hand, and progress indicator.
- Humidity: Up to three digits, for example “000%”.
- Show “--” if no data is available.

[Image: Watch faces]

**Air quality**

- Icon, numerals, hand, and progress indicator.
- Air quality: Up to three digits, for example “000”.
- Show humidity instead in regions where air quality data is unavailable.
- Show “--” if no data is available.

[Image: Watch faces]

**Sunrise and sunset**

- Icon, numerals, hand, and progress indicator.
- Current time: Up to four digits, for example “00:00”.
- Sunrise: Up to four digits, for example “00:00”.
- Sunset: Up to four digits, for example “00:00”.
- Show “--” if no data is available.

[Image: Watch faces]

**Moon phase**

- Use a set of 7, 13, or 30 moon phase images.

[Image: Watch faces]

**Air pressure**

- Icon, numerals, hand, and progress indicator.
- Air pressure: Up to five digits, for example “00000”.
- Show “--” if no data is available.

[Image: Watch faces]

### System

**Battery level**

- Icon, numerals, hand, and progress indicator.
- Battery level: Up to three digits, for example “100%”.

[Image: Watch faces]

**System status**

Icon.

- Provide distinct icons for Do Not Disturb, Bluetooth, lock, and alarm states. Show the actual state, such as whether Bluetooth is connected or an alarm is set.

[Image: Watch faces]

**Compass**

Show the direction the watch is pointing.

Display the heading in degrees and as a compass direction.

[Image: Watch faces]

**Alarm**

- Icon.
- Show the next alarm using the system’s 12- or 24-hour setting, for example “08:00” or “12:00”.
- Show “--” if no data is available.

[Image: Watch faces]

Breathing

Icon.

[Image: Watch faces]

**Countdown timer**

- Icon, numerals, hand, and progress indicator.
- Show the current countdown, for example “00:36”.
- Show “--” if no data is available.

[Image: Watch faces]

## Visual specifications

- Every watch face must display the time. Use hands, numerals, or both.
- Reference sizes are 480 × 480 px for round screens and 390 × 450 px for rectangular screens. The minimum font size is 22 px. Lines must be at least 1 px thick.
- Leave 2 px of clearance around the edge of the watch face. The status dot measures 34 px and sits 8 px from the top. New Launcher briefly displays status messages on the watch face. Even after they disappear, keep key information out of the status area at the top and the voice prompt area at the bottom, as shown below.

[Image: Watch faces]

- Support English, Simplified Chinese, and Traditional Chinese. Fall back to English when the device language is not supported by the face.
- Watch face previews must show 10:09. Use plausible values for other data and follow the relevant display rules.

For low-power display requirements, see [Always-on display (AOD)](https://docs.zepp.com/docs/designs/customization/screen-off-mode/).

---

## Internationalization

_Source: `docs/designs/internationalization/index.md`_

Preparing an app for global release involves both internationalization and localization.

Internationalization (i18n) means designing and building a product to support different languages, regions, and cultural conventions.

Localization (l10n) adapts text, formats, resources, and content to a specific language and region.

Use shared design and implementation rules with locale-specific settings to keep maintenance manageable and the experience familiar to local users.

Use the following guidelines to address common internationalization and localization issues.

---

## Layout

_Source: `docs/designs/internationalization/interface-layouts.md`_

## Separate text from images

Keep text editable. If text appears over an image, place it on a separate layer rather than embedding it in the image.

[Image: Layout]

## Design for multiple languages

Text length and glyph height vary by language. Allow layouts to expand, wrap text, and adjust line height. Define when each layout should truncate or scroll.

**Allow room for text expansion**

Leave room in the English layout for longer translations. Verify the result with pseudolocalization and target-language testing.

[Image: Layout]

**When text exceeds its container width, choose a strategy that fits the context:**

1. Truncate with an ellipsis (…)
2. Scroll horizontally
3. Wrap to a limited number of lines
4. Wrap without a line limit

**Truncating with an ellipsis**

When a summary cannot wrap or scroll, truncate it with an ellipsis (…). Provide a way to read the full text where appropriate.

[Image: Layout]

> ① An ellipsis (…) indicates that more text is available.
>
> ② Example: The status bar title “Watch face & Time” is truncated to “Watch face & …”.

**Scrolling text**

Use horizontal scrolling when the text must be readable in full and cannot wrap.

[Image: Layout]

> ① Scrolling text
>
> ② On the barometer page, the French title “Pression atmosphérique” scrolls horizontally when it exceeds the available width.

For scrolling parameters, see [Motion — Scrolling text](https://docs.zepp.com/docs/designs/visual/animations/#scrolling-text).

**Wrapping with a line limit**

Set the maximum number of lines to suit the container and its context.

[Image: Layout]

> ① App list: App names can wrap to two lines.
>
> ② Settings: Setting names can wrap to three lines.

**Wrapping without a line limit**

If the container has no length limit, wrap the text so that users can read it in full. Keep the wording concise even when space is available.

[Image: Layout]

> ① Message on an error page
>
> ② Full notification text

**Wrapping long words**

Break lines between words whenever possible. Avoid splitting individual words.

[Image: Layout]

> ① Example app name: Fréquence Cardiaque
>
> ② Break the line between words.
>
> ③ Avoid splitting a word.

For exceptionally long words, use the target language’s hyphenation rules where supported. For URLs, code, and other strings that cannot be hyphenated, choose wrapping, scrolling, or truncation according to context.

[Image: Layout]

> ① Example: Microminiaturization
>
> ② Follow the language’s hyphenation rules. Do not insert hyphens manually at arbitrary line breaks.

## Right-to-left layouts

Adapt reading order and navigation for right-to-left (RTL) scripts. Preserve the correct direction of embedded numbers, Latin text, and proper names.

[Image: Layout]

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

[Image: Layout]

> ① Left-to-right (LTR) layout   ② RTL layout. Check icons, layout, and the direction in which values increase separately.

**Switches**

In RTL layouts, move the switch from the right side of the list item or card to the left. Mirror the thumb position as well: the thumb is on the left when the switch is on and on the right when it’s off.

[Image: Layout]

> ① On (LTR)   ② Off (LTR)   ③ On (RTL)   ④ Off (RTL)

**Floating buttons**

Mirror the positions of adjacent icons.

[Image: Layout]

> ① Icons in an LTR layout   ② Icons in an RTL layout

**Scrollbars**

Place the scrollbar on the left side of the page.

[Image: Layout]

**Quick replies**

Adapt the input field, cursor, and delete control for RTL. Use bidirectional text handling to display text and emoji in their proper order. Do not reverse the character or emoji sequence.

[Image: Layout]

> ① Tap an emoji   ② Enter text   ③ Content exceeds the screen width

**Top status bar (rectangular screens)**

Mirror the positions of the time and page title.

[Image: Layout]

> ① LTR layout   ② RTL layout

**Progress indicators**

Clocks still run clockwise. Do not mirror an indicator of elapsed time to match reading direction. Adapt other progress indicators according to their meaning and the system rules.

[Image: Layout]

[Image: Layout]

> ① For progress unrelated to time, follow the control’s meaning and system rules. Mirroring is not always appropriate.

**Symbols and units**

Use locale-aware number formatting for digits, percent signs, plus and minus signs, and units. Check mixed-direction text. Never implement RTL by reversing strings.

[Image: Layout]

> ① Format the value and unit for the target locale. Do not reverse the unit text.

[Image: Layout]

> ② The locale determines the position and spacing of the percent sign. Neither “%46” nor “46%” applies to all locales.

---

## Language and text

_Source: `docs/designs/internationalization/languages.md`_

## Default fonts and language fallback

Use fonts supported by Zepp OS. When the target language is unavailable, follow the system fallback to English. Start with English layouts if useful, then test every supported language. Handle missing glyphs separately from missing translations.

[Image: Language and text]

## Letter case

Use locale-aware case conversion. Do not rely on capitalization alone to convey essential information. For English titles and labels, follow the capitalization rules in Basic elements.

## Punctuation

Follow the target language’s conventions for punctuation and line breaks.

Special symbols

| **Name** | **Symbol** |
|-|-|
| Degree | ° |
| Arcminute | ′ |
| Arcsecond | ″ |

## Units

Localize units according to user settings, regional conventions, and the type of data. Always convert the value and unit together. The table shows metric and nonmetric examples; configure temperature, energy, and swimming distance separately.

| **Measurement** | **Metric (English)** | **Metric (Chinese)** | **Nonmetric (English)** | **Nonmetric (Chinese)** |
|-|-|-|-|-|
| Distance | km | 公里 | mi | 英里 |
| Speed | km/h  | 公里/时 | mph | 英里/时 |
| Stride length | cm | 厘米 | in | 英寸 |
| Swimming distance | m | 米 | yd | 码 |
| Energy expenditure | kcal | 千卡 | kcal | 千卡 |
| Temperature | ℃ | 摄氏度 | ℉ | 华氏度 |

## Text styling

Do not rely on italics or underlining to convey essential meaning. Choose emphasis that remains legible in the target script. Keep links visually identifiable.

[Image: Language and text]

---

## Regional conventions

_Source: `docs/designs/internationalization/regional-standards.md`_

## First day of the week

Use the regional setting for the first day of the week and honor the user’s preference where supported. The layouts below illustrate starting days, not region mappings. Maintain settings by region and consult Unicode CLDR Week Data.

| **Example layout** | **First day of the week** | **Configuration** |
|-|-|-|
| Monday start | Monday | Regional settings |
| Sunday start | Sunday | Regional settings |
| Saturday start | Saturday | Regional settings |

[Image: Regional conventions]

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

| Sample | French   (FR) | German   (DE) | Spanish (ES) | Italian   (IT) | Brazilian Portuguese   (PT-BR) | Russian   (RU) | Polish   (PL) | Ukrainian   (UK) | Japanese   (JA) | Korean   (KO) | Arabic   (AR) | Turkish   (TR) | Hebrew   (HE) | Thai   (TH) | Vietnamese   (VI) | Czech   (CS) | Indonesian   (ID) | Greek   (EL) | Serbian   (SR_RS) | Catalan   (ca-ES) |
|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|
|  9 AM | 9:00 | 9:00 | 9:00 a. m.   or   9:00 | 9:00 AM | 9:00 | 9:00 | 9:00 | 9:00 | 9:00 AM | 오전 9시   or   9 am | 9:00 صباحًا | 9:00 ÖÖ | 9:00 | 9:00 น. | 9:00 SA | 9:00 | 9:00 pagi   or   9:00 | 9:00 π.μ. | 9:00 | 9:00 |
|  9 PM | 21:00 | 21:00 | 9:00 p. m.   or   21:00 | 9:00 PM | 21:00 | 21:00 | 21:00 | 21:00 | 9:00 PM | 오후 9시   or   9 pm | 9:00 مساءً | 9:00 ÖS | 21:00 | 21:00 น. | 9:00 CH | 21:00 | 9:00 sore   or   21:00 | 9:00 μ.μ. | 21:00 | 21:00 |
|  | 24-hour example | 24-hour example | Both hour cycles are supported   User-selectable | 12-hour example | 24-hour example | 24-hour example | 24-hour example | 24-hour example | 12-hour example | 12-hour example | 12-hour example | 12-hour example | 24-hour example | 24-hour example | 12-hour example | 24-hour example | Both hour cycles are supported   User-selectable | 12-hour example | 24-hour example | 24-hour example |

These examples show common regional formats, not the only supported hour cycle. When the user changes the hour cycle, apply the appropriate regional format.

**Abbreviated time display**

Omit AM or PM only when the context makes the time of day clear. Keep it when ambiguity matters, such as when setting an alarm or scheduling an appointment.

| **24-hour clock** | **00:00** | **00:01** | **09:01** | **12:00** | **12:01** | **21:01** | **23:59** |
|-|-|-|-|-|-|-|-|
| **12-hour clock (Simplified and Traditional Chinese)** | 12:00  | 12:01 | 9:01 | 12:00 | 12:01 | 9:01 | 11:59 |
| **12-hour clock (English examples)** | 12:00 | 12:01  | 9:01 | 12:00 | 12:01 | 9:01 | 11:59 |

---

## Graphics

_Source: `docs/designs/internationalization/visual-graphics.md`_

- Choose familiar graphics and check what their shapes, colors, and gestures mean in each target region. See [Illustrations](https://docs.zepp.com/docs/designs/visual/illustrations/).
- Avoid gestures whose meanings differ across regions.
- Avoid religious, mythological, or political imagery and symbols.

---

## Color

_Source: `docs/designs/accessibility/color.md`_

## Use more than color

People perceive colors differently. Use text, shapes, or icons alongside color to communicate states, results, and required actions.

Use the thumb position, a symbol, or a state label to distinguish an on switch from an off switch. A change in color alone is not enough.

[Image: Color]

> ① Standard switch   ② Switch with state labels

## Check that colors are distinguishable

Use a [color vision simulator](https://www.colorhexa.com/d14221) alongside grayscale checks, contrast measurements, and tests on the target device.

[Image: Color]

- If users need to distinguish two colors, provide text, shapes, or icons as well. Check color differentiation and visual contrast separately. ΔE\*ab and ΔE\*uv measure color difference in CIELAB and CIELUV, respectively. Report the formula and conditions used for each result. Use the [color toolkit](https://www.colortell.com/colortool) to convert RGB values to CIELAB or CIELUV. Use the [color difference calculator](https://m.qtccolor.com/tool/colorde.aspx) to calculate ΔE\*uv.

[Image: Color]

---

## Contrast

_Source: `docs/designs/accessibility/contrast-ratio.md`_

## Text contrast

Under [WCAG 2.2](https://www.w3.org/WAI/WCAG22/), text and images of text must have a contrast ratio of at least 4.5:1 against the background, or 3:1 for large text.

**WCAG defines large text as at least 18 pt for regular text or 14 pt for bold text. Do not equate pixels in watch font resources with points. Check pixel density, glyph size, and the rendered size on the device. If no mapping is available, use the 4.5:1 threshold.**

**Exceptions include text in inactive controls, purely decorative or invisible text, incidental text in a picture with significant other visual content, and text in logos. Supporting text and secondary information are not automatically exempt.**

## Non-text contrast

Visual cues needed to identify controls, recognize their states, or understand graphics must have a contrast ratio of at least 3:1 against adjacent colors, unless an exception in the relevant criterion applies.

## Testing

Use a contrast checker to test text. Check the default, selected, and pressed states as well.

Tool: [Color Contrast Checker & Ratio Calculator](https://hexcolor.co/color-contrast-checker).

[Image: Contrast]

---

## Accessibility

_Source: `docs/designs/accessibility/index.md`_

These visual accessibility guidelines focus on low vision and differences in color perception. They help people identify information, understand states, and complete tasks on different devices and in different lighting conditions.

---

## Design checklist

_Source: `docs/designs/self-checklist.md`_

Before handoff, use this checklist to review interaction, visual design, and component use. Check the relevant guidelines and verify the design on the target device.

Required items must meet the corresponding guidelines. Recommended items may be adapted to the product context. Record Pass, Fail, or Not applicable for each item and explain any exceptions or deviations.

<table><thead><tr><th>Category</th><th>Item</th><th>Check</th><th>Requirement level</th></tr></thead><tbody><tr><td>Interface hierarchy and navigation</td><td>Back navigation and page switching</td><td>On pages that support swiping right to go back, does the gesture work without conflicting with local gestures? Have any changes to the gesture area been reviewed? Do Launcher pages reverse the entry gesture to return to the watch face (swipe left from the workout list or right from the app list)?</td><td>Required</td></tr><tr><td rowspan="5">Visual design</td><td>Color</td><td>Do key actions, warnings, controls, and basic graphics use the library’s semantic colors and color styles?</td><td>Required</td></tr><tr><td>Typography</td><td>Do the typeface, size, and weight follow the text styles in the typography guidelines and component library?</td><td>Required</td></tr><tr><td rowspan="2">Icons</td><td><ul><li>Is there a 2 px transparent safe area around the icon?</li><li>Are icons exported as PNG files with transparency preserved?</li></ul></td><td>Required</td></tr><tr><td>Does the app icon match the style of system app icons?</td><td>Recommended</td></tr><tr><td>Illustrations</td><td>Does the illustration suit the purpose and state of the page?</td><td>Required</td></tr><tr><td rowspan="4">Templates</td><td>Dialogs</td><td><ul><li>Does the design use a dialog from the component library?</li><li>Does the dialog follow the alignment rules for its screen shape?</li></ul></td><td>Required</td></tr><tr><td>Empty states</td><td>Do app empty states follow the design guidelines and distinguish between states with and without an available action?</td><td>Required</td></tr><tr><td>Cards</td><td><ul><li>Does each card fit within the available height of one screen on the target device?</li><li>Is there 14 px of padding between the card content and its edges?</li><li>Do cards that support swipe-to-delete use the standard component, with a left swipe to reveal the Delete button and a tap to delete? Can users remove shortcut cards only in edit mode, with at least one card remaining?</li></ul></td><td>Required</td></tr><tr><td>Lists</td><td><ul><li>Is the spacing between adjacent list items 8 px?</li><li>Is the specified spacing preserved between explanatory text and the next element?</li></ul></td><td>Required</td></tr><tr><td rowspan="12">Basic elements</td><td>Charts</td><td><ul><li>Does the chart type suit the data and the comparison users need to make?</li><li>Are no data, loading, and error states distinct?</li></ul></td><td>Recommended</td></tr><tr><td>Loading</td><td>Does the design use a loading indicator from the component library, and does it reflect the actual loading state?</td><td>Required</td></tr><tr><td>Page indicators</td><td>Does the design use the corresponding control from the component library?</td><td>Required</td></tr><tr><td>Buttons</td><td><ul><li>Does the button style reflect the importance of its action?</li><li>Does each button label concisely and accurately describe what happens when tapped?</li><li>Are the correct buttons used for round and rectangular screens?</li></ul></td><td>Required</td></tr><tr><td>Switches</td><td>Is the switch on the right side of the list item or card in LTR layouts and on the left in RTL layouts? In RTL layouts, is the thumb on the left when the switch is on and on the right when it’s off?</td><td>Required</td></tr><tr><td>Selection and completion states</td><td>Are radio buttons and checkboxes on the right of each list item, and does each follow its own selection rules? Can users switch the completion status control between complete and incomplete?</td><td>Required</td></tr><tr><td>Sliders</td><td>Does the design use the corresponding control from the component library?</td><td>Required</td></tr><tr><td>Pickers</td><td><ul><li>For single-digit options, are there no more than five columns?</li><li>For two-digit options, are there no more than three columns?</li><li>For three-digit options, are there no more than two columns?</li></ul></td><td>Required</td></tr><tr><td>Numeric input</td><td>Does the design use the corresponding control from the component library?</td><td>Required</td></tr><tr><td>Quick replies</td><td>Does the design use the corresponding control from the component library?</td><td>Required</td></tr><tr><td>Text</td><td><ul><li>Does the design use the specified text styles?</li><li>Does the text use the appropriate semantic color style?</li><li>Are the text container dimensions and the wrapping, truncation, or scrolling behavior defined?</li></ul></td><td>Required</td></tr><tr><td>Progress</td><td>Does the design use the appropriate progress component, with determinate feedback when progress can be measured and indeterminate feedback otherwise?</td><td>Required</td></tr><tr><td>Internationalization</td><td>Text</td><td>Have text length, glyph height, and reading direction been tested in all supported languages? Are wrapping, truncation, and scrolling defined? Do dates, times, units, and RTL layouts follow the internationalization guidelines?</td><td>Required</td></tr><tr><td>Accessibility</td><td>Color</td><td><ul><li>Are color cues for important information paired with text, shapes, or icons?</li><li>Have the colors been checked with color vision simulation, grayscale testing, and the target device?</li><li>Does normal text meet 4.5:1 contrast and large text 3:1? Do essential non-text visual cues meet 3:1 against adjacent colors? Apply exceptions as described in Accessibility.</li></ul></td><td>Recommended</td></tr></tbody></table>

---

---
sidebar_label: Digital crown
---

# Digital crown

Turn the digital crown to scroll, switch options, or adjust values. Apps can provide feedback when the crown starts or stops turning.

## Design principles

- At low rotation speeds, content should scroll continuously and smoothly with the crown, without jumping.
- When scrolling stops, match the deceleration animation to the crown’s rotation speed just before it stopped.
- Crown rotation should feel roughly the same across pages.
- In the app list, respond promptly to deliberate turns of the crown and keep the page steady during accidental movements.

## General page rules

- Lists

<table><thead><tr><th>List style</th><th>Description</th><th>Scroll direction</th><th>Snap to nearest element</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th><th>Deliberate rotation</th></tr></thead><tbody><tr><td><img alt="Digital crown" src="/img/design/v6/b584d5f367d9.webp" /></td><td>Support crown scrolling. When rotation stops, center the nearest item.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Supported</td><td>Adjust as needed. Provisional setting: two screenfuls per full turn.</td><td>Required</td><td>Supported</td><td>No</td><td></td></tr></tbody></table>

- Long pages

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Snap to nearest element</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Continuous long page</td><td><img alt="Digital crown" src="/img/design/v6/e5d23f21c9fb.webp" /></td><td>Content scrolls smoothly within the page.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Not supported</td><td>Adjust as needed. Provisional setting: two screenfuls per full turn.</td><td>Required</td><td>Supported</td><td>No</td></tr><tr><td>Paginated long page</td><td><img alt="Digital crown" src="/img/design/v6/42a18fa9894d.webp" /></td><td>Support crown input and snap to the nearest page when rotation stops. Allow continuous scrolling when there are more than two pages.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Supported</td><td>Adjust as needed. Provisional setting: two screenfuls per full turn.</td><td>Required</td><td>Supported</td><td></td></tr><tr><td>Horizontally paginated long page</td><td><img alt="Digital crown" src="/img/design/v6/d859e9831680.webp" /></td><td>Users can’t turn the crown to switch pages in this layout.</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr></tbody></table>

- Dialogs

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Snap to nearest element</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Dialog with side-by-side buttons</td><td><img alt="Digital crown" src="/img/design/v6/684c88763495.webp" /></td><td>Support crown scrolling when the content doesn’t fit on one screen.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Not supported</td><td>Adjust as needed. Provisional setting: two screenfuls per full turn.</td><td>Required</td><td>Supported</td><td>No</td></tr><tr><td>Single-button dialog</td><td><img alt="Digital crown" src="/img/design/v6/1f1f01a76d19.webp" /></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Two-button dialog</td><td><img alt="Digital crown" src="/img/design/v6/8e028f843a7b.webp" /></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Three-button dialog</td><td><img alt="Digital crown" src="/img/design/v6/09339e222699.webp" /></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>

- Pickers

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Snap to nearest element</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Time picker</td><td><img alt="Digital crown" src="/img/design/v6/dd3686833229.webp" /></td><td>Time, date, and goal pickers: Select the topmost available control first. If the controls are side by side, select the leftmost one. The crown adjusts only the selected control. Swiping on another control selects it and adjusts its value in the same gesture.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>Supported</td><td>Adjust as needed. Provisional setting: ten items per full turn.</td><td>Required</td><td>Not supported</td><td>No</td></tr></tbody></table>

- Sliders

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Slider</td><td><img alt="Digital crown" src="/img/design/v6/5691eb9fab7e.webp" /></td><td>Use a slider to adjust a value such as volume or brightness. Users can swipe up or down anywhere on the screen to adjust the slider. On devices with a digital crown, users must be able to turn the crown to adjust the slider. You can also support adjustment with hardware buttons where appropriate.</td><td>Turning the crown upward has the same effect as swiping up. Preserve this relationship even after a change of screen orientation.</td><td>One full turn covers the entire range (100%).</td><td>Required</td><td>Not supported</td><td>No</td></tr></tbody></table>

- Horizontal pickers

<table><thead><tr><th>Name</th><th>Image</th><th>Description</th><th>Scroll direction</th><th>Rotation sensitivity</th><th>Haptic feedback</th><th>Elastic overscroll</th><th>Haptic feedback at the boundary</th></tr></thead><tbody><tr><td>Horizontal picker</td><td><img alt="Digital crown" src="/img/design/v6/6572d2825f3d.webp" /></td><td>Use a horizontal picker to browse and select items such as watch faces.</td><td>Turning the crown upward has the same effect as swiping left. Preserve this relationship even after a change of screen orientation.</td><td>One full turn advances ten items.</td><td>Required</td><td>Supported</td><td>No</td></tr></tbody></table>

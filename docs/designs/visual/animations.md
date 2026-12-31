---
sidebar_label: Motion
---

# Motion

Zepp OS motion centers on nature and space, helping users understand interface changes and complete actions through physics-based movement, clear hierarchy transitions, and moderate feedback.

**Natural**: Follow the physical laws of nature and perceive changes in real-world elements, so users can recognize, understand, and accept them more quickly.

**Spatial**: Use motion to build a sense of visual depth, reinforce page structure and parent-child relationships, and establish a sense of space and order, giving users a more direct understanding of the connections between interfaces.

**Transparent**: The best motion is motion the user barely notices—subtle and unobtrusive, perceived only when needed, simple and moderate, and perfectly balanced.

## Design principles
### Natural and smooth

Motion should remain continuous, with speed and trajectory matching user expectations; avoid sudden starts, stops, or changes in direction.

![Motion](/img/design/v6/51f44a439332.webp)

### Clear hierarchy

Motion should accurately express page hierarchy and navigation direction, enabling users to judge where content enters from and exits to.

![Motion](/img/design/v6/9667188de1b8.webp)

### Stay restrained

Wearable devices have limited display space and performance, so motion should be simple and moderate and avoid too many simultaneous dynamic elements. Motion duration must not block actions, and decorative motion must not interfere with reading information.

![Motion](/img/design/v6/d97873724d02.webp)

## Illustration motion

Illustration motion explains processes, gives feedback on states, or provides guidance, helping users understand features and flows.

- Waiting motion

Waiting motion gives feedback on measurement or loading progress, reducing uncertainty during the wait.

![Motion](/img/design/v6/1b374db661ce.webp)

- Celebration motion

Celebration motion provides positive feedback when a goal is achieved or a key process completes.

![Motion](/img/design/v6/28be4e941fca.webp)

- Guidance motion

Guidance motion explains how to perform an action and helps users complete tasks; it should not replace necessary text instructions.

![Motion](/img/design/v6/c301f1901db8.webp)

## Control motion

Control motion provides feedback on state changes and the results of user actions. For example, it can show when an item is selected, deselected, or deleted, or when a toast appears.

- Radio button

![Motion](/img/design/v6/523d95349b7e.webp)

- Checkbox

![Motion](/img/design/v6/ffefa784bccf.webp)

- Card deletion

![Motion](/img/design/v6/4fc22cd4cd4d.webp)

- App deletion

![Motion](/img/design/v6/df09249c51f8.webp)

- List drag

![Motion](/img/design/v6/f0f3ff0ec2d2.webp)

- Toast

![Motion](/img/design/v6/e3c285f57639.gif)

## Page motion

Use motion to show page hierarchy and the direction of navigation. Reverse the entry transition when users retrace the same path. In New Launcher, each page moves according to its position relative to the watch face. The workout list slides in from the left and exits to the left. The app list slides in from the right and exits to the right.

![Motion](/img/design/v6/6fdf335cbe94.webp)

## Scrolling text

If text doesn’t fit and can’t wrap, you can scroll it horizontally in a loop. Move the text one screen width every 6,800 ms (about 71 px/s on a 480 px wide screen). After each cycle, return the text to its starting position and pause for 2,000 ms before scrolling again.

![Motion](/img/design/v6/d507f25d7ce9.webp)

Apply a fade-out mask to the end of the scrolling text.

![Motion](/img/design/v6/d756aa650b02.webp)

> ① Use a square mask with sides equal to the height of one line of text (a).
> 
> ② In a square of side length a, apply a horizontal gradient from opaque black on the right to transparent on the left.

## Usage guidelines

### Motion duration

Match the duration to the extent of the change and the pace of the task. Avoid animations that are too fast to notice or so slow that they delay user actions.

Choose one of the four durations below based on the type and scope of the change. For longer animations, increase the duration in 100 ms increments.

Use these durations as a guide:

![Motion](/img/design/v6/525ba896cf4b.webp)

- Minimum (100 ms): Use when controls appear or disappear.
- Short (200 ms): Use for simple interactions, such as selecting one or more options.
- Standard (300 ms): Use for toasts, page transitions, and deletion animations.
- Long (400 ms): Use for charts and indicators.
- Custom duration: Use for animated illustrations or icons that need to show a complete sequence, such as how to put on a watch.

![Motion](/img/design/v6/1a4e2b67ce00.webp)

### Easing curves

Objects in the real world need time to accelerate or decelerate; interface motion uses easing curves to simulate this change, making starts and stops more natural.

- Position motion

Position motion uses ease-in-out, cubic-bezier(0.42, 0, 0.58, 1).

![Motion](/img/design/v6/bc2274d80594.webp)

- Entrance motion

Entrance motion uses ease-out, cubic-bezier(0, 0, 0.58, 1).

![Motion](/img/design/v6/c2c1b318916a.webp)

- Exit motion

Exit motion uses ease-in, cubic-bezier(0.42, 0, 1, 1).

![Motion](/img/design/v6/c2e49fb7d5b0.webp)

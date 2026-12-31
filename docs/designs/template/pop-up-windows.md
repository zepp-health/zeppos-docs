---
sidebar_label: Dialogs
---

# Dialogs

A dialog appears over the current page to show information that needs attention, report an outcome, or guide the user through a task.

## Design principles
Stay relevant. Show only information and actions that relate to the current task.

Be clear. Keep the wording concise and make the task evident.

Limit interruptions. Choose the presentation according to the urgency and impact of the message.

## Dialog types
Choose a presentation for the purpose: handling a task, confirming a change in state, showing a notification, or providing brief feedback.

The table summarizes the interaction rules.

<table><thead><tr><th>Dialog category</th><th>Page type</th><th>Display duration</th><th>Display after the screen has been off for 10 seconds</th><th>Swipe right to dismiss</th><th>Available actions</th><th>Long content</th></tr></thead><tbody><tr><td>Task handling</td><td>Task dialog<br/>Task</td><td>No time limit</td><td>Shown</td><td>Not supported</td><td>Button actions</td><td>Not supported</td></tr><tr><td>State change</td><td>Alert dialog<br/>Alert</td><td>No time limit</td><td>Shown</td><td>Not supported</td><td>Button actions</td><td>Supported</td></tr><tr><td>Notification</td><td>Notification dialog<br/>Notify</td><td>No time limit</td><td>Follow system behavior (return to the watch face or ongoing activity).</td><td>Supported</td><td>Button actions or none</td><td>Supported</td></tr><tr><td rowspan="3">Informational feedback</td><td>System-wide message</td><td>At least 2 seconds; configurable</td><td>Follow system behavior</td><td>Supported</td><td>None</td><td>Not supported</td></tr><tr><td>Drawer</td><td>Dismiss after 6 seconds<br/>Dismiss on an UP or DOWN button press</td><td>Follow system behavior</td><td>Not supported</td><td>None</td><td>Not supported</td></tr><tr><td>Toast</td><td>Dismiss after 3 seconds</td><td>Follow system behavior</td><td>Not supported</td><td>None</td><td>Not supported</td></tr></tbody></table>

### Task dialogs

A system-initiated task dialog interrupts the current flow for an important task that requires immediate attention. Users can continue only after taking the required action.

![Dialogs](/img/design/v6/6186c9061403.webp)

### Alert dialogs

Use an alert dialog when a state change or outcome requires a choice or confirmation. It can accommodate longer content.

![Dialogs](/img/design/v6/6864a429df6c.webp)

### Notification dialogs

Notification dialogs show system or app status, support long text, and require no response. Notifications also appear in Notification Center. While Quick Access is open, new notifications update the notification card without opening a separate dialog. Notification dialogs don’t appear when notifications are off.

![Dialogs](/img/design/v6/a98b53ed534f.webp)

Large-image notification for a milestone

![Dialogs](/img/design/v6/ecda7dfca825.webp)

### System-wide messages

A system-wide message briefly displays low-priority status information in full screen. Missing the message must not affect the outcome of the task. You can set how long the message stays on screen before it disappears automatically. Users can also swipe right to dismiss it.

![Dialogs](/img/design/v6/848feb4848fb.webp)

### Drawers

A drawer slides in from the screen edge to show an update directly related to the task in progress. A translucent background reduces the interruption. Set a display duration or allow manual dismissal. Full-screen drawers do not support font size adjustment.

A drawer consists of a background, title, icon, value, and unit.

![Dialogs](/img/design/v6/8c5f476508ac.webp)

### Toasts

A toast gives immediate feedback without blocking the current action or requiring a response.

![Dialogs](/img/design/v6/1dabf054e9cb.webp)

## Visual specifications

- On round screens, center the illustration, title, and body text. On rectangular screens, left-align body text. Follow the template spacing and leave safe margins on both sides.

![Dialogs](/img/design/v6/6f4d6e576b20.webp)

- Center the illustration and body text, then move them up 54 px.

![Dialogs](/img/design/v6/ecf8117acacd.webp)

- Long text on round screens

Allow long text to wrap.

Leave a safe margin between the illustration and the top edge. Aim for a title of no more than three lines; split longer content.

Center the text horizontally.

![Dialogs](/img/design/v6/deebd788319c.webp)

![Dialogs](/img/design/v6/40f905a985c3.webp)

- Retain the status bar for persistent dialogs and dialogs triggered within an app.

![Dialogs](/img/design/v6/f00a1f628057.webp)

- Use no more than four pill buttons in a dialog.

![Dialogs](/img/design/v6/a27d5b2cf59c.webp)

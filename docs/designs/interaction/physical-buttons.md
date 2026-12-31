---
sidebar_label: Hardware buttons
---

# Hardware buttons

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

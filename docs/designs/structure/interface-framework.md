---
sidebar_label: Interface framework
---

# Interface framework

![Interface framework](/img/design/v6/dfa6b09eef82.webp)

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

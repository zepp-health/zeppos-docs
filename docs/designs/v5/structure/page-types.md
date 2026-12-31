---
sidebar_label: Page types
---

# Page types

| **Page type**                                                | **Priority** | **Typical page example**                                     |
| ------------------------------------------------------------ | ------------ | ------------------------------------------------------------ |
| Permanent                                                    | P0           | Watch face synchronization                                   |
| Floating layer - important reminders<br/>Floating layer - normal pop-up windows<br/>Floating layer - message reminders<br/>Floating layer - short reminders | P1           | Floating layer - important reminders: Alarm clock reminders <br/>Floating layer - normal pop-up windows: Battery life warnings<br/>Floating layer - message reminders: Goal reached reminders and notifications<br/>Floating layer - short reminders: WeChat, Alipay successfully enabled, Watchface synchronized successfully |
| Basic<br/>Watch faces<br/>Basic - In Progress status                 | P2           | Basic: Weather<br/>Watchface: Watch face, quick access apps<br/>Basic - In Progress status: Timer in use |

## Usage guidelines

- Pages at the same priority level stack chronologically: a newly opened page covers the previous one. A lower-priority page never covers a higher-priority page.
- Pages that do not support right-swipe back appear directly as overlays. For exit animations, see [Overlay pages](switching-pages.md).

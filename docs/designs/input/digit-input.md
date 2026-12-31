---
sidebar_label: Numeric input
---

# Numeric input

Numeric input provides users with a visual way to enter number-related information.

## Design goals

Provide a simple and effective way to input numeric information, helping users enter data efficiently and complete tasks.

Provide clear visual feedback during user actions to guide input.

## Types

- Unlock control
- Dial pad control
- Calculator tool

![Numeric input](/img/design/v6/65e4598dd15e.webp)

![Numeric input](/img/design/v6/d56d2681c310.webp)

## Usage guidelines

When wrist lock is enabled and the watch detects that it has been removed, the device enters a locked state. To unlock, the user taps number keys to enter the password; each character is briefly shown for 500 ms and then replaced by a mask.

![Numeric input](/img/design/v6/6ce160445b69.webp)

## Visual specifications

- When you tap a dial pad or unlock number key, the character appears on a background and scales up to 1.26× its original size; on release, it returns to the default style. Pressed-state background color: #FFFFFF at 20%

![Numeric input](/img/design/v6/30a6eef27a57.webp)

- When you tap a calculator circular button, the button scales up to 1.26× its original size; on release, it returns to the default style.

![Numeric input](/img/design/v6/ccf2a9f8eafb.webp)

> Pressed-state background color changes as follows:
> 
> ① Number button in pressed state: color changes from #333333 to #666666
> 
> ② Symbol button in pressed state: color changes from #666666 to #999999
> 
> ③ Equals button in pressed state: color changes from #0986D4 to #3A9EDD

- On the calculator, after a symbol button is confirmed, the lit state tells the user which operation is currently in use.

![Numeric input](/img/design/v6/7df424040ad6.webp)

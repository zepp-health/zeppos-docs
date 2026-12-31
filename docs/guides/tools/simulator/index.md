---
title: Guide to using the simulator
sidebar_label: Guide
---

## Intro

Zepp OS simulator can help developers simulate the running performance of Mini Programs. At the same time, you can view the log of the Mini Program, which is convenient for developers to debug and greatly improve the development efficiency.

![desk.png](/img/simulator/workspace.jpg)

Take the [TodoList](../../../samples/app/toDoList.md) Mini Program running on the simulator as an example.

There are the following windows.

- Device side simulator
- Simulator main interface
- Settings App simulator and logs
- Side Service logs

## Introduction for use

### Top Function Introduction

![desk.png](/img/simulator/interface.png)

1. User avatar, click to login
2. "Device Simulator" open button
3. "Settings App Simulator" open button
4. Bridge mode open button
5. Screenshot
6. "Device Simulator" model selection box
7. "Device Simulator" download management

### Install and open "Device Simulator"

Zepp OS simulator does not have a built-in "device simulator", you need to download it from the "device simulator" download manager.

![download.jpg](/img/simulator/download.jpg)

:::info
Developers can download the corresponding models as needed, no need to download all of them
:::

After completing the download, the available models will appear in the "Device Simulator" model selection box. After selecting the corresponding model, click the "Device Simulator" open button to successfully pop up the "Device Simulator".

![device_simulator.jpg](/img/simulator/device_simulator.jpg)

After successfully enabling the Device Simulator, the [Zeus CLI `dev` Compile Preview](../cli/index.md#zeus-dev-compilation-preview-simulator) command will be able to connect to the simulator successfully and preview the project automatically.

:::tip
If "Device Simulator" does not pop up after clicking the open button, make sure you are running Simulator v2+ from [Simulator Download](./download.md) and check [Simulator FAQ](../../faq/simulator-faq.md) for OS-specific troubleshooting.
:::

#### Use the keyboard to simulate the physical keys of the real device

When the window is focused on "Device Simulator", the keyboard keys simulate the watch's physical keys.

Watch key name|Keyboard keys|Description
---|---|---
`HOME`|`Home`, use the `fn` + `←` key combination on a Mac|Go to app list/back to Watchface
`SHORTCUT`|`End`, use the `fn` + `→` key combination on a Mac|-
`SELECT`|`enter`|-
`BACK`|`delete`|-
`UP`|`↑`|-
`DOWN`|`↓`|-

Use the mouse wheel to simulate the rotation of the digital crown.

:::info Five-key watches & Button Mode
- Trigger `KEY_MIDDLE` using the device bezel button in Simulator models that include five physical keys (no separate default desktop shortcut is mapped).
- See [Physical Keys, Digital Crown, and Button Mode](../../framework/device/physical-keys-and-button-mode.md) for the difference between System Button Mode (`getSystemMode().button`) on 2/3-key crown watches and native 4/5-key watches.
:::

### Apps

Mini Program development history, manage connected Mini Programs.

![Simulator Apps panel showing Mini Program connection history](/img/simulator/1.png)

### Sensors

Sensor settings, you can mock the value of the sensor.

![Simulator Sensors panel for mocking sensor values](/img/simulator/2.png)

### Display

Customized settings.

![Simulator Display panel for custom display settings](/img/simulator/3.png)

### User

Mock the value of user settings.

![Simulator User panel for mocking user profile settings](/img/simulator/4.png)

### Console

You can view the logs of device applications and provide filtering capabilities.

![Simulator Console panel for viewing and filtering device logs](/img/simulator/5.png)

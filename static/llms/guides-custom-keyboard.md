> **[Context]** Runtime: Custom Keyboard | App Kind: Mini Program (Keyboard) | Min API_LEVEL: 4.0 | Permission: Declared in `app.json` | Anti-Hallucination: Follow custom keyboard lifecycle and input registration contracts.

# Custom Keyboard Guides

## intro

_Source: `docs/guides/keyboard/intro.mdx`_

# Introduction

"Custom Keyboard" is a new feature introduced in API_LEVEL 4.2, enabling developers to create personalized keyboard widgets that integrate deeply with the system keyboard. It significantly expands the capability boundaries of the system keyboard, addressing the limitations of language support and the inability to meet diverse input needs of global users, providing a more intelligent and localized watch input experience.

## System Keyboard Functionality Overview

Before introducing "Custom Keyboard", let's briefly introduce the system keyboard functionality.

The main use case is currently message replies (support varies by region and device model). When receiving app notifications, some messages support reply functionality. Clicking on them will bring up the system keyboard for input.

> **ℹ️ Info**
>
> Zepp OS is continuously expanding the use cases for system keyboards, and more scenarios will support keyboard input in the future. For visual and interaction specifications, see [Design Specifications - Keyboard](https://docs.zepp.com/docs/designs/input/keyboard/).

The built-in English full keyboard supports 6 languages: English, French, German, Italian, Portuguese, and Spanish, while also providing symbol and emoji input. Some regions also support voice input.

The image below shows the process of replying to Instagram messages on iOS devices using Beeper. For a complete operation guide, please refer to [How to Reply to iOS Message Notifications on Amazfit Devices](https://us.amazfit.com/pages/how-to-reply-to-ios-message-notifications-on-amazfit-devices)

[Image: message_reply]

Beyond message reply scenarios, API_LEVEL 4.0 opened up the system keyboard [`SYSTEM_KEYBOARD`](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/widget/SYSTEM_KEYBOARD/) API, allowing developers to invoke the system keyboard in Mini Program applications to implement text input functionality without having to implement keyboard UI and input logic within the Mini Program.

As user communities become more globalized and diverse, the demand for text input continues to grow. API_LEVEL 4.2 introduced the "Custom Keyboard" feature, enabling developers to create personalized keyboards that support more languages and meet diverse input needs.

## Custom Keyboard Usage Introduction

"Custom Keyboard" is a further extension of system keyboard functionality, allowing developers to create personalized "Custom Keyboard Widgets". Like Mini Programs, they need to be downloaded from the app store. After installation, they are enabled in System Settings → Preferences → Keyboard menu (only one "Custom Keyboard Widget" can be enabled at a time), and users can switch to use them during input.

You can download "T9 Keyboard" from the app store to experience it. The device needs to support API_LEVEL 4.2.

[Image: zepp_store]

> **ℹ️ Info**
>
> Some device models may not be able to search for this app in the app store. You can visit the project [source repository](https://github.com/zepp-health/zeppos-samples/tree/main/application/4.2/t9-keyboard) and use the `zeus preview` command to experience it on a real device.

The "Custom Keyboard" has a mini app main body that can be accessed from the app list.

[Image: keyboard_setting]

If the keyboard is not enabled, enter the keyboard enable guide to complete the keyboard enable settings in system settings.

<div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
  [Image: keyboard_setting]
  [Image: keyboard_setting]
</div>

After completing the settings, return to the mini app and enter the keyboard switch guide to learn how to switch to the "Custom Keyboard Widget".

[Image: intro_step2]

Click the button at the bottom of the page to invoke the system keyboard, then click the globe icon to switch to T9 Keyboard.

<div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
  [Image: keyboard_switch]
  [Image: t9]
</div>

If you need to quickly switch to a specific keyboard, long press the globe icon to enter the keyboard selection page:

[Image: longpress_switch]

The image below shows the actual input effect of T9 Keyboard:

[Image: t9_case]

Through this example, you can see that "Custom Keyboard" integrates perfectly with system keyboard functionality. Developers can leverage powerful keyboard APIs to implement the following features:

- **Appearance Customization**: Customize keyboard styles, themes, and color schemes to meet different users' aesthetic needs
- **Text Prediction**: Display predicted words during input for quick user selection
- **Multi-stage Input**: Support pinyin and kana input for languages like Chinese, Japanese, and Korean, providing candidate word panels
- **Automatic Punctuation Completion**: Intelligently complete quotation marks, question marks, and other punctuation symbols to reduce input operations
- **Smart Capitalization**: Automatically switch letter case based on context
- **Intelligent Correction**: Use algorithms to correct spelling errors
- **Quick Input**: Double-tap space to automatically input period and space
- **Swipe Input**: Support gesture input to improve input efficiency
- **Cursor Movement**: Move cursor by sliding finger in the keyboard area

---

## quick-start

_Source: `docs/guides/keyboard/quick-start.mdx`_

# Quick Start

## Introduction

Some relevant background information:

> **ℹ️ Info**
>
>
> - **Device Requirements**: Custom Keyboard functionality requires devices with API_LEVEL 4.2 and above
> - **Technical Architecture**: Input functionality is implemented through "Keyboard Widget", which must be attached to a Mini Program host (see [Overall Architecture](#overall-architecture))
> - **API Limitations**: "Keyboard Widget" has access to most JS API capabilities, but with some limitations (see [API Limitations](#api-limitations))
>

## Overall Architecture

**Relationship**: The "Keyboard Widget" is attached to a "Mini Program Host", and together they form a complete custom keyboard functionality.

The "Keyboard Widget" is the interface that actually performs input operations, as shown in the image below:

[Image: t9]

The "Keyboard Widget" is attached to a "Mini Program Host" and needs to be registered in the `app.json` of the "Mini Program Host". See [`app.json` Configuration](#appjson-configuration) for details.

The "Mini Program Host" can be accessed from the application list and typically includes the following features:

- Responsible for user guidance for custom keyboard functionality system settings
- Provides "Keyboard Widget" settings
- Provides an entry point to launch the "Keyboard Widget", allowing users to experience input effects within the app

The "Keyboard Widget" occupies the entire screen space. Custom keyboards need to be enabled in System Settings -> Preferences -> Keyboard. By clicking the globe icon in the system keyboard, you can switch the current keyboard to the "Keyboard Widget" for input.

The "Keyboard Widget" typically includes the following features:

- Input text field
- Keyboard Area
- Through a combination of [keyboard APIs](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/keyboard/), intelligent features such as text prediction and smart completion can be implemented

## Key Points

### Related APIs

- [DataWidget Constructor](https://docs.zepp.com/docs/reference/device-app-api/newAPI/global/DataWidget/)
  - "Keyboard Widget" needs to be created using the `DataWidget` constructor
- [SYSTEM_KEYBOARD API](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/widget/SYSTEM_KEYBOARD/)
  - Through the `SYSTEM_KEYBOARD` API, you can invoke the system keyboard in scenarios requiring input. By specifying `inputType`, you can directly launch an enabled "Keyboard Widget"
- [keyboard API](https://docs.zepp.com/docs/reference/device-app-api/newAPI/ui/keyboard/)
  - Through a combination of keyboard APIs, you can control input fields and cursors, and implement features like text prediction and smart completion

### app.json Configuration

For `app.json`, please refer to [Mini Program Configuration](https://docs.zepp.com/docs/reference/app-json/).

> **ℹ️ Info**
>
> Custom Keyboard functionality can only be used on devices with API_LEVEL `4.2` and above. The `minVersion` needs to be configured as `4.2`.

The "Keyboard Widget" needs to be configured in the `module` field, where `data-widget` represents system functionality extension configuration.

The `widgets` field is an array with a current maximum length of `1`, meaning that within the same appId "Mini Program Host", at most `1` "Keyboard Widget" can exist simultaneously (multiple widgets may be supported in the future).

```json
"module": {
  "data-widget":{
    "widgets": [{
      "name": "English",
      "path": "data-widget/index",
      "icon": "icon.png",
      "runtime": {
        "ability": [{
          "name": "en-US", // English
          "type": 2,
          "subType": []
        }]
      }
    }]
  },
}
```

| Property | Type     | Description                                                                                      |
| -------- | -------- | ------------------------------------------------------------------------------------------------ |
| name     | `string` | Fill in the supported language, such as `"en-US"`. For all supported languages, see [Multi-language Mapping](https://docs.zepp.com/docs/reference/related-resources/language-list/) |
| type     | `number` | Fill in `2` for custom keyboards                                                                 |

The `appName` field in `app.json` represents the name of the "Keyboard Widget", displayed in System Settings -> Preferences -> Keyboard. The name displayed for the "Mini Program Host" in the application list is also `appName`.

### Lifecycle

The lifecycle of "Keyboard Widget" is basically consistent with the [Zepp OS Mini Program Lifecycle](https://docs.zepp.com/docs/guides/framework/device/life-cycle/), with the addition of `onResume` and `onPause` lifecycle methods.

Before introducing the lifecycle, let's first introduce a concept called the "Pause" state. In this state, the application's context information is retained, but it cannot respond to registered callback functions, and registered timers are paused.

After the system keyboard is invoked, regardless of whether the "Keyboard Widget" is the currently selected keyboard, the `onInit` and `build` lifecycle methods of the "Keyboard Widget" will be executed, followed by triggering `onPause` (immediately `onPause` after creation is complete). When the "Keyboard Widget" is selected, `onResume` is triggered. When the user switches from the "Keyboard Widget" to another keyboard, the `onPause` lifecycle is triggered.

### Mini Program Main Body Design Guidelines

The Mini Program main body must include keyboard enable guidance, and developers are encouraged to provide keyboard experience, settings, and personalization features in the Mini Program main body.

The enable guidance needs to include two steps:

1. **Keyboard Enable**
   - Corresponding APIs: `keyboard.isEnabled`, `keyboard.gotoSettings`
2. **Keyboard Switch**
   - Corresponding API: `keyboard.isSelected`

**Complete Flow Description:**

1. After entering the Mini Program main body, call `keyboard.isEnabled` to determine if the keyboard is enabled
   - If not enabled → Enter keyboard enable guide page
   - If enabled → Proceed to keyboard switch guidance

2. In the keyboard switch guidance phase, call `keyboard.isSelected` to determine if the current keyboard is selected
   - If not selected → Enter keyboard switch guide page
   - If selected → Directly enter keyboard settings page

**Flow Chart:**

```mermaid
flowchart TD
    A[Enter Mini Program] --> B{Call keyboard.isEnabled}
    B -->|Not Enabled| C[Keyboard Enable Guide Page]
    B -->|Enabled| D{Call keyboard.isSelected}
    D -->|Not Selected| E[Keyboard Switch Guide Page]
    D -->|Selected| F[Keyboard Settings Page]

    C --> G[User enables keyboard]
    G --> D

    E --> H[User switches to this keyboard]
    H --> F
```

> **ℹ️ Info**
>
> This flow is easier to understand when combined with the examples at the end of the document running on real devices. You can directly reuse the code and image resources from the sample applications, and developers are also encouraged to implement this part of the UI themselves.

> **⚠️ Warning**
>
> Earlier firmware builds for Amazfit Active 2 (Round), Amazfit Active 2 (Square), and Amazfit Bip 6 lacked these three APIs. Check for API existence at runtime; if unavailable, show the keyboard enable and switch guide pages whenever the user enters the Mini Program host.

### API Limitations

- The "Keyboard Widget" has drawing area boundary limitations. The drawing area boundaries are consistent with the current device's screen boundaries. For example, with Amazfit Balance 2, the screen resolution is 480x480, and the drawing area cannot exceed this range.
- Any UI controls related to scrolling, sliding, and layer stacking cannot be used, such as `SCROLL_LIST`, `VIEW_CONTAINER`
- For user privacy protection, the "Keyboard Widget" cannot communicate with Side Services and cannot use BLE-related APIs

### Design Recommendations

Due to device screen size constraints, the keyboard is typically presented in full-screen mode. The upper section is the content area, used for real-time preview of text that has been entered and is being entered; the lower section is the keyboard area, primarily for character input and function key operations.

[Image: keyboard_layout]

**Input Area**

- Content operations: retrieve text content (including all text, text before and after the cursor), insert or delete text characters, and listen for events when the user actively deletes text.
- Cursor control: support moving the cursor forward/backward by a specified distance or to the beginning/end of the text, and listen for events when the user actively moves the cursor.
- Composing character marker: For languages such as Chinese, Japanese, and Korean that require multi-stage character composition, use a special style in the display area to mark composing characters (e.g., Chinese Pinyin) for users to view and edit. After confirming the characters, clear the marker and keep the confirmed text in the content area. When a composing marker exists, restrict the cursor to move only within the marked range; at this time, pressing the confirm key is only for confirming the characters—define the characters to commit; if not defined, directly use the composing characters. If a keyboard switch or other action causes the current input state to exit, remove the marker and discard the composing characters.

**Keyboard Area**

The keyboard area is the core of a custom keyboard, where various character inputs and function key operations are implemented. Ensure the following key requirements are met:

- Keyboard switch key: typically displayed with a globe icon, used to quickly switch between multiple input methods or keyboards, or to open the keyboard menu.
- Confirm key: typically represented by icons such as checkmark, return, or send. When tapped, it commits the entered text and proceeds with subsequent actions (e.g., exit current input, send a message).
- Keyboard height: the height of the keyboard area can be customized, but ensure at least one line of text can be displayed to avoid the input and content areas obstructing each other.
- Multi-device adaptation: the keyboard must adapt to various shapes (round, square) and different screen sizes to ensure a consistent and usable input experience across devices.

## Complete Examples

- [GitHub Sample - English T9 Keyboard](https://github.com/zepp-health/zeppos-samples/tree/main/application/4.2/t9-keyboard)
- [GitHub Sample - Chinese Pinyin Keyboard](https://github.com/zepp-health/zeppos-samples/tree/main/application/4.2/simple-keyboard)

---

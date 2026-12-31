> **[Context]** Runtime: Tooling & CLI (`zeus`, Simulator, Zepp App) | App Kind: Mini Program / Watchface | Min API_LEVEL: 1.0 | Permission: None | Anti-Hallucination: Use Zeus CLI (`@zeppos/zeus-cli`) and the official Simulator; verify target `API_LEVEL` when previewing.

# Tools, CLI, Simulator & Troubleshooting FAQ

## Zeus CLI Command Line Tools

_Source: `docs/guides/tools/cli/index.md`_

## Intro

The Zeus CLI is a command line toolset that has the following main features.

- `zeus init` Initialize a new project in the current directory
- `zeus create <projectName>` Create Zepp OS Mini Program, Watchface, or Workout Extension project
  - Command line interactive Q&A format or non-interactive flags for automation
  - Multiple project templates to choose from
- `zeus dev` compilation preview
  - Connect to the simulator and preview the project
  - Listen to project code changes and refresh automatically
- `zeus preview` generates a QR code that can be scanned and installed on the device via the Zepp App
- `zeus build` to build the application `.zab` package
- `zeus prune` prune intermediate products in build artifacts
- `zeus cache` clean or update device caches

## Environmental Preparation

Zeus CLI relies on Node.js >= 18.0.0 (LTS). Check your installed version with `node -v`. For Node.js installation please refer to [1. Environmental Preparation](https://docs.zepp.com/docs/guides/quick-start/environment/).

## Installing the Zeus CLI

Global installation via npm [`@zeppos/zeus-cli`](https://www.npmjs.com/package/@zeppos/zeus-cli).

```sh
npm i @zeppos/zeus-cli -g

// or

yarn global add @zeppos/zeus-cli
```

> **💡 Tip**
>
> If you encounter any problems during the installation process, please refer to the [Environment Installation FAQ](https://docs.zepp.com/docs/guides/faq/env-setup/).
>
> Using an AI coding agent (such as Claude Code or Codex)? Install the official [zepp-health/zeppos-skills](https://github.com/zepp-health/zeppos-skills) package (`npx skills add zepp-health/zeppos-skills`) to add `zeppos-bridge` and track-specific workflows for `zeus dev`, `zeus preview`, `zeus bridge`, and pre-publish checks.

## `zeus create` Create project

Create project.

```sh
zeus create hello-world
```

> **💡 Tip**
>
> `hello-world` is the name of the created project, you can change it yourself

Generate projects according to the following selection (targeting `API_LEVEL 3.0+` devices by default; pass `--apilevel 1.0` for legacy devices).

```sh
? Which kind of template application needs to be created? Empty
? What type of application should be created? APP
? Should this application contain an app-side component? Yes
? Should this application contain a settings component? Yes
? Which platforms should this application be built for? Amazfit Balance
```

### Non-Interactive Flags (`zeus v1.10.8`)

You can also pass flags directly to skip interactive prompts:

| Flag | Description |
| ---- | ----------- |
| `--APILevel`, `--apilevel` | API Level to develop with. Valid values: `1.0`, `2.0`, `3.0`, `3.5`, `4.0` |
| `--appType`, `--apptype` | Application type (the CLI expects lowercase values). Valid values: `app`, `watchface`, `workout_extension` |
| `--withAppSide`, `--withappside` | Include app-side component (`boolean`) |
| `--withSettings`, `--withsettings` | Include settings component (`boolean`) |
| `--template` | Template name (`string`) |
| `--shape` | Screen shape (`string`) |

Example:

```sh
zeus create hello-world --apilevel 3.0 --apptype app --template Empty --withappside --withsettings
```

To initialize a project in the current directory instead of creating a new subdirectory, run:

```sh
zeus init
```

After completing the project creation, the exact directory layout depends on the selected `API_LEVEL` and template. A typical project structure includes `app.js`, `app.json`, `assets/`, `page/` (or `pages/`), and optional `app-side/` and `setting/` directories.

## `zeus dev` compilation preview (simulator)

Execute `zeus dev` in the project root for a preview of the compilation.

Preview requires launching the simulator and turning on "Device Simulator:"

- For simulator installation and launch, please refer to [Simulator Download](https://docs.zepp.com/docs/guides/tools/simulator/download/)
- For downloading and opening "Device Simulator", please refer to [Installing and opening "Device Simulator"](https://docs.zepp.com/docs/guides/tools/simulator/#install-and-open-device-simulator)

Zeus CLI connects to the simulator and automatically previews the project while listening for changes to the project code, automatically compiling and previewing the latest content.

```sh
# Enter the project root directory
cd hello-world

# Start compilation preview
zeus dev

# Specify a preview target directly
zeus dev -t "<target>"
```

Options:

- `-t, --target "<target>"`: Set the preview target directly.

## `zeus login` / `zeus logout` Account Session

Execute `zeus login` to automatically jump to the login screen, enter your Open Platform account/password to log in, after logging in you can use some of the features associated with your account, such as `zeus preview`. To sign out of the current account, run `zeus logout`.

If you have not set up a Zepp developer account yet (or use third-party OAuth login), see [Become a Zepp OS Developer](https://docs.zepp.com/docs/guides/become-developer/).

> **⚠️ Caution**
>
> Some commands that require login are checked for login before execution, and if they are not logged in, they will be forced to log in.

## `zeus preview` compilation preview (real device) {#zeus-preview-compilation-preview-real-machine}

Execute `zeus preview` in the project root for compilation preview on a real device.

```sh
# compilation preview (real device)
zeus preview

# Specify a preview target directly, or enable device selection mode
zeus preview -t "<target>"
zeus preview -s
```

Options:

- `-t, --target "<target>"`: Set the preview target directly.
- `-s, --select`: Enable device selection mode.

Select the compile option according to the command line prompt.

```sh
? Which target would like you to build?
> amazfit-balance
  amazfit-active-2

? Which target would like you to build? amazfit-balance
begin generate qrcode
```

After successful compilation, a QR code will be displayed on the terminal, which can be scanned with the Zepp App "Developer Mode" scan function to install the Mini Program or Watchface on the device.

> **💡 Tip**
>
> This step requires the developer mode of Zepp App to be enabled, refer to [Zepp App - Developer Mode](https://docs.zepp.com/docs/guides/tools/zepp-app/)
>
> Zepp App Developer Mode Scan Action Path
>
> Profile => Bound Devices page and scroll down to the bottom => Developer Mode

[Image: developMode]

## `zeus build` Build the application installer

Execute `zeus build` to build the application installation package.

```sh
zeus build

# Specify a build target directly, or enable device selection mode
zeus build -t "<target>"
zeus build -s
```

Options:

- `-t, --target "<target>"`: Set the build target directly.
- `-s, --select`: Enable device selection mode.

After the build is complete, the application installation package is available in the project `dist/` directory.

## `zeus prune` Prune Build Artifacts

Run `zeus prune` to prune intermediate products in the build artifacts.

```sh
zeus prune
```

## `zeus cache` Manage Device Caches

Run `zeus cache` to clean or update the local device caches.

```sh
zeus cache
```

## `zeus config` Configuration-related

- `zeus config list [--json]`
  - See all current configurations (pass `--json` for machine-readable JSON output)
- `zeus config set <key>=<value>`
  - Add Configuration
  - Multiple configurations are separated by spaces
- `zeus config get <key>`
  - View the configuration corresponding to `key`
- `zeus config delete <key>`
  - Delete the configuration corresponding to `key`

## `zeus bridge` Turn on Developer Bridge mode

Execute `zeus bridge` in the project root directory to enter Developer Bridge mode.

The Developer Bridge mode allows you to establish a connection with the runtime environment. For details, see [Developer Bridge Mode](https://docs.zepp.com/docs/guides/faq/developer-bridge-mode/).

## `zeus status` Related status

Run `zeus status` to see the current login status and user information (nickname/userID), simulator connection status, and other information.

> **ℹ️ Info**
>
> User information can only be viewed if you are logged in

---

## Guide to using the simulator

_Source: `docs/guides/tools/simulator/index.md`_

## Intro

Zepp OS simulator can help developers simulate the running performance of Mini Programs. At the same time, you can view the log of the Mini Program, which is convenient for developers to debug and greatly improve the development efficiency.

[Image: desk.png]

Take the [TodoList](https://docs.zepp.com/docs/samples/app/toDoList/) Mini Program running on the simulator as an example.

There are the following windows.

- Device side simulator
- Simulator main interface
- Settings App simulator and logs
- Side Service logs

## Introduction for use

### Top Function Introduction

[Image: desk.png]

1. User avatar, click to login
2. "Device Simulator" open button
3. "Settings App Simulator" open button
4. Bridge mode open button
5. Screenshot
6. "Device Simulator" model selection box
7. "Device Simulator" download management

### Install and open "Device Simulator"

Zepp OS simulator does not have a built-in "device simulator", you need to download it from the "device simulator" download manager.

[Image: download.jpg]

> **ℹ️ Info**
>
> Developers can download the corresponding models as needed, no need to download all of them

After completing the download, the available models will appear in the "Device Simulator" model selection box. After selecting the corresponding model, click the "Device Simulator" open button to successfully pop up the "Device Simulator".

[Image: device_simulator.jpg]

After successfully enabling the Device Simulator, the [Zeus CLI `dev` Compile Preview](https://docs.zepp.com/docs/guides/tools/cli/#zeus-dev-compilation-preview-simulator) command will be able to connect to the simulator successfully and preview the project automatically.

> **💡 Tip**
>
> If "Device Simulator" does not pop up after clicking the open button, make sure you are running Simulator v2+ from [Simulator Download](https://docs.zepp.com/docs/guides/tools/simulator/download/) and check [Simulator FAQ](https://docs.zepp.com/docs/guides/faq/simulator-faq/) for OS-specific troubleshooting.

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

> **Five-key watches & Button Mode**
>
> - Trigger `KEY_MIDDLE` using the device bezel button in Simulator models that include five physical keys (no separate default desktop shortcut is mapped).
> - See [Physical Keys, Digital Crown, and Button Mode](https://docs.zepp.com/docs/guides/framework/device/physical-keys-and-button-mode/) for the difference between System Button Mode (`getSystemMode().button`) on 2/3-key crown watches and native 4/5-key watches.

### Apps

Mini Program development history, manage connected Mini Programs.

[Image: Simulator Apps panel showing Mini Program connection history]

### Sensors

Sensor settings, you can mock the value of the sensor.

[Image: Simulator Sensors panel for mocking sensor values]

### Display

Customized settings.

[Image: Simulator Display panel for custom display settings]

### User

Mock the value of user settings.

[Image: Simulator User panel for mocking user profile settings]

### Console

You can view the logs of device applications and provide filtering capabilities.

[Image: Simulator Console panel for viewing and filtering device logs]

---

## Installation and launch(for v1 Simulator)

_Source: `docs/guides/tools/simulator/setup.md`_

> **Applies to Legacy v1 Simulator Only**
>
> Simulator v2+ does not require virtual network card configuration and is recommended for daily development. Download the latest release from [Simulator Download](https://docs.zepp.com/docs/guides/tools/simulator/download/) and see [Guide to using the simulator](https://docs.zepp.com/docs/guides/tools/simulator/).

Different operating systems correspond to different installation and startup methods, so developers should refer to the corresponding chapters according to the operating system.

- [Windows Version Installation](#windows-version-installation)
  - [Environmental Preparation](#environmental-preparation)
    - [1. Installing a virtual network card](#1-installing-a-virtual-network-card)
    - [2. Configuring the virtual network card](#2-configuring-the-virtual-network-card)
      - [2.1 Rename the virtual network card](#21-rename-the-virtual-network-card)
      - [2.2 Virtual network card IPv4 Configuration Changes](#22-virtual-network-card-ipv4-configuration-changes)
  - [Install and launch the Simulator](#install-and-launch-the-simulator)
- [MacOS Version Installation](#macos-version-installation)
  - [Environmental Preparation](#environmental-preparation-1)
    - [1. Installing a virtual network card](#1-installing-a-virtual-network-card-1)
      - [Method 1: Installation via Homebrew](#method-1-installation-via-homebrew)
      - [Method 2: Visit Tunnelblick official website to download and install the installation package](#method-2-visit-tunnelblick-official-website-to-download-and-install-the-installation-package)
    - [2. Configuring the virtual network card](#2-configuring-the-virtual-network-card-1)
    - [3. Verify the virtual network card](#3-verify-the-virtual-network-card)
  - [Install and launch the Simulator](#install-and-launch-the-simulator-1)
- [Linux Version Installation](#linux-version-installation)
  - [Environmental Preparation](#environmental-preparation-2)
  - [Installation](#installation)
  - [Launch](#launch)

## Windows Version Installation

> **💡 Tip**
>
> It is recommended to run the installation package with administrator privileges during the process.

### Environmental Preparation

The simulator communication relies on the virtual network card, so developers should follow the steps below to install and configure it.

#### 1. Installing a virtual network card

Download and install the Virtual network card [Tap-Windows](https://upload-cdn.zepp.com/zeppos/simulator/download/tap-windows-9.21.2.zip), and perform the default installation.

#### 2. Configuring the virtual network card

##### 2.1 Rename the virtual network card

Open "Network and Sharing Center" - "Change Adapter Settings" and rename the virtual network card (TAP-Windows Adapter) you installed in the previous step to `tun`.

[Image: renametun2.png]

##### 2.2 Virtual network card IPv4 Configuration Changes

Right-click to open the properties of `tun` and select Modify IPv4 Properties.

[Image: network_properties]

After modifying the configuration to the following, click OK.

### Install and launch the Simulator

Download the simulator installer for Windows platform, [click to jump to download](https://docs.zepp.com/docs/guides/tools/simulator/download/).

Double click on the simulator icon after installation to start the simulator.

[Image: simulator_icon.jpg]

## MacOS Version Installation

### Environmental Preparation

The simulator communication relies on the virtual network card, so developers should follow the steps below to install and configure it.

> **ℹ️ Info**
>
> Requires macOS version 10.12 Sierra and above.

#### 1. Installing a virtual network card

Tunnelblick is an open source VPN software for macOS, it is easy to install `tun/tap` system extensions through it.

Two ways to install the Tunnelblick virtual network card are provided.

##### Method 1: Installation via [Homebrew](https://brew.sh/)

Execute the following command in the terminal command line.

```sh
brew install --cask tunnelblick
```

##### Method 2: Visit Tunnelblick official website to download and install the installation package

[Official Download Address](https://tunnelblick.net/downloads.html)

> **⚠️ Caution**
>
> If you are blocked by macOS during installation or use, you can set permission under "System Preferences" - "Security & Privacy" - "General".
>
> If you do not see a prompt, try installing again.

#### 2. Configuring the virtual network card

Run Tunnelblick and find the `tun/tap` installation option in the interface, under the action path `Utilities` => `Install tun and tap system extensions`.

[Image: tun.png]

#### 3. Verify the virtual network card

Execute the following command from the terminal command line.

```sh
ls /dev
```

Check if `tap0` - `tap15` appears in the result list, if it does, then the installation is successful.

> **💡 Tip**
>
> If the installation fails, please double check the above steps, you can try the following methods
>
> Re-execute [Configuring the virtual network card](#2-configuring-the-virtual-network-card-1), if it shows that `tun/tap` system extension is installed, uninstall it first and then reinstall it, and reboot the operating system after the installation is completed. Some users might need to manually start the `tap/tun` devices using `/Applications/Tunnelblick.app/Contents/Resources/openvpnstart loadKexts 3` (see [Tunnelblick #703](https://github.com/Tunnelblick/Tunnelblick/issues/703)).

### Install and launch the Simulator

Download the simulator installer for macOS platform, [click to jump to download](https://docs.zepp.com/docs/guides/tools/simulator/download/).

> **⚠️ Caution**
>
> If you encounter a system block, please follow the instructions in [Configuring the virtual network card](#2-configuring-the-virtual-network-card-1) above and set the Allow in "System Preferences" - "Security & Privacy" - "General".

After the installation is complete, execute the following command in the terminal to add executable permissions to the simulator startup script.

```sh
cd /Applications/simulator.app/Contents/Resources/firmware && chmod +x ./start_qemu.sh
```

Re-open a terminal and run the following command to start the simulator.

```sh
cd /Applications/simulator.app/Contents/MacOS && sudo -s ./simulator
```

Enter the password and enter OK, the simulator icon appears in the control bar and the simulator starts successfully.

> **ℹ️ Info**
>
>
> - The simulator communication depends on the virtual network interface card tun/tap, which requires sudo privileges to run, so you need to use the sudo command to run the simulator
> - Click on the simulator button of the simulator and try to open the watch simulator, if it does not respond, it is recommended to check the "Security and Privacy" in the system preferences to see if there is a prompt
> - If the terminal requires a password, just enter it
> - To exit the simulator, press control + c in the terminal or right-click on the control bar icon

## Linux Version Installation

### Environmental Preparation

It is recommended to use `Ubuntu 20.04+` or `Debian 11+` to run the simulator.

### Installation

Download the [simulator installer for Linux platform](https://docs.zepp.com/docs/guides/tools/simulator/download/), click the jump to download, and install it.

You need to get administrator privileges before starting the simulator. `$` is normal privileges and `#` is administrator privileges.

Or execute the following command.

```bash
sudo chmod -R 777 /dir
```

- `-R` means that the cascade is applied to all subdirectories and files in the directory
- `777` means that all users have the highest privileges
- `/dir` is the target folder, this can be the simulator installation directory, usually `/opt/simulator`

If your installation directory is in `/opt` you can execute it in the terminal next, if not, you need to execute it in your own installation directory to install the environment.

```sh
cd /opt/simulator/resources/firmware/ && sudo ./setup_for_linux.sh
```

### Launch

Execute the command to launch.

```sh
cd /opt/simulator/ && ./simulator
```

---

## Simulator Download

_Source: `docs/guides/tools/simulator/download.md`_

Zepp OS Simulator has launched a new v2 version, which greatly simplifies the process and eliminates the need for complex configurations such as virtual network interface cards. Installation and startup are very convenient.

Download the corresponding Simulator installation package according to the system version and follow the prompts to install.

After installation, run the Simulator and click the Simulator icon to run it.

Taking Windows as an example, double-clicking the Simulator icon can launch the Simulator.

[Image: simulator_icon.jpg]

## Latest Release (Recommended)

| Version                | Links                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 2.1.4 for macOS (Apple Silicon) 14.0+ | [simulator-2.1.4-macos-arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261229/simulator-2.1.4-macos-arm64.dmg) |
| 2.1.4 for macOS (Intel) 14.0+ | [simulator-2.1.4-macos-x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261229/simulator-2.1.4-macos-x64.dmg) |
| 2.1.4 for Windows (x64) | [simulator_2.1.4_window_x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261229/simulator_2.1.4_window_x64.exe) |
| 2.1.4 for Linux (amd64) | [simulator_2.1.4_linux_amd64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261229/simulator_2.1.4_linux_amd64.deb) |
| 2.1.4 for Linux (arm64) | [simulator_2.1.4_linux_arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261229/simulator_2.1.4_linux_arm64.deb) |

## Earlier 2.x Releases

| Version                | Links                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 2.1.3 for macOS (Apple Silicon) 14.0+ | [simulator-2.1.3-macos-arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261203/simulator-2.1.3-macos-arm64.dmg) |
| 2.1.3 for macOS (Intel) 14.0+ | [simulator-2.1.3-macos-x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261203/simulator-2.1.3-macos-x64.dmg) |
| 2.1.3 for Windows (x64) | [simulator_2.1.3_window_x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261203/simulator_2.1.3_window_x64.exe) |
| 2.1.3 for Linux (amd64) | [simulator_2.1.3_linux_amd64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261203/simulator_2.1.3_linux_amd64.deb) |
| 2.1.3 for Linux (arm64) | [simulator_2.1.3_linux_arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20261203/simulator_2.1.3_arm64.deb) |
| 2.1.2 for macOS (Apple Silicon) 14.0+ | [simulator-2.1.2-macos-arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260717/simulator-2.1.2-macos-arm64.dmg) |
| 2.1.2 for macOS (Intel) 14.0+ | [simulator-2.1.2-macos-x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260717/simulator-2.1.2-macos-x64.dmg) |
| 2.1.2 for Windows (x64) | [simulator_2.1.2_window_x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260717/simulator_2.1.2_window_x64.exe) |
| 2.1.2 for Linux (amd64) | [simulator_2.1.2_linux_amd64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260717/simulator_2.1.2_linux_amd64.deb) |
| 2.1.2 for Linux (arm64) | [simulator_2.1.2_linux_arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260717/simulator_2.1.2_arm64.deb) |
| 2.1.1 for macOS (Apple Silicon) 14.0+ | [simulator-2.1.1-macos-arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260410/simulator-2.1.1-macos-arm64.dmg) |
| 2.1.1 for macOS (Intel) 14.0+ | [simulator-2.1.1-macos-x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260410/simulator-2.1.1-macos-x64.dmg) |
| 2.1.1 for Windows (x64) | [simulator_2.1.1_window_x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260410/simulator_2.1.1_window_x64.exe) |
| 2.1.1 for Linux (amd64) | [simulator_2.1.1_linux_amd64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260410/simulator_2.1.1_linux_amd64.deb) |
| 2.1.1 for Linux (arm64) | [simulator_2.1.1_linux_arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260509/simulator_2.1.1_arm64.deb) |
| 2.1.0 for macOS (Apple Silicon) 14.0+ | [simulator-2.1.0-macos-arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260320/simulator-2.1.0-macos-arm64.dmg) |
| 2.1.0 for macOS (Intel) 14.0+ | [simulator-2.1.0-macos-x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260320/simulator-2.1.0-macos-x64.dmg) |
| 2.1.0 for Windows (x64) | [simulator_2.1.0_window_x64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260320/simulator_2.1.0_x64.exe) |
| 2.1.0 for Linux (amd64) | [simulator_2.1.0_linux_amd64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260320/simulator_2.1.0_amd64.deb) |
| 2.1.0 for Linux (arm64) | [simulator_2.1.0_linux_arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20260320/simulator_2.1.0_arm64.deb) |
| 2.0.2 for macOS 14.0+ | [simulator_2.0.2_mac](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240927/ecb6ca54f4dc97a2f91e53358bbb532d.dmg) |
| 2.0.2 for Windows (x64) | [simulator_2.0.2_win](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240927/9db7ae1c60c26836a447a71a6fb25b3b.exe) |
| 2.0.2 for Linux (amd64) | [simulator_2.0.2_linux_amd64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240927/3e688d423cd0cd31a8a589b8325a309e.deb) |
| 2.0.2 for Linux (arm64) | [simulator_2.0.2_linux_arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240927/02ec69e6a2f3b744d964fd7ba4f40fc3.deb) |
| 2.0.1 for macOS 14.0+ | [simulator_2.0.1_mac](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240914/7719732eb279d03dbc2977215fa835cd.dmg) |
| 2.0.1 for Windows (x64) | [simulator_2.0.1_win](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240914/fc45201e2227ad103122b7e025795585.exe) |
| 2.0.1 for Linux (amd64) | [simulator_2.0.1_linux_amd64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240914/8afd529fe20e2ba291abf6bb590544b8.deb) |
| 2.0.1 for Linux (arm64) | [simulator_2.0.1_linux_arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240914/36d85bc45c119da4dd1f32c931ebce29.deb) |
| 2.0.0 for macOS 14.0+ | [simulator_2.0.0_mac](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240626/3d9d2c98e1b591e778a9398a03afc4d2.dmg) |
| 2.0.0 for Windows (x64) | [simulator_2.0.0_win](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240626/b182dce83f685bc879c60a090b936d48.exe) |
| 2.0.0 for Linux (amd64) | [simulator_2.0.0_linux_amd64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240626/19878ce4a58911b33c1cbaf4963736a7.deb) |
| 2.0.0 for Linux (arm64) | [simulator_2.0.0_linux_arm64](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240626/ca0a3275145c956009cb3b7c487af63e.deb) |

## v1 History

> **Legacy Compatibility**
>
> Simulator v2+ is recommended for daily development (no virtual network card required). The v1 builds below are kept for legacy compatibility only — see [Installation and launch (for v1 Simulator)](https://docs.zepp.com/docs/guides/tools/simulator/setup/) for virtual network card setup.

| Version | Links                                                                                                                                                                                                                                                                                                               |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.2.4   | [simulator_1.2.4_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.4.dmg) · [simulator_1.2.4_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.4.exe) · [simulator_1.2.4_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.4_amd64.deb) |
| 1.2.3   | [simulator_1.2.3_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.3.dmg) · [simulator_1.2.3_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.3.exe) · [simulator_1.2.3_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.3_amd64.deb) |
| 1.2.2   | [simulator_1.2.2_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.2.dmg) · [simulator_1.2.2_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.2.exe) · [simulator_1.2.2_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.2_amd64.deb) |
| 1.2.1   | [simulator_1.2.1_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.1.dmg) · [simulator_1.2.1_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.1.exe) · [simulator_1.2.1_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.1_amd64.deb) |
| 1.2.0   | [simulator_1.2.0_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.0.dmg) · [simulator_1.2.0_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.0.exe) · [simulator_1.2.0_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.2.0_amd64.deb) |
| 1.1.9   | [simulator_1.1.9_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.9.dmg) · [simulator_1.1.9_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.9.exe) · [simulator_1.1.9_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.9_amd64.deb) |
| 1.1.8   | [simulator_1.1.8_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.8.dmg) · [simulator_1.1.8_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.8.exe) · [simulator_1.1.8_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.8_amd64.deb) |
| 1.1.7   | [simulator_1.1.7_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.7.dmg) · [simulator_1.1.7_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.7.exe) · [simulator_1.1.7_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.7_amd64.deb) |
| 1.1.6   | [simulator_1.1.6_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.6.dmg) · [simulator_1.1.6_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.6.exe) · [simulator_1.1.6_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.6_amd64.deb) |
| 1.1.5   | [simulator_1.1.5_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.5.dmg) · [simulator_1.1.5_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.5.exe) · [simulator_1.1.5_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.5_amd64.deb) |
| 1.1.4   | [simulator_1.1.4_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.4.dmg) · [simulator_1.1.4_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.4.exe) · [simulator_1.1.4_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.4_amd64.deb) |
| 1.1.3   | [simulator_1.1.3_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.3.dmg) · [simulator_1.1.3_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.3.exe) · [simulator_1.1.3_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.3_amd64.deb) |
| 1.1.2   | [simulator_1.1.2_mac](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.2.dmg) · [simulator_1.1.2_win](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.2.exe) · [simulator_1.1.2_linux](https://upload-cdn.zepp.com/zeppos/simulator/download/simulator_1.1.2_amd64.deb) |

---

## Zepp App Developer Mode

_Source: `docs/guides/tools/zepp-app.mdx`_

## Introduction

The developer mode in Zepp App has the following main functions.

- Scan the Mini Program or Watchface preview QR code to preview on a real device
- Watch Screenshot
- View real device logs
- Use Bridge mode to establish a connection

## Developer mode opening method

- Turn on
  - Go to "Profile" => "Settings" => "About" and click the Zepp icon 7 times in a row until a pop-up window appears
- Turn off
  - Go to "Profile" => "Settings" and remove the Developer Mode option

[Image: devInfo.png]

## "Scan" real device preview

The Zeus CLI `preview` command and Watchface Maker generate a QR code, which can be scanned and installed on the device using the **Scan** feature.

[Image: installAppScanCode.png]

## Watch Screenshot

Click the screenshot icon to take a screenshot on the watch device. The image will be stored on the device where Zepp App is installed, and can usually be viewed in the phone's photo gallery.

[Image: api_level]

## View real device logs {#view-real-machine-logs}

Click the Mini Program icon to open the log screen, where you can view logs for the Device App and Side Service.

Tap the button in the bottom-right corner to start collecting logs, then run the Mini Program on the real device to capture them.

[Image: installAppScanCode.png]

> **⚠️ Caution**
>
> Settings App logs on a real device are temporarily unavailable for viewing.

## Turn on Bridge mode

Tap the **Bridge** button to enable Developer Bridge Mode.

Please refer to [Developer Bridge Mode](https://docs.zepp.com/docs/guides/faq/developer-bridge-mode/) for more information about Developer Bridge Mode.

## Query the device API LEVEL {#query-the-device-api-level}

Click the Device information button, a pop-up window will appear, showing the API_LEVEL of the watch device.

[Image: api_level]

---

## npm Support

_Source: `docs/guides/tools/npm/index.mdx`_

## npm Intro

npm(Node Package Manager) is the default package management system for Node.js. For more details, please refer to [npm official website](https://docs.npmjs.com/about-npm).

Compared to introducing third-party libraries in the code repository by pasting and copying, managing them in the form of npm packages is a better way.

## How to use npm

### Install npm

The recommended `package.json` configuration for an `API_LEVEL 3.6+` Zepp OS Mini Program using npm packages is shown below (for a legacy `API_LEVEL 3.0` sample pinning `@zeppos/device-types` `^3.0.0` and `@zeppos/zml` `^0.0.9`, see [3.0-download](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/download)).

```json
"devDependencies": {
  "@zeppos/device-types": "^4.0.0"
},
"dependencies": {
  "@zeppos/zml": "^0.0.50"
}
```

Both `@zeppos/zml` and `@zeppos/device-types` are npm packages that the project depends on. Execute the command in the directory where `package.json` is located to install the npm package.

```sh
npm install

// alias
npm i
```

To install or upgrade `@zeppos/zml` directly, run `npm i @zeppos/zml` or `npm i @zeppos/zml@latest`.

After installation is complete, you can use commands such as `zeus dev` for simulator preview or `zeus preview` to preview on a real device.

> **Official Core Library: `@zeppos/zml`**
>
> For companion communication, HTTP requests, and file transfer, the latest `@zeppos/zml` release (`0.0.50+`) requires `API_LEVEL >= 3.6`. For older `API_LEVEL` targets, use versioned plugin entry points—see the dedicated [`@zeppos/zml` Official Library](https://docs.zepp.com/docs/guides/tools/npm/zml/) guide.

### Community npm packages

Here is a collection of useful npm packages from the community. Developers are welcome to contribute and recommend packages in the community.

- [ZeppOS Visual Logger](https://github.com/silver-zepp/zeppos-visual-logger)
  - On-screen logs on your device
- [AutoGUI](https://github.com/silver-zepp/zeppos-autogui)
  - Rapid GUI prototyping for Zepp OS
- [easy-ble](https://github.com/silver-zepp/zeppos-easy-ble)
  - Simple interaction with Bluetooth peripherals

### How to develop npm packages for Zepp OS

npm packages developed for Zepp OS can only use ES2015 syntax and Zepp OS JS APIs; Node.js and browser environment APIs are not supported. After verifying compatibility, add `"zeppos": true` to `package.json`, otherwise Zeus CLI will emit a warning during build.

Please refer to [npm official documentation](https://docs.npmjs.com/about-npm) for publishing npm packages.

---

## officially-recommended

_Source: `docs/guides/tools/npm/officially-recommended.mdx`_

# Officially recommended npm package

## Officially maintained npm package

> **Recommended First: `@zeppos/zml`**
>
> `@zeppos/zml` is the officially maintained core library for Mini Program networking, messaging, and file transfer. Read the full dedicated guide in [`@zeppos/zml` Official Library](https://docs.zepp.com/docs/guides/tools/npm/zml/).

Here are the npm packages officially released by Zepp OS

### [ZML](https://docs.zepp.com/docs/guides/tools/npm/zml/) ([GitHub](https://github.com/zepp-health/zml))

A mini development library for Zepp OS mini programs. Currently integrates network requests, communication and other functions.

ZML can greatly simplify the code writing of communication processes and improve development efficiency.

### [ZeppOS Visual Logger](https://github.com/zepp-health/visual-logger)

On-Screen Logs on Your Device.

[Image: visual_logger]

### [AutoGUI](https://github.com/zepp-health/autogui)

Rapid GUI Prototyping for ZeppOS.

[Image: visual_logger]

### [easy-ble](https://github.com/zepp-health/easy-ble)

The Easy BLE library is an advanced BLE management tool for Zepp OS 3.0 watches that features an automated profile generator, a hybrid asynchronous and sequential queue for efficient handling of all operations including writing and reading, user-friendly string-based interactions, seamless auto-conversions of data and addresses, support for multiple data types, and simplified device management through MAC address-centric commands, all designed to enhance usability and streamline BLE communications.

### [easy-draw](https://github.com/zepp-health/easy-draw)

This library was mainly created to extend the main widgets and add functionality to draw arbitrary lines on ZeppOS 2.0+, which can currently be achieved only with a polyline widget. But that widget has its limitations - high memory consumption, very limited viewport of about 150px, all lines have to be the same color. In contrast, the draw.line() can essentially draw multicolor lines in any direction of hypothetically any reasonable length. This makes for a great tool to base your GPS apps on devices that don't support Canvas.

[Image: easy-draw]

### [easy-storage](https://github.com/zepp-health/easy-storage)

The `EasyStorage` suite is a handy set of tools for `ZeppOS` applications. It includes `EasyStorage`, `EasyFlashStorage`, and `EasyTempStorage`. These tools give developers a wide range of options for managing data, from storing it in memory or in files, to using temporary storage. Each tool is designed to meet specific storage needs, making it easier and more efficient to handle application data. Next to these the suite has a `Storage` utility library that offers static methods for direct file operations. This includes reading and writing JSON objects, text, and binary data directly to and from the filesystem.

Alongside these storage solutions, we have `EasyTSDB` (time-series database). It’s a special part of the `EasyStorage` suite that’s all about managing time-series data. Just like `InfluxDB`, `EasyTSDB` is great at storing, retrieving, and analyzing time-series data. It uses a mix of `RAM` and filesystem storage to manage data effectively, and can handle data flushes to disk when `RAM` gets full. It’s perfect for applications that need to manage time-series data effectively, and it supports custom aggregation and querying over specific time ranges.

[Image: easy-storage]

## Community works

This is a collection of excellent npm packages from the community. Developers are welcome to contribute and recommend themselves in the community.

### [zeppos-fx](https://github.com/XiaomaiTX/zeppos-fx) from [XiaomaiTX](https://github.com/XiaomaiTX)

This is a library for providing simple animations in Zepp OS. You can add various animation effects to existing UI widgets in a very simple way.

---

## @zeppos/zml Official Library

_Source: `docs/guides/tools/npm/zml.mdx`_

`@zeppos/zml` is the **officially maintained lightweight development library** for Zepp OS Mini Programs. It replaces manual `MessageBuilder` + `device-polyfill` setup with out-of-the-box HTTP requests, Device ↔ Side Service messaging, file transfer helpers, settings storage helpers, and `.use()` plugin extensibility.

> **Recommended Default for Companion Mini Programs**
>
> For all new Mini Programs that communicate with a phone Side Service or call network APIs, install `@zeppos/zml` instead of copying legacy `MessageBuilder` boilerplate.

## `API_LEVEL` Requirements & Installation

- **Recommended version**: Install the latest release (`@zeppos/zml` **`0.0.50`+**, which requires **`API_LEVEL >= 3.6`**; set `"minVersion": "3.6.0"` in `app.json`).
- **Legacy targets**: For `API_LEVEL 3.0 ~ 3.5` or `1.0 / 2.0` targets, combine `@zeppos/zml/base/base-{app,page,side}` with the versioned plugin entry points provided by the installed package (such as `@zeppos/zml/<level>/module/messaging/plugin/<app|page|side>`).

Install or upgrade to the latest release from npm in your Mini Program project root:

```sh
npm i @zeppos/zml
# or explicitly pull the latest tag
npm i @zeppos/zml@latest
```

Running this command installs the latest release from npm and records it under `dependencies` in `package.json`.

> **The watch must initiate the connection**
>
> On initial connection and after every disconnect/reconnect, the watch **must** send the first message using `this.request()` or `this.call()`. Messages sent by the phone Side Service before the connection is established cannot reach the watch.

### AI Agent Skill & TypeScript Support

`@zeppos/zml` ships both an agent skill and bundled TypeScript declarations (`zml.d.ts`):

- **Agent Skill**: Run `npx @zeppos/zml --skill` to print the bundled `SKILL.md` (also available at [SKILL.md](https://raw.githubusercontent.com/zepp-health/zml/main/SKILL.md)).
- **TypeScript (`zml.d.ts`)**: Strict type declarations are bundled directly in the npm package (`"typings": "./zml.d.ts"`). Run `tsc --noEmit` to catch host mismatches, invalid options, or missing callback signatures.

## Three Entry Points

| Entry Module | Export | Runtime | Purpose |
| ------------ | ------ | ------- | ------- |
| `@zeppos/zml/base-app` | `BaseApp` | Device (`app.js`) | Initializes shared `globalData.messaging` and lifecycle wiring |
| `@zeppos/zml/base-page` | `BasePage` | Device (`page/*.js`) | Adds `httpRequest`, `request`, `call`, `sendFile`, `onRequest`, `onCall`, and `onReceivedFile` to pages |
| `@zeppos/zml/base-side` | `BaseSideService`, `settingsLib`, `convertLib` | Phone (`app-side/index.js`) | Adds `fetch`, `download`, `request`, `call`, `sendFile`, `onRequest`, `onCall`, `onReceivedFile`, and `onSettingsChange`, plus settings/conversion helpers |

## Quick Start: Direct HTTP Requests (`httpRequest`)

### `app.js`

```js
import { BaseApp } from '@zeppos/zml/base-app'

App(
  BaseApp({
    globalData: {},
    onCreate() {},
    onDestroy() {},
  }),
)
```

### `page/index.js`

```js
import { BasePage } from '@zeppos/zml/base-page'

Page(
  BasePage({
    state: {},
    build() {},
    onInit() {
      this.getYourData()
    },
    getYourData() {
      return this.httpRequest({
        method: 'GET',
        url: 'https://example.com/data.json',
      })
        .then((result) => {
          console.log('status', result.status, result.statusText)
          console.log('headers', result.headers)
          console.log('body', result.body)
        })
        .catch((error) => {
          console.error('httpRequest error', error)
        })
    },
    onDestroy() {},
  }),
)
```

### `app-side/index.js`

```js
import { BaseSideService } from '@zeppos/zml/base-side'

AppSideService(BaseSideService({}))
```

## Device ↔ Side Service Messaging

Use `request` / `onRequest` for request-response RPC calls (with Node-style `res(error, data)` callback), and `call` / `onCall` for one-way notifications without a reply.

### `page/index.js`

```js
import { BasePage } from '@zeppos/zml/base-page'

Page(
  BasePage({
    build() {},
    onInit() {
      this.getDataFromMobile()
    },
    getDataFromMobile() {
      return this.request({
        method: 'your.method1',
        params: { param1: 'value1' },
      })
        .then((result) => {
          console.log('result', result)
        })
        .catch((error) => {
          console.error('error', error)
        })
    },
    notifyMobile() {
      this.call({
        method: 'your.method3',
        params: { param1: 'value1' },
      })
    },
    onRequest(req, res) {
      if (req.method === 'your.method2') {
        console.log('req', JSON.stringify(req))
        res(null, { test: 1 })
      }
      // Ignore unknown methods so built-in plugins (httpRequest, file-pipeline, kpay) can handle theirs.
    },
    onCall(data) {
      if (data.method === 'your.method4') {
        console.log('data', JSON.stringify(data))
      }
    },
    onDestroy() {},
  }),
)
```

### `app-side/index.js`

```js
import { BaseSideService } from '@zeppos/zml/base-side'

AppSideService(
  BaseSideService({
    onInit() {},
    onRun() {},
    getDataFromDevice() {
      return this.request({
        method: 'your.method2',
        params: { param1: 'value1' },
      })
        .then((result) => {
          console.log('result', result)
        })
        .catch((error) => {
          console.error('error', error)
        })
    },
    notifyDevice() {
      this.call({
        method: 'your.method4',
        params: { param1: 'value1' },
      })
    },
    onRequest(req, res) {
      if (req.method === 'your.method1') {
        res(null, { test: 1 })
      }
      // Ignore unknown methods so built-in plugins (httpRequest, file-pipeline, kpay) can handle theirs.
    },
    onCall(data) {
      if (data.method === 'your.method3') {
        console.log('data', JSON.stringify(data))
      }
    },
    onDestroy() {},
  }),
)
```

## File Transfer, Settings, Helpers & Plugins

- **File transfer**: Use `sendFile(path, opts)` and `onReceivedFile(fileObj)` on both device pages and Side Service, plus `download(url, opts)` and `fetch(data)` in Side Service. In `@zeppos/zml` `0.0.50`, `BasePage` automatically detaches `onReceivedFile` when destroyed, and `offFile(cb)` removes only the specified callback.
- **File pipeline (`@zeppos/zml/file-pipeline/{page,side}`)**: Register `pagePlugin` from `@zeppos/zml/file-pipeline/page` and `sidePlugin` from `@zeppos/zml/file-pipeline/side` before calling `Page(BasePage(...))` / `AppSideService(BaseSideService(...))` to use `this.downloadFile(url, { convertImage?, timeout? })`. It resolves to a watch-local file path once `transferred`; guard it as optional in strict TypeScript and delete owned files with `rmSync` from `@zos/fs`.
- **Responsive metrics (`@zeppos/zml/metrics`)**: Import `dp` and `sp` from `@zeppos/zml/metrics` for device-scaled dimensions and font sizes.
- **Resource cleanup (`Disposable`)**: With the device Disposable plugins (`@zeppos/zml/3.0/module/disposable/plugin/app` and `@zeppos/zml/3.0/module/disposable/plugin/page`), use `Disposable.create(...)`, `getAppDisposer()`, and `getModuleDisposer()` to release timers and listeners deterministically on teardown.
- **Settings & conversion helpers**: Handle Settings App updates with `onSettingsChange(({ key, newValue, oldValue }) => {})` in `BaseSideService` (`key` may be `null`), use `settingsLib` (`getItem`, `setItem`, `removeItem`, `clear`, `getAll`) for persistence, and use `convertLib` (`convert(opts)`) for media/data conversion.
- **Plugins**: Extend instances via `BaseApp.use(plugin)`, `BasePage.use(plugin)`, or `BaseSideService.use(plugin)` before invoking `App` / `Page` / `AppSideService`.

## Related Resources & Samples

- [GitHub Repository: `zepp-health/zml`](https://github.com/zepp-health/zml)
- [npm Package: `@zeppos/zml`](https://www.npmjs.com/package/@zeppos/zml)
- [FetchAPI Sample](https://docs.zepp.com/docs/samples/app/fetchAPI/)
- [ToDoList Sample](https://docs.zepp.com/docs/samples/app/toDoList/)
- [MessageBuilder Bluetooth Communication (Legacy Reference)](https://docs.zepp.com/docs/guides/best-practice/bluetooth-communication/)

---

## FAQ

_Source: `docs/guides/faq/index.md`_

- [How to log in to the Simulator with a third-party authorized login account?](https://docs.zepp.com/docs/guides/faq/third-party-login/)
- [Submit a paid Mini Program or Watchface](https://docs.zepp.com/docs/guides/faq/paid-app/)
- [FAQ about app icon](https://docs.zepp.com/docs/guides/faq/icon-faq/)
- [Environment Installation FAQ](https://docs.zepp.com/docs/guides/faq/env-setup/)
- [Unable to preview Mini Program in Simulator or on a real device](https://docs.zepp.com/docs/guides/faq/preview-error/)
- [Developer Bridge Mode](https://docs.zepp.com/docs/guides/faq/developer-bridge-mode/)
- [Simulator FAQ](https://docs.zepp.com/docs/guides/faq/simulator-faq/)
- [Simulator click exception on 4K screen](https://docs.zepp.com/docs/guides/faq/simulator-4-4k/)
- [Windows Terminal Zeus Preview QR code display exception](https://docs.zepp.com/docs/guides/faq/windows-cli-qrcode-error/)
- [WatchFace Maker](https://docs.zepp.com/docs/guides/faq/watchface-maker/)
- [Watch recorded opus audio file format conversion](https://docs.zepp.com/docs/guides/faq/opus-to-mp3/)
- [Submit user feedback (submit log)](https://docs.zepp.com/docs/guides/faq/upload-log/)
- [Solution for inability to enter the system](https://docs.zepp.com/docs/guides/faq/re-install-system/)

---

## Environment Installation FAQ

_Source: `docs/guides/faq/env-setup.md`_

## Failed to install zeus-cli in Chinese mainland

Make sure you have Node.js >= 18.0.0 (LTS) installed (`node -v`). Due to network access restrictions in the Chinese mainland, if `npm i @zeppos/zeus-cli -g` fails, try installing with the npmmirror registry:

```sh
npm i @zeppos/zeus-cli -g --registry=https://registry.npmmirror.com
```

---

## Unable to preview Mini Program in Simulator or on a real device

_Source: `docs/guides/faq/preview-error.md`_

The problem of not being able to preview the Mini Program correctly usually occurs when previewing sample Mini Program projects.

To troubleshoot such problems, first we need to check the current supported models of Mini Program in [Mini Program Configuration app.json](https://docs.zepp.com/docs/reference/app-json/).

First, search for the `deviceSource` string in the `app.json` file. If the search results are found, the number value of `deviceSource` is the model supported by Mini Program. You can query the watch device corresponding to `deviceSource` in [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/).

The following configuration is taken from [calories - 2.0 app.json](https://github.com/zepp-health/zeppos-samples/blob/main/application/2.0/calories/app.json).

```json
"platforms": [
  {
    "name": "gts4",
    "deviceSource": 7995648
  },
  {
    "name": "gts4-w",
    "deviceSource": 7995649
  }
],
```

Query `7995648` and `7995649` in the [Device Basic Information](https://docs.zepp.com/docs/reference/related-resources/device-list/) document to learn that this Mini Program is compatible with Amazfit GTS 4 devices. It can only be previewed on an Amazfit GTS 4 simulator or real device. Otherwise, add more supported models in `app.json`.

If `app.json` does not contain a `deviceSource` field, check for `st` and `sr` fields instead, which indicate that the Mini Program follows the [Screen adaptation Specification](https://docs.zepp.com/docs/guides/framework/device/screen-adaption/).

## Notes on previewing in Simulator

Start the Simulator, run `zeus dev`, and the Mini Program appears in the simulator list along with its supported device models. Launch the matching device simulator to preview the Mini Program.

[Image: simulator]

## Common errors in real device preview

According to the previous prompt, check the Mini Program configuration `app.json` and confirm that the supported models are correct. If you still cannot preview the Mini Program by scanning the code, it is most likely due to the occupation of the transmission channel.

When the watch is downloading system updates or synchronizing information with Zepp, the transmission channel is occupied. At this time, check whether Zepp is synchronizing data or transmitting system updates, wait for it to complete, and then scan the code to preview the Mini Program.

---

## Developer Bridge Mode

_Source: `docs/guides/faq/developer-bridge-mode.md`_

To make it easier for developers to use Zepp OS development tools efficiently, Developer Bridge enables direct communication between development tools (Zeus CLI / Watchface Maker) and runtime environments (Zepp OS Simulator / Zepp App), eliminating the need for complex network parameters or configuration.

> To use Developer Bridge, ensure your tool versions meet the minimum requirements below:
> Zeus CLI: `>= 1.1.0`
> Zepp OS Simulator: `>= 1.0.8`
> Zepp App: `>= 6.9.0`

## Overall Architecture
Developer Bridge consists of three parts: development tools, runtime environments, and the Developer Bridge service. The Developer Bridge service acts as a bridge connecting development tools and runtime environments for end-to-end communication.
[Image: Developer Bridge Main]

## Usage
1. Enable Developer Bridge mode in the runtime environment
2. Enable Developer Bridge mode in the development tool
3. Establish a connection between the development tool and the runtime environment
4. Execute the relevant commands

## How to turn on Developer Bridge mode
### Zepp App
Open Developer Mode in the Zepp App, tap the `+` button in the top-right corner to expand the menu, and select **Bridge** to enable Developer Bridge mode.

[Image: App Bridge]

### Zepp OS Simulator
First, log in to your Zepp account. Click your avatar in the upper-left corner to open the login dialog, enter your email and password, and your avatar image will appear once signed in.

[Image: Simulator Login]

After logging in, click the **Bridge** button in the top bar. When the button lights up, Developer Bridge mode is enabled.

[Image: Simulator Bridge]

### Zeus CLI
Open a terminal, go to the project root directory, and run `zeus bridge` to enter Developer Bridge mode.
> **Attention**
> Before using `zeus bridge`, log in to the same Zepp account as the runtime environment via `zeus login`.

[Image: CLI Bridge]

Enter `connect` to establish a connection with the runtime device. After a successful connection, the terminal displays a confirmation message.

[Image: CLI Bridge Connect]

After connecting to the runtime environment, enter `install` to build the project from the current directory and install it on the connected device or simulator.

[Image: CLI Bridge Install]

Enter `uninstall` to uninstall the current project from the runtime environment.
[Image: CLI Bridge Uninstall]

### Watchface Maker

Visit [Watchface Maker](https://watchface.zepp.com/), open the watchface editor page, and click the **Bridge** button to open the Bridge panel.

[Image: Bridge Button]

The Bridge panel displays connectable devices or simulators.

[Image: Bridge Can Connect Devices]

Click **Connect**, and the status changes to **connected**.

[Image: Bridge-connected]

After connecting the device or simulator, select the action to perform (such as installing the watchface) and click **Execute** to install the current watchface onto the watch or simulator.

---

## Simulator FAQ

_Source: `docs/guides/faq/simulator-faq.md`_

## Ubuntu 26.04 LTS Notes

```sh
# Install libraries libxss1 libcapstone5 libsdl2-dev libaio-dev
sudo apt install libxss1 libcapstone5 libsdl2-dev libaio-dev

# Link dependent dynamic libraries
# x64 version
cd /lib/x86_64-linux-gnu
# arm64/aarch64 version
cd /lib/aarch64-linux-gnu

sudo ln -s libcapstone.so libcapstone.so.4
sudo ln -s libaio.so libaio.so.1
```

## Ubuntu 24 is not running properly

2.0 Simulator running on ubuntu 24 requires running the following script (with `sudo` privileges).

```sh title="simulator_env.sh"
ARCH=$(uname -m)
LIB_DIR="/usr/lib/$ARCH-linux-gnu"

if [ -f "/etc/lsb-release" ] && [ "$(lsb_release -sc)" == "noble" ]; then
  apt-get install -y libcapstone4 libsdl2-dev libaio-dev
  if [ ! -e "${LIB_DIR}/libaio.so.1" ]; then
    ln -s ${LIB_DIR}/libaio.so.1t64 ${LIB_DIR}/libaio.so.1
  fi
fi
```

Before starting the Simulator, run the following command

```sh
sudo chmod 4755 /opt/simulator/chrome-sandbox
```

## Windows username contains special characters, causing the Simulator to fail to start

It is recommended to create a new user with only uppercase and lowercase English letters and numbers, and reinstall Simulator under the new user.

---

## Windows Terminal Zeus Preview QR code display exception

_Source: `docs/guides/faq/windows-cli-qrcode-error.md`_

## Problem description

Execute the zeus preview command at the Windows Terminal, and the QR code cannot be scanned to install.

[Image: win cli]

## Solution steps

### 1. Search for `intl.cpl` to open the Control Panel item

[Image: win cli]

### 2. Go to Control Panel, click Manage Tab, and click Change System Regional Settings

[Image: win cli]

### 3. Select Use Unicode UTF-8 to provide global language support and click Confirm

[Image: win cli]

### 4. Reboot and run `zeus preview` again to view the QR code

---

## FAQ about app icon

_Source: `docs/guides/faq/icon-faq.md`_

## FAQ

### Q1: What are the requirements for the colors of an app icon?

App icons should avoid using pure black or dark backgrounds. Since the system default background is black, a dark background will cause the icon to blend with the system background, thereby reducing the recognizability of the icon. We recommend choosing the app's brand color or other colors that can reflect the app's characteristics.

[Image: img]

> Pure black or near-black backgrounds will merge with the system's default black background, making it indistinguishable, as shown in the image above. This will cause your app icon to lose its circular background contour, reducing the recognizability of the icon.

[Image: img]

> Correct design example

The background image should not contain transparent areas, which affect the visual impact and recognizability of the icon.

[Image: img]

Icons should not have transparency, ensuring that the background color does not show through the icon, to maintain the clarity and distinguishability of the icon.

[Image: img]

### Q2: Can the shape of the app icon be freely designed?

The overall shape of the app icon should be a perfect circle, to avoid creating a visually irregular look that disrupts the uniformity of the system.

[Image: img]

> ① Do not use non-circular background images

The main graphic of an app list icon should not exceed the background image area.This helps maintain the overall integrity and visual uniformity of the icon.

[Image: img]

> ① Do not let the main content size exceed the backing plate area.

### Q3: What sizes do Icon applications need to output?

#### Icon used in the system

[Image: img]

> ① Icon content size is 240×240px
>
> ② A 4px transparent safety zone around all four sides
>
> ③ The final size of the application icon should be 248×248px

#### Actual use example

[Image: img]

> ① The application icon for "NetEase Music" in the enhanced grid view
>
> ② The application icon of "NetEase Music" in the list view

#### app icon for app store

The icon here is only used to upload in the Console and display in the app store.

- Icon size: 240 * 240px, image format: PNG
- The icon should be a circular image with transparent background, keep the area around the image transparent and not filled with color or any other things.

[Image: img]

> ① Application icon
>
> ② 240×240 px square transparent background
>
> ③ Application icon: place the App icon image in the middle of the square transparent background，make sure there are no margins around the icon

#### Actual use example

[Image: img]

> ① The Currency converter app icon in the app store

## Design Specifications

Please refer to [Icon Design Specification](https://docs.zepp.com/docs/designs/visual/icons/) for detailed design specifications.

## Resource download

- App icon for app store [psd](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240430/42bd3495c6caa90be11487a03d59cf31.psd)
- App icon for system app view [psd](https://upload-cdn.zepp.com/zepp-applet-and-wechat-applet/20240430/d9728ac75fa8277f567f6b772a8ced9e.psd)

---

## Watch recorded opus audio file format conversion

_Source: `docs/guides/faq/opus-to-mp3.md`_

## Watch Recorded Opus Audio File Parameters

- Sampling rate: 16000
- Channel: 1
- PCM encoding: 16-bit little endian sequence

## Option 1: Node.js script

Refer to the following `Node.js` script.

```js
// npm i opusscript wav
const OpusScript = require("opusscript");
const fs = require("node:fs");
const wav = require("wav");
function opus2wav(input, output, rate = 16000, channels = 1) {
  const encoder = new OpusScript(rate, channels, OpusScript.Application.AUDIO);
  const data = fs.readFileSync(input);
  const out = [];
  for (let pos = 0; pos < data.byteLength;) {
    const len = data.readUint32BE(pos);
    const payload = data.subarray(pos + 8, pos + 8 + len);
    out.push(encoder.decode(payload));
    pos += 8 + len;
  }
  const pcm = Buffer.concat(out);
  const writer = new wav.FileWriter(output, {
    channels: channels,
    sampleRate: rate,
    bitDepth: 16
  });
  writer.write(pcm);
  writer.end();
}

opus2wav("userContent.opus", "userContent.wav");
```

The `wav` library can be replaced with [ffmpeg's WASM implementation](https://github.com/ffmpegwasm/ffmpeg.wasm) to enable conversions to more formats such as wav, aac, mp3, etc.

## Option 2: opus_demo and ffmpeg command line tools

### The following tools are required

1. Opus official demo library and tools https://gitlab.xiph.org/xiph/opus

Refer to the readme document compile of the Opus official tool library to generate opus_demo tool.

2. FFmpeg https://www.ffmpeg.org/

### Steps

1. Convert Opus files to pcm raw format using opus_demo tool

```sh
# opus_demo -d <sampling rate (Hz)> <channels (1/2)> <input> <output>
./opus_demo -d 16000 1 userContent.opus userContent.pcm
```

Successful output

[Image: img]

2. Use ffmpeg to convert PCM files to WAV or other formats

Data format: s16le signed, integer, little endian

```sh
# ffmpeg -f <format> -ar <sampling rate> -ac <channels> -i <input> <output>
ffmpeg -f s16le -ar 16000 -ac 1 -i userContent.pcm userContent.wav
```

Successful output

[Image: img]

---

## Submit user feedback (submit log)

_Source: `docs/guides/faq/upload-log.md`_

If you encounter any problems during use or need to submit logs to Zepp official, you can refer to the steps in this article.

Submitting feedback in Zepp App "Profile" - > "User feedback" can greatly shorten the time to solve problems.

1.In the textarea, you can describe the problem according to the following template

```txt
# Problem description

# Reproduction process

# Expected performance
```

2.If there are pictures, please upload them

3.Check device logs and App logs

4.Wait for the upload to complete

---

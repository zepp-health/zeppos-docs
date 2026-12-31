---
title: Zeus CLI Command Line Tools
sidebar_label: Zeus CLI
---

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

Zeus CLI relies on Node.js >= 18.0.0 (LTS). Check your installed version with `node -v`. For Node.js installation please refer to [1. Environmental Preparation](../../quick-start/environment.mdx).

## Installing the Zeus CLI

Global installation via npm [`@zeppos/zeus-cli`](https://www.npmjs.com/package/@zeppos/zeus-cli).

```sh
npm i @zeppos/zeus-cli -g

// or

yarn global add @zeppos/zeus-cli
```

:::tip
If you encounter any problems during the installation process, please refer to the [Environment Installation FAQ](../../faq/env-setup.md).

Using an AI coding agent (such as Claude Code or Codex)? Install the official [zepp-health/zeppos-skills](https://github.com/zepp-health/zeppos-skills) package (`npx skills add zepp-health/zeppos-skills`) to add `zeppos-bridge` and track-specific workflows for `zeus dev`, `zeus preview`, `zeus bridge`, and pre-publish checks.
:::

## `zeus create` Create project

Create project.

```sh
zeus create hello-world
```

:::tip
`hello-world` is the name of the created project, you can change it yourself
:::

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

- For simulator installation and launch, please refer to [Simulator Download](../simulator/download.md)
- For downloading and opening "Device Simulator", please refer to [Installing and opening "Device Simulator"](../simulator/index.md#install-and-open-device-simulator)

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

If you have not set up a Zepp developer account yet (or use third-party OAuth login), see [Become a Zepp OS Developer](../../become-developer.md).

:::caution
Some commands that require login are checked for login before execution, and if they are not logged in, they will be forced to log in.
:::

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

:::tip
This step requires the developer mode of Zepp App to be enabled, refer to [Zepp App - Developer Mode](../zepp-app.mdx)

Zepp App Developer Mode Scan Action Path

Profile => Bound Devices page and scroll down to the bottom => Developer Mode
:::

![developMode](/img/docs/guides/tools/studio/devmode.png)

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

The Developer Bridge mode allows you to establish a connection with the runtime environment. For details, see [Developer Bridge Mode](../../faq/developer-bridge-mode.md).

## `zeus status` Related status

Run `zeus status` to see the current login status and user information (nickname/userID), simulator connection status, and other information.

:::info
User information can only be viewed if you are logged in
:::

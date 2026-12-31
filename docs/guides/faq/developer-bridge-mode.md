---
title: Developer Bridge Mode
---

To make it easier for developers to use Zepp OS development tools efficiently, Developer Bridge enables direct communication between development tools (Zeus CLI / Watchface Maker) and runtime environments (Zepp OS Simulator / Zepp App), eliminating the need for complex network parameters or configuration.

> To use Developer Bridge, ensure your tool versions meet the minimum requirements below:<br/>
> Zeus CLI: `>= 1.1.0` <br/>
> Zepp OS Simulator: `>= 1.0.8` <br/>
> Zepp App: `>= 6.9.0`

## Overall Architecture
Developer Bridge consists of three parts: development tools, runtime environments, and the Developer Bridge service. The Developer Bridge service acts as a bridge connecting development tools and runtime environments for end-to-end communication.
![Developer Bridge Main](/img/docs/guides/faq/bridge/main.png)

## Usage
1. Enable Developer Bridge mode in the runtime environment
2. Enable Developer Bridge mode in the development tool
3. Establish a connection between the development tool and the runtime environment
4. Execute the relevant commands

## How to turn on Developer Bridge mode
### Zepp App
Open Developer Mode in the Zepp App, tap the `+` button in the top-right corner to expand the menu, and select **Bridge** to enable Developer Bridge mode.

![App Bridge](/img/docs/guides/faq/bridge/zepp-en.gif)


### Zepp OS Simulator
First, log in to your Zepp account. Click your avatar in the upper-left corner to open the login dialog, enter your email and password, and your avatar image will appear once signed in.

![Simulator Login](/img/docs/guides/faq/bridge/simulator-login.png)

After logging in, click the **Bridge** button in the top bar. When the button lights up, Developer Bridge mode is enabled.

![Simulator Bridge](/img/docs/guides/faq/bridge/simulator-bridge.png)

### Zeus CLI
Open a terminal, go to the project root directory, and run `zeus bridge` to enter Developer Bridge mode.
> **Attention** <br/>
> Before using `zeus bridge`, log in to the same Zepp account as the runtime environment via `zeus login`.

![CLI Bridge](/img/docs/guides/faq/bridge/cli-bridge.png)

Enter `connect` to establish a connection with the runtime device. After a successful connection, the terminal displays a confirmation message.

![CLI Bridge Connect](/img/docs/guides/faq/bridge/cli-bridge-connect.png)

After connecting to the runtime environment, enter `install` to build the project from the current directory and install it on the connected device or simulator.

![CLI Bridge Install](/img/docs/guides/faq/bridge/cli-bridge-install.png)

Enter `uninstall` to uninstall the current project from the runtime environment.
![CLI Bridge Uninstall](/img/docs/guides/faq/bridge/cli-bridge-uninstall.png)


### Watchface Maker

Visit [Watchface Maker](https://watchface.zepp.com/), open the watchface editor page, and click the **Bridge** button to open the Bridge panel.

![Bridge Button](/img/docs/guides/faq/bridge/wf-bridge-en-btn.png)

The Bridge panel displays connectable devices or simulators.

![Bridge Can Connect Devices](/img/docs/guides/faq/bridge/wf-bridge-can-connect-devices-en.png)

Click **Connect**, and the status changes to **connected**.

![Bridge-connected](/img/docs/guides/faq/bridge/wf-bridge-connected-en.png)

After connecting the device or simulator, select the action to perform (such as installing the watchface) and click **Execute** to install the current watchface onto the watch or simulator.

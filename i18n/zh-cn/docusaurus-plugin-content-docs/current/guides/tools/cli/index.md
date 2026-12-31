---
title: Zeus CLI 命令行工具
sidebar_label: Zeus CLI
---

## 介绍

Zeus CLI 是一个命令行工具集，主要有如下功能：

- `zeus init` 在当前目录初始化新项目
- `zeus create <projectName>` 创建 Zepp OS 小程序、表盘或运动扩展项目
  - 支持命令行交互式问答或非交互参数创建
  - 多种项目模版可以选择
- `zeus dev` 编译预览
  - 连接模拟器，预览项目
  - 监听项目代码改动，自动刷新
- `zeus preview` 生成二维码，可通过 Zepp App 扫码安装到设备
- `zeus build` 构建应用 `.zab` 包
- `zeus prune` 清理构建产物中的中间文件
- `zeus cache` 清理或更新本地设备缓存

## 环境准备

Zeus CLI 依赖 Node.js >= 18.0.0 (LTS)，可执行 `node -v` 检查当前版本。Node.js 的安装请参考 [1. 环境准备](../../quick-start/environment.mdx)。

## 安装 Zeus CLI

通过 npm 进行全局安装 [`@zeppos/zeus-cli`](https://www.npmjs.com/package/@zeppos/zeus-cli)。

```sh
npm i @zeppos/zeus-cli -g

// or

yarn global add @zeppos/zeus-cli
```

:::tip
安装过程中遇到问题请查看 [环境安装常见问题](../../faq/env-setup.md)。

如果使用 Agent 工具（如 Claude Code、Codex）辅助开发，可顺手安装官方 [zepp-health/zeppos-skills](https://github.com/zepp-health/zeppos-skills)（`npx skills add zepp-health/zeppos-skills`），获取 `zeppos-bridge` 及各赛道工作流，直接驱动 `zeus dev`、`zeus preview`、`zeus bridge` 与发布前检查。
:::

## `zeus create` 创建项目

创建项目：

```sh
zeus create hello-world
```

:::tip
`hello-world` 为创建的项目名称，可以自行修改
:::

按照如下选择生成项目（默认面向 `API_LEVEL 3.0+` 设备；如需兼容旧设备可传入 `--apilevel 1.0`）：

```sh
? Which kind of template application needs to be created? Empty
? What type of application should be created? APP
? Should this application contain an app-side component? Yes
? Should this application contain a settings component? Yes
? Which platforms should this application be built for? Amazfit Balance
```

### 非交互参数（`zeus v1.10.8`）

也可以直接传入参数跳过交互式问答：

| 参数 | 说明 |
| ---- | ---- |
| `--APILevel`, `--apilevel` | 目标 API Level，可选值：`1.0`、`2.0`、`3.0`、`3.5`、`4.0` |
| `--appType`, `--apptype` | 应用类型（CLI 参数请使用小写取值），可选值：`app`、`watchface`、`workout_extension` |
| `--withAppSide`, `--withappside` | 是否包含伴生服务组件（`boolean`） |
| `--withSettings`, `--withsettings` | 是否包含设置应用组件（`boolean`） |
| `--template` | 项目模版名称（`string`） |
| `--shape` | 屏幕形状（`string`） |

示例：

```sh
zeus create hello-world --apilevel 3.0 --apptype app --template Empty --withappside --withsettings
```

如需在当前目录直接初始化项目（而非新建子目录），可执行：

```sh
zeus init
```

完成项目创建后，具体目录结构随所选 `API_LEVEL` 与模版有所不同，通常包含 `app.js`、`app.json`、`assets/`、`page/`（或 `pages/`），以及可选的 `app-side/` 和 `setting/` 目录。

## `zeus dev` 编译预览（模拟器）

在项目根目录执行 `zeus dev` 即可进行编译预览。

预览需要启动模拟器，并开启「设备模拟器」：

- 模拟器安装与启动请参考 [模拟器下载](../simulator/download.md)
- 「设备模拟器」下载与开启请参考 [安装并开启「设备模拟器」](../simulator/index.md#安装并开启设备模拟器)

Zeus CLI 连接模拟器，自动预览项目，同时监听项目代码改动，自动编译并预览最新内容。

```sh
# 进入项目根目录
cd hello-world

# 启动编译预览
zeus dev

# 直接指定预览目标
zeus dev -t "<target>"
```

参数说明：

- `-t, --target "<target>"`：直接指定预览目标。

## `zeus login` / `zeus logout` 登录与登出

执行 `zeus login`，自动跳转登录界面，输入开放平台账户/密码即可登录，登录后可使用部分与账户关联的功能，如 `zeus preview`。如需退出当前账号，可执行 `zeus logout`。

若尚未注册 Zepp 开发者账号（或使用第三方授权登录），请先阅读 [《成为 Zepp OS 开发者》](../../become-developer.md)。

:::caution
部分需要登录的命令执行前会进行登录检查，如果未登录状态则会强制进行登录
:::

## `zeus preview` 编译预览（真机）

在项目根目录执行 `zeus preview` 进行编译预览（真机）。

```sh
# 编译预览（真机）
zeus preview

# 直接指定预览目标，或启用设备选择模式
zeus preview -t "<target>"
zeus preview -s
```

参数说明：

- `-t, --target "<target>"`：直接指定预览目标。
- `-s, --select`：启用设备选择模式。

根据命令行提示选择编译选项。

```sh
? Which target would like you to build?
> amazfit-balance
  amazfit-active-2


? Which target would like you to build? amazfit-balance
begin generate qrcode
```

编译成功后，会在终端显示二维码，使用 Zepp App 「开发者模式」扫一扫功能扫描此二维码即可将小程序或表盘安装至设备中。

:::tip
此步骤需要开启 Zepp App 的开发者模式，参考 [开发者模式](../zepp-app.mdx)

Zepp App 开发者模式扫一扫操作路径

我的 => 绑定的设备页并下拉至最底部 => 开发者模式
:::

![developMode](/img/zh-cn/docs/guides/tools/studio/developMode.png)

## `zeus build` 构建应用安装包

执行 `zeus build` 构建应用安装包。

```sh
# 启动项目包构建
zeus build

# 直接指定构建目标，或启用设备选择模式
zeus build -t "<target>"
zeus build -s
```

参数说明：

- `-t, --target "<target>"`：直接指定构建目标。
- `-s, --select`：启用设备选择模式。

构建完成后，在项目 `dist/` 目录中可获取应用的安装包。

## `zeus prune` 清理构建中间产物

执行 `zeus prune` 清理构建产物中的中间文件。

```sh
zeus prune
```

## `zeus cache` 管理设备缓存

执行 `zeus cache` 清理或更新本地设备缓存。

```sh
zeus cache
```

## `zeus config` 配置相关

- `zeus config list [--json]`
  - 查看当前所有配置（传入 `--json` 输出 JSON 格式）
- `zeus config set <key>=<value>`
  - 新增配置
  - 多个配置间用空格分隔
- `zeus config get <key>`
  - 查看 `key` 对应的配置
- `zeus config delete <key>`
  - 删除 `key` 对应的配置

## `zeus bridge` 开启 Developer Bridge 模式

在项目根目录执行 `zeus bridge`，进入 Developer Bridge 模式。

通过 Developer Bridge 模式可与运行环境建立连接。详细信息请查看 [Developer Bridge 模式](../../faq/developer-bridge-mode.md)。

## `zeus status` 查看相关状态

运行 `zeus status` 即可查看当前登录状态及用户信息（昵称/userID）、模拟器连接状态等信息。

:::info
只有在已登录状态下才可以查看用户信息
:::

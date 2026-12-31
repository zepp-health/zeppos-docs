---
title: 蓝牙主机模式
sidebar_label: 蓝牙主机模式
keywords:
  - BLE Central
  - 蓝牙主机模式
  - mstStartScan
  - mstBuildProfile
  - GATT Client
  - CCCD
---

## 介绍

在 `API_LEVEL 3.0` 之前，手表端通过 `@zos/ble`（自 `API_LEVEL 2.0` 起提供）仅作为 BLE 从机与手机侧通信。

自 `API_LEVEL 3.0` 起，`@zos/ble` 新增蓝牙主机模式（Central）接口（`mst*`），支持手表小程序直接扫描、连接并读写外部 BLE 外设。调用 `@zos/ble` 主机接口无需在 `app.json` 中声明额外权限。

## BLE 核心概念

使用 `@zos/ble` 的主机接口（`mst*`）前，需要了解蓝牙低功耗（BLE）中的角色划分与 GATT 数据模型。

### 角色与连接

在 GAP（Generic Access Profile）层，BLE 通信通常涉及两类角色：

- **主机（Central / Master）**：主动扫描外设并发起连接。手表端调用 `@zos/ble` 的 `mst*` 接口时处于主机角色。
- **外设（Peripheral / Slave）**：未连接时发送广播（可携带设备名称、Service UUID 等广播数据），等待主机发现并建立连接。

建立连接后，双方按 **GATT（Generic Attribute Profile）** 协议交换数据。常见场景中，手表主机作为 **GATT Client** 发起读写与订阅，外部硬件（如心率带、踏频器、运动相机）作为 **GATT Server** 暴露服务和数据。

### GATT 分层模型与 UUID

GATT 将外设的数据组织为三级层级结构，各层级元素均由 **UUID** 唯一标识：

- **Service（服务）**：按功能划分的逻辑集合，一个外设可包含多个 Service，例如心率服务（`0x180D`）或电池服务（`0x180F`）。
- **Characteristic（特征）**：Service 内承载实际数据的条目，例如心率测量值（`0x2A37`）。依据外设协议支持不同操作：
  - **Read / Write**：主机主动读取或写入特征值。
  - **Notify（通知）**：外设在数据变化时主动推送，无需主机确认，在手表端通过 `mstOnCharaNotification` 接收。
  - **Indicate（指示）**：外设主动推送且需要主机确认。
- **Descriptor（描述符）**：附加在 Characteristic 上的元信息或配置项。主机开发中最常用的是 **CCCD（Client Characteristic Configuration Descriptor，`0x2902`）**：向其写入小端字节序列 `[0x01, 0x00]` 可开启 Notification，写入 `[0x02, 0x00]` 可开启 Indication，写入 `[0x00, 0x00]` 可关闭订阅。
- **Profile（配置文件）与 `mstBuildProfile`**：在 BLE 规范中，Profile 是若干 Service 的逻辑约定，并不作为独立属性存储在远端外设上。在 Zepp OS 中，小程序需要通过 `mstBuildProfile` 传入一个本地 Profile 描述对象，预先声明本次通信所需的 Service、Characteristic 和 Descriptor 层级，供系统在准备阶段完成远端属性句柄绑定。

蓝牙 SIG 标准定义的 16 位短 UUID（如 `0x180D`、`0x2A37`、`0x2902`）可通过标准基础 UUID `0000xxxx-0000-1000-8000-00805f9b34fb` 展开为 128 位完整格式；厂商私有服务则直接使用自定义的 128 位 UUID。调用 `@zos/ble` 接口时，建议统一使用完整的 128 位 UUID 字符串，并在回调中不区分大小写进行比对。

以下以心率外设为例，展示 GATT 层级与 `mstBuildProfile` 声明对象的对应关系：

```mermaid
flowchart TD
  Profile["Profile<br/>mstBuildProfile 本地声明"] --> Svc["Service<br/>心率服务（0x180D）"]
  Svc --> CharMeas["Characteristic<br/>心率测量（0x2A37 · Notify）"]
  Svc --> CharCtrl["Characteristic<br/>控制点（0x2A39 · Write）"]
  CharMeas --> DescCCCD["Descriptor<br/>CCCD（0x2902 · 写 0x01, 0x00 开启通知）"]
```

:::info
外设的 Service、Characteristic 与 Descriptor UUID 以及数据帧格式由各硬件厂商定义，需要查阅对应设备的蓝牙协议文档。例如 GoPro 运动相机可参考 [Open GoPro 文档](https://gopro.github.io/OpenGoPro/)。
:::

## BLE 主机模式与伴生从机模式对比

编写蓝牙代码前，根据对端设备角色选择对应的通信模型：

| 对比维度 | BLE 主机模式（Central） | 伴生从机模式（Peripheral） |
| :--- | :--- | :--- |
| **对端设备** | 外部 BLE 硬件外设（心率带、踏频器、运动相机等） | 手机端 Zepp App（`app-side` 伴生服务） |
| **建链发起方** | 手表主动扫描（`mstStartScan`）并调用 `mstConnect` | 手机维持链路，手表调用 `createConnect` 接入 |
| **设备端 API（`@zos/ble`）** | `mstStartScan`、`mstStopScan`、`mstConnect`、`mstOnPrepare`、`mstOnCharaNotification`、`mstBuildProfile`、`mstGetProfileInstance`、`mstWriteDescriptor`、`mstReadCharacteristic`、`mstWriteCharacteristic`、`mstDestroyProfileInstance`、`mstDisconnect`、`mstOffAllCb` | `createConnect`、`send`、`connectStatus`、`addListener`、`removeListener`、`disConnect` |
| **伴生服务对应 API** | 无（手表直连外设 GATT） | `messaging.peerSocket`（JSON RPC 场景推荐 `@zeppos/zml` `BaseSideService`） |
| **典型数据载荷** | 标准或厂商自定义 GATT Service / Characteristic / Descriptor | 二进制分帧报文（`ArrayBuffer` / `DataView`）或 `@zeppos/zml` RPC |
| **最低 `API_LEVEL`** | `3.0` | `2.0`（原生 `@zos/ble`）；最新 `@zeppos/zml` 需 `3.6`（`3.0` 可用对应版本插件） |

## GATT 主机状态机与调用流程

BLE 主机模式的完整生命周期按以下顺序执行，以确保正常接收回调并在退出页面时释放底层句柄：

```mermaid
flowchart TD
  Idle["1. 空闲（Idle）"] --> Scan["2. 扫描外设<br/>mstStartScan（UUID 过滤与超时）"]
  Scan -->|"发现目标 dev_addr"| Connect["3. 停止扫描并建连<br/>mstStopScan → mstConnect"]
  Connect -->|"connected === 0"| Register["4. 注册主机回调<br/>mstOnPrepare / mstOnCharaNotification<br/>mstOnDescWriteComplete"]
  Register --> Build["5. 声明并准备 Profile<br/>mstBuildProfile（自动 prepare）<br/>→ mstGetProfileInstance"]
  Build -->|"mstOnPrepare status === 0"| GattOps["6. GATT 数据交互<br/>写 CCCD 0x2902（0x01, 0x00）订阅通知<br/>或读写特征"]
  GattOps -->|"通知到达或读写完成回调"| GattOps
  GattOps -->|"页面退出或断开连接"| Cleanup["7. 四步释放资源<br/>mstStopScan → mstOffAllCb<br/>→ mstDestroyProfileInstance → mstDisconnect"]
```

### 1. 在 `mstBuildProfile` 之前注册回调

在调用 `mstBuildProfile` **之前**注册 `mstOnPrepare`、`mstOnCharaNotification` 与 `mstOnDescWriteComplete`，避免服务准备或描述符写入完成过快导致回调遗漏。`mstBuildProfile` 创建成功后会自动触发 prepare 流程，并通过 `mstOnPrepare(profile, status)` 回调通知就绪状态；调用后立即通过 `mstGetProfileInstance` 缓存句柄，可确保页面在 `mstOnPrepare` 返回前退出时仍能释放该 Profile：

```js
import {
  mstStartScan,
  mstStopScan,
  mstConnect,
  mstBuildProfile,
  mstGetProfileInstance,
  mstWriteDescriptor,
  mstOnPrepare,
  mstOnCharaNotification,
  mstOnDescWriteComplete,
  mstOffAllCb,
  mstDestroyProfileInstance,
  mstDisconnect,
} from '@zos/ble'

const HR_SERVICE = '0000180d-0000-1000-8000-00805f9b34fb'
const HR_MEAS_CHAR = '00002a37-0000-1000-8000-00805f9b34fb'
const CCCD_UUID = '00002902-0000-1000-8000-00805f9b34fb'
const PROFILE_NAME = 'hr_profile'

Page({
  state: {
    scanning: false,
    connectId: null,
    profilePtr: null,
    bpm: 0,
  },

  registerGattCallbacks() {
    mstOnPrepare((profile, status) => {
      if (status !== 0) {
        console.log('profile prepare failed, status:', status)
        return
      }
      this.state.profilePtr = profile
      // 向 CCCD（0x2902）写入小端 [0x01, 0x00] 开启 Notification
      const enableNotify = new Uint8Array([0x01, 0x00])
      mstWriteDescriptor(
        profile,
        HR_MEAS_CHAR,
        CCCD_UUID,
        enableNotify.buffer,
        enableNotify.byteLength,
      )
    })

    mstOnDescWriteComplete((profile, uuid, descUuid, status) => {
      console.log('CCCD write complete:', uuid, descUuid, 'status:', status)
    })

    mstOnCharaNotification((profile, uuid, data, length) => {
      if (String(uuid).toLowerCase() !== HR_MEAS_CHAR) return
      const validLength = Math.min(length, data.byteLength)
      if (validLength < 2) return
      const bytes = new Uint8Array(data, 0, validLength)
      const isUint16 = (bytes[0] & 0x01) !== 0
      this.state.bpm =
        isUint16 && validLength >= 3 ? bytes[1] | (bytes[2] << 8) : bytes[1]
      console.log('HR BPM:', this.state.bpm)
    })
  },

  startHeartRateScan() {
    this.state.scanning = mstStartScan(
      (result) => {
        if (!this.state.scanning) return
        mstStopScan()
        this.state.scanning = false
        const addrCopy = new Uint8Array(result.dev_addr).slice().buffer
        this.connectPeripheral(addrCopy)
      },
      { service_uuid: HR_SERVICE },
      {
        duration: 12,
        on_timeout: () => {
          this.state.scanning = false
          console.log('scan timeout')
        },
      },
    )
  },

  connectPeripheral(devAddr) {
    mstConnect(devAddr, (result) => {
      if (result.connected === 0) {
        this.state.connectId = result.connect_id
        this.registerGattCallbacks()
        const built = mstBuildProfile({
          pair: false,
          id: result.connect_id,
          profile: PROFILE_NAME,
          dev: devAddr,
          len: 1,
          list: [
            {
              len: 1,
              list: [
                {
                  uuid: HR_SERVICE,
                  permission: 0, // GATT 属性权限控制（0 为默认不控制），非 app.json 权限
                  len1: 1, // ServiceObj 使用 len1 表示特征数组长度
                  list: [
                    {
                      uuid: HR_MEAS_CHAR,
                      permission: 0,
                      len: 1,
                      list: [{ uuid: CCCD_UUID, permission: 0 }],
                    },
                  ],
                },
              ],
            },
          ],
        })
        if (built) {
          const ptr = mstGetProfileInstance(PROFILE_NAME, result.connect_id)
          if (typeof ptr === 'number') {
            this.state.profilePtr = ptr
          }
        }
      } else if (result.connected === 1 || result.connected === 2) {
        if (typeof this.state.profilePtr === 'number') {
          mstDestroyProfileInstance(this.state.profilePtr)
          this.state.profilePtr = null
        }
        this.state.connectId = null
      }
    })
  },

  onDestroy() {
    // 四步释放：停止扫描 -> 注销回调 -> 销毁 Profile -> 断开连接
    if (this.state.scanning) {
      mstStopScan()
      this.state.scanning = false
    }
    mstOffAllCb()
    if (typeof this.state.profilePtr === 'number') {
      mstDestroyProfileInstance(this.state.profilePtr)
      this.state.profilePtr = null
    }
    if (typeof this.state.connectId === 'number') {
      mstDisconnect(this.state.connectId)
      this.state.connectId = null
    }
  },
})
```

### 2. `onDestroy` 资源释放顺序

退出页面时按以下顺序释放 BLE 主机资源：

1. **`mstStopScan()`**：停止射频扫描，避免继续触发扫描回调并降低功耗。
2. **`mstOffAllCb()`**：在销毁句柄前注销扫描、连接及 GATT 等全部主机模式回调，防止残留闭包访问已销毁的页面状态。
3. **`mstDestroyProfileInstance(profilePtr)`**：释放 `mstBuildProfile` 创建的原生 GATT Profile 实例。
4. **`mstDisconnect(connectId)`**：主动断开 BLE 链路，让外设尽快恢复广播以供下次重连。

## API 参考

- [`@zos/ble` `mstStartScan`](../../../reference/device-app-api/newAPI/ble/mstStartScan.mdx) / [`mstStopScan`](../../../reference/device-app-api/newAPI/ble/mstStopScan.mdx)
- [`@zos/ble` `mstConnect`](../../../reference/device-app-api/newAPI/ble/mstConnect.mdx) / [`mstDisconnect`](../../../reference/device-app-api/newAPI/ble/mstDisconnect.mdx)
- [`@zos/ble` `mstBuildProfile`](../../../reference/device-app-api/newAPI/ble/mstBuildProfile.mdx) / [`mstGetProfileInstance`](../../../reference/device-app-api/newAPI/ble/mstGetProfileInstance.mdx) / [`mstDestroyProfileInstance`](../../../reference/device-app-api/newAPI/ble/mstDestroyProfileInstance.mdx)
- [`@zos/ble` `mstOnPrepare`](../../../reference/device-app-api/newAPI/ble/mstOnPrepare.mdx) / [`mstOnCharaNotification`](../../../reference/device-app-api/newAPI/ble/mstOnCharaNotification.mdx) / [`mstWriteDescriptor`](../../../reference/device-app-api/newAPI/ble/mstWriteDescriptor.mdx) / [`mstOffAllCb`](../../../reference/device-app-api/newAPI/ble/mstOffAllCb.mdx)

---
title: BLE Central
sidebar_label: BLE Central
keywords:
  - BLE Central
  - mstStartScan
  - mstBuildProfile
  - GATT Client
  - CCCD
  - Bluetooth peripheral
---

## Introduction

Prior to `API_LEVEL 3.0`, watch Mini Programs used `@zos/ble` (available since `API_LEVEL 2.0`) only as a BLE Peripheral communicating with the companion phone.

Starting from `API_LEVEL 3.0`, `@zos/ble` adds BLE Central (`mst*`) APIs so a watch Mini Program can scan for, connect to, and exchange GATT data directly with external BLE peripherals. Calling `@zos/ble` Central APIs does not require declaring extra permissions in `app.json`.

## BLE Overview

Before calling the `@zos/ble` Central (`mst*`) APIs, it helps to understand BLE roles and the GATT data hierarchy.

### Roles and Connection

At the GAP (Generic Access Profile) layer, BLE devices operate in two primary roles:

- **Central (Master)**: Scans for peripherals and initiates connections. When a watch Mini Program calls `@zos/ble` `mst*` APIs, the watch acts as the Central.
- **Peripheral (Slave)**: Broadcasts advertising packets while unconnected (optionally including device name, Service UUIDs, or service data) and accepts incoming connections.

Once connected, the two devices exchange data over **GATT (Generic Attribute Profile)**. In typical Central scenarios, the watch acts as the **GATT Client** to read, write, and subscribe to data, while the external device (such as a heart rate strap, cadence sensor, or action camera) acts as the **GATT Server**.

### GATT Hierarchy and UUIDs

GATT organizes a peripheral's data into a three-level hierarchy, where every entry is identified by a **UUID**:

- **Service**: A functional group of related data. A peripheral can expose multiple Services, such as Heart Rate Service (`0x180D`) or Battery Service (`0x180F`).
- **Characteristic**: The primary data item inside a Service, such as Heart Rate Measurement (`0x2A37`). Depending on the peripheral's protocol, a Characteristic supports:
  - **Read / Write**: Client-initiated reads and writes.
  - **Notify**: Server-initiated push updates without client acknowledgment, delivered to `mstOnCharaNotification`.
  - **Indicate**: Server-initiated push updates with client acknowledgment.
- **Descriptor**: Metadata or configuration attached to a Characteristic. The most frequently used Descriptor in Central apps is the **CCCD (Client Characteristic Configuration Descriptor, `0x2902`)**: write little-endian `[0x01, 0x00]` to enable Notifications, `[0x02, 0x00]` to enable Indications, or `[0x00, 0x00]` to disable both.
- **Profile and `mstBuildProfile`**: In Bluetooth specifications, a Profile is a logical grouping of Services rather than a separate attribute stored on the peripheral. In Zepp OS, a Mini Program declares the target Services, Characteristics, and Descriptors in a local Profile object passed to `mstBuildProfile`, allowing the system to resolve and bind their attribute handles during preparation.

Standard Bluetooth SIG 16-bit UUIDs (such as `0x180D`, `0x2A37`, and `0x2902`) expand to 128-bit form via the Bluetooth Base UUID `0000xxxx-0000-1000-8000-00805f9b34fb`; vendor-specific services use custom 128-bit UUIDs. Use full 128-bit UUID strings consistently with `@zos/ble` APIs and compare UUIDs case-insensitively in callbacks.

The diagram below maps the GATT hierarchy to a local `mstBuildProfile` declaration using a Heart Rate peripheral as an example:

```mermaid
flowchart TD
  Profile["Profile<br/>Local mstBuildProfile declaration"] --> Svc["Service<br/>Heart Rate (0x180D)"]
  Svc --> CharMeas["Characteristic<br/>Heart Rate Measurement (0x2A37 · Notify)"]
  Svc --> CharCtrl["Characteristic<br/>Control Point (0x2A39 · Write)"]
  CharMeas --> DescCCCD["Descriptor<br/>CCCD (0x2902 · write 0x01, 0x00 for Notify)"]
```

:::info
Service, Characteristic, and Descriptor UUIDs and payload formats are defined by each peripheral vendor. Consult the hardware vendor's BLE protocol documentation—for example, [Open GoPro Documentation](https://gopro.github.io/OpenGoPro/) for GoPro cameras.
:::

## BLE Central vs Companion Peripheral Mode

Choose the BLE mode that matches the peer device:

| Dimension | BLE Central (Master) | Companion Peripheral Mode |
| :--- | :--- | :--- |
| **Peer device** | External BLE hardware (heart rate strap, cadence sensor, camera, etc.) | Phone Zepp App (`app-side` Side Service) |
| **Connection initiator** | Watch scans (`mstStartScan`) and calls `mstConnect` | Phone maintains the link; watch calls `createConnect` |
| **Device API (`@zos/ble`)** | `mstStartScan`, `mstStopScan`, `mstConnect`, `mstOnPrepare`, `mstOnCharaNotification`, `mstBuildProfile`, `mstGetProfileInstance`, `mstWriteDescriptor`, `mstReadCharacteristic`, `mstWriteCharacteristic`, `mstDestroyProfileInstance`, `mstDisconnect`, `mstOffAllCb` | `createConnect`, `send`, `connectStatus`, `addListener`, `removeListener`, `disConnect` |
| **Side Service counterpart** | None (direct watch-to-peripheral GATT link) | `messaging.peerSocket` (or `@zeppos/zml` `BaseSideService` for JSON RPC) |
| **Typical payload** | Standard or vendor GATT Services, Characteristics, and Descriptors | Framed binary packets (`ArrayBuffer` / `DataView`) or `@zeppos/zml` RPC |
| **Min `API_LEVEL`** | `3.0` | `2.0` (raw `@zos/ble`); `3.6` for the latest `@zeppos/zml` (`3.0` with versioned plugins) |

## GATT Central State Machine and Workflow

A BLE Central session follows the lifecycle order below so callbacks are received reliably and native handles are released on teardown:

```mermaid
flowchart TD
  Idle["1. Idle"] --> Scan["2. Scan for peripherals<br/>mstStartScan (UUID filter + timeout)"]
  Scan -->|"target dev_addr found"| Connect["3. Stop scan & connect<br/>mstStopScan → mstConnect"]
  Connect -->|"connected === 0"| Register["4. Register Central callbacks<br/>mstOnPrepare / mstOnCharaNotification<br/>mstOnDescWriteComplete"]
  Register --> Build["5. Build & prepare Profile<br/>mstBuildProfile (auto-prepares)<br/>→ mstGetProfileInstance"]
  Build -->|"mstOnPrepare status === 0"| GattOps["6. GATT operations<br/>Write CCCD 0x2902 (0x01, 0x00)<br/>or read / write characteristics"]
  GattOps -->|"notification or read/write callbacks"| GattOps
  GattOps -->|"page exit or disconnect"| Cleanup["7. 4-step cleanup<br/>mstStopScan → mstOffAllCb<br/>→ mstDestroyProfileInstance → mstDisconnect"]
```

### 1. Register callbacks before `mstBuildProfile`

Register `mstOnPrepare`, `mstOnCharaNotification`, and `mstOnDescWriteComplete` **before** calling `mstBuildProfile`. `mstBuildProfile` automatically initiates GATT preparation and reports readiness through `mstOnPrepare(profile, status)`. Caching the handle via `mstGetProfileInstance` right after `mstBuildProfile` ensures the Profile can still be released if the page exits before `mstOnPrepare` fires:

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
      // Write little-endian [0x01, 0x00] to CCCD (0x2902) to enable notifications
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
                  permission: 0, // GATT attribute permission control (0 = default), not app.json permission
                  len1: 1, // ServiceObj uses len1 for its characteristic array length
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
    // 4-step cleanup: stop scan -> remove callbacks -> destroy profile -> disconnect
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

### 2. Resource cleanup order in `onDestroy`

Release BLE Central resources in the following order when leaving the page:

1. **`mstStopScan()`**: Stops active radio scanning so scan callbacks stop firing and battery is conserved.
2. **`mstOffAllCb()`**: Unregisters all BLE Central callbacks (scan, connection, and GATT) before tearing down handles so stale closures do not access destroyed page state.
3. **`mstDestroyProfileInstance(profilePtr)`**: Releases the native GATT Profile instance created by `mstBuildProfile`.
4. **`mstDisconnect(connectId)`**: Closes the BLE link so the peripheral can resume advertising for subsequent connections.

## API Reference

- [`@zos/ble` `mstStartScan`](../../../reference/device-app-api/newAPI/ble/mstStartScan.mdx) / [`mstStopScan`](../../../reference/device-app-api/newAPI/ble/mstStopScan.mdx)
- [`@zos/ble` `mstConnect`](../../../reference/device-app-api/newAPI/ble/mstConnect.mdx) / [`mstDisconnect`](../../../reference/device-app-api/newAPI/ble/mstDisconnect.mdx)
- [`@zos/ble` `mstBuildProfile`](../../../reference/device-app-api/newAPI/ble/mstBuildProfile.mdx) / [`mstGetProfileInstance`](../../../reference/device-app-api/newAPI/ble/mstGetProfileInstance.mdx) / [`mstDestroyProfileInstance`](../../../reference/device-app-api/newAPI/ble/mstDestroyProfileInstance.mdx)
- [`@zos/ble` `mstOnPrepare`](../../../reference/device-app-api/newAPI/ble/mstOnPrepare.mdx) / [`mstOnCharaNotification`](../../../reference/device-app-api/newAPI/ble/mstOnCharaNotification.mdx) / [`mstWriteDescriptor`](../../../reference/device-app-api/newAPI/ble/mstWriteDescriptor.mdx) / [`mstOffAllCb`](../../../reference/device-app-api/newAPI/ble/mstOffAllCb.mdx)

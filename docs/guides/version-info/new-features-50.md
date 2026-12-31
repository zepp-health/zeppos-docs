---
title: API_LEVEL 5.0 New Features
sidebar_label: API_LEVEL 5.0 New Features
---

# API_LEVEL 5.0 New Features

API_LEVEL 5.0 adds composable list items, binary serialization, hardware-generated random values, and data partition storage queries. It also includes firmware optimizations for internationalization.

## LIST_VIEW list container

The new `LIST_VIEW` uses `GROUP` widgets as list items. Each item can contain text, images, `BUTTON`, `SLIDE_SWITCH`, and other non-container widgets, making it suitable for task and settings lists with controls inside each row.

Compared with `SCROLL_LIST`, which uses templates and data arrays, `LIST_VIEW` lets you create child widgets directly, handle their own callbacks, and update individual child widgets. There is no need to first define text and image templates in `item_config`.

See [LIST_VIEW](../../reference/device-app-api/newAPI/ui/widget/LIST_VIEW.mdx) for parameters and examples of creating items, adding buttons, and updating content within a row.

## Binary serialization

`@zos/utils` adds two pairs of APIs for converting between JS values and binary buffers. Choose the format based on how the data will be used, and pair each encoder with its corresponding decoder.

- [valueToBuffer](../../reference/device-app-api/newAPI/utils/valueToBuffer.mdx) / [bufferToValue](../../reference/device-app-api/newAPI/utils/bufferToValue.mdx): Use stable, reliable, and efficient serialization methods built into the JS engine. Recommended for application-local persistence; no buffer size estimate is needed.
- [cborEncode](../../reference/device-app-api/newAPI/utils/cborEncode.mdx) / [cborDecode](../../reference/device-app-api/newAPI/utils/cborDecode.mdx): Convert between JS values and CBOR buffers for data exchange that requires the CBOR format.

## Hardware-generated random values

`@zos/crypto` adds [getRandomValues](../../reference/device-app-api/newAPI/crypto/getRandomValues.mdx), which fills a supplied `Uint8Array` with hardware-generated random values and returns the same array object. Use it when application logic needs random bytes.

## Data partition storage information

`@zos/device` adds [getDataDiskInfo](../../reference/device-app-api/newAPI/device/getDataDiskInfo.mdx) to query the total, free, and used capacity of the `data://` data partition in bytes. Applications can check free space before downloading or saving large files.

The query covers the entire data partition, rather than storage used by the current application. Check `isSuccess` before reading the capacity fields.

## Local file transfer (`LocalTransferFile`)

`@zos/ble` adds [LocalTransferFile](../../reference/device-app-api/newAPI/ble/LocalTransferFile.mdx), paired with the Side Service global [localTransferFile](../../reference/side-service-api/local-transfer-file.mdx), for sending large files from the phone Side Service to the device over high-bandwidth transport channels (`AUTO` / `BT` / `WIFI` / `FTP` / `HTTP`).

## Five-key device support

`@zos/interaction` expands physical key support for five-key watches (for example, Amazfit Balance 3 and Amazfit Balance Ultra):

- Adds `KEY_MIDDLE` (`API_LEVEL 5.0`) for the left-middle physical key.

For hardware diagrams, `keyType` encodings, and the distinction between System Button Mode (`getSystemMode().button`, 2/3-key crown watches only) and native 4/5-key watches, see [Physical Keys, Digital Crown, and Button Mode](../framework/device/physical-keys-and-button-mode.md) and [Physical keys](../../reference/related-resources/physical-keys.mdx).

## Internationalization improvements

Internationalization processing is optimized in the firmware. Existing internationalization code can continue using the same APIs without modification.

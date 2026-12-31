---
title: Introduction
sidebar_label: Introduction
---

The **Side Service** runs in the Zepp App without a UI. It can access selected Zepp App capabilities (such as persistent storage) through the Side Service API and communicate with the Device App and remote servers.

Side Service API provides the following modules; refer to [Side Service API Documentation](../../../reference/side-service-api/messaging.mdx):

- [Messaging API](../../../reference/side-service-api/messaging.mdx) (prefer `@zeppos/zml` `BaseSideService` for `API_LEVEL 3.6+`)
- [Fetch API](../../../reference/side-service-api/fetch.mdx)
- [Settings Storage API](../../../reference/side-service-api/settings-storage.mdx)
- [File System (`fs`)](../../../reference/side-service-api/fs.mdx)
- [TransferFile (`3.0+` bidirectional)](../../../reference/side-service-api/transfer-file.mdx)
- [LocalTransferFile (`5.0+` one-way high-bandwidth)](../../../reference/side-service-api/local-transfer-file.mdx)
- [Download File (`network.downloader`)](../../../reference/side-service-api/download-file.mdx)
- [Image Convert (`image.convert`)](../../../reference/side-service-api/image-convert.mdx)
- [Logger](../../../reference/side-service-api/logger.mdx)

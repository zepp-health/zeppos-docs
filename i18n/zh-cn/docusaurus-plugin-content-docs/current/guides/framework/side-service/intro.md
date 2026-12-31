---
title: 简介
sidebar_label: 简介
---

「伴生服务」运行在 Zepp App 中，无 UI 界面，通过 Side Service API 可以调用部分 Zepp App 的能力（如持久化存储），并且能够与「设备应用」、服务端通信。

Side Service API 提供了如下模块，请参考 [伴生服务 API 文档](../../../reference/side-service-api/messaging.mdx)：

- [Messaging API](../../../reference/side-service-api/messaging.mdx)（`API_LEVEL 3.6+` 推荐 `@zeppos/zml` `BaseSideService`）
- [Fetch API](../../../reference/side-service-api/fetch.mdx)
- [Settings Storage API](../../../reference/side-service-api/settings-storage.mdx)
- [File System (`fs`)](../../../reference/side-service-api/fs.mdx)
- [TransferFile（`3.0+` 双向传输）](../../../reference/side-service-api/transfer-file.mdx)
- [LocalTransferFile（`5.0+` 单向高带宽传输）](../../../reference/side-service-api/local-transfer-file.mdx)
- [Download File（`network.downloader`）](../../../reference/side-service-api/download-file.mdx)
- [Image Convert（`image.convert`）](../../../reference/side-service-api/image-convert.mdx)
- [Logger](../../../reference/side-service-api/logger.mdx)

---
title: 注册伴生服务
sidebar_label: 注册伴生服务
---

伴生服务需要使用使用 `AppSideService` 构造函数注册实例，绑定生命周期回调函数。

生命周期

```js title="app-side/index.js"
let onStorageChange = null

AppSideService({
  onInit() {
    onStorageChange = ({ key, newValue }) => {
      if (key === 'targetPace') {
        Logger.info('Updated targetPace', newValue)
      }
    }
    settings.settingsStorage.addListener('change', onStorageChange)

    if (typeof sideService !== 'undefined' && sideService.launchReasons.fileTransfer) {
      const inbox = transferFile.getInbox()
      let file = inbox.getNextFile()
      while (file) {
        Logger.info('Queued incoming file', file.fileName)
        file = inbox.getNextFile()
      }
    }
  },
  onRun() {
    Logger.info('Side service running')
  },
  onDestroy() {
    if (onStorageChange) {
      settings.settingsStorage.removeListener('change', onStorageChange)
      onStorageChange = null
    }
  },
})
```

:::tip `API_LEVEL 3.6+` 推荐方案
如需与设备应用或运动扩展通信，推荐使用 `@zeppos/zml/base-side` 的 `AppSideService(BaseSideService({ ... }))`，并始终实现带 `default:` 分支的 `onRequest(req, res)`（每个分支都调用 `res(...)`）。
:::

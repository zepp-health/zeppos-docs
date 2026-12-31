---
title: Register for Side Service
sidebar_label: Register for Side Service
---

The Side Service needs to register an instance using the `AppSideService` constructor and bind its lifecycle callback functions.

lifecycle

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

:::tip Recommended for `API_LEVEL 3.6+`
When communicating with a Device App or Workout Extension, wrap `AppSideService(BaseSideService({ ... }))` from `@zeppos/zml/base-side` and always define `onRequest(req, res)` with a `default:` branch calling `res(...)`.
:::

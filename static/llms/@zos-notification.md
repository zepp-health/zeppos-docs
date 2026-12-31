> **[Context]** Runtime: Device (`@zos/notification`) | App Kind: Mini Program | Min API_LEVEL: 3.0 | Permission: device:os.notification | Anti-Hallucination: Import from `@zos/notification`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/notification

Notification

## cancel

### Import

```js
import { getAllNotifications, cancel } from '@zos/notification'
```

### Typings

- Description: Delete the notification message identified by the specified ID in the notification center
- API_LEVEL: 3.0
- Permission: `device:os.notification`
- Signature: `function cancel(notificationId: number | Array<number>): void`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Delete the notification message identified by the specified ID in the notification center.

> **ℹ️ Info**
>
> permission code: `device:os.notification`

## Type

```ts
function cancel(notificationId: number | Array<number>): void
```

## Example

```js
import { getAllNotifications, cancel } from '@zos/notification'

const ids = getAllNotifications()
if (ids.length > 0) {
  cancel(ids[0])
  console.log('cancelled notification:', ids[0])
}
```

---

## getAllNotifications

### Import

```js
import { getAllNotifications } from '@zos/notification'
```

### Typings

- Description: Get the notification IDs that have been sent by the current app and are still in the notification center
- API_LEVEL: 3.0
- Permission: `device:os.notification`
- Signature: `function getAllNotifications(): Array<number>`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get the notification IDs that have been sent by the current app and are still in the notification center.

> **ℹ️ Info**
>
> permission code: `device:os.notification`

## Type

```ts
function getAllNotifications(): Array<number>
```

## Example

```js
import { getAllNotifications } from '@zos/notification'

const ids = getAllNotifications()
console.log('active notification count:', ids.length, ids)
```

---

## notify

### Import

```js
import { notify } from '@zos/notification'
```

### Typings

- Description: Send notifications to the Watch Notification Center
- API_LEVEL: 3.0
- Permission: `device:os.notification`
- Signature: `function notify(option: notify.Option): notify.Result`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Send notifications to the Watch Notification Center.

> **ℹ️ Info**
>
> permission code: `device:os.notification`

## Type

```ts
function notify(option: Option): Result
```

## Parameters

### Option

| Property | Type                               | Required | DefaultValue       | Description                                                                                                                                                                                                                                                                                                                                                           | API_LEVEL |
| -------- | ---------------------------------- | -------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| title    | `string`                | Y        | -                  | Notice title text                                                                                                                                                                                                                                                                                                                                                     | 3.0       |
| content  | `string`                | Y        | -                  | Text of the notice                                                                                                                                                                                                                                                                                                                                                    | 3.0       |
| actions  | `Array<Action>` | Y        | -                  | Custom button arrays. Pass `[]` when there are no buttons; currently at most the first 3 buttons are processed                                                                                                                                                                                                                                                        | 3.0       |
| vibrate  | `number\|boolean`   | N        | `0`     | Specify the vibration effect when the notification center pops up: 0 - default, 1 - beep, 2 - birdsong, 3 - drumbeat, 4 - gentle, 5 - buzz (only effective for linear motors). Since API 5.2, boolean values are supported; passing `false` disables system vibration for this notification only (for example, when the Mini Program uses a custom vibration pattern) | 3.0       |
| silence  | `boolean`               | N        | `false` | When `true`, stores the notification in the notification center without triggering system alert reminders (for example, to honor an app-level silent notification setting); when omitted or `false`, follows the system reminder policy                                                                                                                               | 5.2       |

### Action

| Property | Type                | Required | DefaultValue | Description                              | API_LEVEL |
| -------- | ------------------- | -------- | ------------ | ---------------------------------------- | --------- |
| text     | `string` | Y        | -            | Button Text                              | 3.0       |
| file     | `string` | Y        | -            | The App Service file to be started       | 3.0       |
| param    | `string` | N        | -            | Parameters passed in during file loading | 3.0       |

### Result

| Type                | Description                                                                                                                            |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `number` | The result of the notification delivery, returns `0` for delivery failure, the rest of the result indicates the ID of the notification |

## Example

```js
import { notify } from '@zos/notification'

const notificationId = notify({
  title: 'Sync Complete',
  content: 'Your latest schedule is ready.',
  actions: [
    {
      text: 'Open',
      file: 'app-service/index',
      param: 'action=open',
    },
  ],
  vibrate: 0,
})
if (notificationId !== 0) {
  console.log('notification sent, id:', notificationId)
} else {
  console.log('notification failed')
}
```

---

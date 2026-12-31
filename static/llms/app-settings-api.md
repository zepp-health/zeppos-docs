> **[Context]** Runtime: Companion Settings App (`setting/index.js`) | App Kind: Mini Program | Min API_LEVEL: 2.0 | Permission: None | Anti-Hallucination: `AppSettingsPage` and all 13 UI components are global functions (NO `import`, NO JSX, NO `() => View(...)` wrapper); access storage ONLY via `props.settingsStorage` (string values only — NO global `settingsStorage`); NO `window`/`document`/`localStorage`/`URL`, NO `@zos/*` or `hmUI`.

# Settings App API Reference

## Framework interface

_Source: `docs/reference/app-settings-api/global.mdx`_

## Runtime Model & Constraints

The Settings App runs in an isolated runtime environment inside the Zepp App, separate from both the watch runtime and Side Service (`app-side`).

- **Entry file**: `setting/index.js` (configured under `module.setting.path` in `app.json`).
- **Global injection (no `import`, no JSX)**: `AppSettingsPage` and all 13 UI components (`View`, `Section`, `Text`, `Link`, `Button`, `Image`, `Select`, `Slider`, `TextInput`, `Toggle`, `Toast`, `TextImageRow`, `Auth`) are injected globals. Do NOT `import` UI components or third-party UI libraries, and do NOT write JSX (``). Only `import { gettext } from 'i18n'` and relative project files (`./...`) are imported.
- **Direct function calls (Hyperscript style)**: Each component function returns a UI node (`RenderFunc` / `RenderNode`) directly. Return `View(...)` or `Section(...)` directly from `build(props)`—never wrap it in a callback (`() => View(...)`).
- **4 containers vs. 9 leaves**: Only `View`, `Section`, `Text`, and `Link` accept the optional 2nd `children` argument (`component(props, childOrArray)`). The remaining 9 (`Button`, `Image`, `Select`, `Slider`, `TextInput`, `Toggle`, `Toast`, `TextImageRow`, `Auth`) accept `(props)` only.
- **Reactive updates & storage**: There is no global `settingsStorage` variable and no `onInit` / `onReady` / `onShow` / `onHide` / `onDestroy` lifecycle. Mutating `this.state` alone does not re-render the UI; writing, removing, or clearing string values via `props.settingsStorage` re-runs `build(props)` automatically.
- **CSS styling quick rule**: `View`, `Section`, `Text`, `Button`, and `Image` accept standard camelCase inline `style`; `Select` uses composite `style` (`title`, `label`, `select`, `option` sub-keys); `TextInput` uses `labelStyle` and `subStyle`; wrap `Toggle`, `Slider`, `Link`, `Auth`, and `TextImageRow` in `View({ style })` for outer card layout.
- **Global APIs**: `fetch`, `Promise`, `Map`, `Set`, `JSON`, `Date`, `Math`, `console`, `setTimeout`, and `setInterval` are available. `window`, `document`, `localStorage`, `sessionStorage`, `URL`, `URLSearchParams`, `@zos/*`, and `hm*` globals are unavailable.

## Basic functions

### console.log()

Console prints a log with any number of parameters.

```js
console.log('Hello Zepp OS')
```

### AppSettingsPage()

Register the reactive Settings UI rendered inside the Zepp App. Any write to `props.settingsStorage` automatically re-runs `build(props)`.

```js
function parseJson(raw, fallback) {
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

AppSettingsPage({
  build(props) {
    const config = parseJson(props.settingsStorage.getItem('zoneConfig'), {
      enabled: true,
      targetHr: '150',
    })

    const update = (patch) => {
      const next = { ...config, ...patch }
      console.log('Saving zoneConfig', next)
      props.settingsStorage.setItem('zoneConfig', JSON.stringify(next))
    }

    return Section({ title: 'Zone Alerts' }, [
      Toggle({
        label: 'Enable Vibration Alert',
        value: Boolean(config.enabled),
        onChange: (enabled) => update({ enabled }),
      }),
      // Keep Select on its own settingsKey as the single source of truth.
      Select({
        title: 'Metric Preset',
        settingsKey: 'zoneMetricMode',
        options: [
          { name: 'Heart Rate Zone', value: 'hr' },
          { name: 'Pace Zone', value: 'pace' },
        ],
      }),
      TextInput({
        label: 'Target HR (bpm)',
        value: String(config.targetHr),
        placeholder: '150',
        onChange: (targetHr) => update({ targetHr }),
      }),
    ])
  },
})
```

---

## Settings Storage API

_Source: `docs/reference/app-settings-api/settings-storage.mdx`_

In the Settings App (`setting/index.js`), access persistent storage through **`props.settingsStorage`** passed into `AppSettingsPage({ build(props) { ... } })`. There is no global `settingsStorage` variable in the Settings App runtime.

All stored values are **strings** (`string`). Serialize objects, arrays, numbers, and booleans with `JSON.stringify()` or `String()`, and guard `JSON.parse()` with `try / catch`.

## Methods & Properties

| Member | Type | Description |
| :--- | :--- | :--- |
| `setItem(key, value)` | `(key: string, value: string) => void` | Store or overwrite a string value for `key` and trigger a re-render |
| `getItem(key)` | `(key: string) => string \| null` | Return the stored string for `key`, or `null` when missing |
| `removeItem(key)` | `(key: string) => void` | Delete the entry for `key` and trigger a re-render |
| `clear()` | `() => void` | Delete all stored entries and trigger a re-render |
| `toObject()` | `() => Record<string, string>` | Return a plain object copy of all stored key-value pairs |
| `length` | `number` | Number of stored entries |

> **Reactive Behavior & Side Service Sync**
>
> `props.settingsStorage` in the Settings App does **not** expose `addListener`. Every `setItem`, `removeItem`, or `clear` call automatically re-runs `build(props)` and notifies the companion Side Service (`app-side`), where you subscribe via `settings.settingsStorage.addListener('change', ...)`. See [Side Service Settings Storage API](https://docs.zepp.com/docs/reference/side-service-api/settings-storage/).

## Example

```js
function parseJson(raw, fallback) {
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

AppSettingsPage({
  build(props) {
    const store = props.settingsStorage
    const config = parseJson(store.getItem('userPrefs'), {
      unit: 'metric',
      autoSync: true,
    })
    const keyCount = Object.keys(store.toObject()).length

    const savePrefs = (patch) => {
      store.setItem('userPrefs', JSON.stringify({ ...config, ...patch }))
    }

    return Section(
      {
        title: 'Preferences',
        description: `Stored keys: ${keyCount}`,
      },
      [
        Toggle({
          label: 'Auto Sync',
          value: Boolean(config.autoSync),
          onChange: (autoSync) => savePrefs({ autoSync }),
        }),
        Button({
          label: config.unit === 'metric' ? 'Switch to Imperial' : 'Switch to Metric',
          onClick: () => {
            savePrefs({ unit: config.unit === 'metric' ? 'imperial' : 'metric' })
          },
        }),
        Button({
          label: 'Reset Preferences',
          onClick: () => {
            store.removeItem('userPrefs')
          },
        }),
      ],
    )
  },
})
```

---

## Auth OAUTH

_Source: `docs/reference/app-settings-api/ui/auth.mdx`_

The `Auth` component renders an OAuth 2.0 sign-in trigger inside an `AppSettingsPage` (`setting/index.js`). Zepp App handles the browser authorization redirect through the official redirect bridge:

```text
https://zepp-os.zepp.com/app-settings/redirect.html
```

Register this exact URL as the **Callback / Redirect URI** in your OAuth 2.0 provider's application settings.

## Type

```ts
(props: Props) => RenderFunc
```

## Props: object

| Name | Description | Required | Type | Default |
| :--- | :--- | :---: | :--- | :--- |
| `title` | The heading displayed above the OAuth component | NO | `string` | - |
| `label` | The button or row label text of the OAuth component | NO | `string` | - |
| `description` | Helper text displayed under the title | NO | `string` | - |
| `status` | Status text displayed in the component row (for example, `'Not connected'` or `'Connected'`) | NO | `string` | - |
| `authorizeUrl` | Provider authorization endpoint URL opened in the webview | NO | `string` | - |
| `requestTokenUrl` | Provider token exchange endpoint URL called by the built-in `fetch()` when `onReturn` is omitted | NO | `string` | - |
| `requestTokenHeader` | Optional authorization header mode for the token request; pass `'basic'` to send HTTP Basic authentication (`clientId:clientSecret`) | NO | `'basic'` | - |
| `clientId` | OAuth 2.0 client ID issued by the provider | NO | `string` | - |
| `clientSecret` | OAuth 2.0 client secret corresponding to `clientId` (omit for public PKCE clients and avoid embedding sensitive secrets in distributed packages) | NO | `string` | - |
| `scope` | Space-separated OAuth scopes requested from the provider | NO | `string` | - |
| `state` | Optional opaque CSRF `state` parameter appended to the authorization URL | NO | `string` | - |
| `pkce` | Enables PKCE protection for the authorization code flow. The runtime uses `code_challenge_method: 'plain'` (verify that your provider accepts `plain`; otherwise handle `S256` exchange via `onReturn` and `app-side` or your backend). | NO | `boolean` | - |
| `oAuthParams` | Extra key-value query parameters appended to `authorizeUrl` (for example, `{ access_type: 'offline' }`) | NO | `Record<string, any>` | - |
| `settingsKey` | Optional `settingsStorage` key bound to the component state | NO | `string` | - |
| `onAccessToken` | Callback receiving the parsed JSON body returned by `requestTokenUrl` (such as `access_token`, `refresh_token`, and `expires_in`). **Always validate `data && typeof data.access_token === 'string'`** — the runtime parses JSON without checking `response.ok` and has **no** `onError` prop. | NO | `(data: Record<string, any>) => void` | - |
| `onReturn` | Callback receiving the parsed redirect query object (`{ code, state, ... }`, or raw query string on older clients). When provided, the runtime **returns early before its internal token `fetch()`** — use this for CORS-blocked providers, `S256` PKCE, or `app-side` / backend code exchange. | NO | `(oauthParams: Record<string, string> \| string) => void` | - |

## Runtime Caveats

> **No `onError` prop & no `response.ok` check**
>
> - `Auth` does **not** expose an `onError` prop.
> - When `onReturn` is omitted, the runtime calls `fetch(requestTokenUrl)` and passes `response.json()` straight to `onAccessToken` **without checking `response.ok`**. HTTP `4xx`/`5xx` JSON error bodies can still invoke `onAccessToken`, so always check `data && typeof data.access_token === 'string' && data.access_token.trim() !== ''` before saving tokens.

> **`onReturn` vs `onAccessToken`**
>
> - Passing `onReturn` short-circuits the built-in token exchange and returns early before calling `requestTokenUrl`.
> - Omit `onReturn` if you want `Auth` to exchange the code and call `onAccessToken` automatically. Provide `onReturn` instead when your provider blocks browser CORS requests, requires `code_challenge_method: 'S256'`, or needs custom token exchange inside `app-side` or your backend server.

> **PKCE uses `code_challenge_method: 'plain'`**
>
> Setting `pkce: true` sends `code_challenge_method: 'plain'`. Providers that mandate `S256` will reject the authorization request unless you manage PKCE and code exchange through `onReturn` + `app-side` (or a backend proxy).

## Example

### Direct token exchange (`onAccessToken`)

```js
AppSettingsPage({
  build(props) {
    const store = props.settingsStorage
    const isConnected = Boolean(store.getItem('auth_access_token'))

    return Section(
      {
        title: 'Account Connection',
        description: 'Redirect URI: https://zepp-os.zepp.com/app-settings/redirect.html',
      },
      [
        Auth({
          title: 'Connect Account',
          label: isConnected ? 'Reconnect OAuth 2.0' : 'Sign in with OAuth 2.0',
          description: 'PKCE uses plain challenge mode; validate access_token before saving.',
          status: store.getItem('auth_status_message') || (isConnected ? 'Connected' : 'Not connected'),
          authorizeUrl: 'https://example.com/oauth/authorize',
          requestTokenUrl: 'https://api.example.com/oauth/token',
          clientId: 'YOUR_OAUTH_CLIENT_ID',
          scope: 'profile:read',
          pkce: true,
          oAuthParams: { access_type: 'offline' },
          onAccessToken: (data) => {
            if (!data || typeof data.access_token !== 'string' || !data.access_token.trim()) {
              store.setItem('auth_status_message', 'OAuth response missing valid access_token')
              return
            }
            if (typeof data.refresh_token === 'string' && data.refresh_token.trim()) {
              store.setItem('auth_refresh_token', data.refresh_token.trim())
            }
            store.setItem('auth_status_message', 'Connected via OAuth 2.0')
            store.setItem('auth_access_token', data.access_token.trim())
          },
        }),
      ],
    )
  },
})
```

### Code handoff for CORS-blocked providers or `app-side` exchange (`onReturn`)

```js
function decodeQueryComponent(value) {
  try {
    return decodeURIComponent(value.replace(/\+/g, ' '))
  } catch {
    return value
  }
}

function extractAuthCode(oauthParams) {
  if (oauthParams && typeof oauthParams === 'object' && typeof oauthParams.code === 'string') {
    return oauthParams.code.trim()
  }
  if (typeof oauthParams !== 'string') {
    return ''
  }
  const trimmed = oauthParams.trim()
  if (!trimmed) {
    return ''
  }
  const hasQueryDelimiters =
    trimmed.startsWith('?') || trimmed.startsWith('#') || trimmed.includes('=') || trimmed.includes('&')
  if (hasQueryDelimiters) {
    const qIdx = trimmed.indexOf('?')
    const queryWithHash = qIdx >= 0 ? trimmed.slice(qIdx + 1) : trimmed.replace(/^[?#]+/, '')
    const hIdx = queryWithHash.indexOf('#')
    const query = qIdx >= 0 && hIdx >= 0 ? queryWithHash.slice(0, hIdx) : queryWithHash
    const pairs = query.split('&')
    for (let i = 0; i < pairs.length; i++) {
      const part = pairs[i]
      if (!part) continue
      const eqIdx = part.indexOf('=')
      if (eqIdx < 0) continue
      const key = decodeQueryComponent(part.slice(0, eqIdx)).trim()
      if (key === 'code') {
        return decodeQueryComponent(part.slice(eqIdx + 1)).trim()
      }
    }
    return ''
  }
  return trimmed
}

Auth({
  title: 'Connect Account',
  label: 'Sign in with OAuth 2.0',
  authorizeUrl: 'https://example.com/oauth/authorize',
  clientId: 'YOUR_OAUTH_CLIENT_ID',
  scope: 'profile:read',
  state: 'opaque-csrf-token',
  oAuthParams: { access_type: 'offline' },
  // Omit onAccessToken when using onReturn — runtime exits before internal token fetch().
  onReturn: (oauthParams) => {
    const code = extractAuthCode(oauthParams)
    if (!code) {
      props.settingsStorage.setItem('auth_status_message', 'Missing authorization code')
      return
    }
    props.settingsStorage.setItem('auth_pending_code', code)
  },
})
```

## Security Best Practices

- **Keep tokens on the phone**: store `access_token` and `refresh_token` in phone `settingsStorage` only. Send slimmed display payloads to the watch — never transmit raw tokens over BLE.
- **Avoid embedding long-lived secrets**: for public clients or providers supporting server-side exchange, hand off the authorization `code` via `onReturn` to your backend instead of shipping `clientSecret` inside the Settings App bundle.
- **Validate `res.ok` and `res.body` in `app-side`**: when exchanging or refreshing tokens with `fetch()`, follow the safe response handling pattern documented in [Fetch API](https://docs.zepp.com/docs/reference/side-service-api/fetch/).

---

## Button

_Source: `docs/reference/app-settings-api/ui/button.mdx`_

## Type

```ts
(props: Props) => RenderFunc
```

## Props: object

| Name    | Description                                                    | Required | Type         | Default   |
| ------- | -------------------------------------------------------------- | -------- | ------------ | --------- |
| color   | Set component color, support `default`, `primary`, `secondary` | NO       | `string`     | `default` |
| style   | Style properties supporting camelCase CSS attributes           | NO       | `object`     | -         |
| label   | Content displayed on the button                                | NO       | `string`     | -         |
| onClick | Callback triggered when the button is tapped                   | NO       | `() => void` | -         |

> **ℹ️ Info**
>
> Properties passed in `style` override the default button appearance.

## Example

```js
AppSettingsPage({
  build(props) {
    const store = props.settingsStorage
    const count = Number(store.getItem('syncCount') || '0')

    return Section({ title: 'Sync Actions' }, [
      Text({ paragraph: true, style: { marginBottom: '10px' } }, `Triggered: ${count}`),
      View(
        {
          style: {
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '10px',
          },
        },
        [
          Button({
            label: 'Trigger Sync',
            color: 'primary',
            style: {
              borderRadius: '20px',
              backgroundColor: '#1976d2',
              color: '#fff',
              fontSize: '13px',
              padding: '6px 16px',
            },
            onClick: () => {
              store.setItem('syncCount', String(count + 1))
            },
          }),
          Button({
            label: 'Reset',
            style: {
              borderRadius: '20px',
              backgroundColor: '#f3f4f6',
              color: '#374151',
              fontSize: '13px',
              padding: '6px 16px',
            },
            onClick: () => {
              store.setItem('syncCount', '0')
            },
          }),
        ],
      ),
    ])
  },
})
```

---

## Image

_Source: `docs/reference/app-settings-api/ui/image.mdx`_

## Type

```ts
(props: Props) => RenderFunc
```

## Props: object

| Name   | Description                                         | Required | Type                 | Default |
| ------ | --------------------------------------------------- | -------- | -------------------- | ------- |
| style  | Style property supporting camelCase CSS attributes  | NO       | `object`             | -       |
| src    | Image URL or base64 data URI string                 | YES      | `string`             | -       |
| alt    | Alternative text when the image cannot be displayed | NO       | `string`             | -       |
| width  | The width of the component                          | NO       | `string` or `number` | -       |
| height | The height of the component                         | NO       | `string` or `number` | -       |

## Example

```js
AppSettingsPage({
  build() {
    return View(
      {
        style: {
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '12px 14px',
        },
      },
      [
        Image({
          src: 'https://docs.zepp.com/img/logo.png',
          alt: 'App Icon',
          width: 48,
          height: 48,
          style: {
            borderRadius: '50%',
            objectFit: 'cover',
            display: 'block',
            marginRight: '12px',
          },
        }),
        View({ style: { flex: 1 } }, [
          Text({ bold: true, paragraph: true, style: { fontSize: '15px' } }, 'Zepp OS Companion'),
          Text({ style: { fontSize: '12px', color: '#6b7280' } }, 'Supports HTTPS URLs and base64 data URIs.'),
        ]),
      ],
    )
  },
})
```

---

## Link

_Source: `docs/reference/app-settings-api/ui/link.mdx`_

## Type

```ts
(props: Props, renderFuncArr?: RenderChild | Array<RenderChild>) => RenderFunc
```

## Props: object

| Name   | Description | Required | Type     | Default |
| ------ | ----------- | -------- | -------- | ------- |
| source | link        | NO       | `string` | -       |

> **ℹ️ Info**
>
> `Link` does not accept a `style` prop. Wrap it in `View({ style })` for outer layout, and pass a styled `Text` child to customize link text appearance.

## Example

```js
AppSettingsPage({
  build() {
    return View(
      {
        style: {
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '12px 14px',
        },
      },
      [
        Text({ paragraph: true, style: { fontSize: '14px', marginBottom: '6px' } }, 'Reference'),
        Link(
          { source: 'https://docs.zepp.com/' },
          Text(
            {
              style: {
                color: '#1976d2',
                fontSize: '14px',
                textDecoration: 'underline',
              },
            },
            'Open Zepp OS Developer Documentation',
          ),
        ),
      ],
    )
  },
})
```

---

## Section

_Source: `docs/reference/app-settings-api/ui/section.mdx`_

## Type

```ts
(props: Props, renderFuncArr?: RenderChild | Array<RenderChild>) => RenderFunc
```

## Props: object

| Name        | Description                                            | Required | Type     | Default |
| ----------- | ------------------------------------------------------ | -------- | -------- | ------- |
| style       | Style property supporting camelCase CSS attributes     | NO       | `object` | -       |
| title       | Title of the `Section`                                 | NO       | `string` | -       |
| description | Description displayed below the `Section` body         | NO       | `string` | -       |

> **ℹ️ Info**
>
> `Section`'s `style` applies to the outer section container `<div>` and does not directly target the inner `title` or `description` elements.

## Example

```js
AppSettingsPage({
  build(props) {
    const offlineDemo = props.settingsStorage.getItem('offlineDemo') === 'true'
    return Section(
      {
        title: 'Network Options',
        description: 'Toggle deterministic offline data when testing without an API server.',
        style: {
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '12px 16px',
          marginBottom: '12px',
        },
      },
      [
        Toggle({
          label: 'Offline Demo Mode',
          value: offlineDemo,
          onChange: (next) => {
            props.settingsStorage.setItem('offlineDemo', String(next))
          },
        }),
      ],
    )
  },
})
```

---

## Select

_Source: `docs/reference/app-settings-api/ui/select.mdx`_

## Type

```ts
(props: Props) => RenderFunc
```

### Props: object

| Name        | Description                                                                                                                                             | Required | Type                        | Default |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------- | ------- |
| label       | Select label                                                                                                                                            | NO       | `string`                    | -       |
| options     | Select options                                                                                                                                          | NO       | `Array`       | -       |
| multiple    | Enable multiple selection                                                                                                                               | NO       | `boolean`                   | `false` |
| value       | Selected value (effective only when managed through `settingsKey` at runtime)                                                                           | NO       | `string` or `Array<string>` | -       |
| onChange    | `(value: string \| Array<string>) => void`                                                                                                              | NO       | `function`                  | -       |
| title       | Title displayed above the select                                                                                                                        | NO       | `string`                    | -       |
| settingsKey | The key used to restore and persist the selected value in Settings Storage                                                                              | NO       | `string`                    | -       |
| style       | Composite camelCase CSS style object: top-level keys apply to the outer container, while nested `title`, `label`, `select`, and `option` style sub-nodes | NO       | `object`                    | -       |

### SelectOption: object

| Name  | Description  | Required | Type     | Default |
| ----- | ------------ | -------- | -------- | ------- |
| name  | Option name  | NO       | `string` | -       |
| value | Option value | NO       | `string` | -       |

> **ℹ️ Info**
>
> Bind `settingsKey` so `Select` restores and persists the selected option across page re-opens. Passing `value` without `settingsKey` does not initialize the selected option in the runtime.

## Example

```js
AppSettingsPage({
  build(props) {
    return Section({ title: 'Workout Metric' }, [
      Select({
        title: 'Primary Metric',
        label: 'Display Mode',
        settingsKey: 'metricMode',
        options: [
          { name: 'Heart Rate', value: 'hr' },
          { name: 'Pace', value: 'pace' },
          { name: 'Power', value: 'power' },
        ],
        style: {
          width: '100%',
          maxWidth: '100%',
          title: { fontSize: '15px', fontWeight: 'bold', color: '#111827' },
          label: { fontSize: '12px', color: '#6b7280', marginTop: '4px' },
          select: { marginTop: '6px', backgroundColor: '#f9fafb' },
          option: { fontSize: '14px' },
        },
        onChange: (next) => {
          console.log('Selected metric mode:', next)
        },
      }),
    ])
  },
})
```

---

## Slider

_Source: `docs/reference/app-settings-api/ui/slider.mdx`_

## Type

```ts
(props: Props) => RenderFunc
```

## Props: object

| Name        | Description                                            | Required | Type                      | Default |
| ----------- | ------------------------------------------------------ | -------- | ------------------------- | ------- |
| label       | Slider label text                                      | NO       | `string`                  | -       |
| max         | Maximum value                                          | NO       | `number`                  | `100`   |
| min         | Minimum value                                          | NO       | `number`                  | `0`     |
| step        | Step increment                                         | NO       | `number`                  | `1`     |
| value       | Current value                                          | NO       | `number`                  | -       |
| onChange    | `(value: number) => void`                              | NO       | `function`                | -       |
| settingsKey | The key for storing values in the Settings Storage API | NO       | `string`                  | -       |

> **ℹ️ Info**
>
> `Slider` does not accept a `style` prop. Wrap it in `View({ style })` to control card borders, padding, or background.

## Example

```js
AppSettingsPage({
  build(props) {
    const targetHr = Number(props.settingsStorage.getItem('targetHr') || '150')
    return View(
      {
        style: {
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '12px 16px',
        },
      },
      [
        Slider({
          label: `Target HR: ${targetHr} bpm`,
          min: 100,
          max: 200,
          step: 5,
          value: targetHr,
          onChange: (val) => {
            props.settingsStorage.setItem('targetHr', String(val))
          },
        }),
      ],
    )
  },
})
```

---

## Text

_Source: `docs/reference/app-settings-api/ui/text.mdx`_

## Type

```ts
(props: Props, renderFuncArr?: RenderChild | Array<RenderChild>) => RenderFunc
```

## Props: object

| Name      | Description                                             | Required | Type      | Default |
| --------- | ------------------------------------------------------- | -------- | --------- | ------- |
| style     | Style property supporting camelCase CSS properties      | NO       | `object`  | -       |
| align     | Horizontal alignment, support `left`, `center`, `right` | NO       | `string`  | `left`  |
| bold      | bold                                                    | NO       | `boolean` | `false` |
| italic    | italic                                                  | NO       | `boolean` | `false` |
| paragraph | Render as `<p>` instead of inline `<span>`              | NO       | `boolean` | `false` |

> **ℹ️ Info**
>
> `align` takes visual effect on block-level elements—set `paragraph: true` or `style: { display: 'block' }` when centering or right-aligning text.

## Example

```js
AppSettingsPage({
  build() {
    return View(
      {
        style: {
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '14px',
        },
      },
      [
        Text(
          {
            align: 'center',
            bold: true,
            paragraph: true,
            style: { fontSize: '18px', color: '#111827', marginBottom: '8px' },
          },
          'Sync Summary',
        ),
        Text(
          {
            paragraph: true,
            style: { fontSize: '13px', lineHeight: '20px', color: '#4b5563' },
          },
          [
            'Updates run automatically in ',
            Text({ bold: true, style: { color: '#1976d2' } }, 'Side Service'),
            ' when preferences change.',
          ],
        ),
        Text(
          {
            italic: true,
            style: { display: 'block', marginTop: '8px', fontSize: '12px', color: '#9ca3af' },
          },
          'All timestamps use your phone time zone.',
        ),
      ],
    )
  },
})
```

---

## TextImageRow

_Source: `docs/reference/app-settings-api/ui/textimagerow.mdx`_

## Type

```ts
(props: Props) => RenderFunc
```

## Props: object

| Name      | Description                             | Required | Type      | Default |
| --------- | --------------------------------------- | -------- | --------- | ------- |
| label     | Primary text for `TextImageRow`         | NO       | `string`  | -       |
| sublabel  | Gray text below label                   | NO       | `string`  | -       |
| icon      | Image URL source of the icon            | NO       | `string`  | -       |
| iconColor | Solid background color for the icon box | NO       | `string`  | -       |
| rounded   | If `true`, the icon is circular         | NO       | `boolean` | -       |
| iconRight | If `true`, the icon sits on the right   | NO       | `boolean` | -       |

> **ℹ️ Info**
>
> `TextImageRow` does not declare a `style` prop. Wrap it in `View({ style })` to apply outer borders, spacing, or card backgrounds.

## Example

```js
AppSettingsPage({
  build() {
    return View({ style: { padding: '12px 16px' } }, [
      View(
        {
          style: {
            backgroundColor: '#fff',
            borderRadius: '10px',
            padding: '10px 12px',
            marginBottom: '10px',
          },
        },
        [
          TextImageRow({
            label: 'Account Connected',
            sublabel: 'Sync enabled every 30 minutes',
            icon: 'https://docs.zepp.com/img/logo.png',
            rounded: true,
          }),
        ],
      ),
      View(
        {
          style: {
            backgroundColor: '#fff',
            borderRadius: '10px',
            padding: '10px 12px',
          },
        },
        [
          TextImageRow({
            label: 'Theme Accent',
            sublabel: 'Displayed on the watch widget',
            iconColor: '#D85E33',
            rounded: true,
            iconRight: true,
          }),
        ],
      ),
    ])
  },
})
```

---

## TextInput

_Source: `docs/reference/app-settings-api/ui/textinput.mdx`_

## Type

```ts
(props: Props) => RenderFunc
```

## Props: object

| Name        | Description                                                         | Required | Type                      | Default  |
| ----------- | ------------------------------------------------------------------- | -------- | ------------------------- | -------- |
| label       | Text label                                                          | NO       | `string`                  | -        |
| disabled    | Whether to disable the input box                                    | NO       | `boolean`                 | `false`  |
| multiline   | Whether multi-line input is enabled                                 | NO       | `boolean`                 | `false`  |
| placeholder | Placeholder text for the input box                                  | NO       | `string`                  | -        |
| rows        | Number of rows when `multiline` is `true`                           | NO       | `number \| string`        | `1`      |
| type        | Input type (for example, `'text'`, `'number'`, `'password'`)        | NO       | `string`                  | `'text'` |
| bold        | Render label and value text in bold                                 | NO       | `boolean`                 | `false`  |
| value       | Current value of the text input                                     | NO       | `string`                  | -        |
| onChange    | Input confirmation callback                                         | NO       | `(value: string) => void` | -        |
| settingsKey | The key to store the value in the Settings Storage API              | NO       | `string`                  | -        |
| labelStyle  | Style object for the label text (camelCase CSS properties)          | NO       | `object`                  | -        |
| subStyle    | Style object for the current value text (camelCase CSS properties)  | NO       | `object`                  | -        |

> **ℹ️ Info**
>
> Tapping `TextInput` opens an edit dialog with CANCEL and OK actions. `labelStyle` and `subStyle` style the trigger row's title and current value text; they do not accept a top-level `style` prop or style the dialog itself. Wrap `TextInput` in `View({ style })` for card borders, spacing, or background.

## Example

```js
AppSettingsPage({
  build(props) {
    const store = props.settingsStorage
    const endpoint = store.getItem('apiEndpoint') || 'https://api.example.com/v1/items'
    const notes = store.getItem('syncNotes') || ''

    return View(
      {
        style: {
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '12px 14px',
        },
      },
      [
        TextInput({
          label: 'Endpoint URL',
          placeholder: 'https://api.example.com/v1/items',
          type: 'text',
          value: endpoint,
          labelStyle: { fontSize: '14px', fontWeight: 'bold', color: '#111827' },
          subStyle: { fontSize: '13px', color: '#1976d2', marginTop: '4px' },
          onChange: (val) => {
            store.setItem('apiEndpoint', val.trim())
          },
        }),
        View({ style: { marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #f0f0f0' } }, [
          TextInput({
            label: 'Sync Notes',
            placeholder: 'Optional description',
            multiline: true,
            rows: 3,
            value: notes,
            labelStyle: { fontSize: '14px', color: '#374151' },
            subStyle: { fontSize: '12px', color: '#6b7280', marginTop: '4px' },
            onChange: (val) => {
              store.setItem('syncNotes', val)
            },
          }),
        ]),
      ],
    )
  },
})
```

---

## Toast

_Source: `docs/reference/app-settings-api/ui/toast.mdx`_

## Type

```ts
(props: Props) => RenderFunc
```

## Props: object

| Name       | Description                                                 | Required | Type       | Default  |
| ---------- | ----------------------------------------------------------- | -------- | ---------- | -------- |
| duration   | Duration of the popup prompt (ms)                           | NO       | `number`   | `2000`   |
| horizontal | Horizontal position (`'left'`, `'center'`, `'right'`)       | NO       | `string`   | `center` |
| message    | The message to display                                      | NO       | `string`   | -        |
| vertical   | Vertical position (`'top'`, `'bottom'`)                     | NO       | `string`   | `top`    |
| visible    | If `true`, the Toast is visible                             | NO       | `boolean`  | -        |
| onClose    | Triggers a callback when the component requests to be closed | NO       | `function` | -        |

> **ℹ️ Info**
>
> `Toast` does not accept a `style` prop. Control placement with `vertical` (`'top'` \| `'bottom'`) and `horizontal` (`'left'` \| `'center'` \| `'right'`).

## Example

```js
AppSettingsPage({
  build(props) {
    const showSaved = props.settingsStorage.getItem('toastVisible') === 'true'
    return Section({ title: 'Feedback' }, [
      Button({
        label: 'Save Settings',
        onClick: () => {
          props.settingsStorage.setItem('toastVisible', 'true')
        },
      }),
      Toast({
        message: 'Saved',
        visible: showSaved,
        duration: 2000,
        vertical: 'top',
        horizontal: 'center',
        onClose: () => {
          props.settingsStorage.setItem('toastVisible', 'false')
        },
      }),
    ])
  },
})
```

---

## Toggle

_Source: `docs/reference/app-settings-api/ui/toggle.mdx`_

## Type

```ts
(props: Props) => RenderFunc
```

## Props: object

| Name        | Description                 | Required | Type                       | Default |
| ----------- | --------------------------- | -------- | -------------------------- | ------- |
| label       | Label                       | NO       | `string`                   | -       |
| settingsKey | The key in Settings Storage | NO       | `string`                   | -       |
| value       | Current boolean state       | NO       | `boolean`                  | `false` |
| onChange    | Change event callback       | NO       | `(value: boolean) => void` | -       |

> **ℹ️ Info**
>
> `Toggle` does not accept a `style` prop. Wrap it in `View({ style })` to control card borders, padding, or background.

## Example

```js
AppSettingsPage({
  build(props) {
    const enabled = props.settingsStorage.getItem('alertsEnabled') === 'true'
    return View(
      {
        style: {
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '10px 14px',
        },
      },
      [
        Toggle({
          label: 'Vibration Alert',
          value: enabled,
          onChange: (next) => {
            props.settingsStorage.setItem('alertsEnabled', String(next))
          },
        }),
      ],
    )
  },
})
```

---

## View

_Source: `docs/reference/app-settings-api/ui/view.mdx`_

The `View` container is analogous to `<div>` in the Web standard. Use it to nest `View` inside `View`, build Flexbox layouts, and wrap components that do not accept a `style` prop.

## Type

```ts
(props: Props, renderFuncArr?: RenderChild | Array<RenderChild>) => RenderFunc
```

## Props: object

| Name    | Description                                         | Required | Type         | Default |
| ------- | --------------------------------------------------- | -------- | ------------ | ------- |
| style   | Style property supporting camelCase CSS attributes  | NO       | `object`     | -       |
| onClick | Callback triggered when the `View` is tapped        | NO       | `() => void` | -       |

## Example

```js
AppSettingsPage({
  build(props) {
    const store = props.settingsStorage
    const expanded = store.getItem('cardExpanded') === 'true'

    return View({ style: { padding: '12px 16px' } }, [
      View(
        {
          style: {
            backgroundColor: '#fff',
            borderRadius: '10px',
            border: '1px solid #e5e7eb',
            padding: '12px 14px',
          },
        },
        [
          View(
            {
              style: {
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              },
            },
            [
              View({ style: { flex: 1, marginRight: '12px' } }, [
                Text({ bold: true, paragraph: true, style: { fontSize: '15px', color: '#111827' } }, 'Sync Status'),
                Text({ style: { fontSize: '12px', color: '#6b7280' } }, expanded ? 'Showing details' : 'Compact view'),
              ]),
              View(
                {
                  style: {
                    padding: '6px 12px',
                    borderRadius: '16px',
                    backgroundColor: '#1976d2',
                    color: '#fff',
                    fontSize: '12px',
                  },
                  onClick: () => {
                    store.setItem('cardExpanded', String(!expanded))
                  },
                },
                expanded ? 'Collapse' : 'Expand',
              ),
            ],
          ),
          expanded &&
            View(
              {
                style: {
                  marginTop: '10px',
                  paddingTop: '10px',
                  borderTop: '1px solid #f0f0f0',
                },
              },
              [Text({ paragraph: true, style: { fontSize: '13px', color: '#4b5563' } }, 'Last sync completed on the phone side.')],
            ),
        ],
      ),
    ])
  },
})
```

---

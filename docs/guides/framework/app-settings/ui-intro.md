---
title: Introduction to the use of UI components
sidebar_label: Introduction to the use of UI components
keywords:
  - AppSettingsPage
  - settingsStorage
  - RenderFunc
  - Settings UI components
  - View Section Toggle Select
  - inline CSS style
---

The return value of the `build` lifecycle is of type `RenderFunc`, as introduced in [Register Settings App](./register.md).

Settings App UI components are **runtime-injected global functions** (do not `import` them and do not write JSX or call a separate `render()` API). Each call returns a `RenderFunc` **UI node** directly (Hyperscript style)—return `View(...)` or `Section(...)` directly from `build(props)`, never a wrapper callback like `() => View(...)`. Writing to `props.settingsStorage` re-executes `build(props)` automatically to update the UI.

```ts
(props: Props, renderFuncArr?: RenderChild | Array<RenderChild>) => RenderFunc
```

Where `RenderChild` accepts a `RenderFunc` node, a primitive value (`string`, `number`, `boolean`), `null`, or `undefined`. See [UI Components](../../../reference/app-settings-api/ui/auth.mdx) for individual component references.

## Container vs. Leaf Components

Only **4 container components** accept the optional second `children` argument (`renderFuncArr`):

| Category | Components | Calling Pattern |
| :--- | :--- | :--- |
| **Containers** (4) | `View`, `Section`, `Text`, `Link` | `Component(props, child)` or `Component(props, [child1, child2, ...])` |
| **Leaves** (9) | `Button`, `Image`, `Select`, `Slider`, `TextInput`, `Toggle`, `Toast`, `TextImageRow`, `Auth` | `Component(props)` |

Inside a container's `children` array, you can pass:

- A single child node or an array of child nodes
- Conditional expressions such as `showDetail && View({ ... }, [...])` (`false`, `null`, and `undefined` are skipped)
- Dynamic lists produced by `items.map(...)` or array spread (`[header, ...rows]`)

## Nesting `View` Containers and Helper Render Functions

`View` renders as a standard `<div>`. To build multi-level layouts (analogous to nested `<div>` elements), nest `View` calls inside `View` calls and extract repeated rows into helper functions that return a `View` node.

```js
function parseList(raw) {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function renderRow(item, onDelete) {
  return View(
    {
      style: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 0',
        borderBottom: '1px solid #eaeaea',
      },
    },
    [
      View({ style: { flex: 1, marginRight: '12px' } }, [
        Text({ bold: true, paragraph: true, style: { fontSize: '15px', color: '#222' } }, item.title),
        Text({ style: { fontSize: '12px', color: '#666' } }, item.desc),
      ]),
      Button({
        label: 'Delete',
        style: {
          fontSize: '12px',
          borderRadius: '20px',
          backgroundColor: '#D85E33',
          color: '#fff',
        },
        onClick: onDelete,
      }),
    ],
  )
}

AppSettingsPage({
  build(props) {
    const store = props.settingsStorage
    const items = parseList(store.getItem('items'))

    const saveItems = (next) => {
      store.setItem('items', JSON.stringify(next))
    }

    return View({ style: { padding: '12px 16px' } }, [
      View(
        {
          style: {
            backgroundColor: '#fff',
            borderRadius: '10px',
            padding: '12px',
            marginBottom: '12px',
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
                marginBottom: '8px',
              },
            },
            [
              Text({ bold: true, style: { fontSize: '16px' } }, 'Reminders'),
              Button({
                label: 'Add Item',
                color: 'primary',
                style: { fontSize: '12px', borderRadius: '20px' },
                onClick: () => {
                  const index = items.length + 1
                  saveItems([...items, { id: String(Date.now()), title: `Item ${index}`, desc: 'Pending sync' }])
                },
              }),
            ],
          ),
          ...(items.length > 0
            ? items.map((item, idx) =>
                renderRow(item, () => {
                  saveItems(items.filter((_, i) => i !== idx))
                }),
              )
            : [Text({ style: { fontSize: '13px', color: '#999' } }, 'No items yet')]),
        ],
      ),
    ])
  },
})
```

## Common UI & State Composition Patterns

Production Settings pages frequently combine `View` wrappers with `AppSettingsPage` helper methods to achieve full-page layouts without a router:

### 1. Custom Styled Button (`View` + `onClick`)

```js
View(
  {
    style: {
      height: '44px',
      lineHeight: '44px',
      borderRadius: '22px',
      border: '2px solid #b2b2b2',
      textAlign: 'center',
      fontSize: '15px',
      color: '#374151',
    },
    onClick: () => props.settingsStorage.removeItem('authToken'),
  },
  'DISCONNECT ACCOUNT',
)
```

### 2. Button-Triggered Input Dialog (`View` wrapping `TextInput`)

```js
View(
  {
    style: {
      backgroundColor: '#409eff',
      color: '#fff',
      borderRadius: '20px',
      padding: '6px 14px',
      textAlign: 'center',
      display: 'inline-block',
    },
  },
  [
    TextInput({
      label: 'Add Item',
      placeholder: 'Enter title',
      labelStyle: { color: '#fff', fontSize: '13px' },
      onChange: (title) => {
        const trimmed = title.trim()
        if (!trimmed) return
        const list = parseList(props.settingsStorage.getItem('items'))
        props.settingsStorage.setItem(
          'items',
          JSON.stringify([...list, { id: String(Date.now()), title: trimmed, desc: 'Pending sync' }]),
        )
      },
    }),
  ],
)
```

### 3. Styling `Auth` via Wrapper `View`

```js
View(
  {
    style: {
      height: '46px',
      lineHeight: '46px',
      borderRadius: '24px',
      backgroundColor: '#1976d2',
      color: '#fff',
      fontSize: '15px',
      fontWeight: 'bold',
      textAlign: 'center',
    },
  },
  Auth({
    title: '',
    label: 'SIGN IN',
    authorizeUrl: 'https://example.com/oauth/authorize',
    requestTokenUrl: 'https://api.example.com/oauth/token',
    clientId: 'YOUR_CLIENT_ID',
    onAccessToken: (data) => {
      if (data && typeof data.access_token === 'string' && data.access_token.trim()) {
        props.settingsStorage.setItem('authToken', data.access_token.trim())
      }
    },
  }),
)
```

### 4. Multi-View State Switching (`buildWelcomeView` / `buildConnectedView`)

```js
AppSettingsPage({
  build(props) {
    const token = props.settingsStorage.getItem('authToken')
    return token ? this.buildConnectedView(props) : this.buildWelcomeView(props)
  },
  buildWelcomeView(props) {
    return View({ style: { padding: '24px 16px', textAlign: 'center' } }, [
      Text({ bold: true, paragraph: true, style: { fontSize: '18px' } }, 'Welcome'),
      Button({
        label: 'Demo Sign In',
        color: 'primary',
        onClick: () => props.settingsStorage.setItem('authToken', 'demo-token'),
      }),
    ])
  },
  buildConnectedView(props) {
    return View({ style: { padding: '24px 16px', textAlign: 'center' } }, [
      Text({ paragraph: true, style: { fontSize: '16px' } }, 'Account Connected'),
      Button({
        label: 'Sign Out',
        onClick: () => props.settingsStorage.removeItem('authToken'),
      }),
    ])
  },
})
```

:::caution State & Component Notes
- Mutating `this.state` alone never triggers a re-render—always persist string values through `props.settingsStorage`.
- `Toggle` and `Select` keep internal component state initialized on mount. Bind `settingsKey` on `Select` so saved selections restore reliably when the Settings page re-opens.
:::

## CSS `style` Support Matrix

Components that support styling accept inline JS [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) style objects with [camelCase](https://en.wikipedia.org/wiki/Camel_case) property names (for example, `display: 'flex'`, `flexDirection: 'row'`, `backgroundColor: '#fff'`, `borderRadius: '10px'`). External stylesheets and pseudo-classes (such as `:hover`) are not supported.

| Style Support | Component | Style Props & Target Node | Notes |
| :--- | :--- | :--- | :--- |
| Standard `style` | `View` | `style` → outer `<div>` | Supports Flexbox, borders, spacing, backgrounds, and arbitrary nested children |
| Standard `style` | `Section` | `style` → outer container `<div>` | Does not apply to inner `title` or `description` elements |
| Standard `style` | `Text` | `style` → `<span>` (`<p>` when `paragraph: true`) | Combines with `align`, `bold`, `italic`; `textAlign` requires `paragraph: true` or `display: 'block'` |
| Standard `style` | `Button` | `style` → button element | Custom `style` overrides default button styling |
| Standard `style` | `Image` | `style` → `<img>` | Supports `borderRadius`, `objectFit`, `display`, etc. |
| Composite `style` | `Select` | `style` (outer container) + `style.title`, `style.label`, `style.select`, `style.option` | Top-level CSS keys apply to the outer container (set `width: '100%'` and `maxWidth: '100%'` to span full width) |
| Dedicated props | `TextInput` | `labelStyle` (label text), `subStyle` (current value text) | No top-level `style` prop; wrap in `View({ style })` for outer card layout |
| No `style` prop | `Toggle` | — | Wrap in `View({ style })` for card borders, padding, or background |
| No `style` prop | `Slider` | — | Wrap in `View({ style })` for card borders, padding, or background |
| No `style` prop | `Link` | — | Wrap in `View({ style })` or nest a styled `Text({ style }, ...)` child |
| No `style` prop | `Auth` | — | Wrap in `View({ style })` for outer container spacing and button background |
| No `style` prop | `Toast` | — | Position with `vertical` (`'top'` \| `'bottom'`) and `horizontal` (`'left'` \| `'center'` \| `'right'`) |
| No declared `style` | `TextImageRow` | — | Wrap in `View({ style })` for outer card spacing, border, or background |

### Styling Components Without a `style` Prop

Wrap components such as `Toggle`, `Slider`, and `Link` inside styled `View` containers to control card appearance and spacing:

```js
AppSettingsPage({
  build(props) {
    const store = props.settingsStorage
    const enabled = store.getItem('alertsEnabled') === 'true'
    const threshold = Number(store.getItem('alertThreshold') || '150')

    return View({ style: { padding: '12px 16px' } }, [
      View(
        {
          style: {
            backgroundColor: '#fff',
            borderRadius: '10px',
            padding: '12px 14px',
            marginBottom: '12px',
          },
        },
        [
          Toggle({
            label: 'Vibration Alert',
            value: enabled,
            onChange: (next) => store.setItem('alertsEnabled', String(next)),
          }),
          View({ style: { marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #f0f0f0' } }, [
            Slider({
              label: `Target HR: ${threshold} bpm`,
              min: 100,
              max: 200,
              step: 5,
              value: threshold,
              onChange: (val) => store.setItem('alertThreshold', String(val)),
            }),
          ]),
        ],
      ),
      View({ style: { textAlign: 'center', marginTop: '8px' } }, [
        Link(
          { source: 'https://docs.zepp.com/' },
          Text({ style: { fontSize: '13px', color: '#1976d2', textDecoration: 'underline' } }, 'Developer Documentation'),
        ),
      ]),
    ])
  },
})
```

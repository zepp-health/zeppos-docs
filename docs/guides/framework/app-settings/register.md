---
title: Register Settings App
sidebar_label: Register Settings App
---

The settings application needs to be registered using the `AppSettingsPage` constructor and has only one `build` lifecycle.

```js title="setting/index.js"
AppSettingsPage({
  build(props) {
    return View({ style: { padding: '12px 16px' } }, [
      Text({ bold: true }, 'Hello Zepp OS'),
    ])
  },
})
```

`AppSettingsPage` constructor signature:

```ts
interface Props {
  settingsStorage: SettingsStorage
}

interface Option {
  state?: Record<string, any>
  build: (props: Props) => RenderFunc
  [key: string]: any
}

declare function AppSettingsPage(option: Option): void
```

- `build(props)` runs immediately after registration and returns a `RenderFunc` **UI node** (not a callback function—return `View(...)` or `Section(...)` directly, never `() => View(...)`).
- `AppSettingsPage` has **only** the `build(props)` lifecycle (no `onInit` / `onReady` / `onShow` / `onHide` / `onDestroy`).
- `AppSettingsPage` and all 13 UI components are runtime globals—do not `import` them and do not write JSX. See [Introduction to the use of UI components](./ui-intro.md).
- Access storage through `props.settingsStorage` (there is no global `settingsStorage` variable); see [SettingsStorage API](../../../reference/app-settings-api/settings-storage.mdx).

:::info
Mutating `this.state` alone does **not** re-render the UI. Writing, removing, or clearing keys in `props.settingsStorage` is the only mechanism that automatically re-runs `build(props)` and notifies the companion Side Service (`app-side`).
:::

## Example

Organize a Settings App into five parts inside `setting/index.js`:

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
  // 1. Define state (local cache populated from props.settingsStorage)
  state: {
    config: null,
  },
  build(props) {
    // 2. Read & normalize props.settingsStorage
    this.getStorage(props)

    // 3. Helper to persist partial updates reactively
    const update = (patch) => {
      const next = { ...this.state.config, ...patch }
      props.settingsStorage.setItem('appConfig', JSON.stringify(next))
    }

    // 4. Return a UI node directly (never wrap in () => ...)
    return Section({ title: 'Preferences' }, [
      Toggle({
        label: 'Offline Demo Mode',
        value: Boolean(this.state.config.offlineDemo),
        onChange: (offlineDemo) => update({ offlineDemo }),
      }),
      Button({
        label: this.state.config.greeting,
        style: {
          fontSize: '12px',
          borderRadius: '30px',
          background: '#D85E33',
          color: 'white',
        },
        onClick: () => {
          // 5. Mutate props.settingsStorage to trigger a reactive re-render
          const nextGreeting =
            this.state.config.greeting === 'Hello Zepp OS' ? 'Hello World' : 'Hello Zepp OS'
          update({ greeting: nextGreeting })
        },
      }),
    ])
  },
  getStorage(props) {
    this.state.config = parseJson(props.settingsStorage.getItem('appConfig'), {
      offlineDemo: false,
      greeting: 'Hello World',
    })
  },
})
```

1. Define `state` to cache parsed values (accessible via `this.state`).
2. Read and deserialize string values from `props.settingsStorage` at the start of `build(props)`.
3. Implement event handlers and helper methods.
4. Return the root UI node directly (`View(...)` or `Section(...)`).
5. Update `props.settingsStorage` inside event callbacks to trigger a re-render.

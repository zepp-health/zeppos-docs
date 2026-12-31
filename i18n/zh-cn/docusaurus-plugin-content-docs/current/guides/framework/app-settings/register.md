---
title: 注册设置应用
sidebar_label: 注册设置应用
---

设置应用需要使用 `AppSettingsPage` 构造函数注册，且仅有一个 `build` 生命周期。

```js title="setting/index.js"
AppSettingsPage({
  build(props) {
    return View({ style: { padding: '12px 16px' } }, [
      Text({ bold: true }, 'Hello Zepp OS'),
    ])
  },
})
```

`AppSettingsPage` 构造函数签名：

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

- `build(props)` 在注册后立即执行，返回的是 `RenderFunc` **视图节点**（不是回调函数——直接 `return View(...)` 或 `Section(...)`，不要写成 `() => View(...)`）。
- `AppSettingsPage` **只有** `build(props)` 一个生命周期（没有 `onInit` / `onReady` / `onShow` / `onHide` / `onDestroy`）。
- `AppSettingsPage` 与全部 13 个 UI 组件均由运行时全局注入，不要 `import`，也不要写 JSX。详见 [UI 组件使用介绍](./ui-intro.md)。
- 通过 `props.settingsStorage` 访问存储（不存在全局 `settingsStorage` 变量），详见 [SettingsStorage API](../../../reference/app-settings-api/settings-storage.mdx)。

:::info
仅修改 `this.state` **不会**触发界面重绘。只有写入、删除或清空 `props.settingsStorage`，才会自动重新执行 `build(props)` 并同步通知伴生服务（`app-side`）。
:::

## 完整示例

建议在 `setting/index.js` 中按以下五个部分组织代码：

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
  // 1. 定义 state（用于缓存从 props.settingsStorage 解析的数据）
  state: {
    config: null,
  },
  build(props) {
    // 2. 读取并规范化 props.settingsStorage
    this.getStorage(props)

    // 3. 封装局部更新并写回 props.settingsStorage
    const update = (patch) => {
      const next = { ...this.state.config, ...patch }
      props.settingsStorage.setItem('appConfig', JSON.stringify(next))
    }

    // 4. 直接返回视图节点（不要包裹 () => ...）
    return Section({ title: '偏好设置' }, [
      Toggle({
        label: '离线演示模式',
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
          // 5. 写入 props.settingsStorage 触发响应式重绘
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

1. 定义 `state` 缓存解析后的状态（通过 `this.state` 访问）。
2. 在 `build(props)` 开头从 `props.settingsStorage` 读取字符串并反序列化。
3. 编写事件处理与辅助函数。
4. 直接返回根视图节点（`View(...)` 或 `Section(...)`）。
5. 在事件回调中操作 `props.settingsStorage`，触发重新渲染。

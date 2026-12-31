---
title: UI 组件使用介绍
sidebar_label: UI 组件使用介绍
keywords:
  - AppSettingsPage
  - settingsStorage
  - 设置页 UI 组件
  - RenderFunc
  - View Section Toggle Select
  - 内联 CSS 样式
---

在上文[注册设置应用](./register.md)中提到，`build` 生命周期的返回值类型为 `RenderFunc`。

设置应用的 UI 组件是**运行时全局注入函数**（不要 `import`、不要写 JSX，也没有独立的 `render()` 接口）。每次调用会直接返回 `RenderFunc` **视图节点**（类 Hyperscript 风格）——在 `build(props)` 中直接 `return View(...)` 或 `Section(...)`，不要包裹回调函数 `() => View(...)`。任意写入 `props.settingsStorage` 的操作都会自动重新执行 `build(props)` 完成响应式重绘。

```ts
(props: Props, renderFuncArr?: RenderChild | Array<RenderChild>) => RenderFunc
```

其中 `RenderChild` 支持 `RenderFunc` 节点、基础值（`string`、`number`、`boolean`）、`null` 与 `undefined`。各个组件的参数详情请参考 [UI 组件](../../../reference/app-settings-api/ui/auth.mdx)。

## 容器组件与叶子组件

全部 13 个公开组件中，仅 **4 个容器组件**支持传入第 2 个参数 `children`（`renderFuncArr`）：

| 类别 | 组件 | 调用方式 |
| :--- | :--- | :--- |
| **容器组件**（4 个） | `View`、`Section`、`Text`、`Link` | `Component(props, child)` 或 `Component(props, [child1, child2, ...])` |
| **叶子组件**（9 个） | `Button`、`Image`、`Select`、`Slider`、`TextInput`、`Toggle`、`Toast`、`TextImageRow`、`Auth` | `Component(props)` |

在容器组件的 `children` 数组中，支持以下写法：

- 单个子节点或子节点数组
- 条件渲染表达式，例如 `showDetail && View({ ... }, [...])`（`false`、`null`、`undefined` 会自动跳过）
- 列表渲染表达式，例如 `items.map(...)` 或数组展开 `[header, ...rows]`

## `View` 多层嵌套与拆分渲染辅助函数

`View` 等价于 Web 标准中的 `<div>`。需要实现 `div` 套 `div` 的多层布局时，直接在 `View` 的 `children` 中嵌套 `View`，并将重复结构拆分为返回 `View` 节点的辅助函数：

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
        label: '删除',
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
              Text({ bold: true, style: { fontSize: '16px' } }, '提醒列表'),
              Button({
                label: '新增',
                color: 'primary',
                style: { fontSize: '12px', borderRadius: '20px' },
                onClick: () => {
                  const index = items.length + 1
                  saveItems([...items, { id: String(Date.now()), title: `条目 ${index}`, desc: '待同步' }])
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
            : [Text({ style: { fontSize: '13px', color: '#999' } }, '暂无条目')]),
        ],
      ),
    ])
  },
})
```

## 常见界面与状态组织范式

实际项目通常会结合 `View` 包裹与 `AppSettingsPage` 辅助方法，无需路由即可完成多视图设置页：

### 1. 自定义样式按钮（`View` + `onClick`）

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
  '断开账号连接',
)
```

### 2. 按钮式触发输入弹窗（`View` 包裹 `TextInput`）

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
      label: '新增条目',
      placeholder: '输入标题',
      labelStyle: { color: '#fff', fontSize: '13px' },
      onChange: (title) => {
        const trimmed = title.trim()
        if (!trimmed) return
        const list = parseList(props.settingsStorage.getItem('items'))
        props.settingsStorage.setItem(
          'items',
          JSON.stringify([...list, { id: String(Date.now()), title: trimmed, desc: '待同步' }]),
        )
      },
    }),
  ],
)
```

### 3. 通过外层 `View` 为 `Auth` 定制外观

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
    label: '登录账号',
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

### 4. 单文件多状态视图切换（`buildWelcomeView` / `buildConnectedView`）

```js
AppSettingsPage({
  build(props) {
    const token = props.settingsStorage.getItem('authToken')
    return token ? this.buildConnectedView(props) : this.buildWelcomeView(props)
  },
  buildWelcomeView(props) {
    return View({ style: { padding: '24px 16px', textAlign: 'center' } }, [
      Text({ bold: true, paragraph: true, style: { fontSize: '18px' } }, '欢迎使用'),
      Button({
        label: '演示登录',
        color: 'primary',
        onClick: () => props.settingsStorage.setItem('authToken', 'demo-token'),
      }),
    ])
  },
  buildConnectedView(props) {
    return View({ style: { padding: '24px 16px', textAlign: 'center' } }, [
      Text({ paragraph: true, style: { fontSize: '16px' } }, '账号已连接'),
      Button({
        label: '退出登录',
        onClick: () => props.settingsStorage.removeItem('authToken'),
      }),
    ])
  },
})
```

:::caution 状态更新注意事项
- 仅修改 `this.state` 不会触发重绘，需要通过 `props.settingsStorage` 持久化字符串值。
- `Toggle` 与 `Select` 在挂载时初始化内部状态。建议为 `Select` 绑定 `settingsKey`，确保重新打开设置页时正确回显已选项。
:::

## CSS `style` 支持总表

支持样式的组件接受内联 JS [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) 样式对象，属性名使用[小驼峰（camelCase）](https://en.wikipedia.org/wiki/Camel_case)命名（例如 `display: 'flex'`、`flexDirection: 'row'`、`backgroundColor: '#fff'`、`borderRadius: '10px'`）。不支持独立 CSS 文件或 `:hover` 等伪类。

| 支持类型 | 组件 | 样式属性与作用节点 | 说明 |
| :--- | :--- | :--- | :--- |
| 标准 `style` | `View` | `style` → 外层 `<div>` | 支持 Flexbox、边框、间距、背景与多层嵌套 |
| 标准 `style` | `Section` | `style` → 外层容器 `<div>` | 仅作用于外层容器，不作用于内部 `title` / `description` |
| 标准 `style` | `Text` | `style` → `<span>`（`paragraph: true` 时为 `<p>`） | 与 `align`、`bold`、`italic` 叠加；`textAlign` 需配合 `paragraph: true` 或 `display: 'block'` |
| 标准 `style` | `Button` | `style` → 按钮节点 | 自定义 `style` 会覆盖默认按钮样式 |
| 标准 `style` | `Image` | `style` → `<img>` | 支持 `borderRadius`、`objectFit`、`display` 等 |
| 复合 `style` | `Select` | `style`（外层容器）+ `style.title`、`style.label`、`style.select`、`style.option` | 顶层 CSS 属性作用于外层容器（可设置 `width: '100%'` 与 `maxWidth: '100%'` 占满整行） |
| 专用样式属性 | `TextInput` | `labelStyle`（标签文字）、`subStyle`（当前值文字） | 无顶层 `style` 属性；外层卡片布局需包裹 `View({ style })` |
| 不支持 `style` | `Toggle` | — | 外层卡片边框、内边距或背景通过 `View({ style })` 包裹实现 |
| 不支持 `style` | `Slider` | — | 外层卡片边框、内边距或背景通过 `View({ style })` 包裹实现 |
| 不支持 `style` | `Link` | — | 外层布局包裹 `View({ style })`，文字样式在内部嵌入带 `style` 的 `Text` |
| 不支持 `style` | `Auth` | — | 外层间距和按钮背景通过 `View({ style })` 包裹实现 |
| 不支持 `style` | `Toast` | — | 通过 `vertical`（`'top'` \| `'bottom'`）与 `horizontal`（`'left'` \| `'center'` \| `'right'`）控制位置 |
| 未声明 `style` | `TextImageRow` | — | 外层卡片间距、边框或背景通过 `View({ style })` 包裹实现 |

### 不支持 `style` 组件的包裹写法

对于 `Toggle`、`Slider`、`Link` 等无 `style` 属性的组件，可在外层套用带 `style` 的 `View` 容器控制卡片外观与间距：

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
            label: '震动提醒',
            value: enabled,
            onChange: (next) => store.setItem('alertsEnabled', String(next)),
          }),
          View({ style: { marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #f0f0f0' } }, [
            Slider({
              label: `目标心率：${threshold} bpm`,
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
          Text({ style: { fontSize: '13px', color: '#1976d2', textDecoration: 'underline' } }, '开发者文档'),
        ),
      ]),
    ])
  },
})
```

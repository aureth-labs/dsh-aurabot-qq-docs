# 用 TSX 编写配置面板

常规表单由 Schema 生成。规则列表、草稿预览和「测试匹配」等交互可参考 `auto-reply` 自定义面板。宿主提供 React、UI 组件及插件范围内的 `call`。

## 停用时也能打开的配置面板

1. 在 `src/index.ts` 从 `aurabot` 导入 `Schema`，静态导出 `config`，或从同一插件的 `./settings.ts` 具名重导出。首屏字段不能依赖 `apply()` 或网络请求。发行清单的 `aurabot.settings` 应包含编译后的字段、类型和必填条件。
2. 用 `.required()` 声明必填项，密码加 `.role('secret')`。启动必填项须可见。缺值时表单可编辑、保存并显示红色标记，启用时校验必填项。
3. 在 `client/Panel.tsx` 定义组件，由 `client/client.ts` 导出。启停共用界面时仅需默认导出。

~~~ts
export { default, Setup } from './Panel'
~~~

4. 开发时直接编译 `client/client.ts`，发布时用 `build.mjs` 打包为 `dist/panel.js`。清单的 `aurabot.panel` 指向 `"./dist/panel.js"`。用 esbuild IIFE 和全局名 `AuraPanel` 时，在脚本末尾写 `return AuraPanel.Setup ? AuraPanel : AuraPanel.default;`，保留独立导出的 `Setup`。
5. 停用时，宿主以 `running=false` 和 `phase="setup"` 渲染 `Setup`，缺省时使用默认组件。读取 `draftSettings ?? settings`，用 `setSettings({ 字段名: 新值 })` 更新实例草稿，由控制台统一保存。勿用 `if (!running) return null` 隐藏表单。

   停用时 `call` 返回 `plugin-disabled`，首屏不能等待它。仅在 `running` 为真时查询、轮询、绑定或操作密钥，退出时清理副作用。
6. 停用时用空配置和已有配置核对字段、必填标记、保存重开和实例隔离。依赖后端的内容仅作只读预览。启用后才执行 `apply`，读取已保存的配置。

## 用配置生成可搜索的单选框

固定选项用 `Schema.union(['foo', 'bar'])`。运行时才能确定的选项用 `Schema.dynamic('glyph.fonts')`，提供列表的插件通过 `ctx.schema.set('glyph.fonts', Schema.union(fontNames))` 注册或更新。两种下拉框展开后都可以输入关键词筛选。用 `.role('radio')` 可将固定候选项并排显示。

<ConsoleFigure src="/console/dev/panel-select.webp" alt="① 插件配置　② 画图　③ 展开「默认构图」　④ 勾号表示当前选项　⑤ 选择目标比例" />

按草稿查询生图模型时，点击「获取模型」会将 `dependencies` 中的同级字段传给提供方。选择模型或确认手填的 ID 后再保存。完整示例见主框架 `packages/sdk/API.md`。

~~~ts
Schema.dynamic('imagegen.models', {
  refresh: '获取模型',
  dependencies: ['provider', 'baseUrl', 'apiKey', 'apiKeySet'],
  allowCustom: true,
})
~~~

将 `ui.Schema` 片段传给 `<ui.SchemaField />` 前，用 `ui.schemaToField(schema, key)` 转换。旧版 `.toField()` 已停用。

## 复用控制台组件

宿主注入的 `ui.PieBreakdown` 按来源展示用量。每项须有唯一的 `key`、显示名 `label` 和正数 `value`，`note` 可选。Dive.1 用 `open` 处理点击跳转，开发版改用 `details` 返回详情。小项仅在饼图中合并，列表默认显示四行，点击「更多」展开。

模板的 `host.d.ts` 只声明了自动回复示例用到的组件。使用其他组件时，请按实际接口补充类型声明。

```tsx
import React from 'react'

type Portion = { key: string; label: string; value: number; note?: string; open?: () => void; details?: () => React.ReactNode }

function Usage({ rows }: { rows: Portion[] }) {
  const ref = ui.usePanelStyle('.summary { gap: 12px; display: grid }')
  return <section ref={ref}>
    <div className="summary">
      <ui.PieBreakdown title="来源用量" modes={[{ label: '用量', unit: 'Token', rows }]} />
      <ui.Disclosure label="统计说明" less="收起">
        <p>数据来自当前实例的用量记录。</p>
      </ui.Disclosure>
    </div>
  </section>
}
```

`ui.usePanelStyle(css)` 绑定当前面板根元素，离开时自动撤销样式。多选项切换使用 `ui.Seg`，卡片浏览使用 `ui.Deck`。动效通过 `ui.playMotion(element, keyframes, options)` 播放。减少动效模式下它会跳过动画，请让界面状态独立于动画结束事件。

请求进行中可用 `<ui.Pending label="正在读取记录" />`，加上 `inline` 可在行内显示。成功、失败或取消时请卸载提示。请求失败时可使用 `<ui.RetryNotice message={error} retry={load} />` 让用户手动重试。

全局主题可用 `ctx.theme()` 的 `styles` 覆盖 `distribution`、`segments`、`deck`、`disclosure`、`button`、`dialog`、`feedback`、`pending`、`retry`、`steps`、`value` 和 `pointerLight`。这些部件只在用户选中对应主题时生效。颜色和装饰路径的格式见主框架的 `packages/sdk/API.md`。

## 面板使用本地组件

控制台、开发版和 `pnpm demo` 均使用本地组件，无需从第三方站点加载 React、脚本、图标或样式。`ui.Btn`、`ui.Switch`、`ui.Seg`、`ui.Deck` 和 `ui.Disclosure` 继承控制台的动效、布局和主题。精细排版可用首页已加载的 `ui.Affect.Button`、`ui.Affect.Surface`、`ui.Affect.EmptyState`。

其他 OpenAffectUI 组件须在面板组件顶层调用 `ui.useAffect()`，将返回的 `ref` 绑定到稳定的外层元素。输入、权限和保存由插件处理。下例为宿主执行的**打包后脚本**，顶层 `return` 不能直接写入 TSX。

```js
return function Panel() {
  const [filter, setFilter] = React.useState('已安装')
  const { components, loading, error, retry, ref } = ui.useAffect()
  return h('div', { ref },
    loading ? h(ui.Pending, { label: '正在载入界面' })
    : error ? h(ui.RetryNotice, { message: error, retry })
    : filter ? h(components.FilterChip, {
        removeLabel: '移除筛选',
        onRemove: () => setFilter(''),
      }, filter)
    : h(ui.Btn, { onClick: () => setFilter('已安装') }, '只看已安装'))
}
```

扩展组件从本机控制台的 `/aurabot/api/modules/affect.js` 加载。多个面板共享加载结果和宿主 React，加载失败时由用户触发重试。附加样式只在绑定的元素内生效，离开面板时移除。组件参数见 `client/openaffectui/ui/index.ts` 中各项导出的源码。请给涉及业务的组件传入本地化文案和真实数据。

## 三个文件各负责什么

`client/client.ts` 是构建入口，只导出组件。

~~~ts
export { default } from './Panel'
~~~

`client/Panel.tsx` 读取草稿并将改动交给宿主保存。`panel.css` 由构建脚本作为文本导入，选择器限定在本面板内。

~~~tsx
import React from 'react'
import styles from './panel.css'

interface Settings { greeting?: string }
interface Props {
  settings: Settings
  draftSettings?: Settings
  setSettings(patch: Settings): void
}

export default function Panel({ settings, draftSettings, setSettings }: Props) {
  const current = draftSettings ?? settings
  return (
    <label className="welcome-field">
      <style>{styles}</style>
      问候语
      <input value={current.greeting ?? ''} onChange={e => setSettings({ greeting: e.target.value })} />
    </label>
  )
}
~~~

~~~css
.welcome-field { display: grid; gap: .5rem; }
.welcome-field input { min-width: 0; width: 100%; }
~~~

## 接上构建和后端

`pnpm new` 生成的独立面板使用 `client/tsconfig.json` 和 `host-react.js`。导入 CSS 时，在 `client/styles.d.ts` 声明文本模块。类型检查配置可参考模板 `examples/auto-reply/` 中的 `client/host.d.ts` 和 `tsconfig.client.json`。

~~~ts
declare module '*.css' {
  const styles: string
  export default styles
}
~~~

启用后，用 `call('/test', { text, rules })` 测试**当前草稿**，无需先保存。后端用 `ctx.server.post` 注册路由，用 `await ctx.server.body(request)` 读取请求。

[完整 TSX 示例](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template/blob/main/examples/auto-reply/client/Panel.tsx)

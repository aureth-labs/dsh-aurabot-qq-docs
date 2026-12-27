# 用 TSX 编写配置面板

几个开关和输入框可以直接用 Schema 生成。需要规则列表、草稿预览或「测试匹配」这样的交互时，可参考 `auto-reply` 的自定义面板。宿主提供 React、UI 组件和插件范围内的 `call`。

## 停用时也能打开的配置面板

1. 在插件的 `src/index.ts` 从 `aurabot` 导入 `Schema`，导出静态的 `config`。也可以从同一插件下的 `./settings.ts` 具名重导出。不要靠 `apply()` 或联网请求生成首屏字段。发布包应在 `package.json` 的 `aurabot.settings` 中带上编译后的字段、类型和必填条件。
2. 普通字段由宿主生成。必填项声明 `.required()`，密码加 `.role('secret')`，不要将启动必填项隐藏。缺值时应能打开表单、看到红色标记、编辑并保存，只有启用操作需要校验必填项。
3. 自定义界面放在 `client/Panel.tsx`，用下面的 `client/client.ts` 导出。两个状态共用组件时，只导出默认组件即可。

~~~ts
export { default, Setup } from './Panel'
~~~

4. 开发模式直接编译 `client/client.ts`。发布时将它打包为 `dist/panel.js`，在 `package.json` 设置 `aurabot.panel` 为 `"./dist/panel.js"`。复用宿主 React。使用 esbuild 的 IIFE 格式、全局名 `AuraPanel` 时，脚本末尾使用 `return AuraPanel.Setup ? AuraPanel : AuraPanel.default;`。只返回默认组件会丢失单独导出的 `Setup`。
5. 停用时宿主以 `running=false` 和 `phase="setup"` 渲染 `Setup`，没有它就渲染默认组件。先显示 `draftSettings ?? settings`，用 `setSettings({ 字段名: 新值 })` 更新当前实例草稿，交给控制台统一保存。不要用 `if (!running) return null` 隐藏表单。停用时 `call` 返回 `plugin-disabled`，不要等待它才展示内容。只在 `running` 为真时发起查询、轮询、绑定和密钥操作，退出时清理副作用。
6. 验收时分别用空配置和已有配置打开停用的插件，核对字段、必填标记、保存后重开和多实例隔离。确认尚未执行后端 `apply`，启用后才使用已保存的配置。只有后端能提供的内容应显示为明确的只读预览。

## 用配置生成可搜索的单选框

固定选项用 `Schema.union(['foo', 'bar'])`。运行时才能确定的选项用 `Schema.dynamic('glyph.fonts')`，提供列表的插件通过 `ctx.schema.set('glyph.fonts', Schema.union(fontNames))` 注册或更新。两种下拉框展开后都可以输入关键词筛选。用 `.role('radio')` 可将固定候选项并排显示。

<ConsoleFigure src="/console/dev/panel-select.webp" alt="① 插件配置　② 画图　③ 展开「默认构图」　④ 勾号表示当前选项　⑤ 选择目标比例" />

像生图模型这样需要按草稿查询的字段，可以声明 `Schema.dynamic('imagegen.models', { refresh: '获取模型', dependencies: ['provider', 'baseUrl', 'apiKey', 'apiKeySet'], allowCustom: true })`。点击按钮时宿主把声明的同级字段交给提供方，用户选中模型或确认手填的 ID 后再保存。完整示例见 主框架 `packages/sdk` 目录中的 `API.md`。

在自定义面板里，需要把 `ui.Schema` 片段交给 `<ui.SchemaField />` 时，统一通过 `ui.schemaToField(schema, key)` 转换（不再使用旧版 `.toField()` 方法）。

## 复用控制台组件

面板使用宿主传入的 `ui` 即可。下例将来自插件的真实用量放在同一个饼图中。每项使用唯一的 `key`，`value` 是正数，`open` 是可选的跳转函数。默认展示四行，其余可通过「更多」展开。小项仅在图中合并，右侧列表仍然保留每个来源。

```tsx
function Usage({ rows }) {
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

控制台、开发版和 `pnpm demo` 使用随项目构建的组件。页面无需从第三方站点加载 React、脚本、图标或样式。常用控件优先用 `ui.Btn`、`ui.Switch`、`ui.Seg`、`ui.Deck` 和 `ui.Disclosure`，它们会继承控制台的动效偏好、布局和主题。需要更精细的排版时，可直接使用已经随首页加载的 `ui.Affect.Button`、`ui.Affect.Surface`、`ui.Affect.EmptyState` 等基础组件。

需要其他 OpenAffectUI 组件时，在面板组件顶层调用 `ui.useAffect()`，并始终把返回的 `ref` 绑定到一个稳定的外层元素。控件的输入、权限和保存仍由插件负责。例如用下面的面板显示可移除的筛选项。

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

`client/Panel.tsx` 从当前草稿读取值，在用户操作时交给宿主保存流程。以下是一个最小的单字段示例。`panel.css` 由模板的构建脚本作为文本导入，选择器使用本面板的类名约束范围。

~~~tsx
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

沿用模板的 `host.d.ts`、`styles.d.ts` 和 `tsconfig.client.json`，VS Code 就能检查 JSX、配置结构与 CSS 导入。`build.mjs` 以 `client/client.ts` 打包，清单的 `aurabot.panel` 指向 `./dist/panel.js`。

模板的规则测试通过 `call('/test', { text, rules })` 将**当前草稿**交给后端。后端通过 `ctx.server.post` 注册路由，并用 `await ctx.server.body(request)` 读取请求。测试规则本身无需先保存配置。

[完整 TSX 示例](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template/blob/main/examples/auto-reply/client/Panel.tsx)

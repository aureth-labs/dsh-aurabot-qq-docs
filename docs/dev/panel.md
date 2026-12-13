# 用 TSX 编写配置面板

几个开关和输入框可以直接用 Schema 生成。需要规则列表、草稿预览或「测试匹配」这样的交互时，可参考 `auto-reply` 的自定义面板。宿主提供 React、UI 组件和插件范围内的 `call`。

## 用配置生成可搜索的单选框

固定选项用 `Schema.union(['foo', 'bar'])`。运行时才能确定的选项用 `Schema.dynamic('glyph.fonts')`，提供列表的插件通过 `ctx.schema.set('glyph.fonts', Schema.union(fontNames))` 注册或更新。两种下拉框展开后都可以输入关键词筛选。用 `.role('radio')` 可将固定候选项并排显示。

<ConsoleFigure src="/console/dev/panel-select.webp" alt="生图设置中的「默认构图」使用可搜索的单选框。输入关键词筛选，勾号表示当前选项。" />

像生图模型这样需要按草稿查询的字段，可以声明 `Schema.dynamic('imagegen.models', { refresh: '获取模型', dependencies: ['provider', 'baseUrl', 'apiKey', 'apiKeySet'], allowCustom: true })`。点击按钮时宿主把声明的同级字段交给提供方，用户选中模型或确认手填的 ID 后再保存。完整示例见 主框架 `packages/sdk` 目录中的 `API.md`。

在自定义面板里，需要把 `ui.Schema` 片段交给 `<ui.SchemaField />` 时，统一通过 `ui.schemaToField(schema, key)` 转换（不再使用旧版 `.toField()` 方法）。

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
  save(patch: Settings): Promise<unknown>
}

export default function Panel({ settings, draftSettings, save }: Props) {
  const current = draftSettings ?? settings
  return (
    <label className="welcome-field">
      <style>{styles}</style>
      问候语
      <input value={current.greeting ?? ''} onChange={e => void save({ greeting: e.target.value })} />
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

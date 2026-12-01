# 用 TSX 编写配置面板

几个开关和输入框可以直接用 Schema 生成。需要规则列表、草稿预览或「测试匹配」这样的交互时，可参考 `auto-reply` 的自定义面板。宿主提供 React、UI 组件和插件范围内的 `call`。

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

[完整 TSX 示例](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template/blob/main/modules/auto-reply/client/Panel.tsx)

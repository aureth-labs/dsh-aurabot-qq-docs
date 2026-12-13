# TypeScript 与类型提示

当指令收到一条消息时，VS Code 可以根据 `Session` 提示当前机器人的平台、发送者和引用消息。`Schema` 同时描述字段默认值和控制台表单，`defineTool` 则按参数 Schema 推断执行函数收到的值。

在插件的 `src/index.ts` 中输入下面的代码。把光标移到 `session` 上可以查看推断出的会话类型，按住 Ctrl（macOS 用 Command）点击 `Ctx` 可以打开当前主框架的声明。

~~~ts
import type { Ctx } from 'aurabot'

export function apply(ctx: Ctx) {
  ctx.command('platform').action(({ session }) => session.platform)
}
~~~

如果编辑器找不到 `aurabot`，先确认插件仓库中的 `pnpm install` 已完成，再按[构建与发布](./build-release#安装和验收)检查源码链接。

普通后端入口使用 `.ts`。自定义面板在 `Panel.tsx` 中使用 JSX，样式保存在独立的 CSS 文件。它们分别编译成由框架加载的后端模块和前端资源。模板同时提供两个入口的类型检查。

[写第一个指令](./first-plugin) · [查看模板目录](./anatomy) · [阅读接口参考](../reference/plugin-api)

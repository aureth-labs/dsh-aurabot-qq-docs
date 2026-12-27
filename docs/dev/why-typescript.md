# TypeScript 与类型提示

VS Code 根据 `Session` 提示平台、发送者和引用消息。`Schema` 同时描述字段默认值与控制台表单，`defineTool` 根据参数 Schema 推断执行函数的入参类型。

将示例写入测试插件的 `src/index.ts`。已有 `apply` 时只添加指令注册行。悬停 `session` 查看推断类型，按 Ctrl（macOS 用 Command）点击 `Ctx` 打开框架声明。

~~~ts
import type { Ctx } from 'aurabot'

export function apply(ctx: Ctx) {
  ctx.command('platform').action(({ session }) => session.platform)
}
~~~

启用后，在沙盒发送 `/platform`，应收到当前会话的平台标识。若已修改指令前缀，请相应替换 `/`。

如果编辑器找不到 `aurabot`，先确认插件仓库中的 `pnpm install` 已完成，再按[构建与发布](./build-release#安装和验收)检查源码链接。

后端入口用 `.ts`，面板在 `Panel.tsx` 中使用 JSX，样式单独写入 CSS。模板分别检查两个入口的类型，编译为后端模块和前端资源。

[写第一个指令](./first-plugin) · [查看模板目录](./anatomy) · [阅读接口参考](../reference/plugin-api)

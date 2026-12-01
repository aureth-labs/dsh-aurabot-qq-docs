# 用 TypeScript 开发插件

当指令收到一条消息时，VS Code 可以根据 `Session` 提示当前机器人的平台、发送者和引用消息。`Schema` 同时描述字段默认值和控制台表单，`defineTool` 则按参数 Schema 推断执行函数收到的值。

普通后端入口使用 `.ts`。自定义面板在 `Panel.tsx` 中使用 JSX，样式保存在独立的 CSS 文件。它们分别编译成由框架加载的后端模块和前端资源。模板同时提供两个入口的类型检查。

[写第一个指令](./first-plugin) · [查看模板目录](./anatomy) · [阅读接口参考](../reference/plugin-api)

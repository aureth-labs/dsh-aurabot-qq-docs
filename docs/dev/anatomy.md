# 插件目录与构建入口

模板仓可以同时维护多个插件。每个 `modules/<目录>/package.json` 对应一个独立发布包，`name` 是带作用域的包名。以下是 `auto-reply` 模板中与编写插件直接相关的文件。

~~~text
modules/auto-reply/
├── package.json               # main、aurabot.api、aurabot.panel
├── src/index.ts               # Schema、配置、apply(ctx, config)
├── client/
│   ├── client.ts              # 导出面板入口
│   ├── Panel.tsx              # 表单、状态和交互
│   ├── panel.css              # 面板样式
│   ├── host.d.ts              # 宿主注入的前端接口
│   └── styles.d.ts            # CSS 文本模块的类型
├── tsconfig.json              # 后端类型检查
├── tsconfig.client.json       # 面板类型检查
├── build.mjs                  # 编译后端及独立面板
└── test/auto-reply.test.mjs
~~~

后端产物在 `lib/index.js`，面板产物在 `dist/panel.js`。只需要普通字段时，导出 `config = Schema.object(...)` 即可生成设置表单。`ping` 演示纯后端指令，`bv-parse` 演示消息解析与中间件，`auto-reply` 演示规则测试和自定义面板。

## 选择标识

清单使用如 `@aurabot-plugin/ping` 的包名。`aurabot.displayName` 控制人看到的名称。插件启用后可能有多个实例，账号数据应使用 `ctx.dataDir(...)`，实例配置通过 `ctx.config` 读取。避免把显示名拼成文件名。

[查看模板仓的实际目录](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template/tree/main/modules)

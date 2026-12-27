# 框架、插件和市场

AuraBot 用 Cordis 4 管理插件实例。插件上下文、服务注入和生命周期的设计参考了 Koishi。[第三方声明与致谢](./third-party)

| 组件 | 职责 |
| --- | --- |
| DeepSeek Harness | 提供模型会话、工作区与 WebUI 宿主 |
| AuraBot 内核 | 管理适配器、会话、配置、服务与插件生命周期 |
| 内置与社区插件 | 使用相同的 API，在各自的上下文中注册指令、工具和服务 |
| 插件 SDK | `packages/sdk` 提供 `aurabot` 的运行时导出和 TypeScript 声明 |
| 插件市场 | 根据公开清单生成索引，按版本和校验信息安装发行包 |

聊天沙盒由内置适配器 `adapter-sandbox` 提供。它管理本地机器人、工作台页面、聊天历史和附件，通过 Satori 收发消息。沙盒机器人的 `replyElements` 用 `sandbox:markdown` 声明 Markdown 用法。

沙盒依赖数据库服务。内置 SQLite 和社区 JSONL 驱动均通过 `ctx.database` 提供读写接口。

[数据服务与迁移](./database) · [插件启动和停用](./module-api) · [市场发布](../dev/market-publish)

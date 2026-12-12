# 框架、插件和市场

AuraBot 的插件上下文、服务注入和生命周期管理参考了 Koishi 的架构设计。AuraBot 使用 Cordis 4 管理插件实例。 [第三方声明与致谢](./third-party)

| 组件 | 职责 |
| --- | --- |
| DeepSeek Harness | 提供模型会话、工作区与 WebUI 宿主 |
| AuraBot 内核 | 管理适配器、会话、配置、服务与插件生命周期 |
| 内置与社区插件 | 通过同一份上下文注册能力，声明所需服务 |
| 内置插件接口 | 主框架的 `packages/sdk` 提供 `aurabot` 的运行时导出和 TypeScript 声明 |
| 模块市场 | 根据公开清单生成索引，按版本和校验信息安装发行包 |

聊天沙盒由内置适配器 `adapter-sandbox` 提供。它依赖数据库服务，负责本地机器人、工作台页面、聊天历史和附件，并复用 Satori 传输消息。沙盒机器人的 `replyElements` 声明了 `sandbox:markdown`。数据库服务由当前存储驱动支撑。SQLite、JSONL 可通过相同的数据 API 为插件提供读写。

[数据服务与迁移](./database) · [插件启动和停用](./module-api) · [市场发布](../dev/market-publish)

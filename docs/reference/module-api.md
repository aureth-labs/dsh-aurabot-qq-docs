# API 3 模块清单与生命周期

宿主按 `package.json` 的 `main` 加载 ES 模块，依赖服务就绪后调用入口具名导出的 `apply(ctx, config)`。

| 位置 | 字段 | 用途 |
| --- | --- | --- |
| `package.json` | `name`、`version`、`main` | 包标识、更新判断、后端入口 |
| `package.json` 的 `aurabot` | `api: 3`、`displayName`、`platforms` | 插件接口版本、显示名、平台范围 |
| `package.json` 的 `aurabot` | `panel` | 自定义面板入口，默认 `./dist/panel.js` |
| `package.json` 的 `aurabot` | `provides`、`requires` | 供市场检查插件提供和依赖的服务 |
| 仓库根目录的 `.aurabot/versions.json` | 每个包的 `version`、`artifact` | 发行包地址、字节数与 SHA-256 |
| 插件入口 | `config` 或 `Config` | 实例配置的 Schema 和默认值 |
| 插件入口或 `package.json` 的 `aurabot` | `inject` | 运行时依赖的服务，优先采用入口导出 |
| 插件入口 | `apply` | 注册指令、中间件、路由、工具或服务 |

例如，导出 `export const inject = ['database']` 声明数据库依赖。提供服务须在 `apply` 中调用 `ctx.provide(name, implementation)`。

停用时，框架回收通过 `ctx` 注册的定时器、网络请求、浏览器和 FFmpeg 任务。自建资源按以下方式清理。

- 用 `ctx.on('dispose', cleanup)` 在停用时执行清理函数。
- 用 `ctx.effect(setup)` 创建资源，让 `setup` 返回清理函数。
- 用 `ctx.scope.run(signal => work(signal))` 执行异步操作，将 `signal` 传给支持取消的 API。

多实例插件须按实例隔离配置、账号和数据。

[社区服务插件命名](../dev/market-publish#社区服务插件命名) · [插件 API 参考](./plugin-api) · [模板文件树](../dev/anatomy)

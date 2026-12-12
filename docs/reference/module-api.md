# API 3 模块清单与生命周期

一份插件包含发行清单与运行入口。宿主从清单找到代码，读取入口导出，在服务依赖满足后调用 `apply(ctx, config)`。

| 位置 | 字段 | 用途 |
| --- | --- | --- |
| package.json | `name`、`version`、`main` | 包标识、更新判断、后端入口 |
| package.json 的 aurabot | `api: 3`、`displayName`、`platforms` | 插件接口版本、显示名、平台范围 |
| package.json 的 aurabot | `panel` | 面板入口 |
| 仓库根目录的 `.aurabot/versions.json` | 每个包的 `version`、`artifact` | 发行包地址、字节数与 SHA-256 |
| 插件入口 | `config` 或 `Config` | 实例配置的 Schema 和默认值 |
| 插件入口 | `inject` | 启动前需要满足的服务 |
| 插件入口 | `apply` | 注册指令、中间件、路由、工具或服务 |

通过 `ctx` 注册的资源随插件停用而回收。已创建的资源可以用 `ctx.on('dispose', cleanup)` 登记清理。也可以用 `ctx.effect(setup)` 创建资源，并由 `setup` 返回清理函数。框架提供的网络、浏览器和 FFmpeg 接口自动绑定实例。原生异步操作可用 `ctx.scope.run(signal => work(signal))`。支持多实例的插件应按实例隔离配置、账号和数据。

[社区服务插件命名](../dev/market-publish#社区服务插件命名) · [插件 API 参考](./plugin-api) · [模板文件树](../dev/anatomy)

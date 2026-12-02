# 写第一个插件

从模板仓的 `modules/ping` 开始。它只有一个指令，适合先验证编译、加载与回复，再增加配置和 UI。

~~~sh
git clone https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template.git
cd dsh-aurabot-qq-plugins-template/modules/ping
pnpm install
pnpm run check
pnpm test
~~~

下面就是模板使用的注册方式。`apply` 在插件启动时运行，`action` 在收到匹配的指令时运行。`session.send` 自动回复到当前机器人和会话。

~~~ts
import { Schema, type Ctx } from '@aurabot/plugin-api'

export const name = 'ping'
export const config = Schema.object({})

export function apply(ctx: Ctx) {
  ctx.command('ping')
    .description('检查机器人是否在线')
    .action(({ session }) => session.send('pong'))
}
~~~

## 在沙盒里调用

构建后确认 `package.json` 的 `main` 指向 `lib/index.js`。把插件放入本地插件目录，启用后打开管理功能页，在指令列表找到 `ping`。进入聊天沙盒，用实例配置的指令前缀调用它。收到 `pong` 后即可继续增加功能。

复制模板目录创建新插件时，同时更新包名、显示名和版本。保留 `package.json` 中的 `@aurabot/plugin-api` 开发依赖和 `postinstall` 脚本，包管理器会拉取主框架对应版本的源码，再运行 `aurabot-build-sdk` 编译开发接口。

[查看本地加载步骤](./module-quickstart) · [给插件加配置面板](./panel)

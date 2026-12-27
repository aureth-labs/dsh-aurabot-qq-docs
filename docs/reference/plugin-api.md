# 插件 API 3 参考

接口随主框架源码维护。开发时链接 `packages/sdk`，运行时由 AuraBot 提供。首次开发请先看[插件结构](../dev/anatomy)。

在插件的 `package.json` 中声明 `"aurabot": { "api": 3 }`。从 `aurabot` 根入口导入。`Schema` 描述配置和工具参数，`h` 构造平台消息，`Bot` 是适配器的基类。`Ctx`、`Session`、`ToolSpec` 等通过 `import type` 导入。在 VS Code 对符号使用「转到定义」，即可进入对应领域的声明文件。

插件的本地时间默认跟随宿主。保存全局时区后，同进程的 `Date` 本地时间和新建的默认 `Intl.DateTimeFormat` 会使用该时区。长期缓存的格式化器需要重新创建。`ctx.scheduler.cron` 会重算尚未到期的任务，`every` 和 `at` 不变。

## 插件的生命周期

加载器读取包清单的 `main`，加载具名导出的 `apply(ctx, config)`。每个实例有自己的 `ctx.instanceId`、配置和作用域。网络请求使用 `ctx.http`，定时任务用 `ctx.setInterval(fn, ms)`，这样停用或重载时框架能取消任务。插件专属文件使用 `ctx.dataDir(...)`，可再生成的临时文件使用 `ctx.tempDir(...)`。

| 任务 | 使用接口 |
| --- | --- |
| 配置页使用说明 | 在插件入口写 `export const usage = '保存后即可发送问候指令。'`。配置页顶部按 Markdown 渲染，省略时隐藏说明。市场列表使用包清单的 `description` |
| 声明设置 | 导出 `config = Schema.object({...})`（基于 `@deepseek-ai/schemastery`）。使用 `title`、`description` 和 `default` 提供标签、说明与默认值；读取默认值或校验使用 `schemaDefaults`、`schemaToSettings`、`schemaToField`、`validateSchema` |
| 读取当前设置 | `ctx.config` 读默认插件配置，`ctx.configForBot(bot)` 读按机器人覆盖后的生效配置，`ctx.root.config` 读全局配置 |
| 按机器人运行隔离 | `ctx.botScope(bot)` / `ctx.forBot(bot, factory)` 提供按机器人隔离的队列（`enqueue`）、状态缓存（`state`）和独立数据/临时目录 |
| 保存插件设置 | `ctx.updateConfig(patch)` |
| 依赖服务 | 导出 `inject = ['database']` 等服务名。可选服务可用 `ctx.services.get(name)` 查询 |
| 提供服务 | `ctx.provide(name, implementation)` |
| 诊断运行情况 | `ctx.logger.info(...)`、`warn`、`error` 或 `debug` |

## Python 服务

在「插件配置 → Python」查看宿主 Python 3 的版本与解释器路径、指定解释器或重新检测。服务停用时，`ctx.python` 为 `null`。插件可以这样读取宿主环境，或为自己的依赖创建独立虚拟环境：

~~~ts
const python = ctx.python
if (!python) throw Error('请启用 Python 服务')
const host = python.detect()
if (host) ctx.logger.info(`Python ${host.version} · ${host.path}`)
const executable = await python.prepare(ctx.dataDir('venv'))
const env = python.detect({ executable, modules: ['numpy'], force: true })
~~~

`detect()` 返回解释器的绝对路径、完整版本和所查顶层模块的可用状态；找不到可用解释器时返回 `null`。指定 `executable` 时只检查该解释器。`force: true` 会立即复查，默认缓存 30 秒。`prepare()` 接收绝对目录，复用或创建虚拟环境，返回环境内的解释器路径。可指定 `version: '3.12'`。宿主解释器无法创建所需环境时，服务会尝试使用 uv 准备对应版本。首次安装可能需要下载工具和解释器。插件要用 uv 安装业务依赖时，可通过 `await python.ensureUv()` 取得命令或路径。创建过程支持 `signal`，并随调用方或服务停用而取消。插件自行安装和维护其业务依赖。处理音视频时可调用 `ctx.ffmpeg.run(args)`，需要流式输出时通过 `ctx.ffmpeg.path()` 取得可执行文件路径。

## 指令、工具和中间件

在「控制台 → 管理功能」切到「AI 工具」，搜索注册后的名称并展开。可以直接核对参数名、类型和必填项，无需执行工具。

<ConsoleFigure src="/console/reference/tool-parameters.webp" alt="① 管理功能　② AI 工具　③ 搜索 chat_history　④ 展开匹配的工具　⑤ 点「查看完整结构」检查输入参数" />

用户按指令格式发消息时，框架执行 `ctx.command` 的处理函数。模型根据工具描述决定是否调用工具。普通入站消息可由 `ctx.middleware` 处理；调用 `next()` 让消息继续流转。

~~~ts
import { defineTool, Schema, type Ctx } from 'aurabot'

export const name = 'text-length'
export const inject = ['tools']

export function apply(ctx: Ctx) {
  ctx.tools.define(defineTool({
    name: 'count_characters',
    description: '统计文本中的 Unicode 码点数量',
    args: Schema.object({ text: Schema.string().required() }),
    outputSchema: { type: 'integer' },
    run({ text }) { return Array.from(text).length },
  }))
}
~~~

指令用 `.authority(level)` 声明最低等级。按会话提供工具时使用 `ctx.tool(where => ...)`，当前发言人的等级取 `where.session?.authority`。涉及授权的操作应在执行时再次校验发起者和目标等级。`session.authority` 为 0 表示黑名单，4 为管理员，5 为拥有者。

## 插件上下文

| 接口 | API 3 行为 |
| --- | --- |
| `ctx.on('dispose', cleanup)` | 在实例停用或重载时执行 `cleanup`。 |
| `ctx.effect(setup)` | 立即执行 `setup`。其返回值可以是清理函数或带 `dispose()` 方法的对象，宿主在实例停用时释放资源。 |
| `ctx.once`、`ctx.debounce` | once 收到首个符合筛选条件的事件后立即取消订阅。debounce 在等待期结束后使用最后一次调用的参数，停用插件会取消待执行的回调。 |
| `ctx.setTimeout(fn, ms)`、`ctx.setInterval(fn, ms)` | 回调在前，毫秒在后。 |
| `ctx.platform(...).self(...)` | 筛选器可链式使用。user、guild、channel、private 根据会话身份过滤，union、intersect、exclude 可组合条件。子上下文仍能读取全局机器人数组。 |
| `ctx.command(signature, description).option(...).action(...)` | 参数按签名解析，选项在 argv.options 中。argv.args 是位置参数数组，AuraBot 的 argv.rawArgs 保留原始参数文本。 |
| `ctx.inject(['服务名'], child => …)` | 服务就绪后激活子插件。服务移除时释放其注册项，再次提供服务时重新激活。 |
| `ctx.component`、`ctx.match` | 分别用于渲染出站消息元素和匹配入站文本。 |
| `ctx.http.apifox(input, init?)` | 显式通过 Apifox 请求公开资源。参数形式同 fetch，接受 URL、字符串或 Request，返回 Response。支持 signal 取消。上游状态码可从 status 读取，网络异常或代理报告上游连接失败时会抛错。目标地址、请求头和请求体会交给第三方，切勿传入密钥、Cookie 或私有链接。 |
| `ctx.updateGroupConfig(target, patch)` | 只修改当前插件在指定群聊或频道的配置。传入字段对象做顶层合并，传 null 清除本插件的覆盖。请在写入前校验操作者权限。 |
| `ctx.llm.config.model.set(target, selfId, choice)` | 传入 `{ provider, model }` 指定该会话的模型，传 null 恢复继承。群聊选择可在「人格 → 人格分配」中编辑。变更从下一轮生效。 |
| `ctx.http` | 加载 HTTP 服务后，`await ctx.http(url)` 返回含 status、headers 和 data 的响应，get、post 等返回解码后的内容。普通请求沿用 HTTP 服务的代理配置，公开 GitHub 文件可使用全局下载线路。需要 Fetch Response 时用 `ctx.http.fetch(url, init)`。 |
| `ctx.model.extend(...)` | 可在数据库驱动启动前声明模型。数据库服务就绪或更换后，会收到仍在使用的声明。 |
| `ctx.broadcast(['平台:频道'], content, forced?)` | 向列表中已分配给机器人的频道发送消息。默认跳过静默频道，返回平台消息 ID。 |
| `ctx.broadcastTo(bot, channelIds, content)` | 使用指定机器人发送，返回每个目标的发送结果。 |

**通过 Apifox 请求公开资源**

目标站点的请求头写在 `headers`，查询参数写在 URL 里。框架将目标地址、方法和请求头分别封装为 `api-u`、`api-o0` 和 `api-h0`。无需手填代理参数。

~~~ts
const url = new URL('https://httpbin.org/anything')
url.searchParams.set('page', '1')
const response = await ctx.http.apifox(url, {
  method: 'POST',
  headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-Client': 'AuraBot' },
  body: JSON.stringify({ demo: true }),
  signal: ctx.signal,
})
if (!response.ok) throw new Error('请求失败，HTTP ' + response.status)
const data = await response.json()
~~~

目标站点返回 429 时，`response.status` 为 429，`response.ok` 为 false。不要在 URL、正文或自定义请求头中放入敏感数据。框架会拒绝 `Authorization`、`Proxy-Authorization`、`Cookie`、`X-API-Key` 和 `api-*` 控制头。

~~~ts
import type { Ctx } from 'aurabot'

export function apply(ctx: Ctx) {
  const scope = ctx.platform('nextchat').self('42')
  scope.command('lookup <name:string>', '按名称查询')
    .option('limit', '-n <count:number>')
    .action(({ options }, name) => `${name} / ${options.limit ?? 1}`)

  const bot = ctx.bots.find(b => b.platform === 'nextchat' && b.selfId === '42')
  if (bot) ctx.logger.info(bot.name ?? bot.selfId)
}
~~~

<details>
<summary>按用途查看插件上下文入口</summary>

| 用途 | 入口 |
| --- | --- |
| 上下文和配置 | `root`、`app`、`config`、`options`、`baseDir`、`extend` |
| 按机器人覆盖与隔离 | `configForBot`、`botScope`、`forBot`、`botScopes`、`disposeBotScope` |
| 插件生命周期 | `scope`、`registry`、`lifecycle`、`effect`、`collect`、`plugin`、`inject` |
| 服务 | `reflect`、`get`、`set`、`provide`、`isolate`、`intercept` |
| 事件 | `on`、`once`、`before`、`emit`、`parallel`、`serial`、`bail`、`chain`、`waterfall` |
| 会话筛选 | `filter`、`any`、`never`、`union`、`intersect`、`exclude`、`platform`、`self`、`user`、`guild`、`channel`、`private` |
| 消息与指令 | `bots`、`broadcast`、`component`、`command`、`match`、`middleware` |
| 定时和通用服务 | `timer`、`setTimeout`、`setInterval`、`sleep`、`throttle`、`debounce`、`logger`、`schema`、`permissions`、`model`、`http` |

</details>

数据库驱动、控制台和其他插件可以向上下文注册服务。插件可通过 `ctx.inject` 声明依赖，让框架在服务就绪时启动对应功能。

## 消息与机器人

`session` 对应一次入站事件。使用 `session.bot` 取得接收消息的机器人，`session.target` 标识具体会话。向其他会话发送时，使用相应平台和机器人实例。保留平台传回的字符串 ID。

~~~ts
import { h, type Session } from 'aurabot'

export async function mentionSender(session: Session) {
  await session.send([h('at', { id: session.userId }), h.text(' 收到了')])
}
~~~

| 任务 | 使用接口 |
| --- | --- |
| 回复当前会话 | `await session.send(content)`，返回平台消息 ID 数组 |
| 读取引用 | `session.quote`，可用字段取决于适配器 |
| 等待补充输入 | `await session.prompt(timeoutMs)` |
| 按实例 ID 找机器人 | `ctx.bots.get(botId, platform)` |
| 按平台和登录号找机器人 | `ctx.bots.find(b => b.platform === 'nextchat' && b.selfId === selfId)`，未找到时返回 undefined |
| 取首个机器人及其登录资料 | `const bot = ctx.bots[0]`。通过 `bot?.selfId`、`bot?.user.name`、`bot?.nick` 和 `bot?.avatar` 同步读取，空列表或缺少资料时相应值为 undefined |
| 按平台和登录号组成的 sid 查找 | `ctx.bots['nextchat:42']` 返回全局注册顺序中首个匹配实例，`bot.sid` 由平台和登录号组成。`bot.userId` 等于 `bot.selfId` |
| 读名称和状态 | `bot.name` 等于 `bot.user.name`。连接中及在线时 `bot.isActive` 为 true，在线时 `bot.status === 'online'` |
| 枚举全部机器人的登录号 | `ctx.bots.map(b => b.selfId)` |
| 查询平台历史 | `await bot.getMessagePage(channelId, query)`，读取 `data` 和翻页游标 |
| 查询消息元素支持情况 | `bot.supports(capability)`，例如 `bot.supports('image')`。图片、文件等元素交给适配器渲染 |
| 查询实例方法 | `bot.supportsApi('editMessage')` 或 `bot.supportsApi('deleteMessage')` |
| 编辑或撤回消息 | `await bot.editMessage(channelId, messageId, content)` 或 `await bot.deleteMessage(channelId, messageId)` |
| 监听收发 | `ctx.on('message', ...)`、`ctx.on('before-send', ...)`、`ctx.on('send', ...)` |

调用当前实例未实现的编辑或撤回方法时，宿主记录一条带平台、实例名和方法名的错误日志，调用方收到 `UnsupportedApiError`（`code === 'UNSUPPORTED_API'`）。例如，OneBot 支持撤回，但未实现编辑。如果插件能在缺少编辑能力时继续工作，可以先调用 `supportsApi` 选择其他操作。即使实例支持编辑，网关仍可能拒绝请求，只有 `await` 成功后才能向用户确认消息已修改。

平台专属操作可用 `bot.internal.方法名(params)` 或 `bot.internal(action, params)` 调用。插件可以订阅 `login-added`、`login-updated`、`login-removed` 获取当前实例及其登录信息。

### 平台专属消息元素

专属消息元素的标签名、属性和别名由适配器实现定义。编写插件时，先查适配器文档，按它公布的能力标识调用 `session.bot.supports(...)`，再使用它支持的标签。例如，官方 QQ 和 OneBot 账号的 `bot.platform` 都是 `qq`，其中 OneBot 适配器实现了戳一戳，并将这项发送能力命名为 `onebot:poke`。

下面的插件函数回复当前发言人。支持戳一戳的账号会先发「收到」，再戳对方一次；其他账号只发文字。

~~~ts
import { h, type Session } from 'aurabot'

export async function acknowledge(session: Session) {
  const elements = [h.text('收到')]
  if (session.bot.supports('onebot:poke')) {
    elements.push(h('onebot:poke', { id: session.userId }))
  }
  await session.send(elements)
}
~~~

AI 回复使用完整的 `<message>` 包裹正文和动作。例如，在 OneBot 会话中回复当前发言人：

~~~xml
<message>收到<onebot:poke/></message>
~~~

在群里主动戳人时，用 `<onebot:poke id="123456"/>` 指定成员的 QQ 号。OneBot 也接受 `<poke/>` 作为别名。为 OneBot 编写新插件或人格提示时，推荐使用 `<onebot:poke/>`。这两种标签都通过 `supports('onebot:poke')` 查询发送能力。

**实现社区适配器时**，可以照着这条发送链路接入自己的元素：

1. 在机器人的 `supports(capability, type?)` 中报告当前编码器支持的元素。已知目标时可传 `private`、`group` 或 `channel`。模型会收到相对于标准元素的缺项，以及该账号的 `replyElements` 中声明的平台扩展用法。扩展声明通过 `description`、`example` 和可选的 `attributes`、`body` 说明写法。
2. 在 `createMessageEncoder()` 中为每次发送创建一个 `MessageEncoder`。框架按顺序交付元素树，编码器负责校验目标、读取媒体和调用平台上传及发送接口。插件查询 `bot.supports('image')` 即可判断是否能发图。
3. 由适配器决定拆条时机。例如，OneBot 收到「文字 → 戳一戳 → 文字」时，先发前面的文字，再执行戳一戳，最后发余下的文字。对于无法渲染的动作，保留它前后的正文。

## 存储与会话流水

业务数据使用 `ctx.database` 注册表模型并读写。`ctx.chatLog.read(target, day)` 读取指定会话当天的聊天流水；`await ctx.chatLog.append(target, who, text, userId)` 返回写入是否成功。`ctx.logger` 的读者是排查问题的维护者。需要后续补读的对话应写入聊天流水。[表模型、查询和驱动迁移](./database)

## 控制台与适配器

- 设置页可由 Schema 生成。有自定义面板时，在清单中用 `aurabot.panel` 指向打包好的前端。通过 `ctx.server.post` 等方法注册面板路由，使用 `ctx.server.body(request)` 读取请求体。[TSX 面板示例](../dev/panel)
- 从 `2.0.0-beta.56` 起，`Schema.array(Schema.object({ prefix: Schema.string() })).role('table')` 支持在行尾上移、下移和删除。点击右上角「添加行」新增记录。表格右上角的「更多操作」可编辑整张表的 JSON、撤销更改或恢复默认值。
- 独立工作台入口用 `ctx.page({ path, name, icon, order, url })` 注册。`ctx.theme(id, theme)` 注册颜色与侧栏、路径栏等外观。插件停止时，对应注册随实例释放。
- 适配器在清单中声明 `aurabot.kind` 和 `aurabot.platforms`，通过 `ctx.adapter(spec, config)` 注册。连接后返回 Bot。收到新消息时通过 `runtime.emitSatori(event, context?)` 上报 [Satori 消息创建事件](https://satori.chat/zh-CN/protocol/events.html)。框架根据当前连接补齐登录信息和缺失的序号，校验账号后按原有接入范围和权限分发。旧适配器的 `runtime.emitMessage` 仍可使用，框架会将其转换成同一种事件。编辑、撤回等通知沿用 `runtime.emitEvent(name, payload)`。

下面是一个频道消息示例。

~~~ts
runtime.emitSatori({
  type: 'message-created',
  channel: { id: 'channel-7', type: 0 },
  guild: { id: 'guild-1' },
  user: { id: 'user-8', name: '小明' },
  member: { nick: '小明同学' },
  message: { id: 'msg-9', content: '你好 <at id="123"/>' },
}, { scope: 'channel' })
~~~

`channel.type` 为 1 时是私聊，频道 ID 和对方的用户 ID 可以不同。普通群聊用 0，按频道路由的平台再指定 `scope: 'channel'`。需要回复固定父消息时在第二个参数传入 `replyTo`，它与用户引用的 `session.quote` 独立。原始平台数据可放在 `raw`。

`session.event.message.content` 使用 [Satori 消息编码](https://satori.chat/zh-CN/protocol/message.html)，传入纯文本时需要转义 `&`、`<` 和 `>`。插件读取纯文本用 `session.content`，读取解析后的消息段用 `session.elements`。成功发送后，`ctx.on('send', receipt => …)` 的 `receipt.event` 提供同一结构的消息资源，不会再次触发入站消息。

本机托管前端时，把创建 HTTP 服务的函数交给 `ctx.page()`。框架在监听成功后公布入口，插件卸载时移除页面并关闭连接。

~~~ts
import { createServer } from 'node:http'

const page = await ctx.page({
  path: '/hello', name: 'Hello', entry: '/',
  createServer: () => createServer((_req, res) => res.end('Hello')),
})
ctx.logger.info(page.url)
~~~

框架在本机回环地址 `127.0.0.1` 上分配空闲端口，重启或重载后端口可能变化。需要提前撤下页面时调用 `page.dispose()`。已有外部页面仍可用 `ctx.page({ path, name, url })` 注册。

主框架的 `packages/sdk/API.md` 还收录了模型服务、媒体、浏览器、平台事件和驱动契约。开发时请对照目标版本源码中的类型声明。[主框架插件接口与 API 手册](https://github.com/aureth-labs/dsh-aurabot/tree/v2/packages/sdk)

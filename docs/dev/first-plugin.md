# 写第一个插件

使用 AI 编程时，可提供 [llms.txt](/llms.txt) 和[示例提示词](./anatomy)。

在[主框架 v2](https://github.com/aureth-labs/dsh-aurabot/tree/v2) 根目录运行 `pnpm install --frozen-lockfile`。已有插件仓库可直接[在本机加载](./module-quickstart)。

## 创建自己的插件仓库

打开 [AuraBot 插件模板](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template)，点击 **Use this template**，在个人账号或组织下新建仓库。以下以 `alice/my-bots` 中的「天气查询」插件为例。

| 用途 | 示例 | 填写规则 |
| --- | --- | --- |
| GitHub 仓库地址 | `alice/my-bots` | 仓库网址中 `github.com/` 后的所有者和仓库名。组织仓库用组织名，个人昵称不参与路径。 |
| 本地插件仓库 | `plugins/alice/my-bots` | 主框架下的 `plugins/<所有者>/<仓库名>`，在这里提交插件代码。 |
| 插件标识 | `weather` | 1 至 39 个小写英文字母、数字或短横线，不能以短横线开头。 |
| 插件显示名 | 天气查询 | 控制台显示的名称，最多 40 个字符。 |

在主框架根目录运行以下命令。开发模式会执行插件代码，请仅克隆可信仓库。

~~~sh
pnpm clone
~~~

分别输入 `alice` 和 `my-bots`，也可直接运行 `pnpm clone alice/my-bots`。克隆后在主框架根目录创建插件。

~~~sh
pnpm new weather
~~~

1. 选择仓库，可输入列表编号或 `alice/my-bots`。
2. 回车接受插件名 `weather`，或输入其他名称。直接运行 `pnpm new` 时须填写名称。
3. 填写显示名称，例如「天气查询」。
4. 选择是否涉及独立前端。普通配置表单由 Schema 生成，直接回车即可。选择 `y` 后还会生成 `client/Panel.tsx` 和前端构建脚本。

插件位于 `plugins/alice/my-bots/modules/weather/`，包名为 `@alice/weather`。不要与内置插件或同一 GitHub 账号下的其他插件重名。

`examples/auto-reply/` 是完整示例，开发模式和[发布流程](./build-release#release-scope)均跳过它。新模板按上述步骤操作后仅加载和发布 `modules/weather/`。

在 `plugins/alice/my-bots` 根目录执行 `pnpm install`，确认 `aurabot` 链接到了当前主框架的 `packages/sdk`。新插件与更新的锁文件一起提交到插件仓库。发布前按[构建与发布插件](./build-release)检查类型、测试和 ZIP。

## 在沙盒里调用

1. 回到主框架根目录运行 `pnpm dev`。如果开发实例已启动，直接使用它。
2. 在目标分组点击「添加配置 → 添加插件」，搜索并添加「天气查询」，保存后启用。
3. 在「概览」的沙盒私聊发送 `/weather`，应收到「你好」。若已修改指令前缀，请替换 `/`。
4. 切到沙盒群聊，打开输入框旁的「对话设置」，将发言角色改为 `user`，检查普通群友能否使用指令。

<ConsoleFigure src="/console/dev/sandbox-speaker.webp" alt="① 概览　② 打开「对话设置」　③ 把发言角色改为 user　④ 点「完成」后测试普通成员权限" />

将 `src/index.ts` 中 `apply` 的指令注册代码替换为以下内容。保存后再次发送 `/weather`，应收到「天气插件已加载」。

~~~ts
ctx.command('weather').action(async ({ session }) => {
  await session.send('天气插件已加载')
})
~~~

修改后框架自动重载插件。`pnpm dev` [优先加载同 ID 的开发源码](./module-quickstart#同一插件有两个版本时)。若未生效，在「依赖管理」核对「开发源码」标记，检查安全模式和插件开关。额外依赖在插件仓库安装。

## 保存自己的工作

主框架忽略 `plugins/` 目录。运行 `cd plugins/alice/my-bots` 进入独立仓库，用 `git remote -v` 核对远程地址后再提交和推送。

[查看本地加载步骤](./module-quickstart) · [给插件加配置面板](./panel)

<span id="平台范围、消息与任务-v2-beta-32-起"></span>

## 平台范围、消息与任务

V2 beta.32 起支持按平台限定插件范围。简单指令可跳过以下扩展示例。

从 `aurabot` 导入 `h`、`Schema` 和类型，构建时保留导入，由宿主加载。跨平台消息使用 Satori 元素，如 `h.text(text)`、`h.image(url)`、`h.voice(url)` 和 `h.quote(messageId)`。富媒体和合并转发使用 Satori XML，适配器不支持时降级为普通消息。请勿将用户文本拼入 XML 或向通用会话发送 CQ 码。

整个插件只供 QQ 使用时，在 `package.json` 的 `aurabot` 对象中声明 `"platforms": ["qq", "onebot"]`。通用插件声明 `["*"]`。命令可能仍出现在管理页面，实际匹配、消息中间件和聊天工具按会话平台过滤。通用插件中的 QQ 专用部分用子上下文注册。仍需核对账号、群角色和接口权限。

~~~ts
import { h, type Ctx } from 'aurabot'

export function apply(ctx: Ctx) {
  const qq = ctx.platform('qq', 'onebot')
  qq.command('示例').action(() => h.text('这是 QQ 限定命令'))
  qq.tool(({ target }) => !target ? [] : [{
    name: 'qq_target_info',
    description: '查看当前 QQ 会话类型，不发消息',
    properties: {},
    execute: () => ({ type: target.type }),
  }])
}
~~~

### 聊天工具按需加载

`ctx.tool` 注册的常用工具可保留完整定义。低频工具可在入口导出 `toolSummary`，或为单个工具设置 `summary`（如 `summary: "查询本群订阅的 UP 主"`）。模型先看到短名和简述，需要时再加载参数。

以下声明放在洛克王国插件入口，按本轮可用工具生成概览。

~~~ts
export const toolSummary = ({ tools }: { tools: readonly string[] }) =>
  tools.includes('roco_merchant_subscribe')
    ? '查询洛克王国远行商人商品，查看、添加或取消群播报订阅。'
    : '查询洛克王国远行商人当前商品、价格与限购。'
~~~

| 当前会话里的工具 | 主模型看见什么 |
| --- | --- |
| 因平台、权限或服务状态被过滤 | 看不到这些工具。若没有可加载的工具，该插件也没有概览。 |
| 可用，插件和工具均未声明概览，或该工具设了 `always: true` | 直接看到完整工具定义。 |
| 可用，插件声明了 `toolSummary` 或工具声明了 `summary`，且工具未设常驻 | 共享入口列出插件 ID 和每个工具的短名与用途。未写简述时提取描述首句，最多展示 32 字。展开后才看到完整定义。 |

例如查询本群订阅的 UP 主，主模型可调用 `aura-tool-load_tools`，传 `{"tools":["bili_dynamic"]}` 查看单个工具，或传 `{"plugins":["shangxueink/bilibili-dynamic"]}` 查看整组。加载只返回简短回执，所选工具的定义随同轮下一次模型请求发送。实际查询需调用 `aura-tool-bili_dynamic`，传 `actions="list"` 和本轮请求的 `messageId`。

已知完整名称和参数时可直接调用 `aura-tool-steam_friends`，例如 `{"actions":"subscription","action":"list","messageId":"本轮请求消息 ID"}`。直调不展开其他工具。框架逐次复核会话、发言人权限和插件状态，插件须校验业务参数和来源消息。

在入口导出 `toolGroups` 可合并相关工具。子工具仍用 `ctx.tool` 注册。

~~~ts
export const toolGroups = {
  shop: {
    summary: '查询商店和订阅',
    actions: { current: 'shop_current', list: 'shop_list' },
  },
}
~~~

宿主先过滤不可用的子工具，再将可用操作合并为 `aura-tool-shop`。每次用 `actions` 选择一项，其余参数沿用子工具定义。子工具不能占用 `actions` 字段。动态概览仍接收可用子工具的注册原名。

每个插件仅需一份概览，也可在 `apply` 中调用 `ctx.toolSummary(...)`。先在工具工厂过滤不可用操作。动态概览的 `tools` 仅含可按需加载的工具原名，无 `aura-tool-` 前缀。`toolNames` 仅登记名称，不启用按需加载。

`toolSummary` 控制聊天时的工具展示。`subscriptions` 依赖和来源注册决定[订阅推送中心](#统一订阅投递)能发现哪些来源。已配置的后台轮询和推送无需等待主模型展开工具。

### 后台任务

`ctx.setInterval(fn, ms, label)` 和 `ctx.setTimeout(fn, ms)` 均返回取消函数。间隔任务执行结束后才安排下一次。命名便于在「日志 → 后台任务」查看。以下代码放入 `apply`，由插件实现 `checkUpdates`、`organize` 和 `remind`。

~~~ts
const stop = ctx.scheduler.every('检查订阅', '60s', async signal => {
  signal.throwIfAborted()
  await checkUpdates(signal)
}, { timeoutMs: 30000 })
ctx.scheduler.cron('每日整理', '0 3 * * *', organize)
ctx.scheduler.at('单次提醒', Date.now() + 60000, remind)
~~~

- `every` 接受正整数毫秒数或带 `ms`、`s`、`m`、`h`、`d` 的间隔。`at` 接受 `Date` 或毫秒时间戳。
- `cron` 使用全局设置中的进程时区（默认跟随宿主）。切换时重算未到期的 `cron` 任务。五个字段依次为分、时、日、月、星期，支持星号、范围、逗号和步长。
- 调用 `stop()` 可提前取消任务。停用插件、热重载或关闭总开关时，框架会释放任务。超时或取消时，框架会中止 `signal`。请把它传给网络请求，并在写入或发送前再次检查。宿主无法强行中断同步代码。
- 调度只保存在内存中。重启后，插件要从存储恢复计划，重新检查到期时间和完成条件。

### 共享平台登录状态

社区插件「网上冲浪」提供 `platform-accounts` 服务，管理内容网站的登录状态。先安装并启用该插件。聊天消息仍由机器人收发。

在插件入口声明 `export const inject = ['platform-accounts']`，通过 `ctx.platformAccounts` 使用服务。如果只有部分功能需要网页登录，可以将它列为可选依赖，并在调用前检查服务是否存在。

~~~ts
import type { Ctx } from 'aurabot'

export async function readRanking(ctx: Ctx) {
  const accounts = ctx.platformAccounts
  if (!accounts) throw Error('请先启用网上冲浪')
  const site = '红果短剧'
  const status = accounts.status(site)
  if (status.busy || status.pending || status.retryAt > Date.now()) return []
  return accounts.withPage(site, async page => {
    await page.goto('https://hongguoduanju.com/rank/hot-drama')
    await page.waitForSelector('a[href*="series_id="]', { timeout: 6000 })
    return page.evaluate<string[]>(
      'Array.from(document.querySelectorAll("a[aria-label]"), a => a.getAttribute("aria-label")).slice(0, 10)'
    )
  }, ctx.signal)
}
~~~

- 抖音、小红书、小黑盒和红果短剧使用宿主机可见浏览器，不建议在无桌面服务器启用。各平台资料目录独立，同平台任务互斥，可复用空闲窗口。窗口可最小化，关闭窗口、回收闲置页或停用服务时释放资源。抖音和红果短剧可能频繁要求验证，默认仅勾选 B 站。
- `status(site).state` 为 `public` 仅表示公开页可读，`signedIn` 表示检测到账号标志。`pending === 'desktop'` 表示等待本机操作，`windowOpen` 表示窗口仍存在。新任务跳过忙碌或等待中的平台，并遵循 `retryAt`。
- `withPage(site, read, ctx.signal, onBlocked)` 遇到登录或人机验证时保留原页面最多 10 分钟，验证完成后继续。第四个参数收到 `login` 或 `verify` 时可以私聊提醒主人。发送前复核等待状态和 `updated`，避免过时通知。网络受限时等待冷却。不要执行群友提供的脚本，不要读取、转发或记录凭据。
- `check(site)` 检查状态，`openLogin(site)` 在宿主机打开登录页面或唤起等待中的窗口。由用户在宿主机完成操作。
- 「网上冲浪」支持 B 站扫码登录多个账号。声明依赖 `bilibili` 后可用 `ctx.bilibili`，也可用 `ctx.platformAccounts?.bilibili()` 获取同一服务。确认服务可用后，调用 `accounts()` 查询 UID，`account(uid)` 获取业务接口。
- 选择动态来源账号时使用 `accountUid: Schema.dynamic('bilibili.accounts').default('').title('动态来源账号')`。服务在打开下拉框时按最新登录状态生成候选项。使用前仍要核对 UID。空值仅在恰好一个账号时自动选择。多账号或原账号失效时请用户重新选择，不能擅自切换既有订阅。

### 统一订阅投递

「订阅推送中心」按服务依赖识别插件。面板显示实际订阅会话还需运行中的实例注册来源。

**1. 声明依赖**　在 `package.json` 的 `aurabot.requires` 追加 `subscriptions`，使框架在插件首次启动前即可识别。保留其他依赖和配置。

~~~json
{
  "aurabot": {
    "requires": ["subscriptions"]
  }
}
~~~

在入口的 `inject` 中追加 `subscriptions`，使插件在服务就绪后启动。

- 清单 `aurabot.requires` 或已加载的 `inject` 包含 `subscriptions` 时，框架自动标记 `usesSubscriptions: true`。仅在入口声明时，加载前可能不可见。
- 可选依赖也参与识别。如果使用 `inject = { optional: ['subscriptions'] }`，注册前要检查 `ctx.subscriptions` 是否存在。推送是核心功能时，建议使用下例的必需依赖。
- 候选资格与插件名、市场分类和 `kind: "service"` 无关，无需单独登记 ID。

**2. 提供聊天工具**　在 `usage` 中写明用法示例，用 `toolSummary` 概述按需加载的管理工具。仅在用户明确要求时创建订阅，分享链接或查询状态不触发订阅。

在 `apply` 中调用 `registerTool(ctx, saveBinding)`。由插件实现 `saveBinding`，按插件实例、来源、平台、机器人实例、登录账号、会话类型和会话 ID 保存订阅。重复请求应复用已有记录。

~~~ts
import { resolveSubscriptionTarget, subscriptionTargetFields, type Ctx, type Target } from 'aurabot'

export const inject = ['database', 'subscriptions']
export const toolSummary = '为当前机器人添加商店播报。'

export function registerTool(ctx: Ctx, saveBinding: (address: Target & { selfId: string }) => Promise<void>) {
  ctx.tool(turn => {
    if (!turn.session?.platformTurn || !(turn.session.authority >= 4)) return null
    return {
      name: 'stock_subscribe',
      description: '仅在用户明确要求订阅时开通商店播报。',
      properties: { ...subscriptionTargetFields },
      required: ['messageId'],
      async execute(args) {
        const result = await resolveSubscriptionTarget(ctx, turn, args)
        if (!result.ok) return result
        if (!result.valid()) return { ok: false, message: '请求已失效。' }
        await saveBinding({ ...result.target, selfId: result.selfId })
        return { ok: true, message: result.label + '已订阅商店播报。' }
      },
    }
  })
}
~~~

- `messageId` 必须取自本轮真实用户消息。`destination` 默认 `current`。`group` 须附原文中的 `groupId`，`private` 指请求者本人。不向模型开放 `platform`、`botId`、`selfId` 或 `userId`。异步查询后用 `result.valid()` 复核权限、账号和白名单。
- 仅用当前机器人查群，不能换用同平台其他账号。对照 `result.request.text` 区分群号、UID 和好友码。另提供列出和退订工具。查询、添加与取消均按完整会话键隔离。

**3. 注册来源并投递**　在 `apply` 中注册商店来源。插件实现 `listBindings` 和 `removeBinding`，读取和删除已保存的订阅。`shop/update` 为示例插件的商品更新事件。

~~~ts
const service = ctx.subscriptions!
service.register({
  name: '商店',
  features: [{ id: 'stock', name: '在售商品' }],
  origins: listBindings,
  async cancel({ feature, target, binding, valid }) {
    if (feature !== 'stock' || !valid()) return { ok: false, message: '请求已失效' }
    const removed = await removeBinding(target, binding, valid)
    return { ok: removed, message: removed ? '已取消本会话商店播报' : '订阅已变化，请重新查询' }
  },
})
ctx.on('shop/update', async event => {
  for (const source of await listBindings()) {
    await service.publish({ feature: 'stock', source, key: event.id, content: event.text })
  }
})
~~~

**按人订阅时，每人对应一个来源。** 同一实例内用 UP 主 UID 或 SteamID64 构造 `feature`，昵称仅供显示。文字和图片、开始和结束游戏均为同一来源的不同事件。

~~~ts
import type { SubscriptionSubject } from 'aurabot'

const rows = new Map<string, SubscriptionSubject>()
service.register({
  name: '玩家动态',
  emptyHint: '先在群内订阅玩家，再刷新来源。',
  features: (id) => id ? (rows.has(id) ? [rows.get(id)!] : []) : [...rows.values()],
})
~~~

动态来源用上例替换固定来源注册，按插件实例和玩家 ID 从数据库分组读取，每个来源一条记录。`features()` 列出全部来源，`features(id)` 在投递前复查，均支持异步返回。无订阅时返回空数组，保留插件入口。

- `id` 使用稳定值，如 `steam:76561197960389184`。`name` 显示昵称，`identity` 可显示完整账号，`description` 描述推送内容。
- `origins` 仅含此人的订阅会话，每项包括 `platform`、`botId`、`selfId`、`type` 和 `id`。可用订阅记录主键作为 `binding`。
- `publish` 的 `feature` 须与来源 `id` 一致。对每个真实订阅会话分别调用，以该会话为 `source`。中心仅向匹配地址发送。禁止自行广播或跨机器人转发。退订时同步移除待发项。

#### 按引用定位和取消

每次新增订阅时生成并保存唯一的 `binding`，例如用 `randomUUID()`。退订后再订要换新值，避免旧引用误删新订阅。固定来源通过 `origins` 返回绑定，动态来源放在各自的 `feature.origins` 中。未实现 `cancel` 或未提供 `binding` 时，中心无法代为退订。

在 `removeBinding` 的串行队列或事务中，核对实例、来源、平台、机器人 ID、登录账号 `selfId`、会话类型、会话 ID 和 `binding`。写入前再次调用 `valid()`，再删除对应订阅和待发任务。其他会话仍在订阅时，请保留共享监听。

- 平台确认投递后，中心在 `reports.json` 记录插件实例、来源 ID、显示名、会话、时间、订阅引用和各段消息 ID，不复制正文。每个中心保留近 30 天内最多 5000 条，独立于一天的发送去重记录。
- 群主或 4 级及以上用户可查询或取消当前会话的来源。当前机器人用 `getGuildMember` 核实群主身份，该身份不授予添加订阅或更改其他群的权限。
- 调用 `aura-tool-subscriptions` 时，传入本轮请求的 `messageId` 和以下 `actions` 之一。

| 操作 | 参数与结果 |
| --- | --- |
| `records` | 默认列出各已注册插件中本会话可查的来源。`mode` 可选 `duplicates`（重复来源）或 `recent`（按时间倒序查播报）。`quoted` 可定位引用。`page` 从 1 开始，每页 10 项，`hasMore` 为真时继续翻页。 |
| `deduplicate` | 仅在明确要求移除重复时调用一次。报告 `removed`、`skipped` 和 `unavailable`，必要时用 `duplicates` 复查。询问是否重复或要求梳理时只读，禁止循环退订代替合并。 |
| `cancel` | 仅在明确要求停止时调用。引用场景只需另传本轮 `messageId`。无引用时先查询，原样传回唯一匹配的 `ref`。同名须确认。消息 ID 缺失、引用过期或绑定已变时，不可凭昵称或正文删除。 |

`total` 为当前模式总项数，`subscriptions` 为本会话订阅记录数。`duplicateGroups` 和 `redundant` 分别统计重复来源数和冗余记录数。`unavailable` 非空表示清单不完整。

查重按平台、机器人实例、登录账号、会话类型、会话 ID、来源插件实例和 `feature.id` 匹配，不按名称、订阅人、相似播报或时间推断。Steam 用 SteamID64，B 站用 UP 主 UID。`origins` 的 `memberId` 指绑定的群成员，勿填代订者。同群多人订阅同一玩家复用绑定，跨群分别保存。

来源可实现 `deduplicate({ feature, target, bindings, valid })`，返回 `Promise<{ ok: boolean; removed: number }>`。在写入队列或事务中按目标和来源重读完整 `binding` 集合，逐项核对，写入前调用 `valid()`。保留一条有效记录和必要业务状态，仅删除同一目标的冗余记录。快照过期返回 `{ ok: false, removed: 0 }`。遇到暂停记录、绑定不明、策略或成员绑定冲突、缺少安全合并接口时，中心只报告，不直接删库。

中心在发送前复核白名单、登录账号、来源绑定和服务状态。重试同一事件时复用 `key`，回执按实例、来源、会话和事件去重，最多保存一天。`ok: true` 也可能表示此前已处理。请查看 `receipts` 确认本次实际送达的目标。平台未确认时仍可能重复送达。

使用 `ctx.llm` 时，框架自动记录调用来源，无需改写调用。

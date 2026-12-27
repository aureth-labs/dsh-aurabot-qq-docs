# 写第一个插件

使用 AI 编程时，先把 [llms.txt](/llms.txt) 和[示例提示词](./anatomy)交给助手。下面以创建一个独立插件仓库为例。

先在[主框架 v2](https://github.com/aureth-labs/dsh-aurabot/tree/v2) 根目录执行 `pnpm install --frozen-lockfile`。已有插件仓库可以直接[在本机加载](./module-quickstart)，无需再次创建。

## 创建自己的插件仓库

打开 [AuraBot 插件模板](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template)，点击 **Use this template**，在自己的 GitHub 账号或组织下新建仓库。下面假设你的 GitHub 用户名是 `alice`，个人资料里的昵称是「小爱」。你创建了一个名为 `my-bots` 的仓库，准备在里面写一个叫「天气查询」的插件。

| 用途 | 本文示例 | 你应该填什么 |
| --- | --- | --- |
| GitHub 仓库地址 | `alice/my-bots` | 仓库网址中 `github.com/` 后的所有者和仓库名。组织仓库用组织名，个人昵称不参与路径。 |
| 本地插件仓库 | `plugins/alice/my-bots` | 主框架下的 `plugins/<所有者>/<仓库名>`，在这里提交插件代码。 |
| 插件标识 | `weather` | 用于目录和包名的英文标识。 |
| 插件显示名 | 天气查询 | 用户在控制台看到的名称。 |

在已安装好依赖的 AuraBot V2 主框架根目录执行以下命令。开发模式会运行仓库里的插件代码，请只克隆可信的仓库。

~~~sh
pnpm clone
~~~

分别输入 GitHub 用户名 `alice` 和仓库名 `my-bots`。也可以直接运行 `pnpm clone alice/my-bots`。克隆完成后，在主框架根目录继续执行以下命令。

~~~sh
pnpm new weather
~~~

1. 选择仓库，可输入列表编号或 `alice/my-bots`。
2. 确认插件名。回车接受 `weather`，也可以输入其他名称。直接运行 `pnpm new` 时需要填写名称。
3. 填写显示名称，例如「天气查询」。
4. 选择是否涉及独立前端。普通配置表单由 Schema 生成，直接回车即可。选择 `y` 后还会生成 `client/Panel.tsx` 和前端构建脚本。

插件位于 `plugins/alice/my-bots/modules/weather/`，包名为 `@alice/weather`。同一 GitHub 账号下的多个仓库应使用不同的插件名。

模板里的 `examples/auto-reply/` 展示了完整的自动回复插件。可以留着参考，开发模式和[发布流程](./build-release#release-scope)都会跳过它。按上面的步骤操作后，仓库里只有 `modules/weather/` 会参与加载和发布。

在 `plugins/alice/my-bots` 根目录执行 `pnpm install`，确认 `aurabot` 链接到了当前主框架的 `packages/sdk`。新插件与更新的锁文件一起提交到插件仓库。回到主框架根目录运行 `pnpm dev`。发布前按[构建与发布插件](./build-release)检查类型、测试和 ZIP。

## 在沙盒里调用

先用私聊验证指令能否执行，再切到沙盒群聊检查不同身份的权限。在「概览」输入框旁的「对话设置」中将发言角色改为 user，即可测试普通群友。

<ConsoleFigure class="figure-medium" src="/console/dev/sandbox-speaker.webp" alt="「发言角色」决定下一条消息的发送者。图中选中了 admin，测试普通成员请切换到 user。" />

对于上面用 `pnpm clone` 创建的嵌套仓库，在主框架根目录运行 `pnpm dev`。如果主框架已经在开发模式运行，继续用当前实例即可。在目标分组点击「添加配置 → 添加插件」，搜索刚创建的插件并添加配置，填写和保存后手动启用。在聊天沙盒发送 `/weather`，默认回复「你好」。自定义过指令前缀时请使用自己的前缀。

打开新插件的 `src/index.ts`，将指令改成下面的写法，保存后再发一次。

~~~ts
ctx.command('weather').action(async ({ session }) => {
  await session.send('天气插件已加载')
})
~~~

主框架会重新加载修改过的插件。`pnpm dev` [优先加载同 ID 的开发源码](./module-quickstart#同一插件有两个版本时)。在「依赖管理」确认有「开发源码」标记，再检查安全模式和插件开关。插件需要额外的第三方依赖时，在插件仓库中安装。

## 保存自己的工作

从主框架根目录执行 `cd plugins/alice/my-bots`，再用 `git remote -v` 确认远程地址指向自己的插件仓库，然后提交和推送。主框架的 Git 会忽略整个 `plugins/` 目录，插件仓库独立记录变更。

[查看本地加载步骤](./module-quickstart) · [给插件加配置面板](./panel)

## 平台范围、消息与任务（V2 beta.32 起）

插件从 `aurabot` 导入 `h`、`Schema` 和类型。构建时保留这个导入，交给宿主加载。跨平台插件使用 Satori 元素。文字用 `h.text(text)` 包裹，图片用 `h.image(url)`，语音用 `h.voice(url)`，引用用 `h.quote(messageId)`。富媒体和合并转发应按 Satori XML 结构组织，先检查目标适配器是否支持，必要时降级为普通消息。不要把用户文本拼进 XML，也不要向通用会话发送 CQ 码。

整个插件只供 QQ 使用时，在 package.json 的 aurabot 对象中声明 `"platforms": ["qq", "onebot"]`。通用插件声明 `["*"]`。命令可能仍出现在管理页面，实际匹配、消息中间件和聊天工具按会话平台过滤。通用插件中的 QQ 专用部分用子上下文注册。仍需核对账号、群角色和接口权限。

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

插件通过 `ctx.tool` 注册工具后，可以决定哪些工具需要主模型随时看见。经常要主动使用的工具（如计划提醒）可以常驻。查询商店、管理订阅这类有明确使用时机的工具，建议在入口导出一句 `toolSummary`。或给单个工具写 `summary`，如 `summary: "查询本群订阅的 UP 主"`。闲聊时只需给主模型工具短名和简述，省下反复发送完整工具说明和参数结构的输入 Token。

例如，洛克王国插件可以根据本轮实际可用的工具调整概览。把下面的声明放在注册了这些工具的插件入口中。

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

当群管理员问「本群订阅了哪些 UP 主？」时，如不确定参数，主模型调用 `aura-tool-load_tools`，传入 `{"tools":["bili_dynamic"]}` 查看动态订阅工具，或传 `{"plugins":["shangxueink/bilibili-dynamic"]}` 查看整组。下一步主模型读取当前可用的操作及参数，再调用 `aura-tool-bili_dynamic`，传入 `actions="list"` 和本轮请求的 `messageId`。加载本身不会执行查询，也不会添加或取消订阅。

如果模型已经知道完整工具名和参数，可以直接调用 `aura-tool-steam_friends`，例如查询订阅时传入 `{"actions":"subscription","action":"list","messageId":"本轮请求消息 ID"}`。直调不会展开同一插件的其他工具。框架每次都会复核当前会话、发言者权限和插件状态。插件仍需校验业务参数及来源消息。

相关工具可在入口具名导出 `toolGroups`，例如 `export const toolGroups = { shop: { summary: '查询商店和订阅', actions: { current: 'shop_current', list: 'shop_list' } } }`。仍用 `ctx.tool` 注册子工具。宿主先过滤不可用的子工具，再把可用操作合并为一个折叠工具 `aura-tool-shop`。每次调用用 `actions` 选择一项操作，其余参数沿用对应子工具的定义。子工具不能占用 `actions` 字段。动态概览仍接收可用子工具的注册原名。

一个插件只需提供一份概览，也可以在 `apply` 中调用 `ctx.toolSummary(...)`。动态概览收到的 `tools` 只包含当前可按需加载的工具名，不带 `aura-tool-` 前缀。请先在工具工厂中过滤不可用的操作，再写概览。单独导出 `toolNames` 只用于登记工具名，不能开启按需加载。

`toolSummary` 控制聊天时的工具展示。`subscriptions` 依赖和来源注册决定[订阅推送中心](#统一订阅投递)能发现哪些来源。已配置的后台轮询和推送无需等待主模型展开工具。

### 后台任务

`ctx.setInterval(fn, ms, label)` 和 `ctx.setTimeout(fn, ms)` 均返回取消函数。推荐给业务任务起名，便于在「日志 → 后台任务」中查看。一次执行结束后才排下一次。示例中的任务定义应放在插件 apply 内。

~~~ts
const stop = ctx.scheduler.every('检查订阅', '60s', async signal => {
  signal.throwIfAborted()
  await checkUpdates(signal)
}, { timeoutMs: 30000 })
ctx.scheduler.cron('每日整理', '0 3 * * *', organize)
ctx.scheduler.at('单次提醒', Date.now() + 60000, remind)
~~~

间隔可用正整数毫秒或 ms、s、m、h、d。cron 使用宿主本地时区，顺序为分、时、日、月、星期，支持星号、范围、逗号和步长。at 接收 Date 或毫秒时间戳。停止插件、热重载或关闭总开关时释放任务。手动提前取消可调用 stop()。超时或取消会中止 signal，请传给网络请求并在产生副作用前再次检查。宿主不能强行中断同步代码。调度注册只在内存中存在，重启需从插件存储恢复业务计划，重新检查到期时间和完成条件。

### 共享平台登录状态

需要浏览抖音、小红书、小黑盒或红果短剧时，在插件入口声明 `export const inject = ['platform-accounts']`，通过 `ctx.platformAccounts` 使用内置「平台账号管理」。只在部分功能需要网页登录时可改为可选依赖并检查服务是否存在。它管理内容网站的登录状态，聊天消息收发仍由各自的机器人处理。

~~~ts
import type { Ctx } from 'aurabot'

export async function readRanking(ctx: Ctx) {
  const accounts = ctx.platformAccounts
  if (!accounts) throw Error('请先启用平台账号管理')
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

- 抖音、小红书、小黑盒、红果短剧只使用运行 AuraBot 的电脑上的可见浏览器。每个平台有独立的资料目录，单平台任务互斥。窗口可最小化，同一平台可复用空闲窗口。关闭窗口、浏览器服务回收闲置页或停用服务时释放资源。无桌面的服务器不建议启用。抖音和红果短剧可能频繁要求人机验证，网上冲浪默认仅勾选 B 站。
- `status(site)` 的 `public` 只表示能读公开页面，`signedIn` 表示检测到账号标志。`pending === 'desktop'` 表示正在等待本机操作，`windowOpen` 表示窗口仍存在。新任务跳过忙碌、等待中的平台，并遵循 `retryAt`。
- `withPage(site, read, ctx.signal, onBlocked)` 遇到登录或人机验证时保留原页面最多 10 分钟，验证完成后继续。第四个参数收到 `login` 或 `verify` 时可以私聊提醒主人。发送前复核等待状态和 `updated`，避免过时通知。网络受限时等待冷却。不要执行群友提供的脚本，不要读取、转发或记录凭据。
- `check(site)` 检查状态，`openLogin(site)` 在宿主机打开登录页面或唤起等待中的窗口。由用户在宿主机完成操作。
- B 站多账号由「平台账号管理」提供，保留原生扫码。依赖 `bilibili` 后可用 `ctx.bilibili`，也可通过 `ctx.platformAccounts.bilibili()` 取得同一个服务。调用 `accounts()` 查询可用 UID，用 `account(uid)` 取得业务接口。
- 选择动态来源账号时使用 `accountUid: Schema.dynamic('bilibili.accounts').default('').title('动态来源账号')`。服务在打开下拉框时按最新登录状态生成候选项。使用前仍要核对 UID。空值仅在恰好一个账号时自动选择。多账号或原账号失效时请用户重新选择，不能擅自切换既有订阅。

### 统一订阅投递

「订阅推送中心」是内置服务。接入时要分清两个问题。**哪些插件能提供推送？** 框架读取插件的服务依赖。**哪些订阅正在投递？** 只读面板显示运行中的实例注册的来源及实际订阅会话。

**第一步，声明依赖。** 在 `package.json` 的 `aurabot.requires` 中追加 `subscriptions`。下面只展示相关字段，保留原有依赖和其他配置。这样即使插件已安装但从未启动，框架也能从清单识别它。

~~~json
{
  "aurabot": {
    "requires": ["subscriptions"]
  }
}
~~~

在插件入口的 `inject` 中也加入 `subscriptions`，让运行时在服务就绪后再启动插件。已有 `inject` 时合并到原声明中。

- 框架生成插件状态时，只要清单 `aurabot.requires` 包含 `subscriptions`，或当前插件定义的 `inject` 声明了这个服务，就会标记 `usesSubscriptions: true`。这个字段由框架计算，无需手填。仅写在入口代码里的依赖在入口加载前可能不可见。
- 可选依赖也参与识别。如果使用 `inject = { optional: ['subscriptions'] }`，注册前要检查 `ctx.subscriptions` 是否存在。推送是核心功能时，建议使用下例的必需依赖。
- 插件名、市场分类和 `kind: "service"` 都不决定候选资格。面板只识别声明了订阅服务依赖的插件，无需单独登记插件 ID。

**第二步，提供聊天工具。** 在配置页 usage 给出一句能直接仿用的示例。用 toolSummary 声明能力概览，将管理工具按需加载，避免普通聊天附带整组参数。先区分查询与订阅，分享链接或询问当前状态不能自动建立订阅。

以下是接入片段。saveBinding 由插件实现，按插件实例、来源、平台、机器人实例、登录账号、会话类型和会话 ID 幂等写入数据库。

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

- messageId 必须来自本轮真实用户消息。destination 默认为 current，也可传 group 并填写原文中的 groupId，或传 private 指向请求者本人。不给模型提供 platform、botId、selfId 或 userId 参数。权限、账号和白名单在异步查询后仍需通过 result.valid() 复核。
- 只在当前会话机器人上查群，不能替换为同平台另一账号。校验来源标识也要核对 result.request.text，避免把群号当作 UID 或好友码。另提供列出和退订工具。查询、添加、取消均按完整会话键隔离。

**第三步，注册来源并投递。** 在 apply 中取得 const service = ctx.subscriptions!。固定商店可使用下面的形式，listBindings 读取上一步持久化的完整会话地址，event 是当前刷新事件。

~~~ts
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

**按人订阅时，每个人是一个来源。** 在同一个插件实例中，使用稳定的 UP 主 UID 或 SteamID64 作为 feature 的一部分。昵称只用于显示。文字和图片、开始游戏和结束游戏都属于对应人的事件，不要用这些事件类型划分来源。

~~~ts
import type { SubscriptionSubject } from 'aurabot'

const rows = new Map<string, SubscriptionSubject>()
service.register({
  name: '玩家动态',
  emptyHint: '先在群内订阅玩家，再刷新来源。',
  features: (id) => id ? (rows.has(id) ? [rows.get(id)!] : []) : [...rows.values()],
})
~~~

上例替换固定来源注册。实际项目从数据库按插件实例和玩家 ID 分组，返回一个来源一条记录。features() 用于列出全部来源，features(id) 用于投递前复查，支持异步返回。没有订阅时返回空数组，保留插件入口。

- id 使用如 steam:76561197960389184 的稳定值。name 显示昵称，identity 可显示完整账号，description 描述会推送什么。
- origins 只放此人的订阅会话，每项包含 platform、botId、selfId、type 和 id。建议把持久的订阅记录主键作为 binding，退订后重新订阅应生成新的主键。
- publish 的 feature 必须和来源 id 一致，source 填此来源的一个真实订阅会话。每个真实订阅会话独立发布，中心仅向匹配的地址发送。不要自行广播或跨机器人转发。退订后同步移除相应待发项。

**按引用定位和取消。** 每次新增订阅都生成独立、持久的 binding，例如 randomUUID()。退订再订时换新值。固定来源通过 origins 返回，动态来源放进每个 feature 的 origins。上例的 removeBinding 由插件实现，需在串行队列或事务内核对实例、来源、平台、机器人 ID、登录账号 selfId、会话类型、会话 ID 和 binding。写入前再次调用 valid()，删除对应订阅和待发任务。其他会话仍在订阅时，不要停止共享监听。未实现 cancel 或未提供 binding 时，中心只记录和展示来源。

- 平台确认投递后，中心在 reports.json 保存插件实例、来源 ID、显示名、会话、时间、订阅引用和各段消息 ID，不复制播报正文。按中心保留最近 30 天内最多 5000 条，独立于一天的发送去重记录。
- 群主或权限 4 及以上的用户可查询或取消当前会话的来源。群主身份由当前机器人调用 getGuildMember 核实，不能借此添加订阅或更改其他群。
- 模型按需调用 `aura-tool-subscriptions`，传入 `actions="records"`、本轮请求的 `messageId` 和可选的 `mode`、`page`。默认跨已注册插件列出本会话有权查看的来源。mode 取 duplicates 时只看重复来源，recent 按时间倒序查播报。每页 10 项，page 从 1 开始，hasMore 为真时继续翻页。quoted 可定位引用。total 是当前模式的总项数，subscriptions 是本会话订阅记录数，duplicateGroups 和 redundant 分别统计重复来源数与多出的记录数。unavailable 非空时说明清单不完整。
- 只问「有没有重复」或「梳理订阅」时只读。明确说「帮我梳理一下本群订阅，移除重复」时，调用一次 `aura-tool-subscriptions`，传入 `actions="deduplicate"` 和原请求的 `messageId`。汇报 removed，说明 skipped 和 unavailable，必要时用 duplicates 复查。不要按名称、订阅人、相似播报或时间猜测重复，不得用循环退订替代合并。
- 中心按平台、机器人实例、登录账号、会话类型、会话 ID、来源插件实例、feature.id 判断重复。Steam 使用 SteamID64，B 站使用 UP 主 UID。origins 可提供 memberId 表示绑定的群成员，不要填代订者。相同玩家被多人订阅到同一群时复用已有绑定，另一个群单独保存。
- 来源可实现 deduplicate({ feature, target, bindings, valid })，返回 Promise<{ ok: boolean; removed: number }>。在写入队列或事务里按当前目标和来源重读，逐项核对完整 binding 集合，写入前再调用 valid()。保留一条有效记录及必要业务状态，只删除同一目标的冗余记录。若快照过期，返回 { ok: false, removed: 0 }。暂停记录、绑定标识不明确、推送策略或成员绑定冲突、无安全合并接口时中心只报告，不替插件直接删库。
- 明确要求停止时调用 `aura-tool-subscriptions`，传入 `actions="cancel"`。引用场景仅需附上当前请求的 `messageId`。无引用时先查询，再原样传回唯一匹配的 ref。同名先让用户确认。没有平台消息 ID、引用过期或遇到旧绑定，不能凭昵称、消息正文或模型猜测直接删除。

中心在发送前复核白名单、登录账号、来源绑定和服务状态。相同事件重试复用 key。回执按实例、来源、会话和事件去重，最多保存一天。ok 为 true 也可能代表已经处理，实际新增成功目标见 receipts。平台没有确认时可能重复送达。使用 `ctx.llm` 时框架会自动归属调用来源，开发者无需改写调用。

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

先用私聊验证指令能否执行，再切到沙盒群聊检查不同身份的权限。测试普通群友时，用「添加用户」新建测试身份，点击对应名字后再发消息。

<ConsoleFigure class="figure-medium" src="/console/dev/sandbox-speaker.webp" alt="「当前发言」显示下一条消息的发送者。图中仍是 Admin，不能代表普通成员的权限。" />

对于上面用 `pnpm clone` 创建的嵌套仓库，在主框架根目录运行 `pnpm dev`。如果主框架已经在开发模式运行，继续用当前实例即可。在聊天沙盒发送 `/weather`，默认回复「你好」。自定义过指令前缀时请使用自己的前缀。

打开新插件的 `src/index.ts`，将指令改成下面的写法，保存后再发一次。

~~~ts
ctx.command('weather').action(async ({ session }) => {
  await session.send('天气插件已加载')
})
~~~

主框架会重新加载修改过的插件。若未加载，请检查安全模式、插件开关和已安装的同 ID 插件。插件需要额外的第三方依赖时，在插件仓库中安装。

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

插件通过 `ctx.tool` 注册工具后，可以决定哪些工具需要主模型随时看见。经常要主动使用的工具（如计划提醒）可以常驻。查询商店、管理订阅这类有明确使用时机的工具，建议在入口导出一句 `toolSummary`。这样闲聊时只需给主模型一行概览，省下反复发送完整工具说明和参数结构的输入 Token。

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
| 可用，插件未声明 `toolSummary`，或该工具设了 `always: true` | 直接看到完整工具定义。 |
| 可用，插件声明了 `toolSummary`，工具未设常驻 | 默认在共享加载入口看到插件 ID 和一句概览。展开后才看到完整定义。 |

当群管理员问「本群订阅了哪些 UP 主？」时，主模型调用框架提供的 `aura-tool-load_tools`，传入概览里显示的 B 站插件 ID。下一步主模型读取当前有权使用的工具及参数，再调用查询工具。加载本身不会执行查询，也不会添加或取消订阅。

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

- 每个平台有独立的共享资料目录。同站同一时间只能执行一个任务，`withPage` 结束后框架回收浏览器。只传固定站点地址和受信任的脚本，不要把聊天内容拼进脚本，不要读取、转发或记录凭据。
- `status(site)` 读取最近检查结果。`public` 只说明能读公开页面，`signedIn` 表示检测到账号标志。`login`、`verify`、`restricted` 分别表示需要登录、人工验证和网络受限。当 `pending` 为 `remote`，原页面仍在等待人工处理。新任务应跳过正在使用的平台并遵循 `retryAt`。
- `withPage(site, read, ctx.signal, onBlocked)` 在原页面暂停，完成验证后继续。可选的第四个参数同步收到 `login` 或 `verify`，可提醒主人到面板处理。回调不应重开页面，异步通知发送前应复核 `interactionId` 是否仍有效。网络受限时等待冷却。
- 其他网站可声明依赖 `puppeteer`，调用 `const ticket = ctx.puppeteer.requestInteraction(page, { title: '确认登录', signal: ctx.signal, check: async () => await page.evaluate(() => !!document.querySelector('[data-signed-in="true"]')) })`。将选择器换成本站真实的登录成功标志。使用本服务启动、具有固定视口的独立 HTTPS 页面。等待 `await ticket.done`，只在结果为 `completed` 时继续。其余结果为 `cancelled`、`timeout` 和 `closed`。可用 `ticket.cancel()` 取消。通用服务只交还控制权，调用者在 finally 中关闭自己创建的浏览器。
- 使用已登录的所有者控制台，打开「平台账号管理 → 继续验证」，也可从「浏览器 → 远程浏览器」接管同一页面。Linux 无需桌面。在「全局设置 → 局域网访问」启用 DSH Pocket，打开显示的 HTTP 地址，按提示完成 Pocket 验证并登录 DSH 所有者控制台。远程浏览器复用该会话，无需单独配置 HTTPS。HTTP 不加密画面和输入，请仅在可信局域网使用。每个页面只允许一个窗口操作。手机可先放大，再用「移动画布」定位，点「恢复操作」后操作网页。收起窗口可重新接管，取消任务会结束本轮。空闲 5 分钟或累计 10 分钟后会话过期。
- `check(site)` 主动检查，`openLogin(site)` 在 WebUI 开始或接回登录。让主人在「平台账号管理」扫码或亲自完成验证。不要向群聊发送登录二维码，不要向模型传入验证码、二维码或完整登录页。
- B 站继续使用 `ctx.bilibili` 的多 UID 服务，也可通过 `ctx.platformAccounts.bilibili()` 取得同一个服务。先用 `accounts()` 确认配置的 UID，调用 `account(uid)` 取得该账号的业务接口。

### 统一订阅投递

「订阅推送中心」是内置服务。接入时要分清两个问题。**哪些插件能提供推送？** 框架读取插件的服务依赖。**现在有哪些来源可以连线？** 画布读取运行中的插件实例注册的 `features`。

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

**第二步，注册来源。** 在 `apply` 中调用 `ctx.subscriptions.register()`。画布按实例列出已注册的来源，按当前筛选结果统计 `features` 条数。仅声明依赖不会产生可连线的来源。停用插件会自动注销该实例，面板仍能显示已安装的候选插件。重新启用时使用相同的实例和来源 ID 才能沿用原有连线。

推送目标由中心管理。不要向用户索取目标 ID，也不要在服务停止或投递失败后自行发消息。

~~~ts
import { h, type Ctx } from 'aurabot'

export const inject = ['subscriptions']

export function apply(ctx: Ctx) {
  const service = ctx.subscriptions!
  service.register({
    name: '商店更新',
    features: [{ id: 'stock', name: '补货通知', description: '商品到货时推送库存变化' }],
  })
  ctx.on('stock/update', async (item) => {
    if (!service.configured('stock')) return
    const result = await service.publish({
      feature: 'stock',
      key: 'stock:' + item.eventId,
      content: [h.text(item.title)],
      expiresAt: item.time + 86400000,
    })
    if (!result.ok) ctx.logger.warn('补货通知未确认')
  })
}
~~~

示例中的 stock/update 表示业务事件，请接入自己的数据源。全服唯一的商店使用固定的 features 数组即可。configured(feature) 返回 true 表示有自定义连线，false 表示已暂停，undefined 表示沿用默认会话订阅。固定来源可以用 origins() 声明默认会话，没有默认会话时只向画布上的自定义目标发送。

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

上例替换固定来源注册。实际项目从数据库按插件实例和玩家 ID 分组，返回一个来源一条记录。features() 用于列出全部来源，features(id) 用于保存和投递前复查，支持异步返回。没有订阅时返回空数组，保留插件入口。

- id 使用如 steam:76561197960389184 的稳定值。name 显示昵称，identity 可显示完整账号，description 描述会推送什么。
- origins 只放此人的订阅会话，每项包含 platform、botId、selfId、type 和 id。建议把持久的订阅记录主键作为 binding，退订后重新订阅应生成新的主键。
- publish 的 feature 必须和来源 id 一致，source 填此来源的一个真实订阅会话。默认模式逐会话发布，仅投递到该会话。自定义模式由中心按这个来源的连线分发，同一事件复用同一个 key。不要自行广播或把所有人的会话合并。


只有白名单内的目标可以参与投递。每条连线独立判断概率，再逐个发送或随机抽取一个，重叠目标只发一次。相同事件重试必须复用 key，中心最多保存一天的选择和回执，过期后由来源停止重试。ok 为 true 也可能代表概率未命中或已处理，实际新增成功目标见 receipts。框架按账号重新检查白名单，离线或平台未确认时可在有效期内重试，未确认的消息仍可能重复。使用 `ctx.llm` 时框架会自动归属调用来源，开发者无需改写调用。

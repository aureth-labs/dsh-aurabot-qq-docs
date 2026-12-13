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

### 统一订阅投递

安装并启用社区服务「订阅推送中心」后，来源插件可使用 `ctx.subscriptions.publish`。插件只负责检测业务事件并保存订阅，不接受模型指定任意投递目标。source 来自实际已授权的订阅会话，必须包含 platform、botId、type、id。相同事件重试必须复用 key。

~~~ts
const service = ctx.subscriptions
if (!service) return
const result = await service.publish({
  source,
  key: 'post:' + postId,
  content: [h.text(title), h.image(cover)],
  expiresAt: publishedAt + 86400000,
})
if (result.ok) await markSent(postId)
~~~

路由按来源插件实例和原会话匹配。配置接收人时只能选择在线账号下明确列出的白名单群或私聊。全量模式逐目标记录成功，随机模式首次选择后固定。重试由来源插件在有效期内重新提交，服务会限制重试频率并跳过已确认目标。平台没有确认时仍可能发生重复投递。B站动态、Steam 和洛克王国订阅在未启用服务时沿用原先的订阅目标。使用 `ctx.llm` 时框架会自动归属调用来源，开发者无需改写调用。

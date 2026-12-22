# 插件结构

如果打算用 AI 编程，先把 [llms.txt](/llms.txt) 发给编程助手。它包含主框架接口、最小示例、测试和发布步骤。可以附上这段要求，再把示例功能换成自己的需求。

> 请先读完 llms.txt，检查当前主框架和插件仓库的目录。用模板写一个「问候」插件，收到 /hello 时回复可配置的问候语。从 aurabot 导入接口。完成后运行类型检查、测试和构建，并说明怎样在沙盒里验证修改配置后的回复。

## 主框架与插件仓库

插件直接从 `aurabot` 导入主框架的接口和类型。开发时，插件仓库的 `pnpm install` 会运行 `scripts/link-framework.mjs`，把 `node_modules/aurabot` 链接到主框架的 `packages/sdk` 目录。发布时保留导入，由运行中的 AuraBot 提供实现。请勿运行 `pnpm add aurabot`。

~~~ts
import { Schema, type Ctx } from 'aurabot'
~~~

## 插件目录与构建入口

在社区仓库或新版模板仓库根目录运行 `pnpm dev` 即可[联调源码](./module-quickstart)。社区仓库的插件位于 `data/modules/`，模板仓的插件位于 `modules/`。每个 `modules/<目录>/package.json` 对应一个独立发布包，`name` 是带作用域的包名。例如 `pnpm new weather` 在模板仓库创建 `modules/weather/`。以下目录展示了带自定义面板的完整示例，放在 `examples/` 下便于阅读和单独测试，不会随你的插件加载或发布。

~~~text
examples/auto-reply/
├── package.json               # main、aurabot.api、aurabot.panel
├── src/index.ts               # Schema、配置、apply(ctx, config)
├── client/
│   ├── client.ts              # 导出面板入口
│   ├── Panel.tsx              # 表单、状态和交互
│   ├── panel.css              # 面板样式
│   ├── host.d.ts              # 宿主注入的前端接口
│   └── styles.d.ts            # CSS 文本模块的类型
├── tsconfig.json              # 后端类型检查
├── tsconfig.client.json       # 面板类型检查
├── build.mjs                  # 编译后端及独立面板
└── test/auto-reply.test.mjs
~~~

后端产物在 `lib/index.js`，面板产物在 `dist/panel.js`。只需要普通字段时，导出 `config = Schema.object(...)` 即可生成设置表单。`auto-reply` 演示规则测试和自定义面板。单文件示例 `ping`、`bv-parse` 位于脚本市场。

## 系统规则与会话提醒

| 需求 | 调用方式 | 模型在哪里看到 |
| --- | --- | --- |
| 提供稳定的插件指令 | `ctx.prompt.section(id, entry)` | 具名系统指令，内容变更或撤销时由宿主更新 |
| 提供会话背景资料 | `ctx.prompt.context(id, entry)` | 运行时上下文，适合群印象、近期分享等状态 |
| 按轮生成附注 | `ctx.prompt.turn(id, entry)` | 提交消息时计算，适合时间、临时权限等频繁变化的内容 |
| 只为某个会话补充一次信息 | `ctx.prompt.append(chatId, text)` | 指定会话提交回合时取出，随本轮附注发送，取出后从队列移除 |

前三种注册使用稳定的插件内 ID（1 至 80 个英文字母、数字、点、连字符或下划线），同一分区内不能重复。entry 接受文本或同步回调，回调返回文本、文本数组或空值。请始终返回当前完整内容，空值会撤回已有内容。框架按插件和 ID 排序，按会话独立比较各块哈希。宿主决定实际发送的上下文快照。四个方法均返回撤销函数，插件停用时会清理注册。

### 从 Markdown 加载表达规则

在插件目录创建 `assets/style.md`，写入「回答问题时先给结论，再按需解释」。在 `src/index.ts` 中注册一次，并确保发布包包含 `assets/style.md`。

~~~ts
import { readFileSync } from 'node:fs'
import type { Ctx } from 'aurabot'

export function apply(ctx: Ctx) {
  const markdown = readFileSync(new URL('../assets/style.md', import.meta.url), 'utf8')
  ctx.prompt.section('style', ({ target }) => target ? markdown : '')
}
~~~

固定分区按原文注册。仅在存在目标会话时返回正文，按平台与适配器实例区分绑定。需要去除 YAML 文件头时请在注册前处理。

固定分区随主会话正常加载。独立子任务只接收任务目标、必要材料和验收标准。它不再复制 beta.60 中自动继承的固定 Markdown，也不继承主聊天历史、人格和临时上下文。结果回到原主会话验收，无需重新注入人格。

示例只在插件启动时读一次文件。修改文件后重新加载插件。每次使用这份系统规则的请求仍会携带正文，占用上下文。不要在每条消息到达时重复注册，也不要把群友发言或网页原文写进系统规则。

## 委派与定时操作

聊天工具 `aura-tool-task` 绑定当前机器人、会话和唯一发起人。框架在创建和执行时检查真实身份、等级、分级权限与会话范围。子任务不能递归委派、修改授权或跨会话发消息。折叠工具用 `summary` 描述效果，模型可通过 `aura-tool-load_tools` 按短名查看参数。插件声明 `plugin-internals` 也不能替代发起人授权，后台回调不能伪造来源。旧的无人值守开关不再提供授权。

定时执行明确操作还要求「提醒与自主计划」权限。以下为聊天工具参数示例。

```json
{
  "action": "schedule",
  "cron": "0 8 * * *",
  "goal": "打开约定的签到页面并点击签到，核对今日已签到标记，返回奖励变化和异常"
}
```

一次性操作用带时区的 ISO 时间 `at` 替换 `cron`。用 `schedules` 列出计划，`unschedule` 加计划 ID 取消后续触发。到点只允许原主会话用 `start` 发起该次已保存的操作，不能临时替换目标。原会话忙时短暂等待，逾期一分钟或上一次仍在运行时跳过，不在重启后批量补跑。结果回到原主会话。查询任务用 `status`，中止用 `cancel` 加运行任务 ID。取消不会自动重试。

## 群印象与短期话题见闻

在 **内置插件 → 记忆 → 人物 → 群印象** 查看各群的短期话题见闻。长期印象记录群里的常见话题、气氛和相处方式。短期见闻记录新认识的朋友、相处得来的具体经历和重要话题进展。比如“跟小河一起解开了灯谜”，比“今天群里很热闹”更适合记录。一次友好互动不能直接推断为亲密关系。

### 写入时机

主模型在被触发、准备回复群聊或频道时顺带判断。日常寒暄、重复内容、猜测和私密信息不记。只有值得记住的互动或重要进展才在最后一条消息后附一条标记。

```xml
<message>这道谜题终于解开啦！</message>
<glimpse kind="friend" text="和小河一起解开了灯谜"/>
```

- `friend` 表示具体的社交互动，`topic` 表示重要话题或转折。标记不会随消息发送。只处理成功送达的正式回复，忽略用户输入、消息正文中的标记和多条标记。
- 每条最多 80 字。同一群同一类型每分钟最多记一次，重复内容不刷新有效期。每群显示最近 24 小时内的 5 条，读取时过滤过期条目，写回记忆时清理。此功能不轮询消息、不单独请求模型。原有的长期记忆整理独立运行。
- 沿用记忆和群印象开关。关闭某群自动整理后保留已有记录，不再追加。清空群印象会一并清除短期见闻。停记或清理某人时按实际参与该轮的发言人清除对应见闻。
- 不要把密码、验证码或令牌写入见闻。解析器会拒绝带常见凭据标识的内容，无法识别任意格式的秘密。

### 共享与隔离

每个群、频道和私聊保留独立会话。同一平台、适配器实例、实际登录账号和生效人格下，主人私聊默认可读取适配器范围和接收白名单允许的群，无需逐群设置。保留 V1 导入的关闭设置和指定群范围。群内即使由主人发问也按群聊处理。

| 当前会话 | 可获得的群信息 |
| --- | --- |
| 主人私聊 | 优先注入近期相处经历和话题，最多 10 条。可用 `chat_impression` 查询群印象，用 `chat_history` 按需读取近 24 小时实际记录的群消息，每次最多 50 条。原文可能含敏感信息，模型不应主动转述凭据 |
| 其他私聊 | 仅获知近期是否有群见闻或友好互动，不附群名、人名、原话和具体事件 |
| 群聊或频道 | 只使用本群的具体内容 |

主动联系主人时也可使用近期见闻。群动态统计按服务器时区计算今天及最近一小时的消息数、发言人数、机器人参与和被提及情况。用 `group_activity` 按群名或频道 ID 查询，每次最多展示 8 个群。只统计实际收到的事件，内存保留最近 24 小时、最多 256 个群、每群最多 4096 个事件。重启或权限、人格变更后重新统计，不能把断线或没有观测记录当成无人发言。

框架在 `src/chat/memory-sharing.ts` 校验来源和目标，在读取历史时核对登录账号及人格。切换账号、人格或授权范围后，下次对话使用新会话。已经发出的消息不会被收回。V1 导入的记忆由对应实例的首次登录账号和默认人格接管。

运行 `node scripts/with-dsh-node.mjs --test test/memory/glimpse.test.js test/memory/group-activity.test.js test/memory/privacy-sandbox.test.js` 验证解析、限频、过期、共享和隔离。沙盒通过本机消息接口检查模型输入、工具结果与实际发出的消息，使用模拟模型。

## 选择标识

清单使用如 `@aurabot-plugin/ping` 的包名。`aurabot.displayName` 控制人看到的名称。插件启用后可能有多个实例，账号数据应使用 `ctx.dataDir(...)`，实例配置通过 `ctx.config` 读取。避免把显示名拼成文件名。

## 按适配器配置作用域与 AI 工具前缀

<ConsoleFigure src="/console/dev/adapter-scope.webp" alt="点击「为适配器单独配置」查看可选实例。这里以沙盒机器人为例，其他未单独配置的账号继续沿用共用设置。" />

- **按适配器配置作用域**：默认情况下，框架会为插件提供按适配器/机器人隔离的配置覆盖能力；若插件本身为全局服务、控制台主题，或已在内部自行区分机器人账号，请在入口导出 `export const botScoped = false`。
- **AI 工具前缀**：所有通过 `defineTool` 或 `ctx.tool` 注册的 AI 工具在向模型暴露时都会自动加上 `aura-tool-` 前缀（已有前缀不重复叠加），避免与宿主 DeepSeek Harness 原生工具冲突。

[查看模板仓的实际目录](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template/tree/main/modules)

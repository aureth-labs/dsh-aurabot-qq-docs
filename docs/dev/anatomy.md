# 插件结构

使用 AI 编程时，可将 [llms.txt](/llms.txt) 和以下需求示例交给助手。文件包含框架接口、最小示例、测试和发布步骤。

> 请先读完 llms.txt，检查当前主框架和插件仓库的目录。用模板写一个「问候」插件，收到 /hello 时回复可配置的问候语。从 aurabot 导入接口。完成后运行类型检查、测试和构建，并说明怎样在沙盒里验证修改配置后的回复。

## 主框架与插件仓库

插件从 `aurabot` 导入框架接口和类型。插件仓库的 `pnpm install` 运行 `scripts/link-framework.mjs`，将 `node_modules/aurabot` 链接到主框架的 `packages/sdk`。发布时保留导入，由宿主提供实现。请勿运行 `pnpm add aurabot`。

~~~ts
import { Schema, type Ctx } from 'aurabot'
~~~

## 插件目录与构建入口

在主框架根目录运行 `pnpm new weather`，选择已克隆到 `plugins/` 的仓库。模板在 `modules/weather/` 创建插件，社区仓库使用 `data/modules/weather/`。按[本机加载插件](./module-quickstart)选择 `pnpm dev` 的启动目录。

[模板的插件目录](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template/tree/main/modules)只放待开发的插件。带自定义面板的完整示例位于 `examples/`，可以单独测试，不会随你的插件加载或发布。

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
├── host-react.js              # 复用宿主 React
├── tsconfig.json              # 后端类型检查
├── tsconfig.client.json       # 面板类型检查
├── build.mjs                  # 编译后端及独立面板
└── test/auto-reply.test.mjs
~~~

后端产物在 `lib/index.js`，面板产物在 `dist/panel.js`。只需要普通字段时，导出 `config = Schema.object(...)` 即可生成设置表单。`auto-reply` 演示规则测试和自定义面板。单文件示例 `ping`、`bv-parse` 位于脚本市场。

<span id="选择标识"></span>

## 插件标识与配置

`package.json` 的 `name` 是包名（如 `@alice/weather`），对应插件 ID `alice/weather`。`aurabot.displayName` 仅用于显示，勿用作文件名。默认只能添加一份配置，停用仍占名额。

<span id="按适配器配置作用域与-ai-工具前缀"></span>

- 多实例插件在入口导出 `export const reusable = true`。提供分组策略或配置时可另行导出 `export const scoped = true`。清单如有同名声明，值须与入口一致。
- 用 `ctx.config` 读取实例配置，`ctx.dataDir()` 保存实例数据。移动分组保留数据，复制配置创建新目录。同一实例服务多个机器人时，须自行按平台、机器人实例和登录账号隔离数据。
- `ctx.tool` 和 `ctx.tools.define(defineTool(...))` 注册的工具对模型统一加 `aura-tool-` 前缀，避免与 Harness 原生工具重名。已有前缀不重复添加。

## 系统规则与会话提醒

| 需求 | 调用方式 | 模型在哪里看到 |
| --- | --- | --- |
| 提供稳定的插件指令 | `ctx.prompt.section(id, entry)` | 具名系统指令，内容变更或撤销时由宿主更新 |
| 提供会话背景资料 | `ctx.prompt.context(id, entry)` | 运行时上下文，适合群印象、近期分享等状态 |
| 按轮生成附注 | `ctx.prompt.turn(id, entry)` | 提交消息时计算，适合时间、临时权限等频繁变化的内容 |
| 只为某个会话补充一次信息 | `ctx.prompt.append(chatId, text)` | 指定会话提交回合时取出，随本轮附注发送，取出后从队列移除 |

前三种注册使用插件内稳定 ID，同一分区不可重复。ID 长 1～80 个字符，可用英文字母、数字、点、连字符和下划线。`entry` 接受文本或同步回调。回调须返回完整文本、文本数组或空值，空值撤回原内容。

框架按插件和 ID 排序，逐会话比较各块哈希。宿主决定实际发送的上下文快照。四个方法均返回撤销函数，停用插件时清理注册。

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

插件启动时读取一次文件，仅在有目标会话时返回正文。若有 YAML 文件头，先移除再注册。修改后重载插件，无需逐条消息注册。

系统规则占用模型上下文，不应包含群友发言或网页原文。独立子任务仅接收任务目标、必要材料和验收标准，不沿用 beta.60 的固定 Markdown 继承机制，也不继承聊天历史、人格或临时上下文。结果交回主会话验收。

## 委派与定时操作

`aura-tool-task` 绑定当前机器人、会话和唯一发起人。创建和执行时均校验身份、等级、分级权限及会话范围。`plugin-internals` 和旧版无人值守开关不能代替授权。后台回调不得伪造来源。子任务不得递归委派、修改授权或跨会话发送。

折叠工具用 `summary` 描述效果，模型可用 `aura-tool-load_tools` 按短名查看参数。

定时执行明确操作还要求「提醒与自主计划」权限。以下为聊天工具参数示例。

```json
{
  "action": "schedule",
  "cron": "0 8 * * *",
  "goal": "打开约定的签到页面并点击签到，核对今日已签到标记，返回奖励变化和异常"
}
```

- **计划**　一次性操作用 `at`（带时区的 ISO 时间）替换 `cron`。`schedules` 列出计划，`unschedule` 加计划 ID 取消后续触发。
- **执行**　到点仅原主会话可用 `start` 执行已保存的操作并接收结果，不能更换目标。会话忙时短暂等待，逾期一分钟或上次仍在运行时跳过，重启不补跑。
- **任务**　用 `status` 查询，`cancel` 加运行任务 ID 中止。取消后不自动重试。

## 群印象与短期话题见闻

在「插件配置 → 记忆 → 群印象」查看短期见闻。长期印象记录群内常见话题、气氛和相处方式。短期见闻记录新朋友、具体互动和话题进展，如「和小河一起解开了灯谜」。不能据一次友好互动推断亲密关系。

### 写入时机

主模型准备回复群聊或频道时判断是否记录。遇到有价值的互动或进展，在最后一条消息后附一条标记。日常寒暄、重复内容、猜测和私密信息不记。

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

主动联系主人时也可使用近期见闻。`group_activity` 按群名或频道 ID 查询，每次最多显示 8 个群。统计范围为服务器时区的今天及最近一小时，包括消息数、发言人数、机器人参与和被提及情况。

内存只保留近 24 小时收到的事件，最多 256 个群，每群最多 4096 条。重启或变更权限、人格后重新统计。断线或缺少记录不能推断无人发言。

框架在 `src/chat/memory-sharing.ts` 校验来源和目标，在读取历史时核对登录账号及人格。切换账号、人格或授权范围后，下次对话使用新会话。已经发出的消息不会被收回。V1 导入的记忆由对应实例的首次登录账号和默认人格接管。

运行 `node scripts/with-dsh-node.mjs --test test/memory/glimpse.test.js test/memory/group-activity.test.js test/memory/privacy-sandbox.test.js` 验证解析、限频、过期、共享和隔离。沙盒通过本机消息接口检查模型输入、工具结果与实际发出的消息，使用模拟模型。

# 发布到插件市场

用[官方模板](./build-release)构建并发布插件 ZIP，再提交清单链接。市场按清单和发布记录生成索引，安装包由作者仓库提供。脚本或人格可直接[提交收录链接](#提交收录链接)。

## 社区服务插件命名

服务插件采用 `@scope/name`，`scope` 为发布方，`name` 用小写服务名。同类服务有多个实现时，在类别前缀后加提供方、后端或协议名。

| 提供的服务 | 包名中的 `name` | 示例 |
| --- | --- | --- |
| FFmpeg | `ffmpeg` | 控制台显示为 **FFmpeg** |
| Puppeteer 浏览器服务 | `puppeteer` | `@my-scope/puppeteer` |
| 文本转语音 | `tts-xxx` | `@my-scope/tts-piper` |
| 数据库 | `database-xxx` | `@aurabot-plugin/database-jsonl` |
| 平台适配器 | `adapter-xxx` | `@my-scope/adapter-onebot` |

例如，JSONL 驱动的包名是 `@aurabot-plugin/database-jsonl`，控制台显示名是「JSONL 数据库」，其他插件通过 `ctx.database` 使用它。包名标明具体实现，服务名供调用方声明依赖。

## 声明需要先安装的插件

在 `package.json` 的 `aurabot.requires` 列出服务名，市场会列出对应提供方。依赖特定插件时，用 `aurabot.requiredPlugins` 指定清单。例如「哔哩哔哩动态订阅」依赖「网上冲浪」。

```json
{
  "aurabot": {
    "requires": ["bilibili", "database", "subscriptions"],
    "requiredPlugins": [
      "https://github.com/shangxueink/dsh-aurabot-qq-market-dev-plugins/blob/main/data/modules/bilibili-browse/package.json"
    ]
  }
}
```

仓库仅收录一个插件时可填 GitHub 仓库 HTTPS 地址。多插件仓库须填具体 `package.json` 文件页或原始文件地址。链接不得含令牌、查询参数或片段。

控制台从市场索引解析名称。点击依赖名称仅搜索插件，链接不作下载源。用户安装后仍须添加配置、启用服务提供方。运行时依赖用 `inject` 声明。

## 选择市场分类

插件在 `package.json` 的 `aurabot.category` 声明一个分类。脚本使用静态字符串声明，例如 `export const category = 'social'`。未声明分类的旧脚本归入工具。

| 分类 | 字段值 | 适合的内容 |
| --- | --- | --- |
| 工具 | `tool` | 查询、文件处理、设备控制、控制台外观 |
| 互动服务 | `social` | 平台接入、消息互动、订阅提醒、语音服务 |
| 提示词 | `prompt` | 为对话提供指令或语气模板 |

分类仅控制市场展示。插件的 `kind`、服务注册和权限声明保持独立。人格市场无需分类，标签仍可用来搜索。

<ConsoleFigure src="/console/dev/market-services.webp" alt="① 插件市场　② 选中「插件市场」标签　③ 输入 service:tts　④ 核对名称和作者　⑤ 确认版本和服务类别" />

## 在插件简述中使用 Markdown

WebUI 插件市场读取 `package.json` 顶层的 `description`，按原文顺序显示加粗、斜体、行内代码、链接和图片。整段简述最多显示 80 个字符、3 行，超出时一起省略。重要信息和链接建议放在前面。

```json
{
  "description": "订阅 **Steam 好友动态**，好友上线时在群里提醒。可查看[消息示例](https://example.org/preview.png)。"
}
```

示例中的「消息示例」是句子里的链接。图片写作 `![消息示例](https://example.org/thumb.png)`，需要点击图片打开原图时写作 `[![消息示例](https://example.org/thumb.png)](https://example.org/preview.png)`。请使用公开的 HTTPS 图片地址。原始 HTML 按文本显示。

## 发布步骤

1. 给插件设置独立的 `@scope/name` 和版本，声明 `main`、`aurabot.api`、支持平台及需要的能力。
2. 按[构建与发布](./build-release)用 GitHub Actions 发布 ZIP（上限 25 MiB），自定义面板随包分发。
3. 在远程发布分支的 `.aurabot/versions.json` 按包名和版本核对 `artifact` 的 URL、字节数及 SHA-256。URL 须指向该版本的 ZIP。
4. 按市场仓 `registry.jsonl` 中现有记录的格式提交清单地址。收录成功后，用完整包名在插件市场搜索，实际验证安装、启用和停用。

## 提交收录链接

按作品类型向下表对应文件追加一行，向[市场仓库](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev)的 `main` 分支提交 Pull Request。通常每行用英文双引号包住一个公开的 GitHub 文件链接，不加逗号、注释或空行。人格重名时可[指定 ID](#投稿人格预设与人设图)。

| 投稿类型 | 收录表 | 链接指向 |
| --- | --- | --- |
| 插件 | [registry.jsonl](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev/blob/main/data/registry/registry.jsonl) | 单个插件的 `package.json`，例如 `modules/weather/package.json` |
| 脚本 | [scripts.jsonl](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev/blob/main/data/registry/scripts.jsonl) | 单文件 ESM 脚本，例如 `data/scripts/ping.js` |
| 人格 | [personas.jsonl](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev/blob/main/data/registry/personas.jsonl) | 人格 Markdown 文件 |

市场从清单同仓库、同分支的 `.aurabot/versions.json` 查找对应 ZIP，校验大小和 SHA-256。发布 Release 不会自动收录。

### 投稿后如何审核

使用个人账号提交非草稿 PR，单次只新增或只删除本人仓库的链接，三张表合计改动 1 至 10 行，可进入自动审核。同时增删、替换链接、涉及他人仓库、改动其他文件或超出行数时，由维护者审核。

- **插件**需要提供本仓库公开的 GitHub Release ZIP。自动合并前会下载发行包，核对发布记录、大小、SHA-256、包名、版本、API 和声明的入口文件。使用其他下载源时需人工审核。
- **脚本和人格**会读取源文件并检查格式。使用分支链接可跟随最新内容，使用某次提交的永久链接则会固定版本。
- **校验失败**会暂停自动合并。请按 PR 留言修复，再提交或联系维护者复查。自动审核不执行投稿中的外部代码，安装前仍需自行确认代码来源。

市场重建时会重新检查上游，在 Actions 和构建报告中标记失效条目。同版本 ZIP 内容变化也会更新市场时间。

## 投稿人格预设与人设图

人格文件使用 UTF-8 编码的 Markdown，最大 256 KiB。建议在公开 GitHub 仓库中为每个人格建一个目录，例如 `personas/<id>/<id>.md`，把人设图放在同一目录。

在文件开头用两行 `---` 包住元数据。

```markdown
---
name: 大肥鱼
description: 蓝色长卷发、鲸鱼耳朵和一条会摇的尾巴。大肥鱼习惯用短句和你聊天，熟了会撒娇，开心时连打字都藏不住。
tags: [仿真, 真人感, 甜美, 粘人]
wakeWords: [大肥鱼, 肥鱼, 鱼鱼, 鲸鱼, 小鲸鱼]
interests: [白米饭, 游戏, 追剧, 动漫, 猫, 奶茶]
minRecentMessages: 3
activeWindowSec: 300
referenceImages: ["https://github.com/aureth-labs/dsh-aurabot/blob/v2/data/personas/dafeiyu/deepseek.webp", "https://github.com/aureth-labs/dsh-aurabot/blob/v2/data/personas/dafeiyu/3526.webp"]
---
```

`referenceImages` 可省略。图片 URL 用英文双引号包裹，最多 8 张，支持 PNG、JPG、GIF 和 WebP，每张不超过 5 MiB。原创角色建议提供正面、侧面、背面及标志性配饰清晰的三视图。可参考 [AI 梗图角色库](https://aigengtu.com/characters)。

从市场安装或导入人格时，AuraBot 会尝试下载参考图，GitHub 链接沿用框架的镜像设置。模型需要核对外貌时，才会按需调用 `aura-tool-persona_view_reference_images` 查看图片。

在第二个 `---` 之后写角色设定和自然对话示例。不要写死内部工具名或 `<message>`、`<voice>` 等协议标签，发送协议由框架提供。完成后向 `data/registry/personas.jsonl` 提交文件链接。

[收录表与文件格式](#提交收录链接) · [参考实现](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template)

人格可链接分支或固定提交。分支名含斜杠时请用永久链接。中文文件名会生成稳定的本地 ID。重名时可写成 `{"id":"seabreeze","url":"文件链接"}`，ID 由 1～40 个小写字母、数字、下划线或连字符组成。

正文可使用 `${date}`、`${weekday}`、`${time}` 和 `${timezone}`。AuraBot 会将这四个变量显示为本轮时间字段的引用，启用时间提示时随当轮消息提供宿主本地时间。人格正文保持稳定，其他表达式保留原文。

### 在文件里保留署名和来源

署名和来源可用自定义字段写入文件头，例如以下字段。

```yaml
authority: 你的署名
github: https://github.com/你的账号
sourceTitle: 原作名称
sourceUrl: 原作发布页
upstreamLicense: 上游许可证名称或链接
releasePlatform: 哔哩哔哩
certification: 认证说明
```

`authority` 仅表示署名，不改变权限。市场只提取 `name`、`description`、`tags` 和 `referenceImages`。框架还会使用 `wakeWords`、`interests`、`minRecentMessages` 和 `activeWindowSec`。自定义字段请避开这些名称。导入、安装和编辑保存时保留其他字段，不传给模型。多行说明的后续行须缩进。

单文件 JavaScript 脚本用普通注释记录署名、上游地址和许可。

```js
// 署名：你的用户名
// 上游：原仓库地址
// 许可：上游许可证名称
```

市场仍会读取脚本导出的公开信息，也可能用文件开头的 JSDoc 标签（例如 `@author`）补全作者等字段。仅供留档的内容请用普通 `//` 注释。原始文件可供下载和查看，请勿写入密钥或私人信息。

### 人格创作参考

按 [persona-loop 说明](https://github.com/Eas00000n/persona-loop)在支持 Skill 的助手中配置工具。用不同场景测试初稿，通过盲评检查口头禅和语气。

> 帮我用 persona-loop 的轻量模式试一下这份人格。她平时很温柔，熟人游戏翻车时偶尔会接梗。请分别试试群友说「我又开局就送了」和「今天真的玩得很难受」。先让我看她会怎么回，再一起改。只改人格正文，保留文件顶部的配置。

轻量模式也会多次调用模型。可先测试一轮，将符合角色的回复写入示例，再到 [AuraBot 聊天沙盒](../guide/platforms/sandbox)换场景验证。

部分人格设定参考了 [AI 梗图公开人格库](https://aigengtu.com/persona)。可结合使用场景改写语气、关系与对话示例。引用他人设定时请保留署名并核对原作使用条件。

## 市场索引与构建报告

市场每三小时重建一次，市场仓库的收录表或构建代码更新到 `main` 时也会触发构建。个别条目校验失败时，其他合格条目仍可发布。查看[构建报告](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev/blob/market/report.md)的跳过原因，修正后等待下次构建。

在[插件市场](/market)可以切换插件、脚本和人格，输入关键词搜索，或点击头像查看同一发布者的作品。市场同时发布三份 `market.json`，分别位于 [GitHub Pages](https://aureth-labs.github.io/dsh-aurabot-qq-market-dev/market.json)、[固定 Release](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev/releases/download/market-latest/market.json) 和 [market 分支](https://raw.githubusercontent.com/aureth-labs/dsh-aurabot-qq-market-dev/market/market.json)。控制台默认使用 `market` 分支和 GitHub Pages。

### 在本地验证发行包

日常开发可直接[加载插件源码](./module-quickstart)。验证完整本机市场时，在 `data/registry/registry.jsonl` 列出的每个插件仓库根目录运行 `pnpm run dry-run`。仅验证自己的包时，生成预览包后按[单仓库预览](#单仓库预览)操作。

在市场仓库根目录运行以下命令。若使用独立测试目录，请先设置 `AURABOT_DATA_DIR`，并在启动框架时使用同一路径。

~~~sh
pnpm install --frozen-lockfile
pnpm run market:local
~~~

构建器默认在市场仓库的上级目录查找插件仓库。其他布局可用 `pnpm run market:local <包含各仓库的目录>`。成功后，索引位于数据目录旁的 `<目录名>.market-local/market.json`。

在主框架根目录新开 PowerShell 终端，启动测试实例。已保存的 `ext.market.registryUrl` 优先于环境变量，以下示例使用未保存市场地址的测试配置。

~~~powershell
$env:AURABOT_REGISTRY_URL = 'aurabot:local-market'
pnpm dev
~~~

打开「插件市场」检查版本。要验证 ZIP 安装，请选用没有加载同 ID 开发源码的环境。测试完成后按 Ctrl+C 退出并关闭这个终端，避免下次仍使用本机市场。

#### 单仓库预览

若社区插件仓库与市场仓库平级，在市场仓库运行以下命令，使用社区插件仓库生成的收录表。

~~~sh
pnpm install --frozen-lockfile
pnpm run build
node lib/index.js build --registry ../dsh-aurabot-qq-market-dev-plugins/dist/registry.jsonl --artifact-dir ../dsh-aurabot-qq-market-dev-plugins/dist --out dist/preview/market.json --report dist/preview/report.md --strict
~~~

`--strict` 会在有条目被跳过时返回非零退出码，具体原因仍写入报告。要核对正式收录表，运行 `pnpm run market`，查看 `dist/market.json` 和 `dist/report.md`。构建器测试使用 `pnpm test`。

::: details 在自己的 Fork 中验证市场构建
同步官方 `main` 分支，启用 GitHub Actions 后手动运行 **Market**，在运行页面下载构建产物。Fork 无需配置 Pages。定时重建、发布 Pages、更新 Release 和 `market` 分支由官方仓库执行。
:::

::: details 维护市场页面的控制台主题
市场构建使用 `vendor/canvas/` 中的组件快照，来源提交记录在 `REVISION`。普通构建只需市场仓库。要更新快照，将主框架源码放在同级目录 `dsh-aurabot-qq-v2`，或用 `CANVAS_REPO` 指定其路径。在市场仓库运行 `pnpm run sync:canvas <提交哈希>`，检查组件接口和 `src/landing/canvas.d.ts` 后执行 `pnpm run check` 与 `pnpm test`。

页面复用了 AffectUI、OpenAffectUI、React Bits 和 NumberFlow，详见[第三方声明与致谢](../reference/third-party)。
:::

# 在本机加载插件

## 选择启动目录

首次按[从源码运行](../guide/install-aurabot#dev-launcher)准备 DeepSeek Harness 和主框架依赖。日常开发统一使用 `pnpm dev`，根据要调试的内容选择一个启动目录。

| 目标 | 在哪里运行 `pnpm dev` | 加载的开发源码 |
| --- | --- | --- |
| 修改主框架或内置插件 | `dsh-aurabot/` | 主框架、内置插件和 `plugins/` 下的开发仓库 |
| 修改已有社区插件 | `dsh-aurabot-qq-market-dev-plugins/` | 上述内容和当前仓库的 `data/modules/` |
| 修改新版模板中的插件 | 自己的插件仓库根目录 | 上述框架环境和当前仓库的 `modules/` |

无论从哪个目录启动，模板的 `examples/` 都不会自动加载。新仓库只有示例时，先在主框架根目录运行 `pnpm new weather` 创建自己的插件。

同一数据目录只启动一个实例。切换入口前先按 Ctrl+C 退出原实例。打开本次终端打印的完整登录链接，进入「Aurabot」，在聊天沙盒中验证。开发模式会执行插件代码，只启动可信的仓库。

## 框架内开发

假设 GitHub 用户名为 `alice`，仓库名为 `my-bots`，在主框架根目录运行 `pnpm clone alice/my-bots`。请按你的仓库网址替换这两部分。进入 `plugins/alice/my-bots` 安装依赖，回到主框架根目录运行 `pnpm dev`。新建插件和更新锁文件的步骤见[写第一个插件](./first-plugin)。

## 平级仓库联调

~~~text
工作目录/
├── dsh-aurabot/
└── dsh-aurabot-qq-market-dev-plugins/
    ├── package.json
    └── data/modules/playmusic/src/index.ts
~~~

从工作目录启动社区插件开发环境：

~~~sh
cd dsh-aurabot-qq-market-dev-plugins
pnpm install --frozen-lockfile
pnpm dev
~~~

终端会打印主框架和社区插件源码路径。只额外加载发起启动的仓库，不扫描父目录下的其他项目。优先使用 `data/modules/`，其次使用 `modules/`。已经有平级仓库就不用再执行 `pnpm clone`。

主框架放在其他位置时，将 `AURABOT_FRAMEWORK_DIR` 设为主框架根目录。例如在 PowerShell 中：

~~~powershell
$env:AURABOT_FRAMEWORK_DIR = 'D:\projects\dsh-aurabot'
pnpm install --frozen-lockfile
pnpm dev
~~~

首次安装前先设置这个变量。更换路径后请在插件仓库根目录执行 `pnpm run link:framework`，再启动开发环境。自定义 Harness 安装位置则运行 `pnpm dev --configure`。

## 添加本地配置

只拉取源码并安装依赖不会添加配置，也不会启动插件。在「全局设置」或自建分组右侧点击「＋」，搜索本地插件名并添加。先保存必填项，再用右上角开关启用。使用「更多 → 删除此配置」移除单个实例，保留插件包及其他实例。

## 同一插件有两个版本时

已经在市场安装过插件，也可以直接调试源码，无需先卸载。以 `shangxueink/balance` 为例，框架按完整插件 ID 选择来源，不比较版本号。

| 启动方式 | 实际加载的版本 |
| --- | --- |
| `pnpm dev` | 优先使用开发仓库的 `data/modules/balance/src/index.ts`。移走开发仓库后，重新发现插件时恢复安装版。 |
| `pnpm start` 或正常启用发行版 | 只加载安装目录中的版本，忽略开发仓库。 |

在「插件管理 → 已安装」查看「开发源码」标记，悬停可核对目录。开发源码不会替换市场安装文件。两者共用插件开关、实例配置和数据，调试时保存的配置也会影响正常运行。原来停用的插件仍需手动开启。需要独立测试数据时，请使用单独的数据目录。

开发仓库不能覆盖内置模块。从平级仓库启动时，该仓库的源码优先于框架内嵌套仓库中的同 ID 源码。GitHub 仓库按 origin 所属账号确定作用域，无法识别时使用包清单。

## 只测试一个社区插件

在[社区插件仓库](https://github.com/shangxueink/dsh-aurabot-qq-market-dev-plugins)根目录执行 `pnpm --dir data/modules/playmusic test`，可以单独测试语音点歌。调试其他插件时先查看对应 `package.json` 是否提供 `test` 命令。

编辑独立面板时，VS Code 会读取 `client/tsconfig.json`。迁移到其他仓库时一并检查共享的 `tsconfig.panel.json` 和 `scripts/host-react.js`，也可直接参考插件模板中的自动回复面板。

## 用自己的 API 接入语音识别、生图或翻唱

在目标分组点击「＋」添加自己开发的插件。只需要替换画图接口时，可通过 `ctx.imageProviders.register` 注册提供方，沿用内置生图的工具和界面。想自己实现整个功能时，分别注册服务、模型工具或 XML 渲染器。只注册服务不会自动生成工具，也不会自动处理消息。

下面这段可以直接交给代码助手，把方括号中的内容换成你的需求。

> 请阅读本机 AuraBot 的 packages/sdk/API.md 和对应内置插件，在我的本地插件仓库新建一个独立 TypeScript 插件，为 [语音识别、生图或翻唱，任选一项] 接入 [API 文档链接]。先确认鉴权、请求格式、异步轮询、返回媒体格式和大小限制，缺少文档时不要猜接口。用 export const config 和 Schema.object 声明地址、模型和密钥，密钥用 .role('secret')，停用时也能先填配置。只在 apply(ctx) 中注册功能。用 ctx.http 或原生 fetch，支持超时和取消，不要记录密钥或用户原始音视频。
>
> 如需替换语音识别，参照 packages/modules/asr 的 asr 契约和 before-parse 处理，验证收到语音时能得到文本。替换翻唱请对照 packages/modules/song 的 sing 契约。扩展生图提供方先读 packages/modules/imagegen/README.md。若实现独立的 XML 功能，用 ctx.renderer.register 注册 [元素名]，返回图片或音频元素，不在渲染回调里直接发送。若由模型发起操作，用 ctx.tool 注册 [工具名]、参数及权限判断，并声明 toolNames。同一分组已有同名服务时，先说明应停用哪份配置。请给出启用步骤和使用示例，用模拟接口测试正常返回、认证失败、超时和停用回收，避免实际付费调用。

调试时先添加配置并保存，再手动开启。通过分组的注册列表检查工具和 XML 渲染器。复制配置后请按实例重新填入密钥。

## 验证热重载

在编辑器里保存 `src/index.ts`，等终端出现对应路径和「热重载完成」，再触发一次功能。框架将约 100 毫秒内的连续文件事件合并处理。日常联调无需复制文件、预编译发行包或改动清单中的 `main`。有额外运行依赖时，在插件工程中安装。

| 修改内容 | 验证方法 |
| --- | --- |
| 插件源码或同仓库的共享依赖 | 在沙盒触发一次指令。检查引用该依赖的插件已更新，其他插件没有重启。 |
| `client/client.ts`、面板组件或样式 | 保持插件页打开，保存文件，确认面板更新且订阅任务没有重新启动。 |
| WebUI 配置 | 修改后按 Ctrl+S。再保存一次相同内容，确认一条消息只触发一次处理。 |

### 配置与资源回收

回复文字等动态设置在处理消息时读取 `ctx.config`。需要缓存正则表达式等派生数据时，参考插件模板的 `examples/auto-reply`，只在相关设置改变时更新缓存。不要在 `config` 事件里重复注册命令。

如果指令名、监听方式或定时间隔在 `apply` 时确定，请在 `package.json` 的 `aurabot` 字段中声明 `"reloadOnConfig": true`。单文件脚本可导出 `export const reloadOnConfig = true`。仅修改一个附加实例的配置时，其他实例继续运行。

```ts
export function apply(ctx: Ctx) {
  ctx.setInterval(async () => {
    const result = await readUpdates(ctx.signal)
    if (!ctx.signal.aborted) await publish(result)
  }, 60_000)
}
```

示例中的 `readUpdates` 和 `publish` 由插件实现。返回异步任务的 Promise，框架才能等它结束。对自行打开的连接，用 `ctx.on('dispose', () => connection.close())` 返回关闭操作。入口文件顶层只声明定义，避免导入时建立连接。新代码导入失败时旧版本继续运行，启动失败会尝试恢复旧定义。已发送的消息和外部写入无法撤回。

在「插件管理 → 已安装」核对安全模式是否开启。修改了模块清单或安装目录时，可以点「重新检查」，再回沙盒触发一次插件。

<ConsoleFigure src="/console/dev/local-modules.webp" alt="① 打开供模型阅读的开发指南。② 让框架重新检查本地模块。图中已遮盖本地目录。" />

- 未加载时检查终端打印的路径、安全模式和插件开关。数据库驱动默认待选，请通过数据库管理切换。
- 首次加载或切换到开发源码时，源码报错会显示启动失败，框架不会暗中启动市场版。修复并保存后再查看热重载日志。
- 开发启动与发行构建分开。仅在验证发行产物时使用下面的手动安装流程。

## 停止开发实例

在 V2 主仓库运行 `pnpm kill`，停止使用同一数据目录的 `pnpm dev` 或 `pnpm start` 启动器及其子进程。使用自定义数据目录时，请沿用启动时的 `AURABOT_DATA_DIR` 或 `DSH_HOME`。

旧启动器第一次升级时请在原终端按 Ctrl+C。桌面版独立启动的 Harness 仍需从桌面版退出。

## 手动安装编译后的插件

1. 在插件仓库根目录运行 `pnpm install --frozen-lockfile`、`pnpm run check` 和 `pnpm run build`。确认清单中的后端和面板产物均存在。
2. 在 AuraBot 的「插件管理 → 已安装」查看本地插件目录。把这个插件的清单、后端产物、面板产物及运行依赖放在一起。源码模板仓的 `modules/` 是开发目录，运行实例的插件安装位置由该实例决定。
3. 让控制台重新扫描插件，进入它的设置页，保存配置并启用。在日志中查看启动结果。
4. 在沙盒验证正常输入、无效输入和停用后的行为。有自定义面板时，再验证配置重开后仍保留、恢复默认后草稿正确。

如果能加载后端却看不到面板，先核对 `aurabot.panel` 与 ZIP 中的文件路径，再核对面板入口的默认导出。

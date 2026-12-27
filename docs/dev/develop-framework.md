# 开发主框架

主框架在 `dsh-aurabot` 的 `v2` 分支。以下命令都在这份源码仓库的根目录运行。首次启动会自动构建面板。开发平级社区插件时，改在插件仓库根目录执行 `pnpm dev`，见[本机加载插件](./module-quickstart)。

## 获取源码 {#source}

如需测试尚未发布的分支代码，可在「添加插件」中粘贴 [v2 源码压缩包](https://github.com/aureth-labs/dsh-aurabot/archive/refs/heads/v2.tar.gz) 的完整地址。首次启动会在本机编译控制台，此后按源码和产物指纹复用缓存。分支可能领先于已验证的开发版。需要热重载时请使用下面的本地开发方式。

### 克隆仓库进行开发

首次运行时，准备好 Node.js 22.22.0 或更高版本及 pnpm 12.x（推荐），获取 v2 分支并在主框架根目录安装依赖。已有源码仓库时跳过克隆。

~~~sh
git clone --branch v2 https://github.com/aureth-labs/dsh-aurabot.git
cd dsh-aurabot
pnpm install --frozen-lockfile
~~~

## 同时开发后端和面板 {#dev-launcher}

在主框架根目录运行以下命令。自定义 Harness 安装路径可运行 `pnpm dev --configure`，也可以把 `DSH_BIN` 指向 `@deepseek-ai/dsh/lib/bin.js`。

~~~sh
pnpm dev
~~~

此命令一起启动 DSH 的 Web 实例和面板编译监听，并设置 `AURABOT_DEV=1`，使后端从 `dev.mjs` 加载 TypeScript 源码。如果要沿用 8787，请先正常退出占用该端口的旧实例。启动后使用**本次终端打印的完整登录链接**；8787 已被占用时，脚本可能选用附近的空闲端口。

打开一个本轮修改过的插件页。后端声明了工具时，可以先在「管理功能 → AI 工具」核对工具名，再进入沙盒测试实际调用。

<ConsoleFigure src="/console/dev/module-page.webp" alt="「画图」页显示生图服务、模型和测试入口。插件停用时仍可先配置并保存。" />

## 更新本地框架

在运行 `pnpm dev` 的终端按 Ctrl+C 停止实例。进入**主框架仓库根目录**，依次执行以下命令。

~~~sh
pnpm run upgrade
pnpm dev
~~~

保留命令中的 `run`。直接运行 `pnpm upgrade` 会更新依赖。框架更新命令使用 Git 将本地 `v2` 快进到[官方 v2 分支](https://github.com/aureth-labs/dsh-aurabot/tree/v2)的最新提交，再按仓库锁文件安装依赖并重新构建。即使版本号没变，也能收到新的提交。源码分支可能比经过验证的开发版安装包更新。

- 概览显示当前提交和 GitHub 上的变更。全局设置底部可复制命令。Harness 安装包仍使用面板内的版本管理。
- 有未提交的修改或未跟踪文件时，先提交或用 stash 保存。脚本不会自动合并分叉、切换分支或重置工作区。放在 `plugins/` 的独立仓库不会跟着更新。
- 如果源码已更新但安装或构建失败，修复报错后重新执行同一条命令即可。

## 看懂热重载日志

保存后查看终端里的 `hmr`、相对路径和耗时。主框架的 `client/`、`packages/` 和 `src/` 中参与面板打包的文件通过文件系统事件触发增量构建。成功后替换 `dist/client.js` 并通知 Harness。后端源码由 Harness 重载，`lib/` 编译进度与实例是否切换分开记录。

[开发插件](./module-quickstart#验证热重载)走独立的加载流程。日常保存按目录和共享依赖定位插件。启动、插件清单或目录结构变化时重新发现插件，通常每 30 秒做一次兜底校验，目录监听异常时缩短为 3 秒。在已登录的开发实例中访问 `/aurabot/api/modules/hmr`，查看最近 30 次插件更新、待处理数量、正在清理的实例和监听降级状态。

## 保存后页面没变

1. 在源码仓库检查 `dist/client.js` 的修改时间。Windows 可运行 `Get-Item dist/client.js | Select-Object LastWriteTime`。若文件没有随保存更新，查看监听终端的构建错误。
2. 如果产物已经更新，核对浏览器端口和 Web 配置实际加载的插件目录。在默认 Windows Web 配置下，运行 `node -p "require('fs').realpathSync(require('path').join(process.env.USERPROFILE,'.dsh/profiles/web/node_modules',require('./package.json').name))"` 可查看实际目录。自定义 `DSH_HOME` 时相应替换该路径。
3. 如果目录和端口都正确，打开浏览器开发者工具的「网络」，刷新一次页面，检查 `/plugins/events` 事件流。再次保存时应出现与主框架 `package.json` 中 `name` 对应的 `rebuilt` 事件。能在刷新后看到改动但收不到事件时，检查 Web 配置中的 `client-hmr`，以及反向代理是否允许长连接。

## 按修改范围验收

| 修改内容 | 所在目录 | 验证方式 |
| --- | --- | --- |
| 消息、配置、存储与插件加载 | `src/` | 对应领域的 Node 测试 |
| 插件与宿主接线 | `packages/modules/`、`packages/app/` | 用沙盒触发，再停用、重载 |
| 适配器 | `packages/adapters/` | 核对收发、账号和能力 |
| 控制台 | `client/`、各插件的 `web/` | 浏览器检查桌面与窄屏 |
| 插件公共接口 | `packages/sdk/` | 运行 `pnpm build` 核对 `dist/sdk` 的产物。在插件仓库执行 `pnpm run check` 和 `pnpm test`，确认公共接口与源码一致 |

向[主仓库的 v2 分支](https://github.com/aureth-labs/dsh-aurabot/tree/v2) 提交 PR 前，运行 `pnpm run check` 和 `pnpm run build`。构建产生的 `lib/`、`dist/` 仅用于本地验证和发行包，请勿提交。

普通用户推荐安装 [V2 预编译包](../guide/install-aurabot)。仍支持源码压缩包。GitHub 归档时根据 `.gitattributes` 的 `export-subst` 将完整提交哈希写入 `src/core/runtime/revision.txt`。本地克隆中的占位符请保持原样。源码安装首次启动会构建面板，之后按指纹复用。

### 发布与检查更新

推送运行时代码到 `v2` 后，`Release AuraBot V2` 工作流执行类型检查和测试，用 Harness 安装该提交的归档并核对提交标识。仅修改 README 不触发更新。每个通过检查的提交都会构建并验证预编译包，提交标识写入 `lib/revision.txt`。首次发布版本号时，固定入口与版本附件共用同一份包。同版后续提交按 SHA-256 命名，放在 `v2-development` 下，不覆盖版本附件。正式版和 Candy 稳定版长期保留。所有 2.x 共用一个 Beta 通道，新 Beta 验证完成后只保留最新 Beta 发行包，旧源码标签保留。

主仓库首次启用静态清单时，在「Settings → Pages → Build and deployment → Source」选择「GitHub Actions」，允许 `github-pages` 环境从 `v2` 部署，再从该分支运行一次上述工作流。站点根目录为 `https://aureth-labs.github.io/dsh-aurabot/`，提供下载页和两份静态文件。

- `v2/development.json` 记录已验证的源码提交、归档大小、SHA-256 和最近 100 条第一父提交。顶层大小和摘要保留给使用源码归档的旧客户端，新版从 `installer` 读取预编译包的下载地址、大小和 SHA-256。超出历史范围时再查询 GitHub Compare。安装前再次核对提交、下载大小和 SHA-256。
- [V2 发布清单](https://aureth-labs.github.io/dsh-aurabot/v2/releases.json)供「备份 → V2 框架版本」列出可安装版本。稳定版通道只考虑正式版和 Candy。下载页提供镜像、原始地址和摘要。

未启用 Pages 或访问失败时，开发版读取 `v2-development/development.json`，正式版和版本列表依次尝试 GitHub Releases API 和兼容清单。已发布的客户端仍能从原地址读取清单。`v2-latest/aurabot.tgz` 保留为固定安装入口，复用带版本号的安装包并核对大小和 SHA-256。请保留这两个兼容入口。

Dive 已支持以小写 `e` 开头的后续预览代号。发布标签形如 `v2.0.0-echo.1`（仅为格式示例），代号为 1 至 31 个小写英文字母，序号不带多余前导零。请继续更新 [V2 固定安装包](https://github.com/aureth-labs/dsh-aurabot/releases/download/v2-latest/aurabot.tgz)，并核对清单中的版本、附件大小和 SHA-256。不要将安装入口绑定到某一个代号的 npm 标签。

V1 继续读取原有分支的 `package.json` 和带版本号的发行包。V2 回退到 V1 仍读取 `main` 的版本信息及对应 V1 发行附件。跨版本更新不依赖 Pages。

源码压缩包由 `index.mjs` 加载 TypeScript，启动时校验前端依赖与产物指纹。缓存丢失或失效时重新打包。开发时用 `pnpm dev` 监听文件变化，启动地址以本次终端输出为准。

# 构建与发布插件

每个插件有独立的版本号、清单、测试和产物。插件用 `aurabot` 导入公共接口。本地开发与 CI 都直接使用主框架 `v2` 的源码。

## 准备主框架

使用 Node.js 22.18 或更高版本和 pnpm 12.x（推荐）。仅做独立构建时，无需启动 Harness。已有主框架源码时，更新到最新 `v2` 并安装锁定依赖即可。

~~~sh
git clone --branch v2 --single-branch https://github.com/aureth-labs/dsh-aurabot.git
cd dsh-aurabot
pnpm install --frozen-lockfile
~~~

- **框架内开发**。在主框架根目录运行 `pnpm clone alice/my-bots`，其中 `alice` 是 GitHub 用户名或组织名，`my-bots` 是仓库名。新建插件时接着运行 `pnpm new weather`。切换到 `plugins/alice/my-bots` 执行下节命令。
- **独立构建**。将插件仓库放在 `dsh-aurabot` 旁边。如果两者不在同一父目录，先将 `AURABOT_FRAMEWORK_DIR` 设为主框架的绝对路径。进入插件仓库根目录。

## 安装和验收

首次克隆已有仓库时执行下面的命令。刚用 `pnpm new` 添加插件或更改了依赖时，第一条改用 `pnpm install`，将更新的 `pnpm-lock.yaml` 一并提交。

~~~sh
pnpm install --frozen-lockfile
pnpm run check
pnpm test
pnpm run dry-run
~~~

安装时，根目录的 `postinstall` 把 `node_modules/aurabot` 链接到主框架的 `packages/sdk`。类型入口是 `aurabot.d.ts`，单测和打包脚本通过 `index.mjs` 加载 `index.ts`。更换主框架目录或跳过安装脚本后，执行 `pnpm run link:framework`，核对终端打印的目标路径。

只检查模板里的自动回复示例时，在插件仓库根目录运行 `pnpm --dir modules/auto-reply run check` 和 `pnpm --dir modules/auto-reply test`。用到数据库类型扩展时，将 `minato` 和 `cordis` 的开发版本与主框架对齐。在扩展 `declare module 'minato'` 前可用 `import type {} from 'minato'` 引入原声明。

## 迁移已有插件仓库

先更新主框架。已发布的旧插件仍可由新版宿主加载。迁移源码时，把 `@aurabot/plugin-api` 改为 `aurabot`，同时更新类型导入、`declare module`、`tsconfig.json` 的 `paths` 和打包器的外部依赖配置。不要运行 `pnpm add aurabot`。

1. 对照[最新模板](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template)合并 `scripts/framework.mjs`、`scripts/link-framework.mjs`、`scripts/dev.mjs` 和 `scripts/release.mjs`。保留自己的插件目录、打包规则和 `.aurabot/versions.json`。
2. 在根 `package.json` 中让 `postinstall` 和 `link:framework` 执行 `node scripts/link-framework.mjs`。已有安装逻辑时按顺序串联。清理插件清单中过时的接口依赖和编译命令。保留代码里的 `aurabot` 导入，打包时将它标记为外部依赖。
3. 在插件仓库根目录运行 `pnpm install` 重建锁文件。若提示旧依赖遮蔽了主框架接口，先移走报错路径中旧的 `node_modules/aurabot` 副本，再重新安装。不要移动链接指向的主框架目录。
4. 对照[模板发布流程](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template/blob/main/.github/workflows/release.yml)更新 Actions。核对触发路径、工作区范围和插件所在目录，按上节逐项验收。

## GitHub Actions 发布

Release 检出插件仓库和主框架 `v2`，将后者放在 `.aurabot/framework`，把绝对路径写入 `AURABOT_FRAMEWORK_DIR`。工作流依次安装主框架和插件仓库的锁定依赖，检查类型、执行测试并构建所有插件。需要复现时，可在安装主框架的步骤中找到实际使用的提交号。

`pnpm run dry-run` 在本地生成 ZIP。工作流使用 `--check-unchanged` 重新打包版本未变化的插件，仅上传新版本。发行包里的 `aurabot` 由宿主提供，无需打包主框架源码。后端入口通常为 `lib/index.js`，有自定义面板的插件还需要 `dist/panel.js`。

发行前核对 ZIP 的 `package.json`、入口、README 和 LICENSE。模板的发布脚本根据插件版本生成 Release 产物，并把下载地址、大小和 SHA-256 写入清单。更新插件时递增该插件的版本号。详见[市场收录](./market-publish)。

## 核对市场里的版本

市场索引更新后，用插件显示名搜索。将卡片上的版本、作者和接口版本与发行清单逐项对照。同名插件要先核对来源。

<ConsoleFigure src="/console/dev/example-market.webp" alt="以示例插件为例，① 搜索「关键词自动回复」。② 核对版本和权限后，可在测试环境安装。" />

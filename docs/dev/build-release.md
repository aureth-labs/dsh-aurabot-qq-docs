# 构建与发布插件

每个插件有独立的版本号、清单、测试和产物。插件用 `aurabot` 导入公共接口。本地开发与 CI 都直接使用主框架 `v2` 的源码。

## 准备主框架

使用 Node.js 22.22.0 或更高版本和 pnpm 12.x（推荐）。仅做独立构建时，无需启动 Harness。已有主框架源码时，更新到最新 `v2` 并安装锁定依赖即可。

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

模板的自动回复示例有自己的依赖和锁文件。完成根目录安装后，如果想单独运行示例测试，可在插件仓库根目录执行以下命令。

~~~sh
pnpm run check:example
~~~

用到数据库类型扩展时，将 `minato` 和 `cordis` 的开发版本与主框架对齐。在扩展 `declare module 'minato'` 前可用 `import type {} from 'minato'` 引入原声明。

## 迁移已有插件仓库

先更新主框架。已发布的旧插件仍可由新版宿主加载。迁移源码时，把 `@aurabot/plugin-api` 改为 `aurabot`，同时更新类型导入、`declare module`、`tsconfig.json` 的 `paths` 和打包器的外部依赖配置。不要运行 `pnpm add aurabot`。

1. 对照[最新模板](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template)合并 `scripts/framework.mjs`、`scripts/link-framework.mjs`、`scripts/dev.mjs` 和 `scripts/release.mjs`。保留自己的插件目录、打包规则和 `.aurabot/versions.json`。
2. 在根 `package.json` 中让 `postinstall` 和 `link:framework` 执行 `node scripts/link-framework.mjs`。已有安装逻辑时按顺序串联。清理插件清单中过时的接口依赖和编译命令。保留代码里的 `aurabot` 导入，打包时将它标记为外部依赖。
3. 在插件仓库根目录运行 `pnpm install` 重建锁文件。若提示旧依赖遮蔽了主框架接口，先移走报错路径中旧的 `node_modules/aurabot` 副本，再重新安装。不要移动链接指向的主框架目录。
4. 对照[模板发布流程](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template/blob/main/.github/workflows/release.yml)更新 Actions。核对触发路径、工作区范围和插件所在目录，按上节逐项验收。

## 发布范围 {#release-scope}

模板仓库向 `main` 推送插件、工作流、构建脚本或相关依赖配置变更时，GitHub Actions 会检查 `modules/` 下所有带 `package.json` 的非隐藏插件目录。只改一个插件，也会检查其余插件。

- **示例**位于 `examples/auto-reply/`，单独安装依赖、检查类型、构建并测试，不参与插件加载或发行。新模板的 `modules/` 里只有用于保留空目录的 `.gitkeep`，没有插件时发布脚本会跳过上传。
- **准备发布的插件**使用与 GitHub 仓库所有者一致的包名前缀，例如 `alice/my-bots` 中使用 `@alice/weather`。清单中的 `private: true` 不能阻止 GitHub Release。
- **版本号未变**也会重新构建和替换当前版本的 Release。其他版本的 Release 和已有 Git 标签保持不变。查看 Release 说明里的 Source 提交号可以定位实际构建源码。

旧仓库如果仍在 `modules/auto-reply/` 保留未经修改的模板示例，可以把它移到 `examples/auto-reply/`，再运行 `pnpm install`，一并提交目录和锁文件变更。已改成自己插件的目录请保留。

## GitHub Actions 发布

模板与社区插件仓库共用[市场发布工作流](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev/blob/main/.github/workflows/plugin-release.yml)。PR 只做检查和打包，向 `main` 推送插件源码或在 `main` 手动运行 Release 才会发布。

工作流检出插件仓库和主框架 `v2`，将后者放在 `.aurabot/framework`，把绝对路径写入 `AURABOT_FRAMEWORK_DIR`。工作流依次安装主框架和插件仓库的锁定依赖，检查类型、执行测试并构建所有插件。需要复现时，可在安装主框架的步骤中找到实际使用的提交号。

本地运行 `pnpm run preflight` 一次完成类型检查、测试和试打包。在模板仓库中，它还会运行 `pnpm run check:example`，单独验证示例插件。只需生成 ZIP 时可运行 `pnpm run dry-run`。两条命令都不会发布。

发行包里的 `aurabot` 由宿主提供，无需打包主框架源码。后端入口通常为 `lib/index.js`，有自定义面板的插件还需要 `dist/panel.js`。

发行前核对 ZIP 的 `package.json`、入口、README 和 LICENSE。模板的发布脚本根据插件版本生成 Release 产物，并把下载地址、大小和 SHA-256 写入仓库根目录的 `.aurabot/versions.json`。上传的草稿附件通过大小和摘要校验后，工作流删除同版本的旧 Release 并发布新包。请为需要提醒用户升级的改动递增版本号，同版本重建不会改变客户端的版本比较结果。详见[市场收录](./market-publish)。

## 核对市场里的版本

市场索引更新后，用插件显示名搜索。核对卡片上的版本和作者头像悬浮显示的用户名。同名插件要先核对来源。

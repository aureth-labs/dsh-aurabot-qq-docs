# 构建与发布插件

插件独立管理版本、清单和产物。本地与 CI 均从主框架 `v2` 源码获取 `aurabot` 接口。

## 准备主框架

使用 Node.js 22.22.0 或更高版本和 pnpm 12.x（推荐）。仅做独立构建时，无需启动 Harness。已有主框架源码时，更新到最新 `v2` 并安装锁定依赖即可。

~~~sh
git clone --branch v2 --single-branch https://github.com/aureth-labs/dsh-aurabot.git
cd dsh-aurabot
pnpm install --frozen-lockfile
~~~

- **框架内开发**　用[插件模板](./first-plugin)创建 GitHub 仓库。在主框架根目录运行 `pnpm clone alice/my-bots`，将 `alice` 和 `my-bots` 替换为仓库所有者和仓库名。运行 `pnpm new weather` 创建插件，进入 `plugins/alice/my-bots`。
- **独立构建**　将插件仓库与 `dsh-aurabot` 并列，或将 `AURABOT_FRAMEWORK_DIR` 设为主框架绝对路径。进入插件仓库根目录。

## 安装和验收

首次克隆已有仓库时，在插件仓库根目录运行以下命令。若刚用 `pnpm new` 新建插件或改过依赖，首条改用 `pnpm install`，并提交更新后的 `pnpm-lock.yaml`。

~~~sh
pnpm install --frozen-lockfile
pnpm run check
pnpm test
pnpm run dry-run
~~~

安装时，根目录的 `postinstall` 把 `node_modules/aurabot` 链接到主框架的 `packages/sdk`。类型入口是 `aurabot.d.ts`，单测和打包脚本通过 `index.mjs` 加载 `index.ts`。更换主框架目录或跳过安装脚本后，执行 `pnpm run link:framework`，核对终端打印的目标路径。

模板的自动回复示例有独立依赖和锁文件。根目录安装完成后，可单独验证示例。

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

向模板仓库 `main` 推送插件、测试、工作流、构建脚本或依赖配置变更时，GitHub Actions 会检查 `modules/` 下所有含 `package.json` 的非隐藏插件目录，即使只修改一个插件。

- **示例**　`examples/auto-reply/` 独立安装依赖、检查类型、构建并测试，不参与加载或发行。新模板的 `modules/` 仅含 `.gitkeep`，无插件时不生成 ZIP。
- **准备发布的插件**使用与 GitHub 仓库所有者一致的包名前缀，例如 `alice/my-bots` 中使用 `@alice/weather`。清单中的 `private: true` 不能阻止 GitHub Release。
- **版本号未变**也会重新构建和替换当前版本的 Release。其他版本的 Release 和已有 Git 标签保持不变。查看 Release 说明里的 Source 提交号可以定位实际构建源码。

旧仓库如果仍在 `modules/auto-reply/` 保留未经修改的模板示例，可以把它移到 `examples/auto-reply/`，再运行 `pnpm install`，一并提交目录和锁文件变更。已改成自己插件的目录请保留。

## GitHub Actions 发布

模板与社区插件仓库共用[市场发布工作流](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev/blob/main/.github/workflows/plugin-release.yml)。PR 只做检查和打包，向 `main` 推送插件源码或在 `main` 手动运行 Release 才会发布。

工作流检出插件仓库和主框架 `v2`，将后者放在 `.aurabot/framework`，把绝对路径写入 `AURABOT_FRAMEWORK_DIR`。工作流依次安装主框架和插件仓库的锁定依赖，检查类型、执行测试并构建所有插件。需要复现时，可在安装主框架的步骤中找到实际使用的提交号。

本地 `pnpm run preflight` 校验市场清单、检查类型、执行测试并试打包。未找到本地市场仓库时会临时克隆。模板另执行 `pnpm run check:example`。仅生成 ZIP 可运行 `pnpm run dry-run`。两条命令均不发布。

发行包里的 `aurabot` 由宿主提供，无需打包主框架源码。后端入口通常为 `lib/index.js`，有自定义面板的插件还需要 `dist/panel.js`。

试打包会先清空各插件的 `lib/` 和 `dist/` 再构建。请在仓库根目录的 `dist/` 中检查 ZIP 内的 `package.json`、入口、README 和 LICENSE。`dist/.aurabot/versions.json` 中的 `preview.invalid` 是预览占位地址，不能用来安装。

正式发布时，工作流将下载地址、大小和 SHA-256 同步到仓库根目录的 `.aurabot/versions.json`。上传的草稿附件通过大小和摘要校验后，工作流删除同版本的旧 Release 并发布新包。请为需要提醒用户升级的改动递增版本号，同版本重建不会改变客户端的版本比较结果。详见[市场收录](./market-publish)。

## 核对市场里的版本

市场索引更新后，用插件显示名搜索。核对卡片上的版本和作者头像悬浮显示的用户名。同名插件要先核对来源。

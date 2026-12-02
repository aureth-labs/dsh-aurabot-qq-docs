# 构建与发布插件

在模板仓中，每个插件有独立的版本号、清单、测试和产物。从仓库根目录可以这样验收自动回复示例。

~~~sh
pnpm install --frozen-lockfile
pnpm --dir modules/auto-reply run check
pnpm --dir modules/auto-reply test
pnpm run dry-run
~~~

开发依赖中的 `@aurabot/plugin-api` 由包管理器从主框架仓库的 `plugin-api-latest` 源码分支安装。插件 CI 在构建前刷新该依赖的锁定提交。`aurabot-build-sdk` 用这些源码生成 SDK 的 JavaScript 和类型声明。模板会在安装和构建时调用该命令。发布给宿主的插件通过 SDK 包名导入接口。`lib/index.js` 是后端入口，有自定义面板的插件还需要 `dist/panel.js`。

发行前核对 ZIP 的 `package.json`、入口、README 和 LICENSE。模板的发布脚本根据插件版本生成 Release 产物，并把下载地址、大小和 SHA-256 写入清单。更新插件时递增该插件的版本号。详见[市场收录](./market-publish)。

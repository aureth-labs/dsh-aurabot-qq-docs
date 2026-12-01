# 构建与发布插件

在模板仓中，每个插件有独立的版本号、清单、测试和产物。从仓库根目录可以这样验收自动回复示例。

~~~sh
npm --prefix modules/auto-reply install
npm --prefix modules/auto-reply run check
npm --prefix modules/auto-reply test
npm run dry-run
~~~

开发依赖中的 `@aurabot/plugin-api` 来自仓库的 `vendor/`。发布给宿主的插件通过 SDK 包名导入接口。`lib/index.js` 是后端入口，有自定义面板的插件还需要 `dist/panel.js`。

发行前核对 ZIP 的 `package.json`、入口、README 和 LICENSE。模板的发布脚本根据插件版本生成 Release 产物，并把下载地址、大小和 SHA-256 写入清单。更新插件时递增该插件的版本号。详见[市场收录](./market-publish)。

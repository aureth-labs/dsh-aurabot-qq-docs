# 开始编写文档

## 克隆文档仓库

~~~sh
git clone https://github.com/aureth-labs/dsh-aurabot-qq-docs.git
cd dsh-aurabot-qq-docs
~~~

## 启动本地预览

安装 [Node.js 和 pnpm](../guide/environment#node-js) 后，在文档仓库根目录运行以下命令。

~~~sh
pnpm install --frozen-lockfile
pnpm docs:dev
~~~

打开终端输出的本地地址。保存 Markdown、Vue 或样式文件后，VitePress 自动更新预览。

## 写作规范

- 一页解决一个问题，依次列出前提、操作和验证方法。
- 沿用面板中文名称。在独立档案中截图，按[截图规范](./docs-style#界面说明)存入 `docs/public/console/` 并标注入口、操作和结果。图注须与红框编号对应。
- 示例要写明运行目录，代码块标注语言。涉及插件接口时对照主框架 `packages/sdk`，同步检查 [llms.txt](/llms.txt)。
- 参照[写作规范](./docs-style)和[术语表](./glossary)检查用词、链接和截图。

## 文件位置

| 内容 | 目录 |
| --- | --- |
| 安装与使用 | `docs/guide/` |
| 功能说明 | `docs/features/` |
| 插件、主仓库与文档开发 | `docs/dev/` |
| 接口与设计资料 | `docs/reference/` |
| 导航和侧栏 | `docs/.vitepress/config.mts` |
| 主题组件 | `docs/.vitepress/theme/components/` |
| 公共静态文件 | `docs/public/` |

新增页面须在 `config.mts` 中登记侧栏。未登记的页面仍可访问。`docs/dev/` 下的页面按以下三组归类。

| 分组 | 内容 |
| --- | --- |
| 插件开发 | 插件结构、类型提示、编写面板、本地联调与发布 |
| 主仓库开发 | 开发环境、热重载、验收和贡献指南 |
| 文档开发 | 本地预览、写作规范和术语表 |

仅编辑文档无需启动主框架。核对插件操作时，按[本机加载插件](./module-quickstart)准备演示环境。框架后端由 Harness 热重载，社区插件源码由 AuraBot 监听。

## 同步控制台主题

文档站复用 AuraBot WebUI 的四组配色、明暗模式、图标、右下角图案和动效。点击导航栏的调色板可切换，也可以跟随系统明暗。偏好只保存在当前浏览器。

构建使用 `docs/.vitepress/theme/webui/` 快照，无需下载主框架。更新时，将框架放在相邻的 `dsh-aurabot-qq-v2` 目录，或用 `AURABOT_REPO` 指定路径。在文档仓库根目录运行以下命令，按需替换标签。

~~~sh
pnpm run sync:webui v2.0.0-dive.1
~~~

脚本从指定提交提取样式和组件，保留许可证，提交号写入 `REVISION`。省略参数时按 `REVISION` 重建。将该文件与快照一起提交。布局适配写入 `palette.css`，避免修改生成文件。

首页会按当前主题展示「外观」页的操作步骤。更新时在独立档案中分别切换四种配色和明暗模式，深色「哦鲸鲸」保存在 `docs/public/console/workbench.png`，其余七张保存在同目录的 `themes/` 下。

## 提交前检查

~~~sh
pnpm docs:build
~~~

修正构建报错，在电脑和手机宽度下确认目录、链接、图片和代码块可用，再按[贡献指南](./contributing)提交修改。

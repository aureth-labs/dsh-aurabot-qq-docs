# 开始编写文档

## 克隆文档仓库

~~~sh
git clone https://github.com/aureth-labs/dsh-aurabot-qq-docs.git
cd dsh-aurabot-qq-docs
~~~

## 启动本地预览

准备 [Node.js 和 pnpm](../guide/environment#node-js)，在刚克隆的文档仓库根目录执行以下命令。

~~~sh
pnpm install --frozen-lockfile
pnpm docs:dev
~~~

打开终端打印的本地地址。本站使用 VitePress，保存 Markdown、Vue 或样式文件后，预览会自动更新。

## 写作规范

- 一页解决一个具体问题。先说明读者需要准备什么，再按界面顺序列出操作，最后说明如何确认成功。
- 使用当前面板里的中文名称。截图放到 `docs/public/console/` 对应分类，遮住真实账号、密钥和登录链接，图注指出要操作的位置。
- 示例要写明运行目录，代码块标注语言。涉及插件接口时对照主框架 `packages/sdk`，同步检查 [llms.txt](/llms.txt)。
- 参照[写作规范](./docs-style)和[术语表](./glossary)检查用词、链接和截图。

## 文件位置

| 内容 | 目录 |
| --- | --- |
| 安装与使用 | `docs/guide/` |
| 功能说明 | `docs/features/` |
| 主仓库本体、社区插件与文档开发 | `docs/dev/` |
| 接口与设计资料 | `docs/reference/` |
| 导航和侧栏 | `docs/.vitepress/config.mts` |
| 主题组件 | `docs/.vitepress/theme/components/` |
| 公共静态文件 | `docs/public/` |

新增页面后，还要在 `config.mts` 中加入对应侧栏。没有加入侧栏的页面仍可访问，但读者很难从目录中找到它。

`docs/dev/` 在侧栏中分为三组：

| 分组 | 内容 |
| --- | --- |
| 主仓库本体开发 | DSH 工作区、AuraBot 主仓库加载、HMR 和框架迁移 |
| 插件开发 | 社区模块的源码结构、接口、构建和市场发布 |
| 文档开发 | 文档站维护、写作规范、术语和贡献流程 |

不要把主仓库的 HMR 配置写进社区插件教程。前者由 DSH 加载器处理，后者由 AuraBot 扫描构建产物，两套重载机制不同。

## 提交前检查

~~~sh
pnpm docs:build
~~~

修正构建报错，在电脑和手机宽度下确认目录、链接、图片和代码块可用，再按[贡献指南](./contributing)提交修改。

# 安装 DeepSeek Harness

DeepSeek Harness（DSH）是 AuraBot 的宿主。桌面版无需另装 Node.js。[开发插件或从源码运行](./environment#node-js)时再安装。

## 打开桌面版

1. 从 [DeepSeek Harness 官网](https://www.deepseek.com/harness/)下载对应系统的桌面版，安装并打开。
2. 进入工作区，点击左侧「插件」，再点右上角「添加插件」或从其下拉菜单选择「安装第三方插件」。

<ConsoleFigure src="/console/guide/harness-plugins.webp" alt="① 打开「插件」　② 点「添加插件」旁的箭头　③ 选择「安装第三方插件」" />

按[安装 AuraBot](./install-aurabot)填写地址或包名。

## 开发者使用命令行

使用 [Node.js 与 pnpm](./environment#node-js) 单独启动 Harness Web。DSH 0.4.0-rc.1 要求 Node.js 24.x（至少 24.22.3）或 26.13.1 及以上。其他版本以对应包的 `engines.node` 为准。

~~~sh
pnpm dlx @deepseek-ai/dsh web
~~~

在浏览器打开终端输出的完整登录链接。链接含访问凭据，请勿公开。已从源码[启动开发模式](../dev/develop-framework#dev-launcher)时无需重复启动。

由 AI 助手独立部署时，请提供[独立部署说明](/deepseekharness.txt)。桌面版无需此步骤。

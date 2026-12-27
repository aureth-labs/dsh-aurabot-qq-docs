# 安装 DeepSeek Harness

DeepSeek Harness（下文简称 DSH）负责运行 AuraBot。普通用户只需安装桌面版。要开发插件或从源码启动框架，还需要[安装 Node.js](./environment#node-js)。

## 打开桌面版

1. 在 [DeepSeek Harness 官方页面](https://www.deepseek.com/harness/)下载适合自己系统的版本，按提示安装并打开。
2. 进入工作区，点击左侧「插件」，找到右上角的「添加插件」。

<ConsoleFigure class="figure-medium" src="/console/guide/harness-plugins.webp" alt="点击「添加插件」，也可以展开旁边的箭头并选择「安装第三方插件」。" />

点击「添加插件」，复制[安装指南中的 V2 固定地址](./install-aurabot#从-github-安装)，粘贴到「包名或地址」中。模型服务稍后再配置。

## 开发者使用命令行

准备好 [Node.js 与 pnpm](./environment#node-js) 后，可以单独启动 Harness Web。

~~~sh
pnpm dlx @deepseek-ai/dsh web
~~~

用浏览器打开终端输出的完整登录链接。链接中包含访问凭据，请勿公开。开发 AuraBot 时也可以直接在源码仓库[启动开发模式](../dev/develop-framework#dev-launcher)，无需重复启动。

如果交给 AI 助手部署独立运行环境，先阅读[独立部署说明](/deepseekharness.txt)。其中的脚本要求 Node.js 24.9.0 或更高版本，已安装桌面版的用户可以跳过。

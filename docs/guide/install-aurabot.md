---
pageClass: install-aurabot
---

# 安装 AuraBot

在 DeepSeek Harness（DSH）左侧点「插件」，再点右上角「添加插件」。如果左栏收起了，先点左上角的侧栏图标。下面两种安装方式**选一种**即可。

## V2（推荐） {#从-github-安装}

我们目前集中开发 V2。复制下面整行链接，粘贴到「包名或地址」，点击「安装」。

~~~text
https://github.com/aureth-labs/dsh-aurabot/releases/download/v2-latest/aurabot.tgz
~~~

<ConsoleFigure src="/console/guide/harness-add-v2.png" alt="① 打开「插件」　② 点击「添加插件」　③ 粘贴完整的 V2 链接　④ 点击「安装」" />

## V1（上一代）

继续使用 V1 时，在同一个输入框中只填包名。DSH 会自动识别 npm 上的默认版本并安装 V1。

~~~text
dsh-aurabot-qq
~~~

::: details 查看 V1 安装示例
<ConsoleFigure src="/console/guide/harness-add-v1.webp" alt="① 打开「插件」　② 点击「添加插件」　③ 输入 dsh-aurabot-qq　④ 点击「安装」" />
:::

## 启用插件

安装完成后，弹窗会直接显示「已安装」。点击底部的「立即启用」。

<ConsoleFigure src="/console/guide/enable.webp" alt="① 确认显示「已安装」　② 点击底部的「立即启用」" />

启用后，点击 DSH 左侧新出现的「Aurabot」。如果提示重启，先完全退出 DSH 再打开。

::: details 关掉了弹窗，或安装时遇到脚本提示？
关掉弹窗后，可以在「插件」右上角点「查看安装任务」。如果提示「需要允许安装脚本」，先[核对依赖和来源](./faq#install-script)。
:::

## 检查安装结果

第一次打开 V2 时先选外观。可以跟随导览熟悉布局，也可以直接跳过。

<ConsoleFigure src="/console/guide/first-open.webp" alt="① 选择深浅模式　② 选择配色　③ 点击「跳过引导」进入概览" />

在「概览」底部输入 `inspect`，按一次回车。收到包含平台、频道和用户的回复，就说明框架已经能处理指令。

<ConsoleFigure src="/console/guide/inspect-reply.webp" alt="① 打开「概览」　② 输入 inspect 并回车　③ 查看已发送的消息　④ 核对回复中的 sandbox、dm-admin 和 admin。图中保留了输入示例，只需发送一次。" />

`inspect` 由框架直接回复。即使显示「暂无可用模型」也能完成检查。接下来[配置模型](./models)，再发一句「你好」测试对话。

[安装失败或面板打不开](./faq#install) · [inspect 没有回复](./faq#inspect) · [更新与回退](./faq#更新与回退)

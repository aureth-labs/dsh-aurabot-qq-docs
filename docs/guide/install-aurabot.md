---
pageClass: install-aurabot
---

# 安装 AuraBot

打开 DeepSeek Harness（DSH），进入「插件 → 添加插件」。在「包名或地址」里填入下面**任意一项**，点击「安装」。

## V2（推荐） {#从-github-安装}

我们目前集中开发 V2。复制整行链接即可安装最新 V2。

~~~text
https://github.com/aureth-labs/dsh-aurabot/releases/download/v2-latest/aurabot.tgz
~~~

<ConsoleFigure class="figure-medium" src="/console/guide/harness-add-v2.png" alt="① 粘贴完整链接，即使输入框只显示一部分也不用删减。② 点击「安装」。" />

## V1（上一代）

如果要继续使用 V1，在同一个输入框填写包名，DSH 会自动识别 npm 上的版本并安装 V1。

~~~text
dsh-aurabot-qq
~~~

## 检查安装结果

安装后启用 AuraBot，按提示重启 DSH。打开侧栏里的「Aurabot」，完成或跳过首次引导。

使用 V2 时，在「概览」底部输入 `inspect` 并按回车。收到包含平台、频道和用户的回复，就说明框架已经能处理指令。

<ConsoleFigure src="/console/guide/inspect-reply.webp" alt="① 打开「概览」。② 在底部发送 inspect。③ 私聊测试中，回复显示 sandbox、dm-admin 和 admin。" />

`inspect` 由框架直接回复。即使显示「暂无可用模型」也能完成检查。接下来[配置模型](./models)，再发一句「你好」测试对话。

[安装失败或面板打不开](./faq#install) · [inspect 没有回复](./faq#inspect)

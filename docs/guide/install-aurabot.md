---
pageClass: install-aurabot
---

# 安装 AuraBot

打开 DeepSeek Harness（DSH）的「插件 → 添加插件」，选择以下一种安装方式。若侧栏已收起，点击左上角图标展开。

## V2（推荐） {#从-github-安装}

将完整地址粘贴到「包名或地址」，点击「安装」。

~~~text
https://github.com/aureth-labs/dsh-aurabot/releases/download/v2-latest/aurabot.tgz
~~~

<ConsoleFigure src="/console/guide/harness-add-v2.png" alt="① 打开「插件」　② 点击「添加插件」　③ 粘贴完整的 V2 链接　④ 点击「安装」" />

## V1（上一代）

::: warning V1 兼容性
DSH 0.4.0-rc.1 缺少 V1.3.1 和 V1.3.4 依赖的 `timer` 服务，导致面板返回 HTTP 404。请先[备份原数据](./faq#install)，再按上方地址安装 V2。启用后，在「备份 → 导入 V1 数据」中迁移。
:::

在兼容的旧版 DSH 中，输入以下 npm 包名，核对版本后安装。

~~~text
dsh-aurabot-qq
~~~

::: details 查看 V1 安装示例
<ConsoleFigure src="/console/guide/harness-add-v1.webp" alt="① 打开「插件」　② 点击「添加插件」　③ 输入 dsh-aurabot-qq　④ 点击「安装」" />
:::

## 启用插件

弹窗显示「已安装」后，点击「立即启用」。

<ConsoleFigure src="/console/guide/enable.webp" alt="① 确认显示「已安装」　② 点击底部的「立即启用」" />

在 DSH 左侧打开「Aurabot」。若提示重启，请完全退出 DSH 后重新打开。

::: details 查看安装任务与脚本提示
关闭弹窗后，可在「插件」右上角点击「查看安装任务」。若提示「需要允许安装脚本」，请先[核对依赖和来源](./faq#install-script)。
:::

## 检查安装结果

首次打开 V2 时选择外观，按引导操作或点击「跳过引导」。

<ConsoleFigure src="/console/guide/first-open.webp" alt="① 选择深浅模式　② 选择配色　③ 点击「跳过引导」进入概览" />

在「概览」底部的 `admin` 私聊中输入 `inspect` 并回车。回复应包含平台、频道和用户。

<ConsoleFigure src="/console/guide/inspect-reply.webp" alt="① 打开「概览」　② 输入 inspect 并回车　③ 查看已发送的消息　④ 核对回复中的 sandbox、dm-admin 和 admin。图中保留了输入示例，只需发送一次。" />

`inspect` 由框架处理，无需模型。若显示「暂无可用模型」，先[配置模型](./models)，再发送「你好」测试对话。

[安装失败或面板打不开](./faq#install) · [inspect 没有回复](./faq#inspect) · [更新与回退](./faq#更新与回退)

# 接入 Telegram

打开「全局设置 → 添加配置 → 添加机器人」，选择「Telegram Bot API」。将 BotFather 提供的 Bot Token 填入第一个输入框。初次连接时，轮询时间、重试次数和 Bot API 地址可以先沿用默认值。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

<ConsoleFigure src="/console/platforms/telegram-choice.webp" alt="① 搜索「Telegram」　② 选择「Telegram Bot API」" />

<ConsoleFigure src="/console/platforms/telegram.webp" alt="① 粘贴 BotFather 提供的 Bot Token　② 连接并继续" />

连接成功后打开机器人的 Telegram 私聊，点击「开始」，发送控制台显示的绑定码。再按[配置工作台](../configure#放行会话)放行目标群。账号身份按平台用户 ID 记录，用户名可用于显示。

如果适配器提示轮询冲突，检查是否有另一个进程或 webhook 正在使用同一令牌。群里的消息可见范围还取决于 Telegram 隐私模式。[Telegram Bot FAQ](https://core.telegram.org/bots/faq)

# 接入 Telegram

打开「平台 → 机器人 → 添加机器人」，选择 Telegram，再选择 `adapter-telegram`。将 BotFather 提供的 Bot Token 填入第一个输入框。初次连接时，轮询时间、重试次数和 Bot API 地址可以先沿用默认值。

<ConsoleFigure class="figure-medium" src="/console/platforms/telegram.webp" alt="在首个空框填入 Bot Token，再点「连接并继续」。无需将令牌发送到聊天窗口。" />

连接成功后打开机器人的 Telegram 私聊，点击「开始」，发送控制台显示的绑定码。再按[配置工作台](../configure#放行会话)放行目标群。账号身份按平台用户 ID 记录，用户名可用于显示。

如果适配器提示轮询冲突，检查是否有另一个进程或 webhook 正在使用同一令牌。群里的消息可见范围还取决于 Telegram 隐私模式。[Telegram Bot FAQ](https://core.telegram.org/bots/faq)

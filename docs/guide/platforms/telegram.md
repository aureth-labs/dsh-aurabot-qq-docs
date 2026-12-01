# 接入 Telegram

准备机器人 Bot Token，并在模块市场安装 Telegram 适配器。打开「平台 → 机器人」，选择 Telegram，填写令牌，使用适配器显示的 Bot API 地址。

连接成功后打开机器人的 Telegram 私聊，点击「开始」，发送控制台显示的绑定码。随后通过主人私聊管理允许交互的用户和群。账号身份按平台用户 ID 记录，用户名可用于显示。

如果适配器提示轮询冲突，检查是否有另一个进程或 webhook 正在使用同一令牌。群里的消息可见范围还取决于 Telegram 隐私模式。[Telegram Bot FAQ](https://core.telegram.org/bots/faq)

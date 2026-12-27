# 接入 Telegram

打开「全局设置 → 添加配置 → 添加机器人」，选择「Telegram Bot API」。粘贴 BotFather 提供的 Bot Token，点击「连接并继续」。请妥善保管令牌。

默认使用 Telegram 官方 Bot API。`pollingTimeout` 默认 25000 毫秒。首次轮询失败后最多重试 6 次（`retryTimes`），`retryInterval` 默认 5000 毫秒，逐次翻倍至 30000 毫秒。平台指定的等待时间优先。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

<ConsoleFigure src="/console/platforms/telegram-choice.webp" alt="① 搜索「Telegram」　② 选择「Telegram Bot API」" />

<ConsoleFigure src="/console/platforms/telegram.webp" alt="① 粘贴 BotFather 提供的 Bot Token　② 连接并继续" />

连接后在 Telegram 私聊中点击「开始」，向机器人发送控制台显示的绑定码，再[放行目标群](../configure#放行会话)。添加用户须用 Telegram 用户 ID，用户名仅供显示。

如果适配器提示轮询冲突，检查是否有另一个进程或 webhook 正在使用同一令牌。群里的消息可见范围还取决于 Telegram 隐私模式。[Telegram Bot FAQ](https://core.telegram.org/bots/faq)

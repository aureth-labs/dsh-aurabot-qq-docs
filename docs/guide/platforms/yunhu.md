# 接入云湖

在「全局设置 → 添加配置 → 添加机器人」选择「云湖」，填写机器人 `token`，用 `type` 指定接收方式。

## 使用 WebSocket

保留默认的 `websocket`、订阅地址和 Web API 地址，点击「连接并继续」。AuraBot 会主动连接云湖，无需填写回调路径和密钥。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

<ConsoleFigure src="/console/platforms/yunhu-choice.webp" alt="① 搜索「云湖」　② 选择「云湖」" />

<ConsoleFigure src="/console/platforms/yunhu.webp" alt="① 填入 token　② 选择 type，使用 Webhook 时再配回调　③ 连接并继续" />

## 使用 Webhook

1. 将 `type` 设为 `webhook`。`path` 默认 `/yunhu`，多账号需分别设置，如 `/yunhu-a` 和 `/yunhu-b`。
2. 在 `webhookKey` 填写回调密钥。将该路径映射到云湖能访问的 HTTPS 地址。
3. 在路径后附加 `?key=回调密钥`，将完整地址填入云湖回调配置。请妥善保管该链接。

用个人账号私聊机器人，[绑定主人并放行群聊](../configure#放行会话)。只能发送时，检查订阅连接或核对该账号的 Webhook 路径和密钥。

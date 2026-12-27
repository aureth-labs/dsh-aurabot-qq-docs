# 接入云湖

在「全局设置 → 添加配置 → 添加机器人」选择「云湖」，把云湖提供的机器人 Token 填入 `token`。接收消息的方式由 `type` 决定。

## 使用 WebSocket

首次接入可保留默认的 `websocket`。由 AuraBot 主动连接云湖，保留默认订阅地址和 Web API 地址，点击「连接并继续」。这种方式不用设置回调路径和密钥。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

<ConsoleFigure src="/console/platforms/yunhu-choice.webp" alt="① 搜索「云湖」　② 选择「云湖」" />

<ConsoleFigure src="/console/platforms/yunhu.webp" alt="① 填入 token　② 选择 type，使用 Webhook 时再配回调　③ 连接并继续" />

## 使用 Webhook

1. 将 `type` 切换为 `webhook`。给每个账号分配独立路径，例如 `/yunhu-a` 和 `/yunhu-b`。
2. 填写回调密钥。将该路径映射到云湖能访问的 HTTPS 地址。
3. 在云湖的回调配置中填入完整地址，在路径后附上 `?key=回调密钥`。使用自己的密钥并妥善保管完整链接。

连接后用个人账号私聊机器人，[绑定主人并放行群聊](../configure#放行会话)。若发得出消息却收不到，先检查订阅连接，或核对 Webhook 的路径和密钥是否与该账号一致。

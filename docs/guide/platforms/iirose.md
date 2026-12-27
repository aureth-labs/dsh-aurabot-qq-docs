# 接入蔷薇花园

在「全局设置 → 添加配置 → 添加机器人」选择「蔷薇花园」。准备好用于机器人登录的账号，以及它首次进入的房间 ID。

## 登录房间

1. 填写蔷薇花园用户名、账号 UID 和账号密码。用户名与 UID 都要填。
2. 在「初始登录房间」填入房间 ID。如果房间加密，在 `roomPassword` 中填写房间密码。
3. 点击「连接并继续」，确认登录的账号和进入的房间。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

<ConsoleFigure src="/console/platforms/iirose-choice.webp" alt="① 搜索「蔷薇」　② 选择「蔷薇花园」" />

<ConsoleFigure src="/console/platforms/iirose.webp" alt="① 填写用户名、账号 UID 和账号密码　② 填初始房间，按需另填房间密码　③ 连接并继续" />

## 测试回复

用自己的账号私聊机器人完成[主人绑定](../configure#放行会话)，再放行目标房间并提及它。若看得到消息但机器人始终不发言，检查是否开启了「只接收消息」。提示用户名被占用时，先检查同一账号是否已在其他客户端登录。

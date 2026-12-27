# 接入蔷薇花园

在「全局设置 → 添加配置 → 添加机器人」选择「蔷薇花园」。

## 登录房间

1. 填写用户名（`usename`）、账号 UID 和账号密码，三项必填。
2. 在「初始登录房间」填入房间 ID。加密房间另填 `roomPassword`。
3. 点击「连接并继续」，确认登录的账号和进入的房间。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

<ConsoleFigure src="/console/platforms/iirose-choice.webp" alt="① 搜索「蔷薇」　② 选择「蔷薇花园」" />

<ConsoleFigure src="/console/platforms/iirose.webp" alt="① 填写用户名、账号 UID 和账号密码　② 填初始房间，按需另填房间密码　③ 连接并继续" />

`keepAliveEnable` 默认开启。Dive.1 每 30 秒发送一次保活包，最大重连间隔默认 30 分钟。开发版「心跳间隔（秒）」默认 5 秒，可按实例填 1～30 的整数，最大重连间隔默认 1 分钟。

## 测试回复

用个人账号私聊机器人[绑定主人](../configure#放行会话)，放行目标房间并提及机器人。只收不发时检查「只接收消息」。提示用户名被占用时，检查其他客户端是否已登录同一账号。

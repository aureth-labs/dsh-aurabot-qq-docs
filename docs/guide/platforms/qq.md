# 接入 QQ（OneBot）

OneBot v11 支持本机 QQ 和已有网关。使用开放平台应用请[接入 QQ 官方协议](./qq-official)，使用 Satori 服务请[读取服务端账号](./satori)。

## 添加 OneBot v11

打开「插件配置 → 全局设置 → 添加配置 → 添加机器人」。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

在弹窗中搜索「OneBot」，选择「OneBot v11」。

<ConsoleFigure src="/console/platforms/qq-protocol.webp" alt="① 搜索「OneBot」　② 选择「OneBot v11」" />

## 选择连接方式 {#连接账号并绑定主人}

<ConsoleFigure src="/console/platforms/onebot-mode.webp" alt="① 本机 QQ 选第一项　② 已有网关选第二项，两者任选其一" />

### 本机 QQ

内置协议支持 Windows 和 Linux（x64、ARM64）。选择「内置协议，接入本机 QQ」前，请确认允许向导下载 NotRainMeow 并注入本机 QQ 进程。

在运行 AuraBot 的电脑上登录机器人 QQ。点击「刷新进程」，核对账号后点「注入并接入」。已注入的账号点「接入此账号」。

### 已有 OneBot 网关

在网关登录 QQ，选择「连接已有的 OneBot v11 服务」。填写机器人 QQ 号、正向 WebSocket 地址（`ws://` 或 `wss://`）及访问令牌（如已启用鉴权）。点击「连接并继续」核对登录账号。仅填 HTTP 地址无法接收消息。

<ConsoleFigure src="/console/platforms/onebot-settings.webp" alt="① 填写机器人 QQ 号　② 填写正向 WebSocket 地址　③ 填写网关令牌　④ 连接并继续" />

Dive.1 无心跳设置。开发版按实例设置「心跳间隔（秒）」，默认 5 秒，可填 1～30 的整数。框架用 `get_status` 检查网关，不支持时改用 `get_login_info`。连续两次异常会重连。心跳不发送聊天消息，也不能验证消息送达。

## 绑定主人并测试

1. 连接成功后，核对昵称和账号。用自己的 QQ 私聊这台机器人，发送控制台显示的绑定码。
2. 启用「主人命令」，用主人账号在目标群 @机器人，按[指令前缀](../configure#放行会话)发送「将此群添加至白名单」。
3. 在已放行的群里 @ 机器人发送一句话，确认能收到回复。

若私聊能回复而群里无响应，依次检查群白名单、聊天插件的触发来源和群内权限。网关收到「戳一戳」事件后，是否触发模型回复由聊天插件决定。

## 消息和对话设置

回复 `<message><onebot:poke/></message>` 可戳当前发言人，OneBot 也接受 `<poke/>`。插件发送前须检查账号能力。详见[平台专属消息元素](../../reference/plugin-api#平台专属消息元素)。

各实例的「本机图片投递方式」默认「自动」。远程网关直接上传，本机网关沿用文件设置。网关能读取宿主文件时可选「优先发送路径」，跨容器且未共享目录时选「直接上传」。

在向导末步点击「设置对话」，或在适配器页打开「对话设置」，选择模型、思考强度、人格和时间提示。私聊等待方式及「恢复继承」的范围见[版本说明](../configure#接入机器人)。

[QQ 登录、连接与绑定排查](../faq#qq-登录与连接排查)

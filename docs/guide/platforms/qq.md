# 接入 QQ

在「平台 → 机器人」添加 QQ 账号。使用本机 QQ 或已有 OneBot 网关时，选择 **OneBot v11**。使用 QQ 开放平台应用时，选择 [QQ 官方开放平台](#qq-官方机器人)。已有 Satori 服务的用户可以[读取服务端账号](./satori)。

<ConsoleFigure class="figure-medium" src="/console/platforms/qq-protocol.webp" alt="先按账号的接入方式选协议。普通 QQ 账号和开放平台应用使用不同的配置。" />

## 连接账号并绑定主人

选择 OneBot v11 后，按运行环境选择连接方式。

<ConsoleFigure class="figure-medium" src="/console/platforms/onebot-mode.webp" alt="「自动」使用内置实现接入本机 QQ。「手动」连接已经运行的 OneBot v11 服务。" />

**使用本机 QQ 时**，选择「自动」，按向导启动本机 QQ 并登录机器人账号。等待账号上线后再绑定主人。

**使用已有网关时**，先在网关登录 QQ，再填写正向 WebSocket 地址和网关设置的访问令牌。填写机器人 QQ 号后，框架会核对登录账号。

<ConsoleFigure class="figure-medium" src="/console/platforms/onebot-settings.webp" alt="按网关配置填写 QQ 号、正向 WebSocket 地址和令牌。网关在其他机器或容器中时，请填 AuraBot 能访问的地址。" />

1. 点击「连接并继续」，核对昵称和账号。用自己的 QQ 私聊这台机器人，发送控制台显示的绑定码。
2. 确认「主人命令」已启用。用绑定的账号在目标群里 @机器人，发送「将此群添加至白名单」。按[白名单教程](../configure#放行会话)加上自己的指令前缀。

若私聊能回复而群里无响应，依次检查群白名单、聊天插件的触发来源和群内权限。网关收到「戳一戳」事件后，是否触发模型回复由聊天插件决定。

想让机器人戳回当前发言人，推荐让它回复 `<message><onebot:poke/></message>`。`<poke/>` 是 OneBot 兼容的简写。给插件添加这个动作时，先检查当前账号的发送能力。[平台专属消息元素](../../reference/plugin-api#平台专属消息元素)

本地图片的投递方式在每个 OneBot 实例中设置。网关能读取宿主文件时可以优先发送路径。网关部署在另一台机器或容器中时，可以选择直接上传。

## QQ 官方机器人

选择「QQ 官方开放平台」后，用手机 QQ 扫码授权，或切换到手动填写，输入同一应用的 `AppID` 和 `AppSecret`。点击「连接并继续」，上线后按向导用私聊绑定主人。

<ConsoleFigure class="figure-medium" src="/console/platforms/qq-official.webp" alt="手动填写时使用开放平台应用的 AppID 和 AppSecret。也可切换到手机 QQ 扫码。" />

图片由适配器上传到 QQ 开放平台。若该机器人已经获准发送原生 Markdown，在对应实例开启「原生 Markdown 消息」后，模型可以使用 `<message><qq:markdown>**你好**</qq:markdown></message>`。


登录、连接或绑定遇到问题时，请按所选协议查看[QQ 登录排查](../faq)。

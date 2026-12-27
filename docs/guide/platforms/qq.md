# 接入 QQ

在「全局设置 → 添加配置 → 添加机器人」添加 QQ 账号。使用本机 QQ 或已有 OneBot 网关时，选择 **OneBot v11**。使用 QQ 开放平台应用时，选择 [QQ 官方开放平台](#qq-官方机器人)。已有 Satori 服务的用户可以[读取服务端账号](./satori)。

<ConsoleFigure class="figure-medium" src="/console/platforms/qq-protocol.webp" alt="先按账号的接入方式选协议。普通 QQ 账号和开放平台应用使用不同的配置。" />

## 连接账号并绑定主人

选择 OneBot v11 后，按运行环境选择连接方式。

<ConsoleFigure class="figure-medium" src="/console/platforms/onebot-mode.webp" alt="使用本机 QQ 时选择内置协议。已有独立网关时选择「连接已有的 OneBot v11 服务」。" />

**使用本机 QQ 时**，选择「内置协议，接入本机 QQ」，按向导启动本机 QQ 并登录机器人账号。等待账号上线后再绑定主人。

**使用已有网关时**，先在网关登录 QQ，再填写正向 WebSocket 地址和网关设置的访问令牌。填写机器人 QQ 号后，框架会核对登录账号。

<ConsoleFigure class="figure-medium" src="/console/platforms/onebot-settings.webp" alt="按网关配置填写 QQ 号、正向 WebSocket 地址和令牌。网关在其他机器或容器中时，请填 AuraBot 能访问的地址。" />

1. 点击「连接并继续」，核对昵称和账号。用自己的 QQ 私聊这台机器人，发送控制台显示的绑定码。
2. 确认「主人命令」已启用。用绑定的账号在目标群里 @机器人，发送「将此群添加至白名单」。按[白名单教程](../configure#放行会话)加上自己的指令前缀。

若私聊能回复而群里无响应，依次检查群白名单、聊天插件的触发来源和群内权限。网关收到「戳一戳」事件后，是否触发模型回复由聊天插件决定。

想让机器人戳回当前发言人，推荐让它回复 `<message><onebot:poke/></message>`。`<poke/>` 是 OneBot 兼容的简写。给插件添加这个动作时，先检查当前账号的发送能力。[平台专属消息元素](../../reference/plugin-api#平台专属消息元素)

本地图片的投递方式在每个 OneBot 实例中设置。网关能读取宿主文件时可以优先发送路径。网关部署在另一台机器或容器中时，可以选择直接上传。

## QQ 官方机器人

在「实时消息」点击「添加机器人」，搜索「QQ」，选择「QQ 官方开放平台」。用手机 QQ 扫码授权后点击「下一步」，也可切换到手动填写，输入同一应用的 `AppID` 和 `AppSecret`，点击「连接并继续」。

登录后可以用私聊绑定主人。点击「暂不绑定」会保留这份配置。若想放弃本次添加，在绑定前选择「取消」或按 Esc。添加第二个账号时取消，不会删除第一个账号。

<ConsoleFigure class="figure-medium" src="/console/platforms/qq-official.webp" alt="手动填写时使用开放平台应用的 AppID 和 AppSecret。也可切换到手机 QQ 扫码。" />

图片由适配器上传到 QQ 开放平台。单聊和群聊可以直接使用 `<message><qq:markdown>**你好**</qq:markdown></message>` 发送原生 Markdown，普通文本仍按原格式发送。频道场景需获得平台邀请，详见 [QQ 开放平台说明](https://bot.q.qq.com/wiki/develop/api-v2/server-inter/message/type/markdown.html)。

向导最后一步可以点「设置对话」，也可以稍后在适配器配置页展开「对话设置」。每份配置可以单独选择聊天模型、思考强度、人格、私聊等待方式和时间提示。点「恢复继承」并保存，就会继续跟随分组或全局设置。


登录、连接或绑定遇到问题时，请按所选协议查看[QQ 登录排查](../faq)。

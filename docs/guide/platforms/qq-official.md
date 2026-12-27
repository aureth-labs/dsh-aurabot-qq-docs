# 接入 QQ 官方协议

本页适用于 QQ 官方开放平台的机器人应用。使用本机 QQ 账号或已有的 OneBot 网关时，请看[接入 QQ（OneBot）](./qq)。

## 添加官方机器人

展开「插件配置」，在「全局设置」中点击「添加配置 → 添加机器人」。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

在弹出的搜索框输入「QQ 官方」，点击「QQ 官方开放平台」。

<ConsoleFigure src="/console/platforms/qq-app.webp" alt="① 搜索「QQ 官方」　② 选择「QQ 官方开放平台」" />

## 完成授权

选择一种方式即可。

- **手机 QQ 扫码**　保留默认选项，在自己的控制台用手机 QQ 扫码并确认授权，完成后点「下一步」。
- **手动填写凭据**　选择「手动填写凭据」，输入同一应用的 `AppID` 和 `AppSecret`，点击「连接并继续」。密钥只填在控制台内。

<ConsoleFigure src="/console/platforms/qq-official.webp" alt="① 选择「手动填写凭据」　② 填写 AppID　③ 填写同一应用的 AppSecret　④ 连接并继续" />

## 绑定主人并测试

连接成功后，核对机器人身份。用自己的 QQ 私聊机器人发送向导显示的验证码，等控制台确认绑定。暂时不绑定时，点击「暂不绑定」保留配置。

在允许的私聊中发送 `inspect`，确认机器人返回当前账号和频道信息。要在群里使用，请先[放行群聊](../configure#放行会话)。如果扫码过期或平台没有推送消息，参阅[官方机器人授权排查](../faq#qq-官方机器人无法授权)。

## 消息和对话设置

图片由适配器上传到 QQ 开放平台。单聊和群聊可以直接使用 `<message><qq:markdown>**你好**</qq:markdown></message>` 发送原生 Markdown，普通文本仍按原格式发送。频道场景需获得平台邀请，详见 [QQ 开放平台说明](https://bot.q.qq.com/wiki/develop/api-v2/server-inter/message/type/markdown.html)。

向导最后一步可以点「设置对话」，也可以稍后在适配器配置页展开「对话设置」。每份配置可以单独选择聊天模型、思考强度、人格、私聊等待方式和时间提示。点「恢复继承」并保存，就会继续跟随分组或全局设置。

登录、连接或绑定遇到问题时，请按所选协议查看[QQ 登录排查](../faq#qq-登录与连接排查)。

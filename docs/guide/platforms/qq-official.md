# 接入 QQ 官方协议

QQ 官方开放平台使用机器人应用。本机 QQ 或已有网关请[接入 QQ（OneBot）](./qq)。

## 添加官方机器人

打开「插件配置 → 全局设置 → 添加配置 → 添加机器人」。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

搜索「QQ 官方」，选择「QQ 官方开放平台」。

<ConsoleFigure src="/console/platforms/qq-app.webp" alt="① 搜索「QQ 官方」　② 选择「QQ 官方开放平台」" />

## 完成授权

- **手机 QQ 扫码（默认）**　扫描自己控制台的二维码，确认授权后点击「下一步」。
- **手动填写凭据**　输入同一应用的 `AppID` 和 `AppSecret`，点击「连接并继续」。密钥仅填在控制台。

<ConsoleFigure src="/console/platforms/qq-official.webp" alt="① 选择「手动填写凭据」　② 填写 AppID　③ 填写同一应用的 AppSecret　④ 连接并继续" />

## 绑定主人并测试

核对机器人身份，用自己的 QQ 私聊机器人发送向导中的验证码，等待绑定确认。选择「暂不绑定」可保留配置。

用主人账号私聊发送 [`inspect`](../commands)，核对账号和频道信息。群聊需先[放行](../configure#放行会话)。

## 消息和对话设置

图片由适配器上传到 QQ 开放平台。单聊和群聊可以直接使用 `<message><qq:markdown>**你好**</qq:markdown></message>` 发送原生 Markdown，普通文本仍按原格式发送。频道场景需获得平台邀请，详见 [QQ 开放平台说明](https://bot.q.qq.com/wiki/develop/api-v2/server-inter/message/type/markdown.html)。

在向导末步点击「设置对话」，或在适配器的「对话设置」选择模型、思考强度、人格和时间提示。私聊等待方式及「恢复继承」的范围见[版本说明](../configure#接入机器人)。

[扫码过期或收不到事件](../faq#qq-官方机器人无法授权) · [QQ 登录、连接与绑定排查](../faq#qq-登录与连接排查)

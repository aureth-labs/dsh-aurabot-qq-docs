# 接入 Satori

已有服务通过 Satori 提供登录账号时，可以让 AuraBot 直接使用这些账号。先在服务端确认机器人在线，并记下服务地址和访问令牌。

## 读取账号

1. 打开「全局设置 → 添加配置 → 添加机器人」，搜索并选择「Satori 协议」。按服务端实际平台选择 QQ 或 Satori，再点「下一步」。下图以 Satori 为例。
2. 填写服务地址和访问令牌。默认示例 `http://127.0.0.1:5140/satori/v1` 适用于同机且使用该端口和路径的服务。
3. 点击「读取账号」，核对服务端返回的平台与机器人 ID，选中目标账号，再点「连接并继续」。

<ConsoleFigure src="/console/guide/add-bot.webp" alt="① 展开「插件配置」　② 全局设置　③ 添加配置　④ 添加机器人" />

<ConsoleFigure src="/console/platforms/satori-choice.webp" alt="① 搜索「Satori 协议」　② 选择「Satori 协议」" />

<ConsoleFigure src="/console/platforms/satori-platform.webp" alt="① 选中 Satori 平台（示例）　② 点击「下一步」" />

<ConsoleFigure src="/console/platforms/satori.webp" alt="① 填写服务地址　② 按服务端配置填写令牌　③ 读取账号，核对返回的机器人" />

## 检查连接

若读不到账号，先确认从 AuraBot 所在设备能访问这个地址。容器里的 `127.0.0.1` 指向容器自身。能读取列表但没有目标账号时，检查服务端的登录状态和所选平台。

连接后在实际聊天平台私聊对应机器人，[绑定主人并设置白名单](../configure#放行会话)。可用消息类型取决于服务端及其平台适配器。

## 向其他应用提供机器人

Satori 服务端按需添加。使用 DSH 所有者会话打开「插件配置 → 全局设置」，点击右上角的「添加插件」，搜索「Satori 服务端」。设置随机访问令牌（16～256 位可见 ASCII 字符），保存并启用。服务和聊天沙盒共用本机端口，停用服务不会关闭沙盒。令牌持有者可以读取所有接入账号的事件，包括私聊。请只交给可信应用。

1. 从「使用说明」复制本机接入地址，连同令牌一起填入对方的 Satori 客户端。地址格式为 `http://127.0.0.1:<沙盒端口>/satori/v1`。如果客户端自动补齐 `/v1`，地址只填到 `/satori`。沙盒重启后端口可能变化，请重新核对。
2. 通过 HTTP POST 调用 `meta.get`，请求头使用 `Authorization: Bearer <令牌>`。返回的 `logins` 列出机器人。调用 `login.get` 等账号接口时，另传 `Satori-Platform` 和 `Satori-User-ID`，分别取自登录信息的 `platform` 和 `user.id`。
3. 连接 `ws://127.0.0.1:<沙盒端口>/satori/v1/events`，在 10 秒内发送 `{"op":3,"body":{"token":"<令牌>"}}`。收到 READY 后每 10 秒发送 `{"op":1}`。给机器人发一条消息，检查是否收到 `message-created`。

服务上报登录变化、框架接收的消息及适配器提供的撤回、编辑、成员变动等事件。可选上报机器人已发送的消息。重连时可在鉴权中带上最后收到的 `sn`，内存最多保留 256 条消息及通知，总计不超过 2 MiB。重启后请重新读取账号，不能当作历史记录查询。

默认只读。启用发送权限后，应用可以调用 `user.channel.create` 获取私聊频道，再用 `message.create` 发送。回复请沿用事件里的频道 ID。支持文本、提及、引用等，暂不支持上传文件或发送媒体。群组和好友列表取决于适配器，请以登录信息中的 `features` 为准。

跨主机访问需配置带 TLS 的受保护反向代理，并转发 WebSocket。不要把本实例的 Satori 适配器连回自己的服务端，以免消息循环。

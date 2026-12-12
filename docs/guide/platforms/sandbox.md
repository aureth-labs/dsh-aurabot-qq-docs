# 聊天沙盒

没有平台账号也能试聊。先[配置模型](../models)，再从工作台打开「聊天沙盒」。如果找不到入口，展开「更多」。

<ConsoleFigure class="figure-medium" src="/console/guide/workbench-apps.webp" alt="在工作台的「更多」菜单中选择「聊天沙盒」。" />

## 第一次对话

1. 选择 **Admin · 私聊**，等昵称下方显示「已连接」。
2. 发一句「你好」。收到回复，就说明沙盒收发消息和调用模型都已跑通。
3. 想测试群聊时切到群组，在消息里提及机器人。真实平台的主人身份和白名单要另外设置。

<ConsoleFigure class="figure-medium" src="/console/guide/sandbox-private.webp" alt="选中 Admin 私聊，查看绿点和「已连接」状态。" />

## 沙盒没有连接

先确认 `adapter-sandbox` 已启用，再检查「自动用 Satori 适配器连上自己」。关闭自动连接后仍可查看聊天记录，外部 Satori 客户端也可以使用已配置的令牌连接。停用适配器则会关闭沙盒页面和连接。

如果已连接但收不到回复，在 Harness 同一工作区新建会话验证模型，再到 AuraBot 的「日志」查看对应时间的错误。

测试通过后，可以[接入 QQ](./qq)、[放行群聊](../configure#放行会话)，或[写第一个插件](../../dev/first-plugin)。

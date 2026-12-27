# 指令、AI 工具与权限

用户输入指令时，框架按已注册的名称、别名和最低权限执行处理函数。AI 工具由模型按当前会话可用的工具列表选择。插件可以分别配置这两个入口。

## 找到可用指令

在「管理功能 → 聊天命令」点击 `inspect`，展开「允许触发的权限等级」。这条指令要求至少 4 级，测试时请用沙盒的 `admin`。

<ConsoleFigure src="/console/guide/inspect-list.webp" alt="① 管理功能　② 聊天命令　③ 点击 inspect 打开权限设置" />

点开指令后，核对插件声明的最低权限和实际勾选的角色。

<ConsoleFigure src="/console/guide/inspect-permissions.webp" alt="① 核对 inspect 声明的最低权限　② 展开「允许触发的权限等级」　③ 确认勾选了管理员和主人" />

如果没有收到[示例回复](./install-aurabot#检查安装结果)，到「全局设置 → 指令」核对前缀。

<ConsoleFigure src="/console/guide/command-prefix.webp" alt="① 插件配置　② 全局设置　③ 在「指令」核对空前缀，允许直接发 inspect　④ 斜杠前缀允许发 /inspect" />

## 查看模型能用的工具

在「控制台 → 管理功能」查看已注册的指令与 AI 工具。工具列表显示名称和描述，展开可查看参数；有输出结构声明的工具还会显示返回结构。

例如安装并启用「探活」脚本后，使用已配置的指令前缀调用 `ping`，会收到 `pong`。要放行当前群，5 级主人可以直接 @机器人 发送「将此群添加至白名单」，按全局设置加上前缀。这条[主人指令](./configure#放行会话)不需要模型选择工具。

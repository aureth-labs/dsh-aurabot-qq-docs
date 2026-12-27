# 指令、AI 工具与权限

框架按名称或别名匹配指令并检查权限。模型按需调用当前会话可用的 AI 工具。插件可分别配置两者。

## 找到可用指令

在「管理功能 → 聊天命令」点击 `inspect`，展开「允许触发的权限等级」。`inspect` 由内置的「主人命令」提供，至少需要 4 级权限。测试时用沙盒的 `admin`。

<ConsoleFigure src="/console/guide/inspect-list.webp" alt="① 管理功能　② 聊天命令　③ 点击 inspect 打开权限设置" />

核对最低权限和已勾选的角色。若列表中没有 `inspect`，在「插件配置 → 主人命令」启用插件和该指令。

<ConsoleFigure src="/console/guide/inspect-permissions.webp" alt="① 核对 inspect 声明的最低权限　② 展开「允许触发的权限等级」　③ 确认勾选了管理员和主人" />

未收到[示例回复](./install-aurabot#检查安装结果)时，在「全局设置 → 指令」核对前缀。

<ConsoleFigure src="/console/guide/command-prefix.webp" alt="① 插件配置　② 全局设置　③ 在「指令」核对空前缀，允许直接发 inspect　④ 斜杠前缀允许发 /inspect" />

启用「Ping 检测」脚本后，按前缀发送 `ping` 应收到 `pong`。5 级主人可在群内 @机器人，按前缀发送「将此群添加至白名单」。这条[主人指令](./configure#放行会话)无需模型。

## 查看模型能用的工具

「管理功能 → AI 工具」列出已注册工具的名称和描述。展开可查看参数及已声明的返回结构。实际可用范围取决于会话权限和插件设置。

# 故障排查

## 安装失败或面板打不开 {#install}

- **V1 面板返回 HTTP 404**　DSH 0.4.0-rc.1 缺少 V1.3.1、V1.3.4 所需的 `timer` 服务。日志显示等待 `timer` 时，面板内的「检查更新」也不可用。按下文备份并[安装 V2](./install-aurabot#从-github-安装)，在「备份 → 导入 V1 数据」迁移，保留原目录直至核对完毕。
- **下载超时**　用浏览器[下载 V2 安装包](https://github.com/aureth-labs/dsh-aurabot/releases/download/v2-latest/aurabot.tgz)，在「添加插件 → 包名或地址」填入本机 `aurabot.tgz` 的完整路径。依赖下载仍需联网。
- **HTTP 401**　从当前 DSH 重新进入 AuraBot。浏览器用户请打开本次启动生成的完整登录链接。
- **HTTP 403**　确认当前使用的是 DSH 所有者会话。先从宿主本机打开，再检查代理和允许访问的地址。
- **一直显示「正在读取面板」**　确认 AuraBot 已启用，从托盘完全退出 DSH 后再打开。仍然失败时，记录接口报错和启动日志，分享前遮住登录链接和密钥。

**重装前先[完整备份](#backup)。** 面板打不开时，完全退出 DSH，复制当前档案的整个 `plugins-data/aurabot` 目录。设置过 `AURABOT_DATA_DIR` 时按实际路径备份。再从 DSH「插件」卸载 AuraBot，按[安装指南](./install-aurabot)重装并启用。

### 需要允许安装脚本 {#install-script}

仅当报错提示「需要允许安装脚本」时，展开「查看安装详情」，核对安装地址、包名和版本。脚本以当前用户权限运行，授权保存在当前 DSH 档案中。来源不明时请停止安装。

<ConsoleFigure src="/console/guide/install-script.webp" alt="① 核对脚本所属依赖和版本　② 仅在确认可信时点「允许这些脚本并重试」" />

完成后回到[启用插件](./install-aurabot#启用插件)。

### 插件导致控制台打不开 {#offline-maintenance}

完全退出 DSH，备份当前档案。自定义目录须核对 `DSH_HOME` 或 `AURABOT_DATA_DIR`。在 V2 框架源码根目录执行以下命令。

1. `pnpm run doctor` 列出配置目录、分组路径和实例 UUID。仅检查磁盘配置，不反映运行状态。
2. 用 `pnpm run disable <实例UUID>` 停用故障实例。配置损坏时修复 JSON 或恢复备份。
3. 再次运行 `pnpm run doctor`，确认实例已停用，再启动 DSH。

::: details 临时跳过插件与离线维护
- **临时跳过插件**　运行 `pnpm dev --safe` 或 `pnpm demo --safe`（也接受 `pnpm demo save`）。本次仅加载内置插件，保留原开关。下次运行 `pnpm dev` 即可恢复。
- **离线维护**　运行 `pnpm run safe` 进入维护终端，用 `check` 检查、`disable <实例UUID>` 停用、`exit` 退出。此时不会启动 DSH 或插件。
- **使用安装包**　在安装包根目录使用 Node.js 24 运行 `node scripts/maintenance.mjs doctor`。将最后的 `doctor` 换成 `disable <实例UUID>` 或 `safe` 即可执行相应操作。
:::

## inspect 没有回复 {#inspect}

1. 回到「概览」的聊天界面，打开输入框旁的[对话设置](./platforms/sandbox)，选择「私聊」和 `admin`。
2. 单独发送 `inspect`。如果改过[指令前缀](./commands)，请带上前缀，例如 `/inspect`。
3. 在「插件配置 → 主人命令」确认已启用 `inspect`，再到「管理功能 → 聊天命令」核对触发权限。账号至少需要 4 级。仍无回复时，按发送时间查「日志」。

能收到[指令回复](./install-aurabot#检查安装结果)，但发送「你好」没反应，请检查[模型设置](./models)和[聊天触发条件](../features/chat)。

## 更新与回退

### 先备份当前数据 {#backup}

在「备份 → 完整数据备份」点击「立即完成备份」。出现「已导出 ZIP」后将文件另存到安全位置。备份可能含账号凭证和聊天记录。

换机时需重新设置 DSH 和模型密钥，重新登录各平台。翻唱环境、FFmpeg 和数据目录外的文件需另行准备。ZIP 中的本地插件源码恢复到 `.backup/zips/imported-时间戳/modules`，请核对后手动接入。

<ConsoleFigure src="/console/reference/backup.webp" alt="① 备份　② 立即完成备份　③ 确认出现「已导出 ZIP」和文件名　④ 打开备份文件夹，另存 ZIP" />

### 如何更新 V2 {#update}

在「概览」右上角点击仪表盘图标，切换到运行概览。

<ConsoleFigure src="/console/guide/dashboard.webp" alt="① 概览　② 点右上角四格图标，切到运行概览" />

点击「检查更新 → 立即更新」。安装后框架重新加载。若提示重启，从托盘退出 DSH 后重开，核对版本号和提交短码。

<ConsoleFigure src="/console/guide/updates.webp" alt="① 点击「检查更新」　② 核对更新状态　③ 查看版本号和提交短码" />

::: details 仅接收稳定版提醒
安装包用户可在「安全防护 → 更新推送 → 更新通道」选择「稳定版（正式版和 Candy）」。改通道只改变检查范围，已安装的版本保持不变。

<ConsoleFigure src="/console/guide/update-channel.webp" alt="① 安全防护　② 在「更新推送」展开「更新通道」　③ 选择「稳定版」" />
:::

### 如何回退到旧版 V2 {#rollback}

[备份完成](#backup)后，打开「备份 → V2 框架版本 → 选择版本」。

<ConsoleFigure src="/console/guide/framework-version.webp" alt="① 备份　② 滚动到「V2 框架版本」，点击「选择版本」" />

核对当前版本，在右侧选择可用旧版。Beta 仅保留最新版。「重新安装」表示所选版本与当前版本相同。

<ConsoleFigure src="/console/guide/rollback-target.webp" alt="① 核对当前版本　② 在「目标版本」选择旧版本　③ 点击「安装所选版本」" />

按提示完成安装和重启，在[运行概览](#update)核对版本，再发送 `inspect`。

**切换版本不会迁移数据。** Dive 默认使用 `dive`，Canvas 和 Beta 使用 `canvas`，正式版和 Candy 使用 `harbor`。配置缺失时先核对目录，早期 Beta 数据可能仍在 `v2`。旧版可能无法读取新版数据，点击「恢复此备份」前请核对版本和时间。

没有「选择版本」时，确认正在使用 DSH 所有者会话，并且通过 DSH 安装了框架。源码开发环境使用 Git 管理版本。

在「备份 → 回退到 V1 版本」可安装 V1。请先核对[DSH 兼容性](#install)。V1 与 V2 分开存储，V2 新增的记忆和设置不会同步到 V1。

## 如何重置全部数据 {#reset}

::: danger 重置仅影响当前 AuraBot 数据目录
重置会先归档 AuraBot 创建的 DSH 会话，再清除账号、配置、市场插件和聊天记录。请先[另存完整备份](#backup)。只想换版本时，请使用[版本回退](#rollback)。
:::

在「备份」点击「重置全部数据」展开确认栏。

<ConsoleFigure src="/console/guide/reset-open.webp" alt="① 备份　② 向下找到「重置全部数据」，点击同名按钮展开确认栏" />

保持勾选「保留重置前的数据备份」，输入 `重置全部数据`。点击「确认重置」并等待 AuraBot 重新加载。确认前可点击「取消」。

<ConsoleFigure src="/console/guide/reset.webp" alt="① 保持勾选「保留重置前的数据备份」　② 输入「重置全部数据」　③ 确认无误再点击「确认重置」" />

## QQ 登录与连接排查

在「概览」核对账号状态，按接入协议和症状排查。

### 自动连接时，本机 QQ 没有上线

1. 确认选的是「OneBot v11 → 内置协议，接入本机 QQ」。内置协议支持 Windows 和 Linux（x64、ARM64）。其他环境请用[已有网关](./platforms/qq#已有-onebot-网关)。
2. 在运行 AuraBot 的电脑上登录 QQ，完成扫码或设备验证。点「刷新进程」，核对账号，确认已按向导接入。
3. 如果 QQ 已登录但向导仍在等待，打开「日志」，按本次连接时间查看启动和连接错误。若已经有独立 OneBot 网关，改用[手动连接](./platforms/qq#已有-onebot-网关)。

### 手动连接时，网关已登录但连不上

| 现象 | 先检查什么 |
| --- | --- |
| 连接被拒绝或超时 | 网关是否启用正向 WebSocket，端口和路径是否正确。跨设备或容器时，用 AuraBot 能访问的地址。 |
| 反复自动重连 | 核对网关状态和网络。开发版可查「OneBot 心跳异常」日志，连续两次检查异常会触发重连。Dive.1 无此心跳设置。 |
| 认证失败 | 对照网关的访问令牌。这里不填 QQ 密码或模型密钥。 |
| 登录账号不匹配 | 对照网关实际登录的 QQ 号和向导里填写的机器人 QQ 号。多开时检查端口对应的账号。 |

### QQ 官方机器人无法授权

确认选的是「QQ 官方开放平台」。扫码过期时，重新发起授权并用有权限的手机 QQ 确认。手动填写时，检查 AppID 和 AppSecret 是否来自同一个应用。若授权成功但群里没有消息，检查应用可用范围和平台事件权限。

### 已上线，但无法绑定主人

使用另一个 QQ 号私聊目标机器人，发送最新的完整验证码。验证码 5 分钟内有效，重新获取后旧码失效。若提示已绑定主人，先在「全局设置 → 主人」核对已绑定账号。Harness 的 Web 登录链接不能用于绑定 QQ。

### 私聊有回复，群里没有

用已绑定的主人账号在目标群执行[放行群聊指令](./configure#放行会话)。收到回执后再 @ 一次。若仍没有回复，检查黑名单、[群聊触发设置](../features/chat)和机器人在群内的发言权限。若沙盒也没有回复，先[排查模型请求](./models#错误排查)。

## 反馈时附哪些信息？

写明框架版本、适配器、复现步骤和对应时间段的日志。分享日志或截图前遮盖登录链接、令牌和个人账号。[框架反馈](https://github.com/aureth-labs/dsh-aurabot/issues)

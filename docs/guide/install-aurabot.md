# 安装并打开 AuraBot v2

先在 DeepSeek Harness 中确认模型能正常回复。已安装 AuraBot 的用户可以直接打开「AuraBot」面板。

## 从插件市场安装（推荐）

1. 点击 DeepSeek Harness 左上角的「插件」，再点右上角的「添加插件」。
2. 输入 `dsh-plugin`，确认安装，选择「立即启用」。若提示重启，请先重启宿主。
3. 点击左下角的「设置」，进入「插件市场」。
4. 搜索 `dsh-aurabot-qq`，打开 AuraBot 条目，点击「安装」，按提示启用。

市场安装需要 AuraBot 的公开包已发布并获收录。若搜索不到该包，可以等上架后再安装，或按下面的源码步骤运行。

## 从源码运行（开发者）

首次运行时，准备好 Node.js 22.18 或更高版本及 pnpm，在终端中获取并构建 beta 分支。确认 DSH 的 Web 配置加载的是这份源码仓库。

~~~sh
git clone --branch beta https://github.com/aureth-labs/dsh-aurabot-qq-v2.git
cd dsh-aurabot-qq-v2
pnpm install --frozen-lockfile
pnpm run build
~~~

### Windows 双击启动开发模式 {#windows-dev-bat}

1. 在文件资源管理器中打开刚才的 `dsh-aurabot-qq-v2` 文件夹，双击根目录的 **`start-dev.bat`**。如果已有 Harness 实例占用 8787，请先在原窗口正常退出它。
2. 首次启动时，窗口会显示检测到的 DeepSeek Harness 版本和启动文件路径。路径正确就按回车；也可以粘贴自己的 Harness 安装目录或 `lib\bin.js` 的完整路径，待检测通过后按回车确认。
3. 浏览器会自动打开 **8787** 的登录页面。保持 BAT 窗口运行，修改后端源码或保存面板 TSX、CSS 时，开发监听会自动处理更新。浏览器提示需要验证时，使用本次终端打印的完整登录链接。

以后直接双击同一个 BAT 即可。更换 Harness 安装位置后，在仓库根目录的 PowerShell 运行 `.\start-dev.bat --configure` 重新选择路径。已有 WebUI、只想监听面板改动时，见[开发环境与热重载排查](../dev/develop-framework)。

### 从终端启动

在仓库根目录运行 `pnpm run dev` 进入开发模式，或运行 `pnpm run start` 使用上面构建好的产物。打开本次终端打印的完整登录链接。如果启动器找不到本机 DSH，可将 `DSH_BIN` 指向已安装的 `@deepseek-ai/dsh/lib/bin.js` 后重试。

## 检查安装结果

在工作台打开「聊天沙盒」，确认连接状态后发一条私聊。接入正式账号前也可以先查看「日志」。若数据库与沙盒同时缺失，检查数据库模块的启动错误和当前存储驱动。

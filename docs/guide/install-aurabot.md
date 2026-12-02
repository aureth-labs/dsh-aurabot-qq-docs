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

### 启动开发模式 {#dev-launcher}

在包含 `package.json` 的仓库根目录运行 `pnpm dev` 或 `pnpm run dev`。Node 启动 DeepSeek Harness Web、后端 HMR 和面板编译监听。保持终端运行，打开其中打印的完整登录链接。默认端口为 8787，占用时会尝试附近的端口。

启动器可从 PATH 或已保存的安装位置找到 Harness。自定义安装可运行 `pnpm dev --configure` 选择安装目录，或将 `DSH_BIN` 设为 `@deepseek-ai/dsh/lib/bin.js` 的完整路径。使用已构建的发行入口可运行 `pnpm start`。

## 检查安装结果

在工作台打开「聊天沙盒」，确认连接状态后发一条私聊。接入正式账号前也可以先查看「日志」。若数据库与沙盒同时缺失，检查数据库模块的启动错误和当前存储驱动。

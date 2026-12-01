# 安装并打开 AuraBot v2

先在 DeepSeek Harness 中确认模型能正常回复。已安装 AuraBot 的用户可以直接打开「AuraBot」面板。

## 从插件市场安装（推荐）

1. 点击 DeepSeek Harness 左上角的「插件」，再点右上角的「添加插件」。
2. 输入 `dsh-plugin`，确认安装，选择「立即启用」。若提示重启，请先重启宿主。
3. 点击左下角的「设置」，进入「插件市场」。
4. 搜索 `dsh-aurabot-qq`，打开 AuraBot 条目，点击「安装」，按提示启用。

市场安装需要 AuraBot 的公开包已发布并获收录。若搜索不到该包，可以等上架后再安装，或按下面的源码步骤运行。

## 从源码运行（开发者）

在终端中构建当前 beta 分支：

~~~sh
git clone --branch beta https://github.com/aureth-labs/dsh-aurabot-qq-v2.git
cd dsh-aurabot-qq-v2
pnpm install --frozen-lockfile
pnpm run build
pnpm run start
~~~

启动脚本使用本机的 DSH。如果提示找不到可执行文件，可将 `DSH_BIN` 指向已安装的 `@deepseek-ai/dsh/lib/bin.js`，再运行启动命令。使用已有 DSH Web 配置时，先确认该配置已加载此仓库的插件入口。开发时的加载方式见[框架开发环境](../dev/develop-framework)。

使用终端打印的完整登录链接打开 WebUI，再进入 AuraBot。端口取决于当前启动配置。裸地址出现 DSH 身份验证提示时，重新打开这次启动输出的链接。

## 检查安装结果

在工作台打开「聊天沙盒」，确认连接状态后发一条私聊。接入正式账号前也可以先查看「日志」。若数据库与沙盒同时缺失，检查数据库模块的启动错误和当前存储驱动。

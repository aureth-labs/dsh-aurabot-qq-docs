# 安装并打开 AuraBot v2

先准备能正常调用模型的 DeepSeek Harness。已有实例可以直接打开宿主的 AuraBot 面板。需要从源码运行时，用下面的方式构建当前 beta 分支。

~~~sh
git clone --branch beta https://github.com/aureth-labs/dsh-aurabot-qq-v2.git
cd dsh-aurabot-qq-v2
npm ci
npm run build
npm run start
~~~

启动脚本使用本机的 DSH。如果提示找不到可执行文件，可将 `DSH_BIN` 指向已安装的 `@deepseek-ai/dsh/lib/bin.js`，再运行启动命令。使用已有 DSH Web 配置时，先确认该配置已加载此仓库的插件入口。开发时的加载方式见[框架开发环境](../dev/develop-framework)。

使用终端打印的完整登录链接打开 WebUI，再进入 AuraBot。端口取决于当前启动配置。裸地址出现 DSH 身份验证提示时，重新打开这次启动输出的链接。

## 检查安装结果

在工作台打开「聊天沙盒」，确认连接状态后发一条私聊。接入正式账号前也可以先查看「日志」。若数据库与沙盒同时缺失，检查数据库模块的启动错误和当前存储驱动。

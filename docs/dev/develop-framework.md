# 开发主框架

主框架在 `dsh-aurabot` 的 `v2` 分支。以下命令都在这份源码仓库的根目录运行。首次使用请按[从源码运行](../guide/install-aurabot#source)准备 DSH 并安装依赖。首次启动会自动构建面板。开发平级社区插件时，改在插件仓库根目录执行 `pnpm dev`，见[本机加载插件](./module-quickstart)。

## 同时开发后端和面板

在主框架根目录运行以下命令。自定义 Harness 安装路径可运行 `pnpm dev --configure`。

~~~sh
pnpm dev
~~~

此命令一起启动 DSH 的 Web 实例和面板编译监听，并设置 `AURABOT_DEV=1`，使后端从 `dev.mjs` 加载 TypeScript 源码。如果要沿用 8787，请先正常退出占用该端口的旧实例。启动后使用**本次终端打印的完整登录链接**；8787 已被占用时，脚本可能选用附近的空闲端口。

打开一个本轮修改过的插件页。后端声明了工具时，可以先核对页首列出的工具名，再进入沙盒测试实际调用。

<ConsoleFigure src="/console/dev/module-page.webp" alt="以生图为例，页首显示已提供的 AI 工具。右上角还可检查插件是否启用。" />

## 看懂热重载日志

保存后查看终端里的 `hmr`、相对路径和耗时。主框架的 `client/`、`packages/` 和 `src/` 中参与面板打包的文件通过文件系统事件触发增量构建。成功后替换 `dist/client.js` 并通知 Harness。后端源码由 Harness 重载，`lib/` 编译进度与实例是否切换分开记录。

[开发插件](./module-quickstart#验证热重载)走独立的加载流程。日常保存按目录和共享依赖定位插件。启动、插件清单或目录结构变化时重新发现插件，通常每 30 秒做一次兜底校验，目录监听异常时缩短为 3 秒。在已登录的开发实例中访问 `/aurabot/api/modules/hmr`，查看最近 30 次插件更新、待处理数量、正在清理的实例和监听降级状态。

## 保存后页面没变

1. 在源码仓库检查 `dist/client.js` 的修改时间。Windows 可运行 `Get-Item dist/client.js | Select-Object LastWriteTime`。若文件没有随保存更新，查看监听终端的构建错误。
2. 如果产物已经更新，核对浏览器端口和 Web 配置实际加载的插件目录。在默认 Windows Web 配置下，运行 `node -p "require('fs').realpathSync(require('path').join(process.env.USERPROFILE,'.dsh/profiles/web/node_modules',require('./package.json').name))"` 可查看实际目录。自定义 `DSH_HOME` 时相应替换该路径。
3. 如果目录和端口都正确，打开浏览器开发者工具的「网络」，刷新一次页面，检查 `/plugins/events` 事件流。再次保存时应出现与主框架 `package.json` 中 `name` 对应的 `rebuilt` 事件。能在刷新后看到改动但收不到事件时，检查 Web 配置中的 `client-hmr`，以及反向代理是否允许长连接。

## 按修改范围验收

| 修改内容 | 所在目录 | 验证方式 |
| --- | --- | --- |
| 消息、配置、存储与插件加载 | `src/` | 对应领域的 Node 测试 |
| 插件与宿主接线 | `packages/modules/`、`packages/app/` | 用沙盒触发，再停用、重载 |
| 适配器 | `packages/adapters/` | 核对收发、账号和能力 |
| 控制台 | `client/`、各插件的 `web/` | 浏览器检查桌面与窄屏 |
| 插件公共接口 | `packages/sdk/` | 运行 `pnpm build` 核对 `dist/sdk` 的产物。在插件仓库执行 `pnpm run check` 和 `pnpm test`，确认公共接口与源码一致 |

向[主仓库的 v2 分支](https://github.com/aureth-labs/dsh-aurabot/tree/v2) 提交 PR 前，运行 `pnpm run check` 和 `pnpm run build`，核对 `lib/`、`dist/client.js` 的变更。直接从 GitHub 安装时会用到这些文件。

生产入口加载 `lib/`，开发模式加载 TypeScript 源文件。需要验证发行形态时，用 `pnpm run build` 后的 `pnpm run start`。启动地址以本次终端输出为准。

# 开发主框架

主框架在 `dsh-aurabot-qq-v2` 的 `beta` 分支。以下命令都在这份源码仓库的根目录运行。首次使用请按[从源码运行](../guide/install-aurabot#从源码运行-开发者)准备 DSH、安装依赖并构建一次。DSH 的 Web 配置需要加载你正在编辑的这份仓库。

## 已经打开 WebUI，只想改面板

保留当前的 Harness 窗口，在另一个终端运行下面的命令，并保持监听进程运行。

~~~sh
pnpm run dev:client
~~~

例如，把 `client/tabs/about/Panel.tsx` 里的副标题注释掉并保存。终端应出现 `[dev] dist/client.js 已更新`，已经打开的「关于」页会重新加载 AuraBot 面板。通过桌面或 BAT 直接启动 Harness 时，宿主可以接收新前端包，但 AuraBot 的 TSX、CSS 需要由这个监听进程重新打包。若终端显示“后台编译已在运行”，已有进程会继续监听。

## 同时开发后端和面板

**Windows 可以直接双击源码仓库根目录的 `start-dev.bat`。** 首次运行时按下面的步骤确认一次：

1. 查看窗口打印的 Harness 版本和 `lib/bin.js` 路径。若正确，按回车；若要更换，粘贴 Harness 安装目录（例如 `D:\software_apps\DeepSeekharness\dsh`）或完整的 `lib\bin.js` 路径，再按回车确认检测结果。
2. 启动器固定使用 8787，开启 AuraBot 后端热重载和前端增量编译，并由 Harness 打开带登录信息的浏览器页面。保持这个窗口运行。若提示端口已占用，先在原窗口正常退出旧实例，再双击。
3. 下次双击会读取 `%LOCALAPPDATA%\AuraBot\dev-harness.json` 里的已确认路径。移动或重装 Harness 后，可以在仓库终端运行 `.\start-dev.bat --configure` 重新选择。

其他平台或希望通过终端自行选择启动端口时，在源码仓库运行：

~~~sh
pnpm run dev
~~~

此命令一起启动 DSH 的 Web 实例和面板编译监听，并设置 `AURABOT_DEV=1`，使后端从 `dev.mjs` 加载 TypeScript 源码。如果要沿用 8787，请先正常退出占用该端口的旧实例。启动后使用**本次终端打印的完整登录链接**；8787 已被占用时，脚本可能选用附近的空闲端口。

## 保存后页面没变

1. 在源码仓库检查 `dist/client.js` 的修改时间。Windows 可运行 `Get-Item dist/client.js | Select-Object LastWriteTime`。若文件没有随保存更新，查看监听终端的构建错误。
2. 如果产物已经更新，核对浏览器端口和 Web 配置实际加载的插件目录。在默认 Windows Web 配置下，运行 `node -p "require('fs').realpathSync(require('path').join(process.env.USERPROFILE,'.dsh/profiles/web/node_modules/dsh-aurabot-qq'))"` 可查看实际目录。自定义 `DSH_HOME` 时相应替换该路径。
3. 如果目录和端口都正确，打开浏览器开发者工具的「网络」，刷新一次页面，检查 `/plugins/events` 事件流。再次保存时应出现与 `dsh-aurabot-qq` 对应的 `rebuilt` 事件。能在刷新后看到改动但收不到事件时，检查 Web 配置中的 `client-hmr`，以及反向代理是否允许长连接。

## 按修改范围验收

| 修改内容 | 所在目录 | 验证方式 |
| --- | --- | --- |
| 消息、配置、存储与插件加载 | `src/` | 对应领域的 Node 测试 |
| 插件与宿主接线 | `packages/modules/`、`packages/app/` | 用沙盒触发，再停用、重载 |
| 适配器 | `packages/adapters/` | 核对收发、账号和能力 |
| 控制台 | `client/`、各插件的 `web/` | 浏览器检查桌面与窄屏 |
| 开发 SDK | `packages/sdk/` | `pnpm run pack:sdk` 后用独立插件编译 |

生产入口加载 `lib/`，开发模式加载 TypeScript 源文件。需要验证发行形态时，用 `pnpm run build` 后的 `pnpm run start`。启动地址以本次终端输出为准。

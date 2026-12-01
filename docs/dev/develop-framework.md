# 开发主框架

主框架在 `dsh-aurabot-qq-v2` 的 `beta` 分支。开发前准备可用的 DSH，并安装满足仓库 `package.json` 中 `engines.node` 的 Node.js 版本。

~~~sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
pnpm run dev
~~~

| 修改内容 | 所在目录 | 验证方式 |
| --- | --- | --- |
| 消息、配置、存储与插件加载 | `src/` | 对应领域的 Node 测试 |
| 插件与宿主接线 | `packages/modules/`、`packages/app/` | 用沙盒触发，再停用、重载 |
| 适配器 | `packages/adapters/` | 核对收发、账号和能力 |
| 控制台 | `client/`、各插件的 `web/` | 浏览器检查桌面与窄屏 |
| 开发 SDK | `packages/sdk/` | `pnpm run pack:sdk` 后用独立插件编译 |

生产入口加载 `lib/`，开发模式加载 TypeScript 源文件。需要验证发行形态时，用 `pnpm run build` 后的 `pnpm run start`。启动地址以本次终端输出为准。

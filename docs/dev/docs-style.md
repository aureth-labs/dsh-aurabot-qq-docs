# 文档写作规范

## 组织内容

标题使用读者要完成的操作。开头写清适用对象和前置条件，步骤按实际操作顺序排列，每组步骤都应包含可核对的结果。可选环境和开发者操作单独标明。

站内文档使用相对链接。新增页面时同步更新 `docs/.vitepress/config.mts` 的侧栏，移动页面时检查旧链接和标题锚点。

## 界面说明

使用当前 v2 控制台里的中文名称。说明应交代操作入口、前置条件和可以观察到的结果。截图放在 `docs/public/console/`，使用简短的替代文字。截取功能区域，避开令牌、真实会话和账号信息。

按用途将图片放进 `guide/`、`platforms/`、`features/`、`dev/` 或 `reference/`。用操作命名，例如 `platforms/qq-protocol.webp`。图注使用画面中实际可见的按钮名称。窄窗口可加 `figure-medium`，小块菜单用 `figure-small`。

~~~md
<ConsoleFigure class="figure-medium" src="/console/platforms/qq-protocol.webp" alt="在 QQ 接入向导里选择 OneBot v11。" />
~~~

## 代码示例

接口名称以主框架 `packages/sdk` 的类型声明和对应版本的运行实现为准。示例标注 `ts`、`tsx`、`css` 或所用的 shell，交代在哪个目录运行。正式介绍的接口应能在独立模板项目中通过类型检查。链接可以指向当前框架分支、模板源码或站内接口说明。

## 提交前查看

使用 `pnpm docs:build` 检查死链和渲染错误，在桌面和窄屏打开改动页面。确认代码块、表格和截图不会撑宽整页，目录和链接可通过键盘操作。

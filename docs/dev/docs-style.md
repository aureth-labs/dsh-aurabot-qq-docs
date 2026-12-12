# 文档写作规范

## 界面说明

使用当前 v2 控制台里的中文名称。说明应交代操作入口、前置条件和可以观察到的结果。截图放在 `docs/public/console/`，使用简短的替代文字。截取功能区域，避开令牌、真实会话和账号信息。

按用途将图片放进 `guide/`、`platforms/`、`features/`、`dev/` 或 `reference/`。用操作命名，例如 `platforms/qq-protocol.webp`。编号与图注按操作顺序对应。窄窗口可加 `figure-medium`，小块菜单用 `figure-small`。

~~~md
<ConsoleFigure class="figure-medium" src="/console/platforms/qq-protocol.webp" alt="在 QQ 接入向导里选择 OneBot v11。" />
~~~

## 代码示例

接口名称以 SDK 声明和对应版本的运行实现为准。示例标注 `ts`、`tsx`、`css` 或所用的 shell，交代在哪个目录运行。正式介绍的接口应能在独立模板项目中通过类型检查。链接可以指向当前框架分支、模板源码或站内接口说明。

## 提交前查看

使用 `pnpm docs:build` 检查死链和渲染错误，在桌面和窄屏打开改动页面。确认代码块、表格和截图不会撑宽整页，目录和链接可通过键盘操作。

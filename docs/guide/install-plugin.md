# 安装社区插件

还没安装主框架？在 DeepSeek Harness 的「插件 → 添加插件」里粘贴 `github:aureth-labs/dsh-aurabot`，[安装并启用 AuraBot](./install-aurabot)。

::: tip 下载需要访问 GitHub
部分社区插件从 GitHub Releases 下载。若下载超时，请确认运行 AuraBot 的设备能访问 GitHub 和发布附件。使用代理时，可开启虚拟网卡（TUN）模式，让下载进程也走代理。
:::

在 AuraBot 工作台打开「模块市场」，选择「插件市场」，搜索插件的显示名称或完整包名。安装前查看来源、版本、平台要求和依赖；两个插件可以使用相同的中文显示名，完整的 `@scope/name` 能区分它们。

<ConsoleFigure src="/console/guide/market.webp" alt="① 输入名称或按分类筛选。② 核对卡片上的作者、版本和权限后，再点「安装」。" />

安装后进入对应配置页，填写所需参数，保存并启用。插件依赖的服务需要先就绪。自定义配置面板位于设置区；注册了应用页面的插件还会出现在工作台。

找不到配置入口时，打开「插件 → 已安装」，核对插件是否启用。安全模式开启时，用户安装的模块不会加载。

<ConsoleFigure src="/console/guide/safe-mode.webp" alt="先检查安全模式的状态。图中本机的模块目录已遮盖。" />

若安装下载失败，检查全局设置里的 GitHub 镜像配置和下载地址。编写、构建及收录自己的插件见[模板结构](../dev/anatomy)和[发布到市场](../dev/market-publish)。

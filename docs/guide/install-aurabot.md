# 安装 AuraBot

## 从 GitHub 安装

推荐使用 GitHub 的 V2 开发版源码压缩包。桌面版自带运行环境，无需另外安装 Git、Node.js 或 pnpm。

::: tip 先检查网络
首次安装由 Harness 下载安装包和依赖。如果下载超时，请检查 Harness 和它启动的下载进程能否使用代理，也可用浏览器下载[固定安装包](https://github.com/aureth-labs/dsh-aurabot/releases/download/v2-latest/aurabot.tgz)后从本地安装。安装后的 V2 更新支持 HTTP(S) 代理环境变量和 Windows、macOS 的手动系统代理。
:::

1. 在 DeepSeek Harness 左侧打开「插件」，点击右上角的「添加插件」。
2. 在「包名或地址」中粘贴下面的完整网址，点击「安装」。

~~~text
https://github.com/aureth-labs/dsh-aurabot/archive/refs/heads/v2.tar.gz
~~~

这个地址始终指向 `v2` 分支，可能包含还在检查中的代码。首次启动会在本地构建面板，后续启动时按源码和缓存指纹决定是否重新构建。请粘贴完整的 `.tar.gz` 网址，使用 `github:` 简写可能需要 Git。

如果希望安装已发布的版本，可在同一位置粘贴下方固定地址。它会跟随 V2 发版更新，内容与当前版本号下的安装包一致，可能是测试版。

~~~text
https://github.com/aureth-labs/dsh-aurabot/releases/download/v2-latest/aurabot.tgz
~~~

在 GitHub Releases 手动下载时，请选择 `aurabot.tgz` 或 `aurabot-版本号.tgz`。固定入口的「Source code」可能对应更早的源码。`v2-development` 是旧版客户端检查更新用的清单，无需安装。

安装完成后启用插件。如果 Harness 提示重启，重启后再打开工作区。核对插件列表里的 AuraBot 版本为 `2.x`，然后点击侧栏的「Aurabot」。

<ConsoleFigure class="figure-small" src="/console/guide/harness-entry.webp" alt="安装和启用在「插件」中完成。日常使用直接打开「Aurabot」。" />

## 检查安装结果

<ConsoleFigure src="/console/guide/home-connect.webp" alt="进入概览后可以看到「添加机器人」。尚未接入平台时，没有机器人在线是正常的。" />

如果一直显示「正在读取面板」，先确认插件已启用，再完整退出并重启 Harness。仍然失败时，记录面板显示的接口、错误信息和 Harness 启动日志，分享前请遮盖登录链接和密钥。

看到工作台后，继续[配置模型](./models)。使用桌面版的用户到这里就完成了安装。

## 更新与回退

1. 在「概览」查看当前版本号和提交短码。默认开发版按通过检查的代码提交提示更新。同一个版本号下，短码也可能变化。
2. 点击「检查更新」，阅读变更后点「立即更新」。安装前请备份。若提示重启，请完全退出并重新打开 Harness，核对提交短码。首次安装可能领先于已通过检查的版本，无需降级。
3. 如需只接收正式版提示，在「控制台 → 安全防护 → 更新通道」选择「正式版」并保存。这个通道包含正式版和 Candy 稳定版。切换通道不会立即替换当前安装。
4. 需要回退时，在「全局设置 → V2 框架版本 → 选择版本」选择历史发行包。回退只更换框架，数据不会自动恢复。旧版面板无法打开时，可从 [GitHub Releases](https://github.com/aureth-labs/dsh-aurabot/releases) 复制对应的 `aurabot-版本号.tgz` 附件地址，在 Harness 添加插件。

**跨版本切换**　V1.3.4 可手动升级到 V2 测试版。V1 从 V2 正式版 `2.0.1` 起才主动提示跨版本升级。需要回到 V1 时，在「全局设置 → 回退到 V1 版本」安装 V1 最新正式版。两个版本分别保留自己的数据，V2 新增的记忆和设置不会同步到 V1。

从缺少提交标识的旧包升级时，可在支持开发版通道的概览点击「切换到开发版」。如果回退到 `2.0.0-beta.34` 后遇到权限识别错误，或旧版没有切换入口，请在 Harness 的「添加插件」中重新使用本页的源码压缩包网址。

## 从源码运行（开发者） {#source}

### 克隆仓库进行开发

首次运行时，准备好 Node.js 22.18 或更高版本及 pnpm 12.x（推荐），获取 v2 分支并在主框架根目录安装依赖。已有源码仓库时跳过克隆。

~~~sh
git clone --branch v2 https://github.com/aureth-labs/dsh-aurabot.git
cd dsh-aurabot
pnpm install --frozen-lockfile
~~~

更新本地框架时，先停止开发实例，在主框架根目录运行 `pnpm run upgrade`，完成后用 `pnpm dev` 重新启动。详见[更新本地框架](../dev/develop-framework#更新本地框架)。

### 启动开发模式 {#dev-launcher}

开发主框架时在 `dsh-aurabot` 根目录运行 `pnpm dev`。开发平级社区插件时，在[插件仓库根目录](../dev/module-quickstart)运行同一命令即可。两种入口共用一个开发环境，选择其一。首次启动自动构建面板。Node 启动 DeepSeek Harness Web、后端 HMR 和面板编译监听。保持终端运行，打开其中打印的完整登录链接。默认端口为 8787，占用时会尝试附近的端口。

启动器可从 PATH 或已保存的安装位置找到 Harness。自定义安装可运行 `pnpm dev --configure` 选择安装目录，或将 `DSH_BIN` 设为 `@deepseek-ai/dsh/lib/bin.js` 的完整路径。只有验证主框架发行入口时，才需要在主框架根目录依次运行 `pnpm build` 和 `pnpm start`。

打开工作台后，继续[配置模型](./models)。

# 安装 AuraBot

## 从 GitHub 安装

1. 在 DeepSeek Harness 左侧打开「插件」，点击右上角的「添加插件」。
2. 在「包名或地址」中粘贴下面这一行。保留开头的 `github:`。

~~~text
github:aureth-labs/dsh-aurabot
~~~

<ConsoleFigure class="figure-medium" src="/console/guide/add-github.webp" alt="核对输入框中的 github:aureth-labs/dsh-aurabot，点击「安装」。" />

安装完成后启用插件。如果 Harness 提示重启，重启后再打开工作区。核对插件列表里的 AuraBot 版本为 `2.x`，然后点击侧栏的「Aurabot」。

<ConsoleFigure class="figure-small" src="/console/guide/harness-entry.webp" alt="安装和启用在「插件」中完成。日常使用直接打开「Aurabot」。" />

::: tip 版本不对或提示找不到入口文件
主仓库的默认分支是 `v2`。如果装到了 `1.x`，或启用时提示缺少 `lib/packages/app/index.js`，可以改用已构建的 V2 发布包。

打开 [GitHub Releases](https://github.com/aureth-labs/dsh-aurabot/releases)，找到 `v2` 开头的版本，在 Assets 中复制以 `aurabot-2` 开头、以 `.tgz` 结尾的发布包的下载链接，粘贴到同一个「添加插件」窗口安装。也可下载后输入本机 `.tgz` 文件的绝对路径。请选发布包，跳过 Source code 源码压缩包。
:::

## 检查安装结果

<ConsoleFigure src="/console/guide/home-connect.webp" alt="进入概览后可以看到「添加机器人」。尚未接入平台时，没有机器人在线是正常的。" />

看到工作台后，继续[配置模型](./models)。使用桌面版的用户到这里就完成了安装。

## 从源码运行（开发者） {#source}

首次运行时，准备好 Node.js 22.18 或更高版本及 pnpm 12.x（推荐），获取 v2 分支并在主框架根目录安装依赖。已有源码仓库时跳过克隆。

~~~sh
git clone --branch v2 https://github.com/aureth-labs/dsh-aurabot.git
cd dsh-aurabot
pnpm install --frozen-lockfile
~~~

### 启动开发模式 {#dev-launcher}

开发主框架时在 `dsh-aurabot` 根目录运行 `pnpm dev`。开发平级社区插件时，在[插件仓库根目录](../dev/module-quickstart)运行同一命令即可。两种入口共用一个开发环境，选择其一。首次启动自动构建面板。Node 启动 DeepSeek Harness Web、后端 HMR 和面板编译监听。保持终端运行，打开其中打印的完整登录链接。默认端口为 8787，占用时会尝试附近的端口。

启动器可从 PATH 或已保存的安装位置找到 Harness。自定义安装可运行 `pnpm dev --configure` 选择安装目录，或将 `DSH_BIN` 设为 `@deepseek-ai/dsh/lib/bin.js` 的完整路径。只有验证主框架发行入口时，才需要在主框架根目录依次运行 `pnpm build` 和 `pnpm start`。

打开工作台后，继续[配置模型](./models)。

# 安装 AuraBot

## 从 GitHub 安装

推荐使用 **V2 预编译安装包**。桌面版自带运行环境，无需另装 Git、Node.js 或 pnpm，也无需自己编译面板。

1. 打开 DeepSeek Harness 左侧的「插件」，点击右上角的「添加插件」。
2. 在「包名或地址」中粘贴下面的完整链接，点击「安装」。

~~~text
https://github.com/aureth-labs/dsh-aurabot/releases/download/v2-latest/aurabot.tgz
~~~

3. 安装完成后启用 AuraBot。如果提示重启，请从系统托盘完全退出 Harness，再重新打开。
4. 在「插件」里确认版本为 `2.x`，点击侧栏的「Aurabot」进入工作台。

这个链接随 V2 发版更新，可能指向测试版。要安装指定版本，请到 [GitHub Releases](https://github.com/aureth-labs/dsh-aurabot/releases) 复制对应版本的 `aurabot-版本号.tgz` 附件链接。请勿选择「Source code」或 `development.json`。

如果通过 npm 包名安装，在「包名或地址」中填写 `dsh-aurabot-qq@beta` 获取 V2 测试版。要固定到这次的版本，填写 `dsh-aurabot-qq@2.0.0-beta.65`。省略标签会安装 `latest` 对应的 V1。

::: tip 安装失败怎么办
如果下载超时，可以用浏览器[下载 V2 安装包](https://github.com/aureth-labs/dsh-aurabot/releases/download/v2-latest/aurabot.tgz)，在 Harness 中选择本地安装。依赖下载仍需联网，请检查 Harness 和下载进程的代理。如果旧版启动报错中出现 `esbuild-wasm` 或 `ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING`，请按下方步骤用预编译包重装。若仍提示随机数获取失败，还需检查宿主的 Node.js 环境。
:::

<ConsoleFigure class="figure-small" src="/console/guide/harness-entry.webp" alt="安装和启用在「插件」中完成。日常使用直接打开「Aurabot」。" />

## 检查安装结果

<ConsoleFigure src="/console/guide/home-connect.webp" alt="进入概览后可以看到「添加机器人」。尚未接入平台时，没有机器人在线是正常的。" />

AuraBot 面板沿用 DSH 的登录状态，无需单独登录。重装后如果面板打不开，请根据提示排查。

- **HTTP 401**　从当前的 DSH 控制台重新进入 AuraBot。使用浏览器时，请打开这次启动 Harness 时生成的完整链接。
- **HTTP 403**　确认当前使用的是 DSH 所有者会话。通过代理或局域网访问时，先从宿主本机打开对照，再检查 DSH 允许的访问地址和代理设置。
- **一直显示「正在读取面板」**　确认插件已启用，再完整退出并重启 Harness。

恢复后可点「重试」。如果仍然失败，请记录面板显示的接口、错误信息和 Harness 启动日志，分享前请遮盖登录链接和密钥。

看到工作台后，继续[配置模型](./models)。使用桌面版的用户到这里就完成了安装。

## 更新与回退

1. 在「概览」查看当前版本号和提交短码。默认开发版按通过检查的代码提交提示更新。同一个版本号下，短码也可能变化。
2. 点击「检查更新」，先备份，再点「立即更新」。新版会从 GitHub Release 下载对应提交的预编译包并校验大小和 SHA-256。若提示重启，请完全退出并重新打开 Harness，核对提交短码。
3. 如需只接收正式版提示，在「控制台 → 安全防护 → 更新通道」选择「正式版」并保存。这个通道包含正式版和 Candy 稳定版。切换通道不会立即替换当前安装。
4. 如需重装或回退 V2，在「全局设置 → V2 框架版本 → 选择版本」选择可用的发行包。重装相同版本号会恢复到该版本发布时的内容，可能早于当前开发版提交。更换版本不会自动恢复数据。

### 在 Harness 里卸载和重装

如果旧版面板打不开、更新失败或没有切换入口，可以直接使用 Harness 的插件管理。

1. 先备份数据。能打开工作台时，在「控制台 → 备份」生成完整备份。否则先退出 Harness，备份数据目录 `plugins-data/aurabot`。
2. 在 DeepSeek Harness 的「插件」列表找到 AuraBot，点击「卸载」。普通卸载会保留插件数据，请勿手动清理数据目录。
3. 点击「添加插件」，粘贴[本页开头的 V2 安装链接](#从-github-安装)或指定版本的发行包链接。安装、启用后按提示重启，并核对版本号。

### 再次导入 V1 数据

即使已经完成首次迁移，只要原来的 V1 数据目录还在，主人仍可在「全局设置」底部点击「导入 V1 数据」重新扫描。先停止 V1 实例，保存或撤销面板上未保存的改动，建议选择「备份后迁移」。

核对预览中的人格卡、人物档案、群印象、聊天记录、未到期提醒等，勾选要补导的内容。一次选择一份记忆库和对应的 QQ 机器人。有多份记忆库时可分次导入。完成后检查导入数量、跳过项和损坏记录。备份可能含密钥，请妥善保管。

### 回退到 V1.3.4

如果只想回到最新 V1 正式版，可以直接使用「全局设置 → 回退到 V1 版本」。若要指定 **V1.3.4**，请按照上面的卸载和重装步骤，在「添加插件」中粘贴以下地址。

~~~text
https://github.com/aureth-labs/dsh-aurabot/releases/download/v1.3.4/aurabot-1.3.4.tgz
~~~

<ConsoleFigure class="figure-small" src="/console/guide/harness-add-v1.png" alt="在 Harness 中添加 V1.3.4 的操作示意。请复制上方完整链接，安装 V2 请使用本页开头的地址。" />

V1 和 V2 分别保存数据。回退后，V2 新增的记忆和设置不会同步到 V1。如果提示 `ERR_PNPM_IGNORED_BUILDS`，请查看 Harness 的插件安装日志，核对需要审批的依赖。V1.3.4 可以手动升级至 V2 测试版，从 V2 正式版 `2.0.1` 起才会主动提示跨版本升级。

## 从源码运行（开发者） {#source}

如需测试尚未发布的分支代码，可在「添加插件」中粘贴 [v2 源码压缩包](https://github.com/aureth-labs/dsh-aurabot/archive/refs/heads/v2.tar.gz) 的完整地址。首次启动会在本机编译控制台，此后按源码和产物指纹复用缓存。分支可能领先于已验证的开发版。需要热重载时请使用下面的本地开发方式。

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

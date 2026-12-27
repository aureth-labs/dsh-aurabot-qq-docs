# 安装环境（按需）

桌面版用户可直接[安装 AuraBot](./install-aurabot)，启用后按需配置音视频服务。

## Node.js 与 pnpm {#node-js}

开发框架、编写插件或构建文档需安装 [Node.js](https://nodejs.org/zh-cn/download) 22.22.0 或更高版本和 [pnpm](https://pnpm.io/zh/installation)（推荐 12.x）。在终端检查版本。

~~~sh
node --version
pnpm --version
~~~

[从源码运行](../dev/develop-framework#source)或[单独启动 Harness Web](./install#开发者使用命令行)时，还须满足所用 DSH 版本的 Node.js 要求。

## Python {#python}

翻唱服务会自行准备 Python 3.12，首次运行需下载依赖。其他插件如需本地 Python，请从 [Python 官网](https://www.python.org/downloads/)安装指定版本。

Windows 可运行 `py --version`，macOS 或 Linux 可运行 `python3 --version`。在 Debian 或 Ubuntu 上创建虚拟环境失败时，检查是否安装了对应版本的 `python3-venv`。

## FFmpeg {#ffmpeg}

要转换音频、抽取视频帧或混音，打开「插件配置 → FFmpeg」，按提示安装或指定可执行文件，再点「重新检测」和「测试服务」。也可以从 [FFmpeg 官网](https://ffmpeg.org/download.html)获取系统对应的版本。

Windows 用户可把包含 `ffmpeg.exe` 的目录加入 `PATH`，重新打开终端后执行 `ffmpeg -version`。若终端能找到它而面板仍提示缺失，重启 Harness 或在服务中填写可执行文件的完整路径。

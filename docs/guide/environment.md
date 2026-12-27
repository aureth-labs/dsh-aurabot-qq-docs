# 安装环境（按需）

使用桌面版聊天，直接去[安装 AuraBot](./install-aurabot)。开发时先装 Node.js，处理音视频时再按功能补齐依赖。下面提到的「服务」面板会在启用 AuraBot 后出现。

## Node.js 与 pnpm {#node-js}

开发主框架、编写插件或构建文档时，从 [Node.js 官网](https://nodejs.org/zh-cn/download)安装 22.22.0 或更高版本，再安装 [pnpm](https://pnpm.io/zh/installation)。本地推荐使用 pnpm 12.x，不锁定具体版本。在仓库根目录检查版本。

~~~sh
node --version
pnpm --version
~~~

版本正确后，按[从源码运行](../dev/develop-framework#source)的步骤获取主框架。

## Python {#python}

使用翻唱或需要本地 Python 的语音插件时，建议从 [Python 官网](https://www.python.org/downloads/)安装 3.10 或更高版本。在「插件配置 → Python」核对解释器路径和版本。翻唱服务会另外准备 Python 3.12 环境，首次运行可能需要下载依赖。

Windows 可运行 `py --version`，macOS 或 Linux 可运行 `python3 --version`。在 Debian 或 Ubuntu 上创建虚拟环境失败时，检查是否安装了对应版本的 `python3-venv`。

## FFmpeg {#ffmpeg}

要转换音频、抽取视频帧或混音，推荐在「插件配置 → FFmpeg」安装或指定可执行文件。也可以从 [FFmpeg 官网](https://ffmpeg.org/download.html)获取系统对应的版本。

Windows 用户可把包含 `ffmpeg.exe` 的目录加入 `PATH`，重新打开终端后执行 `ffmpeg -version`。若终端能找到它而面板仍提示缺失，重启 Harness 或在服务中填写可执行文件的完整路径。

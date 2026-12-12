# 安装准备

只想在沙盒试聊，可以先准备 DeepSeek Harness 和能正常回复的模型，稍后再接入平台账号。

使用桌面版时通常不需要单独安装 Node.js。从命令行启动、从源码开发或构建插件时，再准备下面的开发环境。

Python 与 FFmpeg 按所用功能安装。

## 环境清单

| 项目 | 要求 | 用途 |
| --- | --- | --- |
| 运行设备 | 推荐 Windows；也可使用 Linux 或 macOS | 运行 DSH、AuraBot 和平台连接程序 |
| 机器人账号 | 按目标平台准备 | 作为机器人身份登录 |
| 模型 API | 可配置的 API 地址、模型 ID 和密钥 | 生成回复与调用工具 |
| Node.js | 22.18 或更高版本；非必需 | 命令行启动、源码开发和插件构建 |
| Python | 推荐 3.10 或更高版本 | 语音合成、翻唱等本地功能 |
| FFmpeg | 推荐安装 | 音频转换、抽帧、缩图和混音 |

手机上的 Termux 和 Docker 可以用于实验，但不适合作为长期运行环境。后台限制、存储权限和多媒体依赖都会增加维护成本。

## 下载环境

下面的环境按需选装哦，可以跳过，需要的时候再装。

- <span id="node-js"></span>[Node.js 官方下载](https://nodejs.org/zh-cn/download)。源码开发使用 Node.js 22.18 或更高版本，并使用 pnpm 11.1.2。可以用 `pnpm --version` 核对版本。安装依赖和启动命令见[源码开发指南](./install-aurabot#dev-launcher)。
- <span id="python"></span>[Python 官方下载](https://www.python.org/downloads/)。「服务 → Python」显示宿主解释器路径和版本，可在这里调整路径。翻唱通过此服务准备独立的 Python 3.12 环境。
- <span id="ffmpeg"></span>[FFmpeg 官方下载](https://ffmpeg.org/download.html)。在「服务 → FFmpeg」安装或指定可执行文件，翻唱会使用这个路径。

Windows 安装后请将包含 `ffmpeg.exe` 的目录加入 `PATH` 并重新打开终端；Linux 使用 Python 虚拟环境时需要 `python3-venv`。

## 数据与权限

为配置、日志、语音和缓存预留磁盘空间。推荐在 Linux 或 Docker 环境中使用普通用户运行，避免插件启动的外部进程获得过高的系统权限。这是安全建议，不是强制要求。

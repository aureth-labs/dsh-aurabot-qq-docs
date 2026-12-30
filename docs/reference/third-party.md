# 第三方声明与致谢

AuraBot 主仓库采用 [MIT 许可证](https://github.com/aureth-labs/dsh-aurabot/blob/v2/LICENSE)。本页列出移植、参考和运行依赖的第三方项目。更新移植代码时须保留相应许可原文。

## 架构与接口参考

AuraBot 使用 Cordis 4 管理插件实例。插件上下文、服务注入和生命周期的设计参考了 [Koishi](https://github.com/koishijs/koishi)（[MIT 许可证](https://github.com/koishijs/koishi/blob/master/LICENSE)）。

Silk 服务的编解码接口参考了 idranme 的插件设计。[上游接口](https://github.com/idranme/koishi-plugin-silk/blob/main/src/index.ts)

## 历史版本的桌宠素材

V2 已移除桌宠。旧版素材的署名与许可见[社区模块仓库](https://github.com/aureth-labs/dsh-aurabot-qq-mods)的 `modules/pet/THIRD-PARTY-NOTICES.md` 和 README。

## 目的引擎：Mieksido/surfcore（MIT）

| 项 | 内容 |
| --- | --- |
| 项目 | [Mieksido/surfcore](https://github.com/Mieksido/surfcore) |
| 许可 | MIT |
| 移植范围 | `packages/modules/purpose/impl/engine/` 中的核心逻辑：配置归一化、排程、素材摘要、目标假设、候选选择、提示词构建、回执解析、状态迁移 |
| 来源文件 | 该项目的 `src/purpose-engine.js` |

```text
MIT License

Copyright (c) 2026 Derpyu520 and qq-bridge / QSH contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## B 站弹幕参数：catbus（MIT）

| 项 | 内容 |
| --- | --- |
| 项目 | catbus（作者 cv-cat） |
| 许可 | MIT |
| 借鉴范围 | `src/platforms/bilibili/web/api.ts`、`sign.ts` 里的弹幕表单与 WBI `dm_img_*` 初始参数 |

项目根据这些参数实现了自己的原生接口，没有 catbus 运行时依赖，也不读取或修改 catbus 的源码和账号文件。

```text
MIT License

Copyright (c) 2026 cv-cat

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Canvas 控制台组件与动效

| 项目 | 在 Canvas 中的用途 | 许可 |
| --- | --- | --- |
| [AffectUI](https://github.com/flohoeller/affectui) | 适配[免费组件](https://github.com/flohoeller/affectui/tree/1bded5c55fdf6b3328ecb166d84659f5240ca257)，用于人格卡包（Cover Flow）、按钮、弹窗、分段选择和加载状态 | MIT |
| [React Bits](https://github.com/DavidHDev/react-bits) | 适配页面入场、鼠标光晕、开关回弹、分段选择滑动、聊天发送和插件市场加载动效 | MIT + Commons Clause License Condition v1.0 |
| [Number Flow](https://github.com/barvian/number-flow) | 控制台与插件市场使用 `@number-flow/react` 0.6.2 展示用量、搜索结果数和下载进度，文档截图查看器使用 `@number-flow/vue` 0.5.2 展示缩放百分比 | MIT |

 [OpenAffectUI](https://github.com/DragonCuds/openaffectui)（MIT）组件供控制台和插件面板复用。部分组件改编自 AffectUI，详见[随附的第三方声明](https://github.com/aureth-labs/dsh-aurabot/blob/v2/client/openaffectui/THIRD_PARTY_NOTICES.md)。

控制台随附 [Lucide 图标许可](https://github.com/aureth-labs/dsh-aurabot/blob/v2/client/openaffectui/LUCIDE-LICENSE)和 [LobeHub 的 MIT 声明](https://github.com/aureth-labs/dsh-aurabot/blob/v2/client/core/ui/LICENSE-LobeHub.txt)。

::: details AffectUI、OpenAffectUI 与 Number Flow 的 MIT 许可原文

```text
MIT License

Copyright (c) 2026 Florian Höller (adfects)
Copyright (c) 2026 DragonCuds
Copyright (c) 2024 Maxwell Barvian

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

:::

::: details React Bits 许可原文（含 Commons Clause 附加条款）

```text
MIT + Commons Clause License Condition v1.0

Copyright (c) 2026 David Haz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, and distribute the Software **as part of an application, website, or product**, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

## Commons Clause Restriction

You may use this Software, including for any commercial purpose, **so long as you do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a ported version.**

The same restriction covers the React Bits tools (Background Studio, Texture Lab, Shape Magic, Center Stage, Sound Lab and any tools added later) and the sounds in the sound library. **You may not sell, sublicense, or redistribute the tools or the sounds themselves, or offer the tools or a substantially similar copy of them as a hosted service-whether alone, in a bundle, or as a ported version.**

What you make with the tools is yours to use. You can use exported code, images, videos, and audio files in any personal or commercial application, website, or product, including paid ones. **You may not sell or redistribute the exports on their own, either individually or as the product itself, such as a sound, texture, background, or template pack.**

## No Warranty

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

:::

## 设计参考

以下项目仅用于研究 DSH 插件机制和功能设计，未复制其代码。

| 项目 | 参考了什么 |
| --- | --- |
| [Yuuyuko-uu](https://github.com/Yuuyuko-uu) 的 dsh-qq-bridge | QQ 桥接方式 |
| dsh-speak-up | 主动搭话判定 |
| dsh-feiyu-mood | 心情机制 |
| dsh-fish-memory | 记忆组织方式 |
| [Emotionana](https://github.com/Emotionana) 的 persona-memory | 人物画像、群印象、分层记忆和人物关系 |

### 视频理解与网上冲浪

AuraBot 的视频处理和「网上冲浪」参考了以下项目的交互与取样方法。分镜、选帧、字幕对齐和工具接口由 AuraBot 自行实现，未打包这些插件的源码、模型或视频素材。表中许可指对应的上游项目。

| 项目 | 设计参考 | 上游许可 |
| --- | --- | --- |
| [SAOS-3624/dsh-video-storyboard](https://github.com/SAOS-3624/dsh-video-storyboard) | 编号分镜与时间清单对应，按片段回看 | [Apache-2.0](https://github.com/SAOS-3624/dsh-video-storyboard/blob/HEAD/LICENSE) |
| [QiuYeDx/dsh-bili-eyes](https://github.com/QiuYeDx/dsh-bili-eyes) | 区分普通视频和文字密集的录屏，放大局部细节 | [MIT](https://github.com/QiuYeDx/dsh-bili-eyes/blob/HEAD/LICENSE) |
| [superZZZ101/bili-lite](https://github.com/superZZZ101/bili-lite) | 按时间顺序将多帧排成网格，长视频分多张图阅读 | [MIT](https://github.com/superZZZ101/bili-lite/blob/HEAD/LICENSE) |
| [c1overzz/dsh-bili-scroll](https://github.com/c1overzz/dsh-bili-scroll) 与 [holoiallo 分支](https://github.com/holoiallo/dsh-bili-scroll) | 结合平台字幕和进度条预览，减少自动浏览的开销 | [MIT](https://github.com/c1overzz/dsh-bili-scroll/blob/HEAD/LICENSE) |
| [Sacredbluedragon/dsh-bili-watch](https://github.com/Sacredbluedragon/dsh-bili-watch) | 将字幕、画面文字识别和语音转写分开调用 | [MIT](https://github.com/Sacredbluedragon/dsh-bili-watch/blob/HEAD/LICENSE) |
| [icyaaaww/dsh-bili-vision](https://github.com/icyaaaww/dsh-bili-vision) | 保留画面的实际时间，区分文字材料与视觉解读 | [MIT](https://github.com/icyaaaww/dsh-bili-vision/blob/HEAD/LICENSE) |

## 随框架提供的代码与模型

[平台协议说明](https://github.com/aureth-labs/dsh-aurabot/blob/v2/packages/adapters/PROTOCOLS.md)记录了上游版本和适配方式。下表链接到对应目录的许可原文或模型说明。

| 来源 | 用途 | 许可记录 |
| --- | --- | --- |
| adapter-iirose 0.15.3 · BST_luo | 蔷薇花园的协议解析与编码 | [MIT](https://github.com/aureth-labs/dsh-aurabot/blob/v2/packages/adapters/iirose/src/protocol/LICENSE.txt) |
| adapter-yunhupro 2.3.5 | 云湖的协议实现 | [Apache-2.0](https://github.com/aureth-labs/dsh-aurabot/blob/v2/packages/adapters/yunhu/src/protocol/LICENSE.txt) |
| adapter-bilibili-dm 2.8.5 · shangxue | 哔哩哔哩服务的协议实现 | [MIT](https://github.com/aureth-labs/dsh-aurabot/blob/v2/packages/modules/bilibili/protocol/LICENSE.txt) |
| `@satorijs/adapter-telegram` 4.5.11 | Telegram 原生方法的接口参考 | 本地适配器的声明存在差异，见[待核对项](#review) |
| [astrbot_debouncer_small](https://modelscope.cn/models/advent259141/astrbot_debouncer_small) | 判断连续发送的消息是否说完。随包附带权重和词表，参考 [AstrBot 连续消息插件](https://github.com/advent259141/astrbot_plugin_debounce) | [Apache-2.0](https://github.com/aureth-labs/dsh-aurabot/blob/v2/data/models/debouncer-small/LICENSE.txt) |
| [BAAI/bge-small-zh-v1.5](https://huggingface.co/BAAI/bge-small-zh-v1.5) | 本地记忆检索，使用 `data/models/model_int8.onnx` 和词表 | 原模型卡标注 MIT，量化文件的制作来源待补充 |
| [markdown-it](https://github.com/markdown-it/markdown-it) | 沙盒渲染 Markdown | [MIT](https://github.com/markdown-it/markdown-it/blob/master/LICENSE)，构建时复制到 `lib/packages/adapters/sandbox/web/markdown-it.LICENSE` |

语音面板标注的大肥鱼参考音频来自 [B 站视频 BV1bByDzsERR](https://www.bilibili.com/video/BV1bByDzsERR)。仓库中有音频片段，未见单独的再分发授权说明。使用其他音色或公开分发音频前，应核对素材的授权范围。

## 外部服务和按需下载的组件

### QQ 自动连接与 NotRainMeow

在 QQ 接入向导中选择「内置协议，接入本机 QQ」时，AuraBot 会按需下载并托管 [NotRainMeow](https://rainmeow.de/slowsnowwww/NotRainMeow)，接入时需要注入本机 QQ。选择「连接已有的 OneBot v11 服务」时，请查看所用网关的许可。

NotRainMeow 按文件区分许可。从 SnowLuma 派生的部分沿用[源码可见非商业许可](https://rainmeow.de/slowsnowwww/NotRainMeow/src/branch/main/LICENSE)。SnowNative 和独立标记的自研文件采用 GPL-3.0-or-later。具体范围见[上游 NOTICE](https://rainmeow.de/slowsnowwww/NotRainMeow/src/branch/main/NOTICE.md)。使用二进制发行包前，请阅读[用户协议](https://rainmeow.de/slowsnowwww/NotRainMeow/src/branch/main/EULA.md)和[隐私政策](https://rainmeow.de/slowsnowwww/NotRainMeow/src/branch/main/PRIVACY.md)。

### 宿主与音视频

| 组件 | 用途 | 上游说明 |
| --- | --- | --- |
| [Maple Mono CN](https://github.com/subframe7536/maple-font) | 按需下载的字体 | [SIL Open Font License 1.1](https://github.com/aureth-labs/dsh-aurabot/blob/v2/packages/app/panel/platform/MapleMono-LICENSE.txt) |
| [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) | 运行插件、模型会话与面板 | [MIT](https://github.com/deepseek-ai/deepseek-harness/blob/master/LICENSE) |
| [VoxCPM](https://github.com/OpenBMB/VoxCPM) | 语音合成服务 | 代码为 Apache-2.0，模型与托管服务另查所用版本 |
| [edge-tts](https://pypi.org/project/edge-tts/) | 可选语音合成 | PyPI 标注 LGPL-3.0-only AND MIT |
| [Applio](https://github.com/IAHispano/Applio) / RVC | 翻唱换声 | Applio 项目标注 MIT，声线及模型另查来源 |
| [audio-separator](https://github.com/nomadkaraoke/python-audio-separator) | 人声、伴奏分离 | MIT，模型权重另计 |
| [FFmpeg](https://www.ffmpeg.org/legal.html) | 转码、混音与缩图 | 取决于构建选项，可能涉及 LGPL 或 GPL |

## 社区插件

- [WebQQ](https://github.com/shangxueink/dsh-aurabot-qq-market-dev-plugins/tree/main/data/modules/webqq) 的清单标为 AGPL-3.0-only。构建时打包了 [Stapxs QQ Lite 3.5.2 的前端](https://github.com/Stapxs/Stapxs-QQ-Lite-2.0/tree/v3.5.2)。
- 洛克王国远行商人的查询与订阅参考 [ChengTu-Lazy 的 Koishi 插件](https://github.com/ChengTu-Lazy/koishi-plugin-roco-world-merchant)。
- Steam 好友状态订阅从 [steam-friend-status-fork](https://github.com/koishi-shangxue-plugins/koishi-shangxue-apps/tree/main/plugins/steam-friend-status-fork) 迁移，参考 [MomoiAiri 的状态播报方案](https://github.com/MomoiAiri/Koishi-Plugin-Steam-Friend-Status)。

## 直接依赖清单

下表合并列出主框架、社区插件、模板、市场和文档仓库的直接依赖。许可标记取自已安装包的元数据，版本见各仓库 `pnpm-lock.yaml`。表中不含传递依赖，发布时还须核对产物所附许可。

| 范围 | 包名 | 许可标记 |
| --- | --- | --- |
| 配置、插件与数据库 | `@deepseek-ai/schemastery`、`cordis`、`minato`、`@minatojs/driver-memory`、`@minatojs/driver-sqlite` | MIT |
| QQ 官方机器人 | [`@tencent-connect/qqbot-connector`](https://registry.npmjs.org/@tencent-connect/qqbot-connector/1.2.0) | `UNLICENSED`，见下文 |
| 网络与消息 | `undici`、`ws`、`socks`、`qrcode`、`markdown-it` | MIT |
| 脚本、语音与本地推理 | `acorn`、`silk-wasm`、`onnxruntime-web` | MIT |
| 浏览器 | `puppeteer-core`、`puppeteer-finder` | 分别为 Apache-2.0、ISC |
| 社区插件构建、测试 | `fflate`、`json5`、`esbuild`、`cordis`、`minato`、`@minatojs/driver-memory` | MIT |
| 市场索引、解压与校验 | `yauzl`、`ajv`、`ajv-formats` | MIT |
| 控制台与市场页面 | `@number-flow/react`、`react`、`react-dom` | MIT |
| 市场图标 | `lucide-react` | ISC |
| 构建与文档 | `esbuild`、`esbuild-wasm`、`rollup`、`vitepress`、`preact` | MIT |
| 类型检查与声明构建 | `typescript`、`@typescript/typescript6` | Apache-2.0 |
| 声明打包 | `rollup-plugin-dts` | LGPL-3.0-only |
| 类型声明 | `@types/node`、`@types/react`、`@types/react-dom`、`@types/ws`、`@types/yauzl` | MIT |

## 待核对的许可声明 {#review}

下列项目的包清单和文件不能给出一致或完整的授权信息。重新分发前请向相应维护者核实。

- **QQ 官方连接器**。已安装的 `@tencent-connect/qqbot-connector@1.2.0` 标记为 `UNLICENSED`，包内未见独立的 LICENSE。需要单独核对使用和再分发条款。
- **Telegram 适配器**。[清单](https://github.com/aureth-labs/dsh-aurabot/blob/v2/packages/adapters/telegram/package.json)标注 MIT，同目录的 [LICENSE](https://github.com/aureth-labs/dsh-aurabot/blob/v2/packages/adapters/telegram/LICENSE) 为 CC BY-NC-SA 4.0。
- **社区插件**　[旧版哔哩哔哩 2.0.1](https://github.com/shangxueink/dsh-aurabot-qq-market-dev-plugins/tree/9647db0f68f8e4ee86eb6f59d57731a04e02293d/data/modules/bilibili)、[网上冲浪](https://github.com/shangxueink/dsh-aurabot-qq-market-dev-plugins/tree/main/data/modules/bilibili-browse)、[QQ 工具箱](https://github.com/shangxueink/dsh-aurabot-qq-market-dev-plugins/tree/main/data/modules/qq-toolkit)、[QQ 空间](https://github.com/shangxueink/dsh-aurabot-qq-market-dev-plugins/tree/main/data/modules/qzone) 的清单标注 MIT，随附 LICENSE 为 CC BY-NC-SA 4.0。
- **内置浏览器**。[模块清单](https://github.com/aureth-labs/dsh-aurabot/blob/v2/packages/modules/browser/package.json)未单列 `license` 字段。主仓库根目录保留 MIT 声明。

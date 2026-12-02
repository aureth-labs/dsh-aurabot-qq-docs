# 第三方声明与致谢

AuraBot 主仓库采用 MIT 许可证，完整文本见主仓库的 `LICENSE`。本页记录移植、参考和运行依赖的第三方项目。涉及代码移植的部分保留对应许可原文，更新相关文件时不得删除这些声明。

主仓库随源码分发的声明见 [THIRD-PARTY-NOTICES.md](https://github.com/aureth-labs/dsh-aurabot-qq-v2/blob/beta/THIRD-PARTY-NOTICES.md)。

## 架构与接口参考

AuraBot 的插件上下文、服务注入和生命周期管理参考了 Koishi 的架构设计。AuraBot 使用 Cordis 4 管理插件实例。 [Koishi 项目](https://github.com/koishijs/koishi) · [MIT 许可证](https://github.com/koishijs/koishi/blob/master/LICENSE)

Silk 服务的编解码接口参考了 idranme 的插件设计。[上游接口](https://github.com/idranme/koishi-plugin-silk/blob/main/src/index.ts)

## 历史版本的桌宠素材

v2 已移除桌宠。旧版素材的许可记录保留如下。署名与许可信息见[社区模块仓库](https://github.com/aureth-labs/dsh-aurabot-qq-mods)的 `modules/pet/THIRD-PARTY-NOTICES.md` 和 README。

## 目的引擎：Mieksido/surfcore（MIT）

| 项 | 内容 |
| --- | --- |
| 项目 | [Mieksido/surfcore](https://github.com/Mieksido/surfcore) |
| 许可 | MIT |
| 移植范围 | `packages/modules/purpose/impl/engine/` 中的核心逻辑：配置归一化、排程、素材摘要、目标假设、候选选择、提示词构建、回执解析、状态迁移 |
| 来源文件 | 该项目的 `src/purpose-engine.js` |

AuraBot 在内置目的引擎插件中接入这些逻辑。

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

## 设计参考

以下项目用于研究 DSH 插件机制和功能设计，没有复制其代码：

| 项目 | 参考了什么 |
| --- | --- |
| [Yuuyuko-uu](https://github.com/Yuuyuko-uu) 的 dsh-qq-bridge | QQ 桥接方式 |
| dsh-speak-up | 主动搭话判定 |
| dsh-feiyu-mood | 心情机制 |
| dsh-fish-memory | 记忆组织方式 |
| [Emotionana](https://github.com/Emotionana) 的 persona-memory | 人物画像、群印象、分层记忆和人物关系 |

## 依赖与许可

| 组件 | 许可 | 用途 |
| --- | --- | --- |
| [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) | 见官方仓库 | 宿主 |
| `edge-tts` | LGPL-3.0 | 默认 TTS |
| Applio / RVC | 见各自仓库 | 翻唱换声 |
| audio-separator | MIT | 人声与伴奏分离 |
| `ffmpeg` | LGPL / GPL（取决于构建） | 抽音、混音、缩图 |
| OneBot v11 服务 | 见所选项目 | QQ 连接 |

分发时应保留各自的许可文件。AuraBot 不提供音色模型，用户需要自行导入并确认使用授权。

## 聊天消息完整性判断

内置聊天插件参考了 AstrBot 社区的连续消息判断方案。上游仓库提供模型来源与实现说明。[astrbot_plugin_debounce](https://github.com/advent259141/astrbot_plugin_debounce)

# 发布到模块市场

市场读取作者提供的插件清单，用户安装时下载作者仓库发布记录指定的发行包。官方模板提供从源码构建 ZIP 的工作流，市场仓库负责收录和生成索引。

## 社区服务插件命名

社区插件提供服务时，默认按所提供的服务命名。完整包名采用 `@scope/name`，`scope` 表示发布方，斜杠后的 `name` 用小写。同类服务有多种实现时，用共同的类别前缀，再写提供方、后端或协议名。

| 提供的服务 | 包名中的 `name` | 示例 |
| --- | --- | --- |
| FFmpeg | `ffmpeg` | 控制台显示为 **FFmpeg** |
| Puppeteer 浏览器服务 | `puppeteer` | `@my-scope/puppeteer` |
| 文本转语音 | `tts-xxx` | `@my-scope/tts-piper` |
| 数据库 | `database-xxx` | `@aurabot-plugin/database-jsonl` |
| 平台适配器 | `adapter-xxx` | `@my-scope/adapter-onebot` |

例如，JSONL 驱动的包名是 `@aurabot-plugin/database-jsonl`，控制台显示名是「JSONL 数据库」，其他插件通过 `ctx.database` 使用它。包名标明具体实现，服务名供调用方声明依赖。

## 发布步骤

1. 给插件设置独立的 `@scope/name` 和版本，声明 `main`、`aurabot.api`、支持平台及需要的能力。
2. 按[构建与发布](./build-release)生成发行包。自定义面板随 ZIP 一起分发。
3. 打开仓库根目录的 `.aurabot/versions.json`，按包名找到对应版本，核对 `artifact` 中的 URL、字节数和 SHA-256。该 URL 应指向当前版本的 ZIP。
4. 按市场仓 `registry.jsonl` 中现有记录的格式提交清单地址。收录成功后，用完整包名在模块市场搜索，实际验证安装、启用和停用。

[市场仓与收录格式](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev) · [参考实现](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template)

# 发布到模块市场

市场读取作者提供的插件清单，用户安装时下载该清单指定的发行包。官方模板提供从源码构建 ZIP 的工作流，市场仓库负责收录和生成索引。

1. 给插件设置独立的 `@scope/name` 和版本，声明 `main`、`aurabot.api`、支持平台及需要的能力。
2. 按[构建与发布](./build-release)生成发行包。自定义面板随 ZIP 一起分发。
3. 打开公开清单，核对 `aurabot.artifact` 里的 URL、字节数和 SHA-256。该 URL 应指向当前版本的 ZIP。
4. 按市场仓 `registry.jsonl` 中现有记录的格式提交清单地址。收录成功后，用完整包名在模块市场搜索，实际验证安装、启用和停用。

[市场仓与收录格式](https://github.com/aureth-labs/dsh-aurabot-qq-market-dev) · [参考实现](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template)

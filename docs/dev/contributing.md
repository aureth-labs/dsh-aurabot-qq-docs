# 参与开发

框架核心、插件接口和内置插件位于主仓库 `v2` 分支。按[框架开发环境](./develop-framework)准备源码。

## 从界面找到相关模块

按 `Ctrl + K` 搜索功能名，记录页面和复现步骤。语音发送问题查 `packages/modules/voice`，转写问题查 `packages/modules/asr`。修改后用沙盒或对应测试验证。

<ConsoleFigure src="/console/dev/find-page.webp" alt="① 点击「查找页面或插件」　② 输入「语音」　③ 排查转写问题时选「语音识别」" />

## 提交前检查

社区插件按[构建与发布](./build-release)在模板仓库独立构建。面板改动须在桌面和窄屏验证编辑、保存和恢复默认配置。

文档位于独立仓库的 `docs/`，提交前请[在本地预览和构建](./documentation)。接口示例应能通过模板的 TypeScript 检查。涉及控制台时，使用当前版本的截图并去除账号、凭据等个人信息。

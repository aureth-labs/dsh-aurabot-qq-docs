# 语音点歌

在「插件市场」安装「语音点歌」，再到插件配置中选择搜索来源。默认同时搜索哔哩哔哩和网易云音乐。

<ConsoleFigure src="/console/features/music-search.webp" alt="① 插件市场　② 选中「插件市场」标签　③ 搜索「语音点歌」　④ 检查作者和权限　⑤ 确认后点「安装」" />

在支持相应消息类型的会话中发送「点歌 晴天」获取语音条，发送「我想下载晴天」获取 MP3。更换演唱音色见[翻唱服务](./cover)。

`shangxue_playmusic_search` 搜索歌曲，`shangxue_playmusic_sendsong` 提交发送任务。指定网易云歌曲 ID 或哔哩哔哩 BV 号可跳过搜索。开启「注册点歌指令」后可用 `/music 晴天` 点歌。

## 点歌后没有收到语音

`queued` 仅表示任务已受理。插件在后台下载音源、用 FFmpeg 转码并发回原会话。送达未确认时先查看聊天记录，避免重复点歌。

在「插件配置 → FFmpeg」核对检测结果，再查看下载和发送日志，确认适配器支持对应的语音或文件类型。

<ConsoleFigure src="/console/features/ffmpeg.webp" alt="① 插件配置　② FFmpeg　③ 查看检测结果　④ 需要时指定程序路径　⑤ 重新检测" />

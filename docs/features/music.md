# 语音点歌

从插件市场安装社区插件「语音点歌」，在插件配置中选择来源和指令设置。机器人通过 `shangxue_playmusic_search` 查找歌曲，再用 `shangxue_playmusic_sendsong` 提交发送任务。可提供网易云歌曲 ID 或哔哩哔哩 BV 号，减少同名歌曲选错的机会。

<ConsoleFigure src="/console/features/music-search.webp" alt="① 插件市场　② 选中「插件市场」标签　③ 搜索「语音点歌」　④ 检查作者和权限　⑤ 确认后点「安装」" />

发送工具先返回任务结果，下载、转码和投递在后台继续。确认最终效果时，到发起请求的会话查看语音消息。若只收到受理提示，检查音源是否可访问、FFmpeg 是否可用，以及适配器能否投递语音。

需要使用自己的音色演唱时，使用内置的[翻唱服务](./cover)。

## 点歌后没有收到语音

先到「插件配置 → FFmpeg」检查运行环境。若显示已找到 FFmpeg，再排查音源下载和平台发送。

<ConsoleFigure src="/console/features/ffmpeg.webp" alt="① 插件配置　② FFmpeg　③ 查看检测结果　④ 需要时指定程序路径　⑤ 重新检测" />

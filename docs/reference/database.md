# 数据库、身份与迁移

内置 SQLite 和社区 JSONL 都能提供 `ctx.database`。业务插件声明依赖，注册自己的表，并通过同一套 API 查询和写入。需要数据库的插件会随服务生命周期启停。

<ConsoleFigure src="/console/database.png" alt="数据库工作区的表名侧栏、筛选框及跨平台身份关联标签" />

## 浏览和编辑

左侧选表，右侧按表或按列筛选。双击可编辑的单元格修改值。主键、由聊天或记忆服务维护的字段和授权字段有各自的写入约束。「跨平台身份关联」在单独的标签页中；关联账号用于找到同一个人，各账号仍保留自己的权限。

## 插件添加一张表

~~~ts
import type { Ctx } from '@aurabot/plugin-api'

declare module 'minato' {
  interface Tables {
    plugin_note: { id: string; text: string }
  }
}

export const inject = ['database']

export async function apply(ctx: Ctx) {
  const db = ctx.database
  if (!db) throw new Error('数据库未就绪')
  db.extend('plugin_note', { id: 'string', text: 'text' }, { primary: 'id' })
  await db.upsert('plugin_note', [{ id: 'welcome', text: '欢迎' }])
  const [note] = await db.get('plugin_note', { id: 'welcome' })
  ctx.logger.info(note.text)
}
~~~

将 `minato` 列为插件可解析的类型依赖，以便扩展 `Tables`。用 `create` 插入、`set` 更新、`remove` 删除，多次关联写入可在 `withTransaction` 的回调中使用同一个事务对象。

## 切换驱动

在控制台启用第二个存储驱动时确认迁移。保留当前驱动和数据，等待复制、校验与切换完成。再打开数据表和聊天沙盒，确认原账号、权限与会话记录可读。迁移失败时查看数据库模块日志。

`ctx.chatLog` 用于按目标会话读写聊天流水；`ctx.logger` 用于诊断插件运行状态。调用 `append` 需要 `await`，写入提交后才返回成功。

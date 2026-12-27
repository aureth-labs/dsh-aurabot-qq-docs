# 数据库、身份与迁移

内置 SQLite 和社区 JSONL 都能提供 `ctx.database`。业务插件声明依赖，注册自己的表，并通过同一套 API 查询和写入。需要数据库的插件会随服务生命周期启停。

<ConsoleFigure src="/console/database.png" alt="数据库工作区的表名侧栏、筛选框及跨平台身份关联标签" />

## 浏览和编辑

左侧选表，右侧按表或按列筛选。双击可编辑的单元格修改值。主键、由聊天或记忆服务维护的字段和授权字段有各自的写入约束。「跨平台身份关联」在单独的标签页中；关联账号用于找到同一个人，各账号仍保留自己的权限。

也可以在私聊中请机器人关联另一个平台的本人账号。确认目标平台有机器人在线后，向它私聊发送第一个平台收到的验证码。验证码五分钟内有效，只能使用一次。关联后可在私聊中查询本人在指定平台的关联账号，绑定主人和管理权限不会随之转移。

这两个操作共用按需加载的 `resolve_linked_account` 工具。传入目标平台 `platform`，生成验证码时将 `actions` 设为 `generate_code`，查询时设为 `query`。

## 用户的群名片

`channel.name` 保存群名，`user.nickname` 保存自定义称呼。同一个用户在不同群可以有不同名片。原有的 `user.channelId` 仍是 ID 数组，新增的 `user.channelNicknames` 按会话记录成员名片。这两个字段由框架维护。

~~~ts
const [user] = await ctx.database!.get('user', {
  platform: target.platform, botId: target.botId, kind: 'user', id: memberId,
}, ['channelNicknames'])
const nickname = user?.channelNicknames.find(
  item => item.type === target.type && item.channelId === target.id,
)?.nickname
~~~

SQLite 和 JSONL 旧库都会保留已有的群列表。成员发言后，框架会记录或更新该群的名片。名片缺失时，可以向支持成员查询的平台核对，避免套用其他群的名片。

<a id="插件添加一张表"></a>

## 查询与写入

以下例子共用一张 `reminder` 表。开发依赖声明 `minato@4.0.1`，让 TypeScript 可以解析表声明和查询表达式。插件导出 `inject`，宿主会在数据库服务就绪后加载插件。

~~~ts
import { $ } from 'minato'
import type { Ctx } from 'aurabot'

declare module 'minato' {
  interface Tables {
    reminder: { id: number; text: string; done: boolean; parentId: number }
  }
}

export const inject = ['database']
export function apply(ctx: Ctx) {
  const db = ctx.database!
  db.extend('reminder', {
    id: 'unsigned', text: 'string', done: 'boolean', parentId: 'unsigned',
  }, { primary: 'id', autoInc: true, indexes: ['done'] })
}
~~~

`unsigned` 保存非负整数，`string` 保存文本，`boolean` 保存完成状态。`primary` 指定主键，`autoInc` 自动分配编号，`indexes` 为按完成状态筛选建立索引。`ctx.model.extend` 和 `ctx.database.extend` 注册的是同一份模型。

### 按条件查询和投影

以下片段可放进同一个异步处理函数，依次运行。`$gt` 表示大于，`$in` 限定候选值，`$regex` 匹配文本。传给 `get` 的第三个参数指定返回哪些列。

~~~ts
const first = await db.create('reminder', { text: '喝水', done: false })
const next = await db.create('reminder', { text: '补充水杯', done: false, parentId: first.id })
const visible = await db.get('reminder', {
  id: { $gt: 0, $in: [first.id, next.id] }, text: { $regex: /水/ },
}, ['id', 'text'])
~~~

### 排序、分页与聚合

按编号倒序取五条未完成提醒。下一页可将偏移量改为 5。聚合直接返回计数。

~~~ts
const page = await db.select('reminder').where({ done: false })
  .orderBy('id', 'desc').limit(5).offset(0).execute()
const total = await db.select('reminder').execute(row => $.count(row.id))
~~~

### 联表

给同一张表起两个别名，按子提醒的 `parentId` 找到对应的父提醒。每个结果包含 `child` 和 `parent` 两条记录。

~~~ts
const pairs = await db.join({ child: 'reminder', parent: 'reminder' },
  ({ child, parent }) => $.eq(child.parentId, parent.id)).execute()
~~~

### 在事务中写入

`set` 更新匹配的记录；`upsert` 按主键更新或插入。事务回调内的每次写入都要通过参数 `tx` 执行，抛出异常会一起回滚。示例最后用 `remove` 单独删除已经完成的记录。

~~~ts
await db.withTransaction(async tx => {
  await tx.set('reminder', { id: first.id }, { done: true })
  await tx.upsert('reminder', [{ id: next.id, text: '装满水杯' }])
})
await db.remove('reminder', { id: first.id, done: true })
~~~

### 扩展用户与频道

在插件的类型声明里扩展主框架的身份记录，再给对应的表分别注册字段。用户和频道以 `platform`、`botId`、`kind`、`id` 组合定位。查询、修改某个账号时请带齐这四项；权限继续由框架校验。

~~~ts
declare module 'aurabot' {
  interface IdentityRecord { reminderZone: string; reminderHour: number }
}

export function extendIdentity(ctx: Ctx) {
  const model = ctx.model!
  model.extend('user', { reminderZone: 'string' })
  model.extend('channel', { reminderHour: 'integer' })
}
~~~

## 切换驱动

在控制台启用第二个存储驱动时确认迁移。保留当前驱动和数据，等待复制、校验与切换完成。再打开数据表和聊天沙盒，确认原账号、权限与会话记录可读。迁移失败时查看数据库模块日志。

`ctx.chatLog` 用于按目标会话读写聊天流水；`ctx.logger` 用于诊断插件运行状态。调用 `append` 需要 `await`，写入提交后才返回成功。

# 数据库、身份与迁移

内置 SQLite 和社区 JSONL 驱动均通过 `ctx.database` 提供读写接口。声明数据库依赖的插件随服务启停。

## 浏览和编辑

在「数据库 → 数据表」左侧选表，右侧按全表或单列筛选。单击可编辑单元格，输入后按 Enter 完成或 Esc 取消。点击「保存设置」提交。

主键、身份表的 `seen`、用户的 `channelId` 和 `channelNicknames` 只读。授权字段用下拉框选择，不能直接把普通用户改为主人。

## 跨平台身份关联

在「数据库 → 跨平台身份关联」关联同一人的不同平台账号。各账号保留原权限，主人和管理员身份不转移。

也可私聊关联本人账号。以 QQ 和 Telegram 为例，两个平台均须有机器人在线。

1. 在 QQ 私聊中请机器人关联本人的 Telegram 账号。
2. 用自己的 Telegram 账号私聊机器人，在 5 分钟内单独发送收到的验证码。验证码只能用一次，请勿转发。
3. 关联后，可在私聊中请机器人查询本人在另一平台的关联账号。

聊天沙盒不支持这项操作。机器人按需加载 `resolve_linked_account` 工具，用 `platform` 指定目标平台。生成验证码时传 `actions: 'generate_code'`，查询时传 `actions: 'query'`。

## 用户的群名片

`channel.name` 保存群名，`user.nickname` 保存自定义称呼。框架维护 `user.channelId`（群和频道 ID 数组）和 `user.channelNicknames`（按会话区分的成员名片）。

~~~ts
const [user] = await ctx.database!.get('user', {
  platform: target.platform, botId: target.botId, kind: 'user', id: memberId,
}, ['channelNicknames'])
const nickname = user?.channelNicknames.find(
  item => item.type === target.type && item.channelId === target.id,
)?.nickname
~~~

升级 SQLite 或 JSONL 旧库时保留群列表。成员发言后，框架更新对应群名片。缺失时可向支持成员查询的平台核对，避免套用其他群的名片。

<a id="插件添加一张表"></a>

## 查询与写入

以下示例共用 `reminder` 表。添加开发依赖 `minato@4.0.1` 供 TypeScript 解析表声明和查询表达式。导出 `inject` 后，宿主在数据库就绪时调用 `apply`。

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

将后续查询、联表和事务片段放入 `apply` 内的同一异步处理函数，依次运行。`$gt` 表示大于，`$in` 限定候选值，`$regex` 匹配文本。`get` 的第三个参数指定返回列。

~~~ts
const first = await db.create('reminder', { text: '喝水', done: false })
const next = await db.create('reminder', { text: '补充水杯', done: false, parentId: first.id })
const visible = await db.get('reminder', {
  id: { $gt: 0, $in: [first.id, next.id] }, text: { $regex: /水/ },
}, ['id', 'text'])
~~~

### 排序、分页与聚合

按编号倒序取 5 条未完成提醒，下一页偏移量为 5。`total` 统计全表，含已完成记录。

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

`set` 更新匹配记录，`upsert` 按主键更新或插入。事务内的写入均须通过 `tx` 执行，抛出异常时一起回滚。末行 `remove` 在事务外删除指定的已完成记录。

~~~ts
await db.withTransaction(async tx => {
  await tx.set('reminder', { id: first.id }, { done: true })
  await tx.upsert('reminder', [{ id: next.id, text: '装满水杯' }])
})
await db.remove('reminder', { id: first.id, done: true })
~~~

### 扩展用户与频道

先扩展身份记录类型，再分别为用户表和频道表注册字段。查询和修改须带齐 `platform`、`botId`、`kind` 和 `id`，权限由框架校验。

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

聊天流水用 `ctx.chatLog` 按目标会话读写。`await ctx.chatLog.append(...)` 在写入提交后才返回成功。诊断信息用 `ctx.logger` 记录。

## 切换驱动

**迁移会覆盖目标库的表和数据，请先备份目标库。**

1. 保持原驱动运行，在控制台启用目标驱动，核对名称后点「迁移并切换」。
2. 等待框架暂停原库写入、复制并校验数据。校验一致后，框架才会停用原驱动。
3. 打开数据表和聊天沙盒，核对账号、权限、关联分组和聊天记录。迁移失败时查看数据库插件日志。

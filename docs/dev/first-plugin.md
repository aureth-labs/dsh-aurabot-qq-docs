# 写第一个插件

使用 AI 编程时，先把 [llms.txt](/llms.txt) 和[示例提示词](./anatomy)交给助手。下面以创建一个独立插件仓库为例。

先在[主框架 v2](https://github.com/aureth-labs/dsh-aurabot/tree/v2) 根目录执行 `pnpm install --frozen-lockfile`。已有插件仓库可以直接[在本机加载](./module-quickstart)，无需再次创建。

## 创建自己的插件仓库

打开 [AuraBot 插件模板](https://github.com/aureth-labs/dsh-aurabot-qq-plugins-template)，点击 **Use this template**，在自己的 GitHub 账号或组织下新建仓库。以下示例使用 `alice/my-bots`，请替换成自己的仓库。

在已安装好依赖的 AuraBot V2 主框架根目录执行以下命令。开发模式会运行仓库里的插件代码，请只克隆可信的仓库。

~~~sh
pnpm clone
~~~

分别输入 GitHub 用户名 `alice` 和仓库名 `my-bots`。也可以直接运行 `pnpm clone alice/my-bots`。克隆完成后，在主框架根目录继续执行以下命令。

~~~sh
pnpm new weather
~~~

1. 选择仓库，可输入列表编号或 `alice/my-bots`。
2. 确认插件名。回车接受 `weather`，也可以输入其他名称。直接运行 `pnpm new` 时需要填写名称。
3. 填写显示名称，例如「天气查询」。
4. 选择是否涉及独立前端。普通配置表单由 Schema 生成，直接回车即可。选择 `y` 后还会生成 `client/Panel.tsx` 和前端构建脚本。

插件位于 `plugins/alice/my-bots/modules/weather/`，包名为 `@alice/weather`。同一 GitHub 账号下的多个仓库应使用不同的插件名。

在 `plugins/alice/my-bots` 根目录执行 `pnpm install`，确认 `aurabot` 链接到了当前主框架的 `packages/sdk`。新插件与更新的锁文件一起提交到插件仓库。回到主框架根目录运行 `pnpm dev`。发布前按[构建与发布插件](./build-release)检查类型、测试和 ZIP。

## 在沙盒里调用

先用私聊验证指令能否执行，再切到沙盒群聊检查不同身份的权限。测试普通群友时，用「添加用户」新建测试身份，点击对应名字后再发消息。

<ConsoleFigure class="figure-medium" src="/console/dev/sandbox-speaker.webp" alt="「当前发言」显示下一条消息的发送者。图中仍是 Admin，不能代表普通成员的权限。" />

对于上面用 `pnpm clone` 创建的嵌套仓库，在主框架根目录运行 `pnpm dev`。如果主框架已经在开发模式运行，继续用当前实例即可。在聊天沙盒发送 `/weather`，默认回复「你好」。自定义过指令前缀时请使用自己的前缀。

打开新插件的 `src/index.ts`，将指令改成下面的写法，保存后再发一次。

~~~ts
ctx.command('weather').action(async ({ session }) => {
  await session.send('天气插件已加载')
})
~~~

主框架会重新加载修改过的插件。若未加载，请检查安全模式、插件开关和已安装的同 ID 插件。插件需要额外的第三方依赖时，在插件仓库中安装。

## 保存自己的工作

在 `plugins/alice/my-bots` 内使用 Git 提交和推送。主框架的 Git 会忽略整个 `plugins/` 目录，插件仓库独立记录变更。

[查看本地加载步骤](./module-quickstart) · [给插件加配置面板](./panel)

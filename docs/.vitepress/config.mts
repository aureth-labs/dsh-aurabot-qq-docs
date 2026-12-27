import { paint } from './theme/paint'
import { presets } from './theme/webui/presets'
import { defineConfig } from 'vitepress'

const guide = [
  { text: '安装准备', link: '/guide/prepare' },
  { text: '安装 DeepSeek Harness', link: '/guide/install' },
  { text: '安装环境（按需）', link: '/guide/environment' },
  { text: '安装 AuraBot', link: '/guide/install-aurabot' },
  { text: '配置模型', link: '/guide/models' },
  {
    text: '平台连接',
    items: [
      { text: '接入 QQ（OneBot）', link: '/guide/platforms/qq' },
      { text: '接入 QQ 官方协议', link: '/guide/platforms/qq-official' },
      { text: '接入哔哩哔哩', link: '/guide/platforms/bilibili' },
      { text: '接入 Telegram', link: '/guide/platforms/telegram' },
      { text: '接入蔷薇花园', link: '/guide/platforms/iirose' },
      { text: '接入云湖', link: '/guide/platforms/yunhu' },
      { text: '接入 Satori', link: '/guide/platforms/satori' },
      { text: '聊天沙盒', link: '/guide/platforms/sandbox' },
    ],
  },
  { text: '配置工作台', link: '/guide/configure' },
  { text: '平台指令', link: '/guide/commands' },
  { text: '故障排查', link: '/guide/faq' },
  { text: '安装社区插件', link: '/guide/install-plugin' },
]

const features = [
  { text: '人格、心情与群聊', link: '/features/chat' },
  { text: '记忆', link: '/features/memory' },
  { text: '表情包', link: '/features/sticker' },
  { text: '语音', link: '/features/voice' },
  { text: '语音合成', link: '/features/tts' },
  { text: '翻唱', link: '/features/cover' },
  { text: '画图', link: '/features/image' },
  { text: '点歌', link: '/features/music' },
  { text: 'QQ 空间', link: '/features/qzone' },
  { text: '刷 B 站', link: '/features/bilibili' },
  { text: '主动搭话', link: '/features/speakup' },
]

const dev = [
  {
    text: '插件开发',
    items: [
      { text: '插件结构', link: '/dev/anatomy' },
      { text: 'TypeScript 与类型提示', link: '/dev/why-typescript' },
      { text: '写第一个插件', link: '/dev/first-plugin' },
      { text: '编写面板', link: '/dev/panel' },
      { text: '快速试用模块', link: '/dev/module-quickstart' },
      { text: '构建与发布', link: '/dev/build-release' },
      { text: '发布到市场', link: '/dev/market-publish' },
    ],
  },
  {
    text: '主仓库开发',
    items: [
      { text: '框架开发环境', link: '/dev/develop-framework' },
      { text: '贡献指南', link: '/dev/contributing' },
    ],
  },
  {
    text: '文档开发',
    items: [
      { text: '开始编写文档', link: '/dev/documentation' },
      { text: '写作规范', link: '/dev/docs-style' },
      { text: '术语表', link: '/dev/glossary' },
    ],
  },
]

const reference = [
  { text: '数据库、身份与迁移', link: '/reference/database' },
  { text: '插件接口入口', link: '/reference/module-api' },
  { text: '插件 API 参考', link: '/reference/plugin-api' },
  { text: '消息处理管线', link: '/reference/design' },
  { text: '框架与插件架构', link: '/reference/architecture' },
  { text: '数据目录与升级', link: '/reference/host-changes' },
  {
    text: '更新记录',
    link: 'https://github.com/aureth-labs/dsh-aurabot-qq-docs/blob/main/CHANGELOG.md',
  },
  { text: '第三方声明与致谢', link: '/reference/third-party' },
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'AuraBot 文档',
  description: 'AuraBot 的安装、使用与插件开发文档',
  base: '/dsh-aurabot-qq-docs/',
  cleanUrls: true,
  lastUpdated: true,
  markdown: { codeCopyButtonTitle: '复制到剪贴板' },
  appearance: false,
  head: [
    ['link', { rel: 'icon', href: 'data:,' }],
    ['script', {}, '(' + paint.toString() + ')(' + JSON.stringify(presets.map(p => p.accent)) + ')'],
  ],

  themeConfig: {
    nav: [
      { text: '入门', link: guide[0].link!, activeMatch: '^/guide/' },
      { text: '功能', link: features[0].link, activeMatch: '^/features/' },
      { text: '开发', link: dev[0].items[0].link, activeMatch: '^/dev/' },
      { text: '参考', link: reference[0].link, activeMatch: '^/reference/' },
      { text: '插件市场', link: '/market' },
      { text: '链接', link: '/links' },
    ],

    sidebar: {
      '/guide/': [{ text: '入门', items: guide }],
      '/features/': [{ text: '功能', items: features }],
      '/dev/': dev,
      '/reference/': [{ text: '参考', items: reference }],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/aureth-labs/dsh-aurabot-qq-docs' }],

    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize(text: string) {
              const terms: string[] = []
              for (const part of text.match(
                /\p{Script=Han}+|(?:(?!\p{Script=Han})[\p{L}\p{N}])+/gu,
              ) ?? []) {
                const chars = Array.from(part)
                if (chars.length < 2 || !/\p{Script=Han}/u.test(part)) terms.push(part)
                else for (let i = 1; i < chars.length; i++) terms.push(chars[i - 1] + chars[i])
              }
              return terms
            },
          },
          searchOptions: { combineWith: 'AND' },
        },
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '清除搜索',
            noResultsText: '没有找到相关页面',
          },
        },
      },
    },

    editLink: {
      pattern: 'https://github.com/aureth-labs/dsh-aurabot-qq-docs/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
  },
})

---
layout: home
hero:
  name: AuraBot
  text: 让机器人加入对话
  tagline: 在 DeepSeek Harness 中接入聊天平台，配置机器人的人格，再用 TypeScript 扩展它的能力。
  image:
    src: /console/workbench.png
    alt: AuraBot 工作台，左侧选择应用，右侧查看机器人与正在运行的插件
  actions:
    - theme: brand
      text: 接入机器人
      link: /guide/install-aurabot
    - theme: alt
      text: 写第一个插件
      link: /dev/first-plugin
features:
  - title: 从沙盒到群聊
    details: 先在聊天沙盒试一轮，再连接平台、绑定主人，放行指定的会话。
    link: /guide/platforms/
  - title: 做一个配置面板
    details: 用 Schema 生成表单，或用 TSX 和独立样式表编写自己的交互。
    link: /dev/panel
  - title: 存下插件数据
    details: 声明表模型，通过同一套接口在 SQLite 或 JSONL 中读写。
    link: /reference/database
---

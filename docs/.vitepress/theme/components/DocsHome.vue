<script setup lang="ts">
import { withBase } from 'vitepress'
import ConsoleFigure from './ConsoleFigure.vue'
</script>

<template>
  <main class="docs-home">
    <header class="home-intro">
      <p class="home-brand"><i aria-hidden="true"></i>AuraBot <span>v2</span></p>
      <h1>让机器人加入对话</h1>
      <p>在 DeepSeek Harness 中接入聊天平台，配置机器人的人格，再用 TypeScript 扩展它的能力。</p>
    </header>
    <ConsoleFigure class="home-console" preview src="/console/workbench.png" alt="AuraBot 工作台，左侧选择应用，右侧查看机器人与正在运行的插件" />
    <div class="home-paths">
      <section>
        <h2>接入机器人</h2>
        <p>先在聊天沙盒试一轮，再连接平台、绑定主人，放行指定的会话。</p>
        <nav aria-label="接入机器人">
          <a :href="withBase('/guide/install-aurabot')">安装 AuraBot</a>
          <a :href="withBase('/guide/platforms/')">从沙盒到群聊</a>
          <a :href="withBase('/guide/configure#放行会话')">放行会话（白名单）</a>
        </nav>
      </section>
      <section>
        <h2>开发插件</h2>
        <p>用 Schema 生成表单，或用 TSX 和独立样式表编写自己的交互。</p>
        <nav aria-label="开发插件">
          <a :href="withBase('/dev/first-plugin')">写第一个插件</a>
          <a :href="withBase('/dev/panel')">做一个配置面板</a>
          <a :href="withBase('/reference/plugin-api')">SDK 接口参考</a>
        </nav>
      </section>
    </div>
    <aside class="home-related">
      <div><a :href="withBase('/reference/database')">存下插件数据 <span aria-hidden="true">↗</span></a>
      <p>声明表模型，通过同一套接口在 SQLite 或 JSONL 中读写。</p></div>
      <a :href="withBase('/features/')">浏览全部功能 <span aria-hidden="true">→</span></a>
    </aside>
  </main>
</template>

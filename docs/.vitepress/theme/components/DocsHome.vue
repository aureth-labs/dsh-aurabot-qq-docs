<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <main class="docs-home">
    <h1><span class="home-mark" aria-hidden="true"></span>AuraBot</h1>
    <p>在 DeepSeek Harness 中设定人格，接入你常用的聊天平台。</p>
    <a :href="withBase('/guide/prepare')">开始使用 <span aria-hidden="true">→</span></a>
    <img :src="withBase('/console/workbench.png')" alt="AuraBot 工作台概览，包含机器人状态、今日消息统计和添加机器人入口" />
  </main>
</template>

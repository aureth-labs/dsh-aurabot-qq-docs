<script setup lang="ts">
import WebUiGraphic from './WebUiGraphic.vue'
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { accent } from '../appearance'

const { isDark } = useData()
const workbench = computed(() => {
  if (accent.value === 'ocean' && isDark.value) return withBase('/console/workbench.png')
  const variant = isDark.value ? 'dark' : 'light'
  return withBase('/console/themes/' + accent.value + '-' + variant + '.webp')
})
</script>

<template>
  <main class="docs-home">
    <h1><WebUiGraphic />AuraBot</h1>
    <p>在 DeepSeek Harness 中设定人格，接入你常用的聊天平台。</p>
    <a :href="withBase('/guide/prepare')">开始使用 <span aria-hidden="true">→</span></a>
    <img :src="workbench" width="1270" height="990" alt="AuraBot Dive 工作台的概览和机器人接入入口" />
  </main>
</template>

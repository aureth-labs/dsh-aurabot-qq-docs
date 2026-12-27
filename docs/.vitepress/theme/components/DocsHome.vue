<script setup lang="ts">
import WebUiGraphic from './WebUiGraphic.vue'
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { accent } from '../appearance'
import ConsoleFigure from './ConsoleFigure.vue'
import { presets } from '../webui/presets'

const { isDark } = useData()
const presetName = computed(() => presets.find(p => p.accent === accent.value)?.name)
const workbench = computed(() => {
  if (accent.value === 'ocean' && isDark.value) return '/console/workbench.png'
  const variant = isDark.value ? 'dark' : 'light'
  return '/console/themes/' + accent.value + '-' + variant + '.webp'
})
</script>

<template>
  <main class="docs-home">
    <h1><WebUiGraphic />AuraBot</h1>
    <p>在 DeepSeek Harness 中设定人格，接入你常用的聊天平台。</p>
    <a :href="withBase('/guide/prepare')">开始使用 <span aria-hidden="true">→</span></a>
    <ConsoleFigure :src="workbench" :alt="'① 打开「外观」　② 选择' + (isDark ? '深色' : '浅色') + '　③ 选择「' + presetName + '」，让控制台与当前文档配色一致'" />
  </main>
</template>

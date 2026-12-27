---
title: 插件市场
layout: page
sidebar: false
outline: false
footer: false
---

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useData } from 'vitepress'
import { accent } from './.vitepress/theme/appearance'

const { isDark } = useData()
const frame = ref()
const source = ref('')
const market = new URL('https://aureth-labs.github.io/dsh-aurabot-qq-market-dev/')
const scheme = () => accent.value + '/' + (isDark.value ? 'dark' : 'light')

function sync() {
  frame.value?.contentWindow?.postMessage({
    type: 'aurabot:host', theme: scheme(), hash: location.hash || '#plugins',
  }, market.origin)
}

function receive(event) {
  if (event.origin !== market.origin || event.source !== frame.value?.contentWindow) return
  const { type, hash, replace } = event.data ?? {}
  if (type === 'aurabot:ready') return sync()
  if (type !== 'aurabot:navigate' || typeof hash !== 'string' ||
      !/^#(plugins|scripts|personas)(?:[/?].*)?$/.test(hash) || hash === location.hash) return
  if (replace) history.replaceState(history.state, '', hash)
  else history.pushState(history.state, '', hash)
}

onMounted(() => {
  window.addEventListener('message', receive)
  window.addEventListener('popstate', sync)
  window.addEventListener('hashchange', sync)
  market.search = new URLSearchParams({ embed: '1', theme: scheme(), host: location.origin })
  market.hash = location.hash
  source.value = market.href
})
watch([accent, isDark], sync)
onBeforeUnmount(() => {
  window.removeEventListener('message', receive)
  window.removeEventListener('popstate', sync)
  window.removeEventListener('hashchange', sync)
})
</script>

<iframe
  v-if="source"
  ref="frame"
  class="market-frame"
  title="AuraBot 插件市场"
  :src="source"
  :style="{ colorScheme: isDark ? 'dark' : 'light' }"
  @load="sync"
></iframe>

<style scoped>
.market-frame {
  display: block;
  width: 100%;
  height: calc(100vh - var(--vp-nav-height));
  height: calc(100dvh - var(--vp-nav-height));
  border: 0;
}
</style>

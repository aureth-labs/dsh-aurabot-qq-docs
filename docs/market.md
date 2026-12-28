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
const ready = ref(false)
const market = new URL(import.meta.env.VITE_MARKET_URL || 'https://aureth-labs.github.io/dsh-aurabot-qq-market-dev/')
const scheme = () => accent.value + '/' + (isDark.value ? 'dark' : 'light')

function sync() {
  frame.value?.contentWindow?.postMessage({
    type: 'aurabot:host', theme: scheme(), hash: location.hash || '#plugins',
  }, market.origin)
}

function receive(event) {
  if (event.origin !== market.origin || event.source !== frame.value?.contentWindow) return
  const { type, hash, replace } = event.data ?? {}
  if (type === 'aurabot:ready') {
    ready.value = true
    return sync()
  }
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

<div class="market-host" :aria-busy="!ready">
  <div v-if="!ready" class="market-skeleton" aria-hidden="true">
    <i v-for="n in 9" :key="n" />
  </div>
  <iframe
    v-if="source"
    ref="frame"
    class="market-frame"
    title="AuraBot 插件市场"
    :src="source"
    :style="{ colorScheme: isDark ? 'dark' : 'light' }"
    @load="ready = true; sync()"
  ></iframe>
</div>

<style scoped>
.market-host {
  position: relative;
  height: calc(100dvh - var(--vp-nav-height));
  overflow: clip;
  background: var(--canvas);
}
.market-skeleton {
  width: min(92%, 1140px);
  margin: auto;
  padding-top: 224px;
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(3, minmax(0,1fr));
}
.market-skeleton i {
  border-radius: 14px;
  height: 160px;
  background: var(--glass);
  border: 1px solid var(--hair);
  animation: pending 1.4s ease-in-out alternate infinite;
}
@keyframes pending { from { opacity: .42; } to { opacity: .9; } }
@media (max-width: 1000px) { .market-skeleton { grid-template-columns: repeat(2, minmax(0,1fr)); width: 92%; } }
@media (max-width: 640px) { .market-skeleton { grid-template-columns: 1fr; padding-top: 300px; } }
.market-host[aria-busy=true] iframe { opacity: 0; }
.market-frame {
  position: absolute;
  inset: 0;
  transition: opacity var(--motion-change) var(--motion-ease);
  display: block;
  width: 100%;
  height: calc(100vh - var(--vp-nav-height));
  height: calc(100dvh - var(--vp-nav-height));
  border: 0;
}
</style>

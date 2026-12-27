---
title: 插件市场
layout: page
sidebar: false
outline: false
footer: false
---

<script setup>
import { useData } from 'vitepress'
const { isDark } = useData()
</script>

<iframe
  class="market-frame"
  title="AuraBot 插件市场"
  src="https://aureth-labs.github.io/dsh-aurabot-qq-market-dev/?embed=1&amp;v=f3fafd3"
  :style="{ colorScheme: isDark ? 'dark' : 'light' }"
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

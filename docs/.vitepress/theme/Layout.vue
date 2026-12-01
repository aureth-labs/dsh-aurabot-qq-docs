<script setup lang="ts">
import { watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import SiteFooter from './components/SiteFooter.vue'

const route = useRoute()
const { frontmatter } = useData()
watch(() => route.path, (_path, _previous, onCleanup) => {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const content = document.querySelector('.VPDoc .content-container, .VPHome .VPHero')
  const animation = content?.animate(
    [{ opacity: 0.65, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 180, easing: 'ease-out' },
  )
  onCleanup(() => animation?.cancel())
}, { flush: 'post' })
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-bottom><SiteFooter v-if="frontmatter.layout === 'home'" /></template>
  </DefaultTheme.Layout>
</template>

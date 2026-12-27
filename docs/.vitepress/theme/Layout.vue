<script setup lang="ts">
import { computed, nextTick, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import WebUiGraphic from './components/WebUiGraphic.vue'
import ThemePicker from './components/ThemePicker.vue'
import DefaultTheme from 'vitepress/theme'

const route = useRoute()
const { page, theme } = useData()
const section = computed(() => theme.value.nav?.find((item: { link?: string }) =>
  item.link?.split('/')[1] === page.value.relativePath.split('/')[0]))

function closeDirectory() {
  document.querySelector<HTMLElement>('.VPBackdrop')?.click()
  document.querySelector<HTMLButtonElement>('.VPLocalNav .menu')?.focus({ preventScroll: true })
}

watch(() => route.path, async (_path, _previous, onCleanup) => {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let cancelled = false
  const animations: Animation[] = []
  onCleanup(() => { cancelled = true; animations.forEach(animation => animation.cancel()) })
  await nextTick()
  if (cancelled) return
  const easing = 'cubic-bezier(.22,1,.36,1)'
  const content = document.querySelector('.VPDoc .content-container')
  if (content) animations.push(content.animate([
    { opacity: .92, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' },
  ], { duration: 200, easing }))
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-top><WebUiGraphic background /></template>
    <template #nav-bar-title-before><WebUiGraphic favicon /></template>
    <template #nav-bar-content-after><ThemePicker /></template>
    <template #doc-before>
      <a v-if="section" class="doc-section-link" :href="withBase(section.link)">{{ section.text }}</a>
    </template>
    <template #sidebar-nav-before><button class="close-directory" type="button" @click="closeDirectory">关闭目录 <span aria-hidden="true">×</span></button></template>
  </DefaultTheme.Layout>
</template>

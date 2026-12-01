<script setup lang="ts">
import { computed, nextTick, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import SiteFooter from './components/SiteFooter.vue'

const route = useRoute()
const { frontmatter, page, theme } = useData()
const section = computed(() => theme.value.nav?.find((item: { link?: string }) =>
  item.link?.split('/')[1] === page.value.relativePath.split('/')[0]))
const indicatorSelector = '.VPSidebarItem.is-active > .item > .indicator'

function closeDirectory() {
  document.querySelector<HTMLElement>('.VPBackdrop')?.click()
  document.querySelector<HTMLButtonElement>('.VPLocalNav .menu')?.focus({ preventScroll: true })
}

watch(() => route.path, async (path, previous, onCleanup) => {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const oldTop = document.querySelector(indicatorSelector)?.getBoundingClientRect().top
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
  const indicator = document.querySelector(indicatorSelector)
  if (oldTop != null && indicator && path.split('/').slice(0,-1).join('/') === previous.split('/').slice(0,-1).join('/')) {
    const delta = oldTop - indicator.getBoundingClientRect().top
    animations.push(indicator.animate([{ transform: 'translateY(' + delta + 'px)' }, { transform: 'none' }], { duration: 260, easing }))
  }
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <a v-if="section" class="doc-section-link" :href="withBase(section.link)">{{ section.text }}</a>
    </template>
    <template #sidebar-nav-before><button class="close-directory" type="button" @click="closeDirectory">关闭目录 <span aria-hidden="true">×</span></button></template>
    <template #layout-bottom><SiteFooter v-if="frontmatter.layout === 'home'" /></template>
  </DefaultTheme.Layout>
</template>

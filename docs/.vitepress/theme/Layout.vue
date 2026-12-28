<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import WebUiGraphic from './components/WebUiGraphic.vue'
import ThemePicker from './components/ThemePicker.vue'
import DefaultTheme from 'vitepress/theme'
import { observeSearch } from './expand'
import { followCards, reveal, stopPalette } from './motion'
import { spotlight } from './webui/react-bits/SpotlightCard'

const route = useRoute()
const { page, theme } = useData()
const section = computed(() => theme.value.nav?.find((item: { link?: string }) =>
  item.link?.split('/')[1] === page.value.relativePath.split('/')[0]))

function closeDirectory() {
  document.querySelector<HTMLElement>('.VPBackdrop')?.click()
  document.querySelector<HTMLButtonElement>('.VPLocalNav .menu')?.focus({ preventScroll: true })
}

let dispose: (() => void) | undefined
let stopSearch: (() => void) | undefined
let list: HTMLElement | null = null
let row: HTMLElement | null = null
function hover(event: PointerEvent) {
  const next = event.pointerType === 'mouse'
    ? (event.target as Element).closest<HTMLElement>('.VPSidebarItem > .item') : null
  if (row === next) return
  row = next
  if (!row) return list?.removeAttribute('data-hover')
  list = row.closest('#VPSidebarNav')
  if (!list) return
  const box = row.getBoundingClientRect()
  const parent = list.getBoundingClientRect()
  list.style.setProperty('--row-y', box.top - parent.top + 'px')
  list.style.setProperty('--row-x', box.left - parent.left + 'px')
  list.style.setProperty('--row-w', box.width + 'px')
  list.style.setProperty('--row-h', box.height + 'px')
  list.dataset.hover = ''
}
function clear() {
  list?.removeAttribute('data-hover')
  list = row = null
}
onMounted(() => {
  stopSearch = observeSearch()
  dispose = followCards('.projects li a,.figure-trigger,.ab-diagram__frame,.custom-block,.pager-link,.window-mini', spotlight)
  document.addEventListener('pointerover', hover, { passive: true })
  document.addEventListener('pointerleave', clear)
  window.addEventListener('resize', clear)
  window.addEventListener('blur', clear)
})
onBeforeUnmount(() => {
  stopSearch?.()
  dispose?.()
  document.removeEventListener('pointerover', hover)
  document.removeEventListener('pointerleave', clear)
  window.removeEventListener('resize', clear)
  window.removeEventListener('blur', clear)
})

watch(() => route.path, async (_path, _previous, onCleanup) => {
  if (typeof window === 'undefined') return
  stopPalette()
  clear()
  let cancel: (() => void) | undefined
  let stale = false
  onCleanup(() => { stale = true; cancel?.() })
  await nextTick()
  if (stale) return
  cancel = reveal(document.querySelector('.VPContent'),
    '.projects h1,.projects li a,.projects nav,.docs-home > :not(figure),.vp-doc > div > :not(figure,.ab-diagram),.figure-viewport,.doc-section-link,.VPDocFooter')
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

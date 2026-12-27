<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watchEffect } from 'vue'
import { useData } from 'vitepress'
import { createElement, render } from 'preact/compat'
import { BrandMark } from '../webui/core/ui/BrandMark'
import { CanvasArtwork } from '../webui/core/ui/CanvasArtwork'
import { accent } from '../appearance'

const props = defineProps<{ background?: boolean; favicon?: boolean }>()
const { isDark } = useData()
const host = ref<HTMLElement>()
onMounted(() => {
  const icon = props.favicon ? document.querySelector<HTMLLinkElement>('link[rel="icon"]') : null
  watchEffect(() => {
    if (!host.value) return
    const dark = isDark.value
    render(props.background
      ? createElement(CanvasArtwork, { accent: accent.value, dark })
      : createElement(BrandMark, { brand: { icon: accent.value, dark } }), host.value)
    const svg = icon && host.value.querySelector('.ab-brand-mark > svg:last-child')
    if (svg) icon.href = 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(svg))
  })
})
onBeforeUnmount(() => render(null, host.value!))
</script>

<template>
  <span ref="host" aria-hidden="true" :class="background ? 'window-light' : 'docs-glyph'" />
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { withBase } from 'vitepress'
import { getCallouts } from '../callouts'

const props = defineProps<{ src: string; alt: string }>()
const image = ref<HTMLImageElement>()
const loaded = ref('')
onMounted(() => { if (image.value?.complete) loaded.value = props.src })
const layout = computed(() => {
  const shot = getCallouts(props.src)
  if (!shot) return
  const [width, height, ...boxes] = shot
  const radius = Math.min(21, width / 58)
  const steps = boxes.map(([x, y, right, bottom, side]) => ({
    x, y, w: right - x, h: bottom - y,
    cx: Math.max(radius + 1, Math.min(width - radius - 1, side === 'left' || side === 'bl' ? x : right)),
    cy: Math.min(height - radius - 1, Math.max(radius + 1, side === 'bl' ? bottom : y)),
  }))
  return { width, height, radius, steps }
})
</script>

<template>
  <span class="guide-image" :class="{ pending: loaded !== src }">
    <img ref="image" @load="loaded = src" @error="loaded = src" :src="withBase(src)" :alt="alt" :width="layout?.width" :height="layout?.height" loading="lazy" decoding="async" />
    <svg v-if="layout" aria-hidden="true" :viewBox="`0 0 ${layout.width} ${layout.height}`" fill="#ef241a">
      <g v-for="(step, index) in layout.steps" :key="index">
        <rect :x="step.x" :y="step.y" :width="step.w" :height="step.h" :rx="layout.radius / 2"
          fill="none" stroke="#ef241a" :stroke-width="layout.radius / 4.3" />
        <circle :cx="step.cx" :cy="step.cy" :r="layout.radius" />
        <text :x="step.cx" :y="step.cy" dy=".35em" text-anchor="middle" fill="white"
          font-family="Arial, sans-serif" font-weight="bold" :font-size="layout.radius * 1.36">{{ index + 1 }}</text>
      </g>
    </svg>
  </span>
</template>

<style scoped>
.guide-image { display: block; position: relative; }
svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
img { transition: opacity var(--motion-change) var(--motion-ease); }
.pending { background: var(--sunk); }
.pending img { opacity: .5; }
</style>

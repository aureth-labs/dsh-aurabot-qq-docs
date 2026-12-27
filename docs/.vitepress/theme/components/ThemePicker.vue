<script setup lang="ts">
import { useData } from 'vitepress'
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { paint } from '../paint'
import { accent, mode } from '../appearance'
import { presets } from '../webui/presets'
import { trackPointerLight } from '../webui/core/ui/pointer-light'
import { spotlight } from '../webui/react-bits/SpotlightCard'

const { isDark } = useData()
const colors = presets.map(p => p.accent)
const modes = { light: '浅色', dark: '深色', system: '跟随系统' }
const picker = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const light = ref<HTMLElement>()
const open = ref(false)
let system: MediaQueryList
let dispose: (() => void) | undefined
let transition: ViewTransition | undefined

function refresh(choice?: string) {
  isDark.value = paint(colors, choice)
  accent.value = document.documentElement.dataset.accent!
  mode.value = document.documentElement.dataset.mode!
}

function choose(color: string, preference: string) {
  if (color === accent.value && preference === mode.value) return
  const change = () => refresh(color + '/' + preference)
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  transition?.skipTransition()
  const root = document.documentElement
  root.dataset.abPalette = ''
  root.style.viewTransitionName = 'ab-palette'
  const current = transition = document.startViewTransition(async () => {
    root.style.removeProperty('view-transition-name')
    change()
    await nextTick()
  })
  const finish = () => {
    if (transition !== current) return
    root.style.removeProperty('view-transition-name')
    delete root.dataset.abPalette
    transition = undefined
  }
  current.ready.catch(() => {})
  current.finished.then(finish, finish)
}

function outside(event: Event) {
  if (!picker.value?.contains(event.target as Node)) open.value = false
}
function close() {
  if (!open.value) return
  open.value = false
  trigger.value?.focus()
}
function sync() { refresh() }
function updateSystem() {
  if (mode.value === 'system') refresh(accent.value + '/system')
}
function updateStorage(event: StorageEvent) {
  if (!event.key || event.key === 'aurabot.docs.theme') sync()
}

onMounted(() => {
  sync()
  system = matchMedia('(prefers-color-scheme: dark)')
  system.addEventListener('change', updateSystem)
  window.addEventListener('storage', updateStorage)
  document.addEventListener('pointerdown', outside, true)
  document.addEventListener('focusin', outside)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && light.value) dispose = trackPointerLight(light.value)
})
onBeforeUnmount(() => {
  transition?.skipTransition()
  dispose?.()
  system.removeEventListener('change', updateSystem)
  window.removeEventListener('storage', updateStorage)
  document.removeEventListener('pointerdown', outside, true)
  document.removeEventListener('focusin', outside)
})
</script>

<template>
  <div ref="picker" class="docs-picker" @keydown.esc="close">
    <button ref="trigger" class="docs-theme" type="button" aria-label="主题配色" aria-controls="docs-palette"
      :aria-expanded="open" @click="open = !open">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 0 20c2 0 3-1.6 1.9-3.4S13.8 15 16 15h2c3 0 4-2.1 4-4.5C22 6 17.6 2 12 2Z"/>
        <circle v-for="([x,y], i) in [[6,12],[8,7.5],[13,6.5],[17.5,9.5]]" :key="i" :cx="x" :cy="y" r=".7"/>
      </svg>
      <span>{{ presets.find(p => p.accent === accent)?.name }}</span>
    </button>
    <section v-if="open" id="docs-palette" class="surface" aria-label="主题配色">
      <div class="palette-heading"><strong>主题配色</strong>
        <div class="docs-modes">
          <button v-for="(label, key) in modes" :key="key" :aria-pressed="mode === key"
            @click="choose(accent, key)">{{ label }}</button>
        </div>
      </div>
      <div class="window-samples">
        <div class="palette-tile" v-for="p in presets" :key="p.accent">
          <button :aria-pressed="p.accent === accent" @click="choose(p.accent, mode)">
            <span class="window-mini" :data-preview="p.accent" :data-mode="isDark ? 'dark' : 'light'" aria-hidden="true">
              <span class="mini-nav"><i/><i/><i/><i/></span>
              <svg v-if="p.accent === accent" viewBox="0 0 24 24"><path d="m6 12 4 4 8-8" stroke="currentColor" stroke-linecap="round" fill="none"/></svg>
            </span>{{ p.name }}
          </button>
        </div>
      </div>
    </section>
  </div>
  <Teleport to="body">
    <span class="ab-pointer-layer" aria-hidden="true"><span ref="light" :style="{ '--ab-spotlight': spotlight }" /></span>
  </Teleport>
</template>

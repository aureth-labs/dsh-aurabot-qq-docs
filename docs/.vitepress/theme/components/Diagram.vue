<script setup lang="ts">
import { expand, retract } from '../expand'
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

defineProps<{ caption?: string }>()

const zoomed = ref(false)

const frame = ref<HTMLElement>()
let motion: Animation | undefined
async function toggle() {
  const node = frame.value!
  if (zoomed.value) {
    retract(motion, () => {
      zoomed.value = false
      node.parentElement!.style.removeProperty('min-height')
      document.body.classList.remove('ab-diagram-lock')
      motion = undefined
    })
    return
  }
  const origin = node.getBoundingClientRect()
  node.parentElement!.style.minHeight = node.parentElement!.offsetHeight + 'px'
  zoomed.value = true
  document.body.classList.add('ab-diagram-lock')
  await nextTick()
  if (node.isConnected && zoomed.value) motion = expand(node, origin)
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && zoomed.value) toggle()
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  motion?.cancel()
  window.removeEventListener('keydown', onKey)
  document.body.classList.remove('ab-diagram-lock')
})
</script>

<template>
  <figure class="ab-diagram" :class="{ 'is-zoomed': zoomed }">
    <div ref="frame" class="ab-diagram__frame" @click="toggle">
      <div class="ab-diagram__canvas">
        <slot />
      </div>
      <button class="ab-diagram__btn" type="button" @click.stop="toggle">
        {{ zoomed ? '缩小' : '放大' }}
      </button>
    </div>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>

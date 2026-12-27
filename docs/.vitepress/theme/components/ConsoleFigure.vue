<script setup lang="ts">
import { computed, ref } from 'vue'
import GuideImage from './GuideImage.vue'
import { getCallouts } from '../callouts'

const props = defineProps<{ src: string; alt: string }>()
const shot = computed(() => getCallouts(props.src))
const dialog = ref<HTMLDialogElement>()
const stage = ref<HTMLElement>()
const scale = ref(1)
const x = ref(0)
const y = ref(0)
type Point = { x: number; y: number }
const fingers = new Map<number, Point>()

function reset() {
  fingers.clear()
  scale.value = 1
  x.value = y.value = 0
}

function center() {
  const [a, b = a] = fingers.values()
  const box = stage.value!.getBoundingClientRect()
  return {
    x: (a.x + b.x - box.width) / 2 - box.left,
    y: (a.y + b.y - box.height) / 2 - box.top,
    distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
  }
}

function zoom(next: number, from: Point = { x: 0, y: 0 }, to = from) {
  const area = stage.value!
  const image = area.querySelector('img')!
  const limit = (value: number, extent: number) => Math.min(Math.max(0, extent), Math.max(Math.min(0, -extent), value))
  next = Math.max(1, Math.min(8, next))
  const ratio = next / scale.value
  x.value = limit(to.x + (x.value - from.x) * ratio, (image.offsetWidth * next - area.clientWidth) / 2)
  y.value = limit(to.y + (y.value - from.y) * ratio, (image.offsetHeight * next - area.clientHeight) / 2)
  scale.value = next
}

function start(event: PointerEvent) {
  if (event.button !== 0 || fingers.size >= 2) return
  stage.value!.setPointerCapture(event.pointerId)
  fingers.set(event.pointerId, { x: event.clientX, y: event.clientY })
}
function move(event: PointerEvent) {
  if (!fingers.has(event.pointerId)) return
  const before = center()
  fingers.set(event.pointerId, { x: event.clientX, y: event.clientY })
  const after = center()
  zoom(scale.value * after.distance / before.distance, before, after)
}
function toggle(event: MouseEvent) {
  const box = stage.value!.getBoundingClientRect()
  zoom(scale.value > 1 ? 1 : 3, {
    x: event.clientX - box.left - box.width / 2,
    y: event.clientY - box.top - box.height / 2,
  })
}
</script>

<template>
  <figure class="console-figure">
    <button class="figure-trigger" type="button" :aria-label="'查看完整截图：' + alt" @click="dialog?.showModal()">
      <span class="figure-viewport"><GuideImage :src="src" :alt="alt" /></span>
    </button>
    <figcaption>{{ alt }}</figcaption>
    <dialog ref="dialog" class="figure-dialog" :aria-label="alt" @close="reset" @click.self="dialog?.close()">
      <div class="figure-viewer">
        <div class="figure-tools">
          <button type="button" aria-label="缩小" :disabled="scale <= 1" @click="zoom(scale / 1.5)">−</button>
          <button type="button" aria-label="恢复完整截图" @click="reset">{{ Math.round(scale * 100) }}%</button>
          <button type="button" aria-label="放大" :disabled="scale >= 8" @click="zoom(scale * 1.5)">＋</button>
          <button type="button" autofocus @click="dialog?.close()">关闭</button>
        </div>
        <div ref="stage" class="figure-stage" :class="{ enlarged: scale > 1 }"
          @pointerdown="start" @pointermove="move" @lostpointercapture="fingers.delete($event.pointerId)"
          @pointerup="fingers.delete($event.pointerId)" @pointercancel="fingers.delete($event.pointerId)"
          @dragstart.prevent @dblclick="toggle">
          <GuideImage :src="src" :alt="alt" :style="{
            width: shot ? `min(100%, ${shot[0]}px, ${shot[0] / shot[1] * 100}cqh)` : '100%',
            transform: `translate(${x}px, ${y}px) scale(${scale})`,
          }" />
        </div>
      </div>
    </dialog>
  </figure>
</template>

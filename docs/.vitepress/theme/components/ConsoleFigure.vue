<script setup lang="ts">
import { computed, ref } from 'vue'
import GuideImage from './GuideImage.vue'
import { getCallouts } from '../callouts'

const props = defineProps<{ src: string; alt: string }>()
const shot = computed(() => getCallouts(props.src))
const dialog = ref<HTMLDialogElement>()
</script>

<template>
  <figure class="console-figure">
    <button class="figure-trigger" type="button" :aria-label="'查看完整截图：' + alt" @click="dialog?.showModal()">
      <span class="figure-viewport"><GuideImage :src="src" :alt="alt" /></span>
    </button>
    <figcaption>{{ alt }}</figcaption>
    <dialog ref="dialog" class="figure-dialog" :aria-label="alt" @click.self="dialog?.close()">
      <div class="figure-viewer" :style="shot && { width: `min(${shot[0]}px, ${shot[0] / shot[1] * 84}dvh)` }">
        <button type="button" autofocus @click="dialog?.close()">关闭</button>
        <GuideImage :src="src" :alt="alt" />
      </div>
    </dialog>
  </figure>
</template>

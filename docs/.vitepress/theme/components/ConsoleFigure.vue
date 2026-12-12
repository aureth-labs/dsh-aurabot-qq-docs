<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'

defineProps<{ src: string; alt: string }>()
const dialog = ref<HTMLDialogElement>()
</script>

<template>
  <figure class="console-figure">
    <button class="figure-trigger" type="button" :aria-label="'查看原图：' + alt" @click="dialog?.showModal()">
      <span class="figure-viewport">
        <img :src="withBase(src)" :alt="alt" loading="lazy" decoding="async" />
      </span>
    </button>
    <figcaption>
      <span>{{ alt }}</span>
      <button type="button" class="figure-open" @click="dialog?.showModal()">查看原图</button>
    </figcaption>
    <dialog ref="dialog" class="figure-dialog" :aria-label="alt" @click="event => { if (event.target === dialog) dialog.close() }">
      <div class="figure-viewer">
        <header><span>{{ alt }}</span><button type="button" autofocus @click="dialog?.close()">关闭</button></header>
        <div class="figure-original" tabindex="0"><img :src="withBase(src)" :alt="alt" loading="lazy" /></div>
      </div>
    </dialog>
  </figure>
</template>

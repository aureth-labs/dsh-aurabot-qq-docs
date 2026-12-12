<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'

defineProps<{ src: string; alt: string; preview?: boolean }>()
const dialog = ref<HTMLDialogElement>()
</script>

<template>
  <figure class="console-figure" :class="{ 'console-preview': preview }">
    <button class="figure-trigger" type="button" :aria-label="'查看原图：' + alt" @click="dialog?.showModal()">
      <span v-if="preview" class="window-bar"><i aria-hidden="true"></i>工作台 <span aria-hidden="true">/</span> 概览</span>
      <span class="figure-viewport">
        <img :src="withBase(src)" :alt="alt" :loading="preview ? 'eager' : 'lazy'" decoding="async" />
      </span>
      <span v-if="preview" class="figure-expand" aria-hidden="true">⛶</span>
    </button>
    <figcaption v-if="!preview">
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

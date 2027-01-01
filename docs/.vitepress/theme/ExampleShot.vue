<script setup>
import { ref } from 'vue'
import { withBase, useData } from 'vitepress'
defineProps({ name:String, alt:String })
const { lang }=useData()
const modal=ref()
</script>
<template>
  <figure class="example">
    <button type="button" aria-haspopup="dialog" @click="modal.showModal()">
      <img :src="withBase('/images/'+name+'.webp')" :alt="alt" loading="lazy">
      <span>{{ lang==='en'?'Example data · Enlarge image':'Eksempeldata · Forstørr bildet' }} ⤢</span>
    </button>
    <dialog ref="modal" :aria-label="alt" @click.self="modal.close()">
      <button type="button" autofocus @click="modal.close()">{{ lang==='en'?'Close':'Lukk' }} ×</button>
      <img :src="withBase('/images/'+name+'.webp')" :alt="alt">
    </dialog>
  </figure>
</template>

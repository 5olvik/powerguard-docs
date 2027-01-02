<script setup>
import { ref, computed } from 'vue'
import { withBase, useData } from 'vitepress'
import { shots } from './shots.js'
const props=defineProps({ name:String, alt:String, shot:String, compact:Boolean })
const { lang }=useData()
const modal=ref()
const open=ref(false)
const zoom=ref(false)
const en=computed(()=>lang.value==='en')
const spec=computed(()=>shots[props.shot])
const description=computed(()=>props.alt || spec.value[en.value?3:2])
const image=computed(()=>withBase('/images/'+(props.name || 'daily-'+props.shot+(en.value?'-en':'-no'))))
const fullImage=computed(()=>props.name?.includes('.') ? image.value : image.value+'.webp')
const height=computed(()=>props.shot==='charging' && en.value ? 856 : spec.value?.[1])
function enlarge(){
  open.value=true
  modal.value.showModal()
}
</script>
<template>
  <figure class="example">
    <button type="button" aria-haspopup="dialog" @click="enlarge">
      <img :src="shot ? image+'-small.webp' : fullImage" :alt="description" loading="lazy"
        :srcset="shot && !compact ? image+'-small.webp 420w, '+image+'.webp '+spec[0]+'w' : undefined"
        :sizes="shot && !compact ? '(max-width: 464px) calc(100vw - 50px), 414px' : undefined"
        :width="spec?.[0]" :height="height">
      <span>{{ en?'Example data · Enlarge image':'Eksempeldata · Forstørr bildet' }} ⤢</span>
    </button>
    <dialog ref="modal" :aria-label="description" @click.self="modal.close()" @close="open=false;zoom=false">
      <div class="tools">
        <button type="button" :aria-pressed="zoom" @click="zoom=!zoom">{{ zoom ? (en?'Fit to screen':'Tilpass skjermen') : (en?'Actual size':'Full størrelse') }}</button>
        <button type="button" autofocus @click="modal.close()">{{ en?'Close':'Lukk' }} ×</button>
      </div>
      <div class="image-scroll" tabindex="0" :class="{zoom}">
        <img v-if="open" :src="fullImage" :alt="description">
      </div>
    </dialog>
  </figure>
</template>

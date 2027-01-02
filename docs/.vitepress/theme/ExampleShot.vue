<script setup>
import { ref, computed } from 'vue'
import { withBase, useData } from 'vitepress'
import { shots } from './shots.js'
const props=defineProps({ name:String, alt:String, shot:String, compact:Boolean, marks:String, size:String })
const { lang }=useData()
const modal=ref()
const open=ref(false)
const zoom=ref(false)
const en=computed(()=>lang.value==='en')
const spec=computed(()=>shots[props.shot])
const description=computed(()=>props.alt || spec.value[en.value?3:2])
const image=computed(()=>withBase('/images/'+(props.name || 'daily-'+props.shot+(en.value?'-en':'-no'))))
const fullImage=computed(()=>props.name?.includes('.') ? image.value : image.value+'.webp')
const dimensions=computed(()=>props.size ? props.size.split('x').map(Number) : spec.value)
const markers=computed(()=>props.marks?.split(',') || [])
function enlarge(){
  open.value=true
  modal.value.showModal()
}
</script>
<template>
  <figure class="example">
    <button type="button" aria-haspopup="dialog" @click="enlarge">
      <span class="shot-frame" :class="{marked:marks}">
        <img :src="shot ? image+'-small.webp' : fullImage" :alt="description" loading="lazy"
        :srcset="shot && !compact ? image+'-small.webp 420w, '+image+'.webp '+spec[0]+'w' : undefined"
        :sizes="shot && !compact ? '(max-width: 464px) calc(100vw - 50px), 414px' : undefined"
        :width="dimensions?.[0]" :height="dimensions?.[1]">
        <i v-for="(pos,i) in markers" :key="i" :style="{top:pos+'%'}" aria-hidden="true">{{i+1}}</i>
      </span>
      <span>{{ en?'Example data · Enlarge image':'Eksempeldata · Forstørr bildet' }} ⤢</span>
    </button>
    <dialog ref="modal" :aria-label="description" @click.self="modal.close()" @close="open=false;zoom=false">
      <div class="tools">
        <button type="button" :aria-pressed="zoom" @click="zoom=!zoom">{{ zoom ? (en?'Fit to screen':'Tilpass skjermen') : (en?'Actual size':'Full størrelse') }}</button>
        <button type="button" autofocus @click="modal.close()">{{ en?'Close':'Lukk' }} ×</button>
      </div>
      <div class="image-scroll" tabindex="0" :class="{zoom}">
        <div v-if="open" class="shot-frame" :class="{marked:marks}">
          <img :src="fullImage" :alt="description">
          <i v-for="(pos,i) in markers" :key="i" :style="{top:pos+'%'}" aria-hidden="true">{{i+1}}</i>
        </div>
      </div>
    </dialog>
  </figure>
</template>

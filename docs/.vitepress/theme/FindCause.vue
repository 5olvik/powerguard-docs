<script setup>
import { ref, computed, nextTick, onMounted } from 'vue'
import { useData, withBase } from 'vitepress'
import { questions, answers } from './troubleshooting.js'

import SymbolIcon from './Symbol.vue'
const icons = { charging:'car', heat:'heat', water:'water', prices:'power', battery:'charge', usage:'grid', setup:'pg' }
const { lang } = useData()
const locale = computed(() => lang.value === 'en' ? 'en' : 'no')
const t = (no,en) => locale.value === 'en' ? en : no
const guide = slug => {
  const [chapter, section] = slug.split('#')
  return withBase(t('/guide/','/en/guide/') + chapter + '.html' + (section ? '#' + section : ''))
}
const ready = ref(false)
onMounted(() => { ready.value = true })
const trail = ref([])
const heading = ref(null)
const step = computed(() => trail.value.at(-1) || 'root')
const result = computed(() => answers[step.value])
const view = computed(() => (result.value || questions[step.value])[locale.value])
async function move(next) {
  trail.value = next
  await nextTick()
  heading.value.focus({ preventScroll:true })
  heading.value.scrollIntoView({block:'start'})
}
</script>

<template>
  <section class="pg-wizard" aria-labelledby="wizard-title">
    <div class="pg-mark">{{ result ? t('Sjekk dette','What to check') : t('Spørsmål','Question') + ' ' + (trail.length+1) + ' / 2' }}</div>
    <h3 ref="heading" id="wizard-title" tabindex="-1">{{ view.title }}</h3>
    <template v-if="result">
      <p>{{ view.text }}</p>
      <p class="pg-route">{{ view.route }}</p>
      <a :href="guide(t(result.guide, result.englishGuide || result.guide))">{{ step==='flowSetup' ? t('Se Flow-kort','Browse Flow cards') : t('Vis fremgangsmåten','See instructions') }} →</a>
      <a v-if="step==='flowSetup'" :href="guide('widgets')">{{ t('Se widgeter','Browse widgets') }} →</a>
    </template>
    <div v-else class="choices">
      <button :disabled="!ready" v-for="[label,id] in view.options" :key="id" type="button" @click="move([...trail,id])">
        <SymbolIcon v-if="!trail.length" :name="icons[id]"/>{{ label }}<span aria-hidden="true">›</span>
      </button>
      <a v-if="!trail.length" :href="guide('messages')"><SymbolIcon name="report"/>{{ t('Jeg har fått et varsel','I received an alert') }}<span aria-hidden="true">›</span></a>
      <a v-if="!trail.length" :href="guide('support')"><SymbolIcon name="chat"/>{{ t('Kontakt support','Contact support') }}<span aria-hidden="true">›</span></a>
    </div>
    <div v-if="trail.length" class="moves">
      <button type="button" @click="move(trail.slice(0,-1))">← {{ t('Tilbake','Back') }}</button>
      <button v-if="result" type="button" @click="move([])">{{ t('Start på nytt','Start over') }}</button>
    </div>
  </section>
</template>

<style scoped>
.pg-wizard {background:var(--pg-background);border:1px solid var(--pg-line);padding:clamp(15px,4vw,24px);border-radius:18px;margin:20px 0}
.pg-wizard h3 {margin:6px 0 16px;line-height:1.35;scroll-margin-top:125px}
.pg-wizard h3:focus{outline:none}
.choices {display:grid;gap:9px}
.choices button,.pg-wizard .choices a {font-size:16px;color:inherit;text-decoration:none;text-align:left;display:flex;align-items:center;gap:10px;line-height:1.4;font-weight:580;background:var(--vp-c-bg);border-radius:11px;border:1px solid var(--pg-line);padding:10px 12px}
.choices button:disabled {opacity:.6;cursor:wait}
.choices button:hover {border-color:var(--vp-c-brand-1)}
.choices svg {flex:none;width:20px;color:var(--vp-c-brand-1)}
.pg-wizard .choices a:hover {border-color:var(--vp-c-brand-1)}
.choices span {margin-left:auto;color:var(--vp-c-brand-1);font-size:24px;line-height:1}
.moves {display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:14px}
.moves button,.pg-wizard a {display:block;font-weight:600;color:var(--vp-c-brand-1);font-size:15px;padding:10px 0;line-height:1.6}
.pg-route {font-weight:620;padding:12px 16px;background:var(--pg-wash);border-radius:10px}
@media (min-width:740px){.choices:has(svg) {grid-template-columns:1fr 1fr}}
</style>

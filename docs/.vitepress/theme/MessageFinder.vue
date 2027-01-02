<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useData, useRouter } from 'vitepress'
const router = useRouter()
const { lang } = useData()
const t = (no, en) => lang.value === 'en' ? en : no
const search = ref(null)
const query = ref('')
const count = ref(null)
const normalize = text => text.toLowerCase().replaceAll('ø','o').replaceAll('æ','ae')
  .normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
let sections = []
let items = []
function filter() {
  const terms = normalize(query.value).split(' ').filter(Boolean)
  const found = items.filter(item => terms.every(word => item.title.includes(word)))
  for (const item of items) item.el.hidden = !found.includes(item)
  for (const node of sections) node.hidden = !found.some(item => item.group === node)
  count.value = found.length
}
function reveal() {
  const target = document.getElementById(location.hash.slice(1))
  if (!target || !(sections.includes(target) || items.some(item => item.el === target))) return
  query.value = ''
  filter()
  if (target.tagName === 'DETAILS') target.open = true
  requestAnimationFrame(() => target.scrollIntoView({ block:'start' }))
}
onMounted(() => {
  // Read the rendered entries so that the static list works even without JavaScript.
  const page = search.value.closest('.vp-doc')
  for (const el of page.querySelectorAll('h2[id], details.pg-message')) {
    if (el.tagName === 'H2') sections.push(el)
    else items.push({el, group:sections.at(-1), title:normalize(el.querySelector('summary').textContent)})
  }
  filter()
  reveal()
  // Pressing Enter in VitePress search uses router.go(), which skips hashchange.
  router.onAfterRouteChange = reveal
  window.addEventListener('hashchange', reveal)
})
watch(query, filter)
onUnmounted(() => {
  if (router.onAfterRouteChange === reveal) router.onAfterRouteChange = undefined
  window.removeEventListener('hashchange', reveal)
})
</script>

<template>
  <div ref="search" v-show="count!==null" role="search" class="message-search">
    <label for="find-message">{{ t('Hva står i varselet?', 'What does the alert say?') }}</label>
    <input id="find-message" type="search" maxlength="150" v-model="query"
      :placeholder="t('F.eks. strømgrensen', 'e.g. charger limit')">
    <div v-if="query" role="status">
      {{ count ? count + t(' treff', ' found') : t('Ingen treff. Prøv færre ord eller åpne feilsøkingen.', 'No match. Try fewer words or open troubleshooting.') }}
      <button type="button" @click="query='';search.querySelector('input').focus()">{{ t('Vis alle', 'Show all') }}</button>
    </div>
  </div>
</template>

<style scoped>
.message-search { padding:14px 16px; border-radius:14px; background:var(--pg-background); border:1px solid var(--pg-line) }
label, button { font-weight:650 }
input { display:block; width:100%; background:var(--vp-c-bg); color:inherit; border:1px solid var(--vp-c-border); margin-top:6px; padding:10px; border-radius:9px; font:inherit }
[role=status] { margin-top:10px }
button { color:var(--vp-c-brand-1); margin-inline-start:12px; min-height:40px }
</style>
<style>
.vp-doc .pg-message { border-bottom:1px solid var(--pg-line); scroll-margin-top:calc(var(--vp-nav-height) + 64px) }
.vp-doc .pg-message summary { padding:14px 8px; font-weight:610; cursor:pointer; line-height:1.45 }
.vp-doc .pg-message summary::marker { color:var(--vp-c-brand-1) }
.vp-doc .pg-message[open] { background:var(--pg-background); border-radius:10px; padding-inline:8px }
.vp-doc .pg-message[open] summary { color:var(--vp-c-brand-1) }
.vp-doc .pg-message p { margin:0; padding:0 8px 16px }
.vp-doc .pg-message a { display:block; margin-top:8px; width:fit-content }
</style>

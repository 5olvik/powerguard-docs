<script setup>
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const t = (no,en) => lang.value === 'en' ? en : no
const box = ref(null)
const input = ref(null)
const query = ref('')
const group = ref('')
const groups = ref([])
const entries = ref([])
const fold = s => s.toLowerCase().replaceAll('ø','o').replaceAll('æ','ae')
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const label = node => node.textContent.replace(/^\s*#\s*/, '').trim()

// Read the rendered chapter so search, direct links and static text share one list.
onMounted(() => {
  const chapter = box.value.closest('.vp-doc')
  if (!chapter) return
  const cards = chapter.querySelector('h3[id]')
  let category = ''
  for (const item of chapter.querySelectorAll('h2[id], h3[id]')) {
    if (cards && item.tagName === 'H2') {
      category = label(item)
      groups.value.push(category)
    } else {
      const title = label(item)
      const body = item.nextElementSibling?.textContent || ''
      entries.value.push({ title, category, id: item.id, tokens: fold(title + ' ' + body) })
    }
  }
})
const matches = computed(() => {
  const words = fold(query.value).split(/\s+/).filter(Boolean)
  return entries.value.filter(e => (!group.value || group.value === e.category) && words.every(w => e.tokens.includes(w)))
})
function reset() {
  group.value = query.value = ''
  input.value.focus()
}
</script>

<template>
  <div class="ref-search" ref="box" role="search" :aria-label="t('Søk på siden','Search this page')">
    <label>
      <span>{{ t('Finn i listen', 'Find in this list') }}</span>
      <input :disabled="!entries.length" ref="input" type="search" v-model.trim="query" maxlength="90" @keydown.esc="reset"
        :placeholder="groups.length ? t('F.eks. batteri eller varme','Try battery or heating') : t('F.eks. kWh','Try kWh')" />
    </label>
    <select v-if="groups.length" v-model="group" :aria-label="t('Velg korttype','Choose card type')">
      <option value="">{{ t('Alle korttyper','All card types') }}</option>
      <option v-for="name in groups" :key="name">{{ name }}</option>
    </select>
    <div v-if="query || group" class="ref-status">
      <span role="status">{{ matches.length }} {{ t('treff','found') }}</span>
      <button type="button" @click="reset">{{ t('Nullstill','Reset') }}</button>
    </div>
    <div class="ref-links" v-if="(query || group) && matches.length">
      <a v-for="m in matches" :key="m.id" :href="'#'+m.id">
        <small v-if="m.category">{{ m.category }}</small>{{ m.title }}
      </a>
    </div>
  </div>
</template>

<style scoped>
.ref-search {display:grid;gap:12px;margin:24px 0;padding:16px;background:var(--pg-background);border:1px solid var(--pg-line);border-radius:15px}
.ref-search label {font-weight:650;display:grid;gap:6px}
.ref-search input,.ref-search select {font:inherit;font-weight:400;color:inherit;width:100%;min-width:0;border:1px solid var(--vp-c-border);background:var(--vp-c-bg);border-radius:9px;padding:10px}
.ref-search select {appearance:auto}
.ref-search input:disabled {opacity:.6;cursor:wait}
.ref-status {display:flex;justify-content:space-between;align-items:center}
.ref-status button {color:var(--vp-c-brand-1);font-weight:650;min-height:40px}
.ref-links {max-height:40vh;overflow:auto;overscroll-behavior:contain;padding:6px}
.ref-links a {display:block;border-top:1px solid var(--pg-line);padding:10px 0;line-height:1.45;overflow-wrap:anywhere;text-decoration:none}
.ref-links a:hover {text-decoration:underline}
.ref-links small {display:block;color:var(--vp-c-text-2)}
</style>

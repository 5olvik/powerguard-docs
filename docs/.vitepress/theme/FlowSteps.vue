<script setup>
import { computed } from 'vue'
import Symbol from './Symbol.vue'

const props = defineProps({ flow: Object, language: Number })
const steps = computed(() => [
  { label: ['Når', 'When'], cards: [props.flow.when] },
  { label: ['Og', 'And'], cards: props.flow.and ? [props.flow.and] : [] },
  { label: ['Så', 'Then'], cards: props.flow.then }
])

function fields(text) {
  return text.split(/(\[\[.+?\]\])/g).map(part => {
    if (part.startsWith('[[#')) return { tag: part.slice(3, -2) }
    if (part.startsWith('[[')) return { selection: part.slice(2, -2) }
    return { text: part }
  })
}
</script>

<template>
  <dl class="steps">
    <div v-for="step in steps" :key="step.label[0]" :class="{ empty: !step.cards.length }">
      <dt>{{ step.label[language] }}…</dt>
      <dd v-if="!step.cards.length">{{ language ? 'No conditions' : 'Ingen vilkår' }}</dd>
      <dd v-for="(card, i) in step.cards" :key="i" class="step-card">
        <span class="icon" :class="card.icon"><Symbol :name="card.icon" /></span>
        <div>
          <span class="source">{{ card.source[language] }}</span>
          <template v-for="(part, j) in fields(card.text[language])" :key="j">
            <span v-if="part.tag" class="tag"><Symbol name="tag" />{{ part.tag }}</span>
            <strong v-else-if="part.selection">{{ part.selection }}</strong>
            <template v-else>{{ part.text }}</template>
          </template>
          <span v-if="card.delay" class="delay"><Symbol name="wait" />{{ card.delay[language] }}</span>
        </div>
      </dd>
    </div>
  </dl>
</template>

<style scoped>
.steps {display:grid;gap:1em;margin:0;line-height:1.4;overflow-wrap:anywhere}
dt {font-weight:700;letter-spacing:-.01em}
dd {margin:0}
.step-card {display:flex;align-items:center;gap:.7em;padding:.65em .75em;margin-top:.35em;border-radius:.7em;background:var(--vp-c-bg);box-shadow:0 1px 3px #1013230d}
.dark .step-card {background:#24252e}
.step-card strong {font-weight:700}
.source,.empty dd {color:var(--vp-c-text-2);font-size:.875em}
.source {display:block;margin-bottom:.14em}
.empty {display:flex;align-items:baseline;flex-wrap:wrap;gap:.35em .65em}
.icon {display:grid;place-items:center;flex:none;width:2.15em;height:2.15em;border-radius:50%;background:#224f7a;color:white}
.icon svg {width:1.34em;height:1.34em}
.car {background:#b42946}
.window {background:#13726f}
.switch {background:#6b50aa}
.light {background:#a9570b}
.tag,.delay {display:inline-flex;align-items:center;gap:.3em;border-radius:.4em;font-size:.875em;font-weight:600}
.tag {background:#dfecff;color:#164c93;padding:.02em .38em;vertical-align:.05em}
.dark .tag {background:#234471;color:#e4f2ff}
.delay {display:flex;margin-top:.25em;color:var(--vp-c-brand-1)}
.tag svg,.delay svg {width:1em;height:1em;flex:none}
</style>

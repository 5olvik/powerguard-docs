<script setup>
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { examples } from './flow-examples.js'
import FlowSteps from './FlowSteps.vue'
import Symbol from './Symbol.vue'

const props = defineProps({ name: { type: String, required: true } })
const { lang } = useData()
const language = computed(() => lang.value === 'en' ? 1 : 0)
const flow = computed(() => examples[props.name])
const title = computed(() => flow.value.title[language.value])
const dialog = ref()
const enlarged = ref(false)

function enlarge() {
  enlarged.value = true
  dialog.value.showModal()
}
</script>

<template>
  <div class="flow-guide" :data-flow-example="name">
    <figure class="preview" :aria-label="title">
      <figcaption>
        {{ language ? 'Example' : 'Eksempel' }}
        <button type="button" aria-haspopup="dialog" @click="enlarge"
          :aria-label="(language ? 'Enlarge ' : 'Forstørr ') + title">
          {{ language ? 'Enlarge' : 'Forstørr' }} <Symbol name="expand" />
        </button>
      </figcaption>
      <FlowSteps :flow="flow" :language="language" />
      <dialog ref="dialog" :aria-label="title" @close="enlarged = false" @click.self="dialog.close()">
        <div class="zoom">
          <div class="bar">
            <strong>{{ title }}</strong>
            <button type="button" autofocus @click="dialog.close()">
              {{ language ? 'Close' : 'Lukk' }} <Symbol name="close" />
            </button>
          </div>
          <FlowSteps v-if="enlarged" :flow="flow" :language="language" />
        </div>
      </dialog>
    </figure>
    <div v-if="$slots.default" class="instructions"><slot /></div>
  </div>
</template>

<style scoped>
.flow-guide {display:flex;flex-wrap:wrap;align-items:center;gap:16px 26px;margin:22px 0;min-width:0}
.preview,dialog {color:var(--vp-c-text-1);background:#f1f3f7;border:1px solid var(--vp-c-divider);border-radius:16px}
.dark .preview,.dark dialog {background:#13141a}
.preview {position:relative;flex:1.35 1 290px;padding:0 14px 14px;min-width:0;margin:0;font-size:1rem}
figcaption,.bar {display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
figcaption {color:var(--vp-c-text-2);font-size:.8125rem;font-weight:600;border-bottom:1px solid var(--vp-c-divider);margin-bottom:12px}
button {display:inline-flex;gap:6px;align-items:center;min-height:44px;color:var(--vp-c-brand-1);font-weight:600;font-size:.875rem}
button svg {width:1.15em;height:1.15em}
figcaption button::after {content:'';position:absolute;inset:0;border-radius:16px;cursor:zoom-in}
.preview:has(figcaption button:hover) {border-color:var(--vp-c-brand-1)}
button:focus-visible {outline:3px solid var(--vp-c-brand-1);outline-offset:1px;border-radius:6px}
.instructions {flex:1 1 224px;min-width:0;font-size:.95rem;line-height:1.6}
.instructions :deep(:first-child) {margin-top:0}
.instructions :deep(:last-child) {margin-bottom:0}
dialog {padding:0;width:min(96vw,550px);max-width:96vw;max-height:94dvh;overscroll-behavior:contain;margin:auto}
dialog::backdrop {background:#080c17bf}
.zoom {font-size:1.25rem;padding:0 clamp(12px, 3vw, 24px) 20px}
.bar {position:sticky;top:0;padding:6px 0;margin-bottom:14px;border-bottom:1px solid var(--vp-c-divider);font-size:1.05rem;background:#f1f3f7}
.dark .bar {background:#13141a}
.bar button {font-size:1rem}
</style>

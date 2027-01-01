<script setup>
import { useData, withBase } from 'vitepress'
import { contactForm, portal } from '../support.mjs'
import SymbolIcon from './Symbol.vue'

const { lang } = useData()
const t = (no, en) => lang.value === 'en' ? en : no
const reportGuide = () => withBase(t(
  '/guide/support.html#legg-ved-en-feilrapport-fra-homey',
  '/en/guide/support.html#include-a-homey-report'
))
</script>

<template>
  <nav class="support-actions" :aria-label="t('Hjelp og støtte', 'Help and support')">
    <div class="support-links">
      <a class="support-contact" :href="contactForm" target="_blank" rel="noopener noreferrer">
        <SymbolIcon name="chat" />
        <span>{{ t('Kontakt support', 'Contact support') }}</span>
        <SymbolIcon name="out" />
      </a>
      <a :href="portal" target="_blank" rel="noopener noreferrer">
        <SymbolIcon name="folder" />
        <span>{{ t('Følg eksisterende sak', 'Track an existing case') }}</span>
        <SymbolIcon name="out" />
      </a>
      <a :href="reportGuide()">
        <SymbolIcon name="report" />
        <span>{{ t('Slik sender du en feilrapport', 'How to send a diagnostic report') }}</span>
        <SymbolIcon name="arrow" />
      </a>
    </div>
  </nav>
</template>

<style scoped>
.support-actions {container-type:inline-size;margin-top:20px}
.support-links {display:grid;gap:12px}
.support-links a {
  display:flex;align-items:center;gap:12px;min-height:56px;padding:12px 17px;
  border:1px solid var(--vp-c-divider);border-radius:12px;
  background:var(--vp-c-bg);color:var(--vp-c-text-1);box-shadow:0 2px 4px #00000008;
  font-size:15px;font-weight:650;line-height:1.4;text-decoration:none;
}
.support-links a.support-contact {background:#ff8a3c;color:#241504;border-color:#ff8a3c}
.support-links a:hover {border-color:var(--pg-accent)}
.support-links a.support-contact:hover {background:#ff9a56}
.support-links a:focus-visible {outline:3px solid var(--vp-c-brand-1);outline-offset:3px}
.support-links svg {flex:none;width:21px;height:21px}
.support-links svg:last-child {margin-left:auto;width:18px;height:18px}
@container (min-width: 550px) {
  .support-links {grid-template-columns:repeat(2, minmax(0, 1fr))}
  .support-links a:last-child {grid-column:1 / -1}
}
@container (min-width: 850px) {
  .support-links {grid-template-columns:1fr 1.1fr 1.35fr}
  .support-links a:last-child {grid-column:auto}
}
@container (max-width: 340px) {
  .support-links a {padding:11px 12px;gap:9px;font-size:14px}
}
</style>

<script setup>
import { useData, withBase } from 'vitepress'
import { release, appLink } from '../release.mjs'
defineProps({ install:Boolean, history:Boolean })
const { lang } = useData()
</script>

<template>
  <div v-if="install || history" class="release-info">
    <strong>Power Guard {{ release.version }}</strong>
    <span v-if="release.preview"> · {{ lang === 'en' ? 'Preview' : 'Forhåndsvisning' }}</span>
    <div v-if="history">{{ lang === 'en' ? 'Last checked' : 'Kontrollert' }} {{ release.checked }}</div>
    <p v-if="release.preview">{{ lang === 'en' ? 'This guide covers the version submitted for approval. The public version may have different menus.' : 'Manualen viser versjonen som er sendt til godkjenning. Den offentlige versjonen kan ha andre menyer.' }}</p>
    <a :href="appLink(lang==='en')">Homey App Store ↗</a>
    <template v-if="release.preview"> · <a :href="appLink(lang==='en',true)">{{lang==='en' ? 'View test version' : 'Se testversjonen'}} ↗</a></template>
  </div>
  <a v-else class="version-tag" :href="withBase((lang==='en'?'/en':'')+'/guide/news.html')">
    Power Guard {{ release.version }} <template v-if="release.preview"> · {{lang==='en'?'Preview':'Forhåndsvisning'}}</template>
  </a>
</template>

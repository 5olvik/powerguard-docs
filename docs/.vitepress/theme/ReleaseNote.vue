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
    <p v-if="release.preview">{{ lang === 'en' ? 'This is a preview of the next version. Menus may differ in the app you have installed.' : 'Dette er en forhåndsvisning. Menyene kan se annerledes ut i versjonen du har installert.' }}</p>
    <a :href="appLink(lang==='en')">Homey App Store ↗</a>
    <template v-if="release.preview"> · <a :href="appLink(lang==='en',true)">{{lang==='en' ? 'Homey test channel' : 'Homeys testkanal'}} ↗</a></template>
  </div>
  <a v-else class="version-tag" :href="withBase((lang==='en'?'/en':'')+'/guide/news.html')">
    Power Guard {{ release.version }} <template v-if="release.preview"> · {{lang==='en'?'Preview':'Forhåndsvisning'}}</template>
  </a>
</template>

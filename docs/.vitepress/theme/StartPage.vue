<script setup>
import { useData, withBase } from 'vitepress'
import { chapters } from '../chapters.mjs'
import { release, appLink } from '../release.mjs'
import { contactForm } from '../support.mjs'
import SymbolIcon from './Symbol.vue'
import DayTour from './DayTour.vue'
import LeagueFeature from './LeagueFeature.vue'
import SupportActions from './SupportActions.vue'
const {lang} = useData()
const t=(no,en)=>lang.value==='en'?en:no
const guide=slug=>withBase(t('/guide/','/en/guide/')+slug+'.html')
const titles = new Map(chapters.flatMap(group => group[2]).map(([slug, ...labels]) => [slug, labels]))
const topics = [
  ['power', 'Strøm og vern', 'Electricity', ['prices', 'power', 'meter', 'protection']],
  ['calendar', 'Oppsett', 'Setup', ['devices', 'holiday', 'charging-panel', 'solar']],
  ['charge', 'Ladere', 'Chargers', ['easee', 'zaptec', 'futurehome', 'ocpp']],
  ['grid', 'Tilpass Homey', 'Homey tools', ['flows', 'flow-cards', 'widgets', 'notifications']]
]
const rooms=[
  ['heat','heating','Varme','Heating'],
  ['water','hot-water','Varmtvann','Hot water'],
  ['charge','charging','Elbillading','EV charging']
]
const tasks=[
  ['charge','charging','Sett opp lading','Set up charging','Velg lademål og når bilen skal være klar.','Set a target and a time for your car to be ready.'],
  ['power','power','Hold effektgrensen','Stay within the limit','Se hvordan Power Guard fordeler ledig effekt.','See how Power Guard shares available power.'],
  ['heat','heating','Lag en varmeplan','Schedule heating','Velg temperatur for hvert rom gjennom uka.','Set room temperatures for the week.'],
  ['wait','overview','Hvorfor venter enheten?','Why is a device waiting?','Finn årsaken til en pause eller begrensning.','Find out what caused a pause or a reduction.']
]
</script>
<template>
  <main class="pg-home">
    <section class="pg-hero">
      <div class="pg-wrap hero-inner">
        <div class="pg-intro">
          <a :href="guide('news')" class="pg-mark">{{t('Brukermanual','User guide')}} · {{release.version}}<template v-if="release.preview"> · {{t('Forhåndsvisning','Preview')}}</template></a>
          <h1>{{t('Styr strømmen','Manage energy')}}<br><span>{{t('med Homey','with Homey')}}</span></h1>
          <p>{{t('Power Guard fordeler ledig effekt mellom elbillading, varme og varmtvann i hjemmet ditt.', 'Power Guard shares the power available in your home between EV charging, heating and hot water.')}}</p>
          <div class="pg-buttons">
            <a :href="guide('getting-started')" class="pg-start">{{t('Kom i gang','Get started')}} <SymbolIcon name="arrow"/></a>
            <a :href="guide('troubleshooting')+'#guide'">{{t('Jeg trenger hjelp','I need help')}} <SymbolIcon name="arrow"/></a>
          </div>
          <div class="pg-more-links">
            <a class="pg-equipment" :href="guide('equipment')">{{t('Se støttet utstyr','Supported devices')}} <SymbolIcon name="arrow"/></a>
            <a class="pg-equipment" :href="appLink(lang==='en')">{{t('Installer i Homey','Install on Homey')}} <SymbolIcon name="out"/></a>
          </div>
        </div>
        <div class="pg-house">
          <picture>
            <source media="(max-width: 600px)" :srcset="withBase('/images/house-small.webp')">
            <img class="house-img" :src="withBase('/images/house.webp')" alt="" fetchpriority="high" width="1240" height="930">
          </picture>
          <picture>
            <source media="(max-width: 600px)" :srcset="withBase('/images/car-small.webp')">
            <img class="house-car" :src="withBase('/images/car.webp')" alt="" width="396" height="238">
          </picture>
          <a v-for="[icon,slug,no,en] in rooms" :key="icon" class="hotspot" :class="'spot-'+icon" :href="guide(slug)"><SymbolIcon :name="icon"/>{{t(no,en)}}</a>
        </div>
      </div>
    </section>
    <section class="pg-wrap pg-tasks">
      <div class="pg-row"><h2>{{t('Hva vil du gjøre?','What would you like to do?')}}</h2><a :href="guide('manual')">{{t('Hele manualen','All guides')}} <SymbolIcon name="arrow"/></a></div>
      <div class="pg-grid">
        <a class="pg-task" v-for="[icon,slug,no,en,note,description] in tasks" :key="slug" :href="guide(slug)">
          <span><SymbolIcon :name="icon"/></span><SymbolIcon name="arrow"/>
          <h3>{{t(no,en)}}</h3><p>{{t(note,description)}}</p>
        </a>
      </div>
      <div class="pg-quick">
        <a :href="guide('messages')">{{t('Hva betyr varselet?', 'What does this alert mean?')}} <SymbolIcon name="arrow"/></a>
        <a :href="guide('charging-paused')">{{t('Hvorfor lader ikke bilen?','Why isn’t my car charging?')}} <SymbolIcon name="arrow"/></a>
        <a :href="guide('decisions')">{{t('Slik tenker Power Guard','How Power Guard decides')}} <SymbolIcon name="arrow"/></a>
        <a :href="guide('glossary')">{{t(...titles.get('glossary'))}} <SymbolIcon name="arrow"/></a>
        <a :href="guide('smart-score')"><SymbolIcon name="cup"/> PG Smart League <SymbolIcon name="arrow"/></a>
      </div>
      <section class="pg-support" aria-labelledby="support-title">
        <div class="pg-row"><h2 id="support-title">{{t('Trenger du hjelp?', 'Need help?')}}</h2></div>
        <SupportActions />
      </section>
      <nav class="pg-topics" aria-labelledby="topics-title">
        <div class="pg-row"><h2 id="topics-title">{{t('Flere temaer','More topics')}}</h2></div>
        <div class="pg-topic-grid">
          <div v-for="[icon, no, en, slugs] in topics" :key="icon">
            <h3><SymbolIcon :name="icon"/>{{t(no,en)}}</h3>
            <ul>
              <li v-for="slug in slugs" :key="slug">
                <a :href="guide(slug)">{{t(...titles.get(slug))}}</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </section>
    <DayTour />
    <LeagueFeature />
    <footer><div class="pg-wrap pg-row">
      <a :href="guide('news')">Power Guard {{release.version}} · {{t('Nyheter','What’s new')}}</a>
      <a v-if="release.preview" :href="appLink(lang==='en',true)">{{t('Homeys testkanal','Homey test channel')}} <SymbolIcon name="out"/></a>
      <a :href="guide('troubleshooting')">{{t('Feilsøking','Troubleshooting')}}</a>
      <a :href="contactForm" target="_blank" rel="noopener noreferrer">{{t('Kontakt support privat','Get private support')}} <SymbolIcon name="out"/></a>
    </div></footer>
  </main>
</template>

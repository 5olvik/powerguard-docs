<script setup>
import { ref, computed } from 'vue'
import { useData, withBase } from 'vitepress'
import ExampleShot from './ExampleShot.vue'
import SymbolIcon from './Symbol.vue'
const {lang}=useData()
const t=(no,en)=>lang.value==='en'?en:no
const link=slug=>withBase(t('/guide/','/en/guide/')+slug+'.html')
const stages=[
  { time:'06:00', shot:'heating', section:'morning',
    no:['Huset våkner','Varmeplanen bytter fra Natt til Hjem klokka seks. To timer senere går huset over til Borte.'],
    en:['The house wakes up','The heating plan switches from Night to Home at six. Two hours later, it switches to Away.'] },
  { time:'17:00', shot:'prices', section:'prices',
    no:['Når lønner det seg å lade?','Nå koster strømmen 105 øre per kWh. I natt er prisen nede i 28 øre. Med en ladefrist kan PG bruke de rimelige timene som passer.'],
    en:['When is charging cheaper?','Power costs 105 øre per kWh now and drops to 28 øre overnight. Set a deadline and PG can use the cheaper hours that fit.'] },
  { time:'18:24', shot:'devices', section:'evening',
    no:['Bilen lader, varmen dempes','Huset bruker 9,5 av 9,8 kW. PG har senket temperaturen på badet og i stua. Berederen har fortsatt lov til å varme.'],
    en:['Charging continues as heating eases','The home is using 9.5 of 9.8 kW. PG has lowered the targets in the bathroom and living room. The water heater can still run.'] },
  { time:'23:00', shot:'charging', section:'night',
    no:['Målet er 80 % før klokka sju','Ladeplanen bruker bilens batteriprosent og fristen din. PG justerer ladingen etter hvor mye effekt huset har ledig.'],
    en:['Aiming for 80% by seven','The plan uses the car’s battery level and your deadline. PG adjusts charging as the available power changes.'] }
]
const active = ref(1)
const stage = computed(()=>stages[active.value])
const copy = computed(()=>stage.value[t('no','en')])
</script>
<template>
  <section class="tour" id="day" aria-labelledby="tour-title">
    <div class="pg-wrap tour-wrap">
      <div class="tour-story">
        <h2 id="tour-title">{{ t('En dag med Power Guard','A day with Power Guard') }}</h2>
        <div class="tour-hours" role="group" :aria-label="t('Velg tidspunkt i eksemplet','Choose a time in the example')">
          <button type="button" v-for="(item,i) in stages" :key="item.time" :aria-pressed="i===active" @click="active=i">{{item.time}}</button>
        </div>
        <div aria-live="polite" aria-atomic="true" class="tour-text">
          <h3>{{copy[0]}}</h3>
          <p>{{copy[1]}}</p>
        </div>
        <a :href="link('a-day')+'#'+stage.section">{{ t('Se hvordan det fungerer','See how it works') }} <SymbolIcon name="arrow"/></a>
      </div>
      <div class="tour-shot">
        <ExampleShot :key="stage.shot" :shot="stage.shot" compact />
      </div>
    </div>
  </section>
</template>
<style scoped>
.tour {background:var(--pg-background);border-block:1px solid var(--pg-line);scroll-margin-top:65px}
.tour-wrap{display:grid;grid-template-columns:1.05fr 1fr;gap:5%;padding-block:48px;align-items:center}
.tour-story{max-width:500px;min-width:0}
.tour-story h2{font-size:clamp(26px,2.65vw,36px);font-weight:710;letter-spacing:-.04em;line-height:1.18}
.tour-hours{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:26px 0;background:var(--vp-c-bg);border:1px solid var(--pg-line);padding:4px;border-radius:15px;font-variant-numeric:tabular-nums}
.tour-hours button{font-size:15px;line-height:44px;font-weight:630;border-radius:10px;color:var(--vp-c-text-2)}
.tour-hours button:hover{background:var(--pg-wash);color:var(--vp-c-brand-1)}
.tour-hours button[aria-pressed=true]{background:#ff8a3c;color:#281807}
.tour-text h3{font-size:23px;line-height:1.25;letter-spacing:-.03em;font-weight:660}
.tour-text p{font-size:17px;line-height:1.6;color:var(--vp-c-text-2);margin:9px 0 0}
.tour-story a{display:inline-flex;align-items:center;gap:8px;color:var(--vp-c-brand-1);font-weight:640;font-size:15px;margin-top:14px;min-height:38px}
.tour-story a:hover{text-decoration:underline;text-underline-offset:4px}
.tour-story a svg{width:19px}
.tour-shot{display:grid;place-items:center;min-width:0;border-radius:24px;background:radial-gradient(ellipse at 50% 45%,var(--pg-glow),transparent 72%)}
.tour-shot :deep(.example){margin:0;max-width:100%;min-width:0}
.tour-shot :deep(.example>button){text-align:center}
.tour-shot :deep(.example>button img){display:block;width:auto;height:370px;max-width:100%;object-fit:contain;border-radius:16px;box-shadow:0 14px 32px -12px #4520063b;margin:0 auto 16px}
@media(max-width:820px){
 .tour-wrap{grid-template-columns:100%;padding-block:32px;gap:22px;justify-items:center}
 .tour-hours{margin:20px 0}
 .tour-text h3{font-size:20px}
 .tour-text p{font-size:16px}
 .tour-story{width:100%}
 .tour-shot :deep(.example>button img){height:min(94vw,370px);max-width:100%}
}
@media(max-width:380px){.tour-hours button{font-size:13px}}
</style>

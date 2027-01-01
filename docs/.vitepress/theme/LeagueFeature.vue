<script setup>
import { useData, withBase } from 'vitepress'
import SymbolIcon from './Symbol.vue'
const {lang} = useData()
const t=(no,en)=>lang.value==='en'?en:no
const league = () => withBase(t('/guide/','/en/guide/')+'smart-score.html')
</script>
<template>
  <section class="pg-wrap league" id="league" aria-labelledby="league-title">
    <div class="league-panel">
      <div class="league-copy">
        <div class="league-label"><SymbolIcon name="cup"/> PG Smart League</div>
        <h2 id="league-title">{{t('Hvor smart lader du?','How smart is your charging?')}}</h2>
        <p>{{t('Se din egen PG Smart Score på Hjem. Blir husstanden med i ligaen, får dere en plass på månedslisten etter tre ulike ladedøgn.', 'Find your PG Smart Score on Home. Join the league to earn a household ranking after charging on three different days in a month.')}}</p>
        <div class="league-links">
          <a :href="league()+'#league'">{{t('Slik blir du med','How to join')}} <SymbolIcon name="arrow"/></a>
          <a :href="league()+'#hall-of-fame'">{{t('Om Hall of Fame','About the Hall of Fame')}} <SymbolIcon name="arrow"/></a>
        </div>
      </div>
      <div class="league-art" aria-hidden="true">
        <svg viewBox="0 0 430 298" fill="none">
          <g stroke="#ffae6d" stroke-width="1.2" opacity=".2">
            <circle v-for="r in [96,123,150,177,204]" :key="r" cx="215" cy="216" :r="r"/>
          </g>
          <g stroke-linecap="round" stroke-width="2.5" stroke="#ffbd82">
            <path d="M100 58v18m-9-9h18m221 24v14m-7-7h14M279 32v10m-5-5h10M53 126v8m-4-4h8"/>
          </g>
          <g fill="#ffae6d"><circle cx="353" cy="64" r="3"/><circle cx="165" cy="39" r="3"/><circle cx="300" cy="128" r="3"/><circle cx="120" cy="100" r="2"/></g>
          <g stroke="#ffe4af" stroke-linejoin="round" stroke-width="5">
            <path d="M214 120v29m-25 0h52M175 73h-21q0 40 39 36m61-36h21q0 40-39 36"/>
            <path d="M177 57h76v29a38 38 0 0 1-76 0Z" fill="#fc973e"/>
          </g>
          <path d="M219 67l-20 26h14l-3 21 21-30h-14Z" fill="#fff5d6"/>
          <path d="M65 298v-76q0-8 8-8h84v84Z" fill="#58667c"/>
          <path d="M273 298v-54h83q9 0 9 8v46Z" fill="#9b5636"/>
          <path d="M161 298V173q0-8 9-8h90q9 0 9 8v125Z" fill="#ff944a"/>
          <g font-weight="740" font-size="36" text-anchor="middle" fill="#fff">
            <text x="112" y="269">2</text><text x="215" y="241" font-size="52" fill="#2c1a10">1</text><text x="319" y="285">3</text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>
<style scoped>
.league{padding-block:48px;scroll-margin-top:64px}
.league-panel{border-radius:24px;background:radial-gradient(ellipse 52% 150% at 80% 110%,#724027,transparent),#191f2a;display:grid;grid-template-columns:1.3fr 1fr;align-items:center;color:#fff;overflow:hidden}
.league-copy{padding:42px 0 42px clamp(28px,4vw,60px)}
.league-label,.league-links,.league-links a{display:flex;align-items:center;gap:9px}
.league-label{color:#ffb478;font-size:16px;font-weight:670}
.league h2{font-size:clamp(27px,3vw,38px);font-weight:715;letter-spacing:-.04em;line-height:1.15;margin:14px 0}
.league p{color:#e0e2e8;font-size:17px;max-width:510px}
.league-art{align-self:end}
.league-art svg{width:100%;max-width:442px;display:block;margin:auto}
.league-links{flex-wrap:wrap;gap:10px 22px;margin-top:22px}
.league-links a{min-height:42px;color:#ffe0c1;font-size:15px;font-weight:630}
.league-links a:first-child{background:#ff944a;color:#241504;padding:0 17px;border-radius:11px}
.league-links a:hover{text-decoration:underline;text-underline-offset:4px}
.league-links a:focus-visible{outline-color:#ffb478}
.league-links svg{width:18px}
@media(max-width:820px){
 .league{padding-block:28px}
 .league-panel{grid-template-columns:100%;background:radial-gradient(ellipse 87% 65% at 65% 110%,#724027,transparent),#191f2a}
 .league-copy{padding:26px 22px 0}
 .league p{font-size:16px}
 .league-art svg{max-width:290px}
 .league-links{margin-top:18px;gap:6px 14px}
 .league-links a{font-size:14px;gap:5px}
}
</style>

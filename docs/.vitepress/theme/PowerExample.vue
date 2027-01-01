<script setup>
import { computed, ref } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const t = (no,en) => lang.value === 'en' ? en : no
const measured = ref(6.5)
const reserve = ref(true)
const held = computed(() => reserve.value ? 2 : 0)
const available = computed(() => 10 - measured.value - held.value)
const kw = n => n.toFixed(1).replace('.',t(',','.')) + ' kW'
</script>
<template>
  <section class="power-example" :aria-label="t('Regneeksempel','Worked example')">
    <div class="budget-title">
      <span>{{t('Tillatt nå','Allowed now')}}</span><b>10 kW</b>
    </div>
    <div class="budget-track" aria-hidden="true">
      <div :style="{width: measured*10+'%'}"></div>
      <div :style="{width: held*10+'%'}"></div>
      <div :style="{width: available*10+'%'}"></div>
    </div>
    <dl>
      <div><dt>{{ t('Huset bruker','Home use') }}</dt><dd>{{kw(measured)}}</dd></div>
      <div><dt>{{ t('Reservert til bereder','Held for water heating') }}</dt><dd>{{kw(held)}}</dd></div>
      <div><dt>{{ t('Ledig til bilen','Available for the car') }}</dt><dd>{{kw(available)}}</dd></div>
    </dl>
    <label>
      {{ t('Juster husets forbruk','Adjust household power') }}
      <input type="range" min="2" max="8" step="0.5" v-model.number="measured" :aria-valuetext="kw(measured)">
    </label>
    <label class="budget-check"><input type="checkbox" v-model="reserve">{{t('Hold av 2 kW til berederen','Reserve 2 kW for the water heater')}}</label>
    <div role="status" class="budget-result">
      <strong v-if="available < 3">{{t('Bilen mangler ','The car needs another ') + kw(3-available)}}</strong>
      <strong v-else>{{t('Det er plass til bilen','There is room for the car')}}</strong>
      <span>{{available < 3 ? t('Laderen trenger 3 kW i eksemplet. Prøv å senke forbruket.','The charger needs 3 kW in this example. Try reducing household power.') : t('PG må også sjekke ladeplan, målinger og vern før start.','PG must also check the plan, meter readings and safeguards before starting.')}}</span>
    </div>
    <button type="button" @click="measured=6.5;reserve=true">{{t('Tilbakestill eksemplet','Reset example')}}</button>
  </section>
</template>
<style scoped>
.power-example{border:1px solid var(--pg-line);border-radius:18px;padding:clamp(16px,4vw,28px);margin:20px 0;background:var(--pg-background);font-size:15px;line-height:1.5}
.budget-title,.power-example dl div{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.budget-title{font-size:18px;font-weight:650}
.budget-track{margin:14px 0 18px;display:flex;height:21px;border-radius:7px;overflow:hidden}
.power-example dl{margin-bottom:22px}
.power-example dl div{margin:6px 0}
.power-example dd{margin:0;white-space:nowrap;font-weight:600;font-variant-numeric:tabular-nums}
.power-example dt::before{content:'';display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px}
.budget-track div:first-child,dl div:first-child dt::before{background:#657693}
.budget-track div:nth-child(2),dl div:nth-child(2) dt::before{background:repeating-linear-gradient(120deg,#ea822b,#ea822b 5px,#ffb278 5px,#ffb278 8px)}
.budget-track div:last-child,dl div:last-child dt::before{background:#24967d}
.power-example label{font-weight:550;cursor:pointer}
.power-example input{accent-color:var(--pg-accent);cursor:pointer}
.power-example input[type=range]{display:block;width:100%;min-height:40px}
.budget-check{display:flex;align-items:center;gap:10px;padding:4px 0}
.budget-check input{inline-size:18px;block-size:18px;flex-shrink:0}
.budget-result{margin:18px 0 6px;background:var(--vp-c-bg);border:1px solid var(--pg-line);padding:14px;border-radius:12px}
.budget-result strong{display:block;font-size:18px;margin-bottom:4px}
.power-example button{color:var(--vp-c-brand-1);font-weight:650;min-height:40px}
.power-example button:hover{text-decoration:underline}
</style>

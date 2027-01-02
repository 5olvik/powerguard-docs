export const chapters = [
  ['Grunnoppsett','The basics', [
    ['getting-started','Kom i gang','Get started'],
    ['equipment','Støttet utstyr','Supported equipment'],
    ['a-day','En dag med Power Guard','A day with Power Guard'],
    ['decisions','Slik tenker Power Guard','How Power Guard decides'],
    ['overview','Hjem og styringsoversikten','Home and the control overview'],
    ['devices','Legg til enheter','Add devices'],
    ['meter','Hovedmåler og reservemåler','Main and backup meters'],
    ['power','Effekt og nettleie','Power and grid fees'],
    ['protection','Vern og regulering','Protection and control'],
    ['prices','Strømpris og prisstyring','Electricity prices']
  ]],
  ['Elbillading','EV charging', [
    ['charging','Sett opp lading','Set up charging'],
    ['charging-panel','Ladepanel og ladegrenser','Charging panel and limits'],
    ['charging-paused','Hvorfor lader ikke bilen?','Charging paused'],
    ['easee','Easee','Easee'],
    ['zaptec','Zaptec','Zaptec'],
    ['futurehome','Futurehome','Futurehome'],
    ['ocpp','OCPP Bridge','OCPP Bridge'],
    ['solar','Solstyrt lading','Solar charging'],
    ['smart-score','PG Smart Score og League','PG Smart Score and League']
  ]],
  ['Varme og varmtvann','Heating and hot water', [
    ['heating','Profiler og varmeplan','Profiles and heating schedules'],
    ['holiday','Ferie og forvarming','Holiday and preheating'],
    ['hot-water','Varmtvann og VVB','Hot water tanks']
  ]],
  ['Tilpass Homey','Customise Homey', [
    ['flows','Flow','Flows'],
    ['flow-cards','Alle Flow-kort','All Flow cards'],
    ['widgets','Widgeter','Widgets'],
    ['notifications','Varsler','Notifications']
  ]],
  ['Hjelp og nyheter','Help and updates', [
    ['messages','Varsler og feilmeldinger','Alerts and errors'],
    ['troubleshooting','Feilsøking','Troubleshooting'],
    ['glossary','Ordforklaringer','Glossary'],
    ['support','Privat support','Private support'],
    ['news','Nyheter','What’s new']
  ]]
]
export function navigation(en) {
  const path = en ? '/en/guide/' : '/guide/'
  return chapters.map(group => ({
    text: group[en ? 1 : 0],
    items: group[2].map(([slug,noTitle,enTitle]) => ({text:en ? enTitle : noTitle, link:path+slug}))
  }))
}

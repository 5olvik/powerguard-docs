// Keep normal full-text results and rank the task behind an everyday phrase first.
// The additional term only exists in the search index of the matching section.
const intents = [
  ['batteryflow', /^(?:batteri(?:prosent)? via flow|battery (?:via|from) flow|flow (?:tag|batteri|battery))$/],
  ['water', /^(?:vvb|varmtvann|bereder|hot water)$|\b(?:kald|tom|uten|mangler|ikke)\b.*(?:dusj|varmt ?vann|vvb)|(?:bereder|vvb|varmt ?vann).*(?:kald|tom|ikke|sluttet)|(?:no|out of|lost) hot water|cold shower|water (?:stays|is) cold|water heater.*(?:not|won t|isn t)/],
  ['heat', /kaldt? (?:pa|i) |fryser|ikke varmt|(?:varm(?:e|en)|gulvvarme|varmekabl|termostat).*(?:ikke|kald)|cold (?:room|floor|bathroom|house)|(?:heating|thermostat).*(?:not|isn t|won t)|no heat/],
  ['key', /^(?!.*(?:zaptec|avviste|mangler|rejected|could not verify|missing|denied|needs|kunne ikke)).*api ?(?:nokkel|key)/],
  ['battery', /(?:batteri|battery|prosent).*(?:gammel|oppdater|feil|stale|wrong|updat(?:e|ing)|old|stuck)|(?:feil|gammel|wrong|stale).*(?:batteri|battery)/],
  ['prices', /^(?:jeg |pg )?(?:mangler|ingen|borte|tom|viser ikke).*pris|^(?:strøm|strom)?pris(?:ene|graf|er).*(?:borte|mangler|tom)|(?:no|missing) (?:electricity )?prices|price chart.*(?:blank|empty)/],
  ['capacity', /venter pa (?:ledig )?effekt|venter pa kapasitet|waiting for (?:available |spare )?power/],
  ['car', /(?:bil(?:en)? |^)(?:vil ikke lade|lader ikke|starter ikke a lade)|lad(?:ing|ingen) starter ikke|charging paused|(?:car |^)(?:won t charge|not charging|isn t charging)|charging (?:does not|won t) start/],
  ['report', /feilrapport|report (?:from homey|a bug)|send (?:a )?(?:homey )?report/],
  ['help', /(?:kontakt|snakke med|contact|reach) (?:kundeservice|support)|trenger hjelp|need help/],
  ['meter', /(?:han|pulse|maler).*(?:mistet|oppdaterer ikke|gammel)|stale meter|meter not updating/],
  ['score', /(?:far|tjene|samle).*poeng|(?:earn|get).*points/]
]
export function searchTerms(text) {
  const terms = text.split(/[\n\r\p{Z}\p{P}]+/u).filter(Boolean)
  const query = terms.join(' ').toLowerCase().replaceAll('ø','o').replaceAll('æ','ae')
    .normalize('NFD').replace(/\p{M}/gu,'')
  const match = intents.find(([,pattern]) => pattern.test(query))
  return match ? ['pglookup'+match[0], ...terms] : terms
}

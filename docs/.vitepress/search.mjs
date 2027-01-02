// Titles on disclosures must be searchable just like ordinary section headings.
export const destinations = {
  capacity: ['overview','capacity'],
  water: ['hot-water', 'hvis-vvb-ikke-varmer', 'if-the-water-stays-cold'],
  heat: ['troubleshooting', 'det-blir-ikke-varmt', 'heating-doesn-t-come-on'],
  key: ['notifications','api-key'],
  battery: ['charging','battery-updates'],
  batteryflow: ['flows','battery-report'],
  prices: ['prices','hvis-prisdata-mangler','if-price-data-is-missing'],
  car: ['charging-paused','hvorfor-lader-ikke-bilen','charging-paused-–-why-isn-t-my-car-charging'],
  report: ['support','legg-ved-en-feilrapport-fra-homey','include-a-homey-report'],
  help: ['support','meld-en-feil-og-følg-saken-privat','report-a-problem-and-follow-up-privately'],
  meter: ['meter','hvis-maledataene-er-gamle','if-the-readings-are-old'],
  score: ['smart-score','hvordan-far-jeg-bedre-smart-score','how-can-i-improve-my-smart-score']
}
export function renderSearch(src, env, md) {
  if (env.relativePath.endsWith('/messages.md')) {
    src = src.replace(/<details class="pg-message" id="([\w-]+)"><summary>(.+?)<\/summary>/g, '### $2 {#$1}')
      .replaceAll('</details>', '')
  }
  let html = md.render(src, env)
  if (env.frontmatter?.search === false) return ''
  const english = env.relativePath.startsWith('en/')
  for (const [name,[slug,no,en]] of Object.entries(destinations)) {
    if (!env.relativePath.endsWith('/'+slug+'.md')) continue
    const id = english && en || no
    const pattern = new RegExp('(<h[1-6] id="'+id+'"[^>]*>.*?</h[1-6]>)')
    if (!pattern.test(html)) throw Error('Missing search destination '+env.relativePath+'#'+id)
    html = html.replace(pattern, '$1<p>pglookup'+name+'</p>')
  }
  return html
}

// Keep incoming links to cards in saved Flows useful. Only selectable cards are rendered
// and indexed. The mapping uses the bilingual titles from the current app manifest.
export function resolveCardLinks(md) {
  md.core.ruler.after('normalize','saved-flow-links', state => {
    if (!state.src.includes('<!-- saved-flow-links')) return
    const block = /^<!-- saved-flow-links\n([\s\S]*?)^-->[ \t]*$/m.exec(state.src)
    if (!block) throw Error('Invalid saved Flow link block')
    const body = state.src.replace(block[0], '')
    const map = block[1]
    const links = new Map([['when',['legacy']]])
    for (const row of map.trim().split('\n\n')) {
      const match = row.match(/^### .+ \{#(legacy-\d+)\}\n#([\w-]+)$/)
      if (!match) throw Error('Invalid saved Flow mapping: '+row)
      const [,old,target] = match
      if (!body.includes('{#'+target+'}')) throw Error('Unknown Flow destination: '+target)
      links.set(target,[...(links.get(target) || []),old])
    }
    state.src = body.replace(/^#{2,3} .+ \{#([\w-]+)\}$/gm,(title,id) =>
      (links.get(id) || []).map(old => '<div class="flow-anchor" id="'+old+'"></div>\n\n').join('')+title)
  })
}

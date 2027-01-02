import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { parse } from 'parse5'
import { release, appLink } from '../docs/.vitepress/release.mjs'
import { contactForm, portal } from '../docs/.vitepress/support.mjs'
import { chapters } from '../docs/.vitepress/chapters.mjs'

import { questions, answers } from '../docs/.vitepress/theme/troubleshooting.js'
import { searchTerms } from '../docs/.vitepress/theme/search-terms.js'
import { examples } from '../docs/.vitepress/theme/flow-examples.js'

const { base, version } = release
const dist = 'docs/.vitepress/dist'
const host = 'https://example.invalid'
const problems = new Set()
const error = message => problems.add(message)
const read = path => readFileSync(path, 'utf8')
const pages = new Map()
const files = new Set()
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isSymbolicLink()) error('Unexpected symlink: ' + path)
    else if (entry.isDirectory()) walk(path)
    else files.add(relative(dist, path).split(sep).join('/'))
  }
}
walk(dist)
const required = ['manual', ...chapters.flatMap(group => group[2].map(item => item[0]))]
const expected = new Set(required.map(slug => slug + '.md'))
for (const folder of ['guide/', 'en/guide/']) {
  const actual = readdirSync('docs/' + folder)
  for (const file of expected) {
    if (!actual.includes(file)) error('Missing article: ' + folder + file)
    if (!files.has(folder + file.replace(/\.md$/, '.html'))) error('Missing page: ' + folder + file)
  }
  for (const file of actual) {
    if (!expected.has(file) || !/^[a-z0-9-]+\.md$/.test(file)) error('Unexpected or unlisted article: ' + folder + file)
  }
}
if (!/^\/[a-z0-9-]+\/$/.test(base)) error('Invalid project base')
for (const file of files) {
  if (/(^|\/)(?:CNAME|\.env.*|env\.json|\.git|.*\.(?:log|pem|map|key|md))$/i.test(file)) error('Unexpected output: ' + file)
  if (!file.endsWith('.html')) continue
  const page = { ids: new Set(), sections: [], messages: [], flows: [], refs: [], mainLinks: new Set(), supportLinks: [], headings: 0, words: 0, lang: '' }
  function collect(node, inMain = false, inSupport = false) {
    const t = node.tagName
    const a = Object.fromEntries((node.attrs || []).map(({name,value}) => [name,value]))
    if (t === 'html') page.lang = a.lang
    if (a['data-flow-example']) page.flows.push(a['data-flow-example'])
    if (a.id) page.ids.add(a.id)
    if (a.id && (t === 'h2' || t === 'h3')) page.sections.push(a.id)
    if (t === 'details' && a.class === 'pg-message') {
      const title = node.childNodes.find(n => n.tagName === 'summary')?.childNodes[0]?.value?.trim()
      if (!a.id || !title) error(file + ' incomplete message')
      else if (searchTerms(title)[0]?.startsWith('pglookup')) error(file + ' search overrides alert ' + title)
      page.messages.push(a.id)
    }
    if (t === 'h1') page.headings++
    if (t === 'img' && (a.alt === undefined || !a.src)) error(file + ' image missing src or alt')
    if (a.srcset) {
      for (const candidate of a.srcset.split(',')) page.refs.push([t,candidate.trim().split(/\s+/)[0]])
    }
    if (t === 'a' && !a.href) error(file + ' empty link')
    if (inMain && t === 'a' && a.href) {
      const url = new URL(a.href, host + base + file)
      if (url.origin === host) page.mainLinks.add(url.pathname)
    }
    if (t === 'nav' && a.class?.split(/\s+/).includes('support-actions')) inSupport = true
    if (inSupport && t === 'a') page.supportLinks.push(a.href)
    for (const key of ['href','src','poster']) {
      if (a[key]) page.refs.push([t,a[key]])
    }
    if (inMain && node.nodeName === '#text') page.words += node.value.trim().length
    for (const child of node.childNodes || []) collect(child, inMain || t === 'main' || a.id === 'VPContent', inSupport)
  }
  const html = read(join(dist, file))
  collect(parse(html))
  pages.set(file,page)
  if (file !== '404.html') {
    if (page.lang !== (file.startsWith('en/') ? 'en' : 'nb-NO')) error(file + ' wrong language')
    if (page.headings !== 1 || page.words < 160) error(file + ' missing heading or content')
    if (!html.includes(version)) error(file + ' missing version')
  }
}
for (const [file, en] of [['index.html',false],['en/index.html',true]]) {
  if (!pages.has(file)) error('Missing home page: ' + file)
  else if (!pages.get(file).refs.some(([tag,url]) => tag==='a' && url===appLink(en))) error(file + ' wrong store link')
  const guide = (en ? 'en/' : '') + 'guide/'
  for (const slug of required) {
    const path = base + guide + slug + '.html'
    if (!pages.get(file)?.mainLinks.has(path)) error(file + ' missing direct link to ' + path)
  }
  const support = guide + 'support.html'
  const report = base + support + (en ? '#include-a-homey-report' : '#legg-ved-en-feilrapport-fra-homey')
  for (const page of [file, support]) {
    const links = pages.get(page)?.supportLinks || []
    if (links.length !== 3 || links[0] !== contactForm || links[1] !== portal || links[2] !== report) {
      error(page + ' must link to the contact form, case portal and local report instructions in that order')
    }
  }
}
// Keep visible help and search aligned across languages.
const messages = lang => pages.get(lang + 'guide/messages.html')?.messages || []
const ids = messages('')
if (!ids.length || new Set(ids).size !== ids.length || ids.join() !== messages('en/').join()) {
  error('Inconsistent or duplicate alert IDs')
}
for (const lang of ['', 'en/']) {
  const cards = pages.get(lang + 'guide/flow-cards.html')
  if (cards?.sections.some(id => id.startsWith('legacy'))) error('Retired Flow card in searchable headings')
}
for (const [topic, no, en] of [
  ['water', 'kald dusj', 'no hot water'], ['heat', 'kaldt på badet', 'cold bathroom'],
  ['car', 'bilen lader ikke', 'charging paused'], ['prices', 'ingen priser', 'no prices'],
  ['battery', 'batteriet oppdaterer seg ikke', 'battery not updating'],
  ['key', 'hvor finner jeg API-nøkkelen', 'where can I find my API key']
]) {
  for (const phrase of [no, en]) {
    if (searchTerms(phrase)[0] !== 'pglookup' + topic) error('Wrong search topic for ' + phrase)
  }
}
// Every illustrated Flow should appear in the same chapter and order in both languages.
const illustrated = new Set()
for (const slug of required) {
  const file = 'guide/' + slug + '.html'
  const no = pages.get(file)?.flows || []
  const en = pages.get('en/' + file)?.flows || []
  if (no.join() !== en.join()) error('Flow examples differ: ' + slug)
  for (const name of no) illustrated.add(name)
}
for (const [name, flow] of Object.entries(examples)) {
  if (!illustrated.has(name)) error('Missing Flow example: ' + name)
  for (const card of [flow.when, ...(flow.and ? [flow.and] : []), ...flow.then]) {
    for (const pair of [flow.title, card.source, card.text, ...(card.delay ? [card.delay] : [])]) {
      if (!pair[0]?.trim() || !pair[1]?.trim()) error('Incomplete Flow translation: ' + name)
    }
  }
}
let tested = 0
function check(file,tag,value) {
  if (value.startsWith('data:') && (tag === 'img' || tag === 'css')) return
  const url = new URL(value, host + base + file)
  if (url.origin !== host) {
    if (tag !== 'a' || url.protocol !== 'https:') error(file + ' unexpected external resource: ' + value)
    return
  }
  tested++
  const path = decodeURIComponent(url.pathname)
  if (!path.startsWith(base) || path.startsWith(base + base.slice(1))) return error(file + ' wrong prefix: ' + value)
  const target = path.slice(base.length) + (path.endsWith('/') ? 'index.html' : '')
  // VitePress emits a zero-byte vp-icons.css when the theme already supplies the icons.
  if (!files.has(target) || (target !== 'vp-icons.css' && !statSync(join(dist,target)).size)) error(file + ' missing file: ' + value)
  if (url.hash && !pages.get(target)?.ids.has(decodeURIComponent(url.hash.slice(1)))) error(file + ' missing anchor: ' + value)
}
for (const [file, page] of pages) for (const [tag,ref] of page.refs) check(file,tag,ref)
for (const file of files) {
  if (file.endsWith('.css')) {
    for (const [,ref] of read(join(dist,file)).matchAll(/url\(\s*['"]?([^)'"]+)['"]?\s*\)/g)) check(file,'css',ref)
  }
}
// Follow the interactive paths as well as links in the initial HTML.
const visited = new Set()
function visitGuide(key, trail = []) {
  if (trail.includes(key)) return error('Loop in guide: ' + key)
  const step = questions[key] || answers[key]
  if (!step) return error('Unknown guide step: ' + key)
  visited.add(key)
  for (const language of ['no','en']) {
    const copy = step[language]
    if (!copy?.title) error('Missing guide translation: ' + key)
    if (answers[key]) {
      if (!copy?.route || !copy?.text) error('Incomplete answer: ' + key)
      const slug = (language === 'en' && step.englishGuide) || step.guide
      const page = (language === 'en' ? 'en/' : '') + 'guide/troubleshooting.html'
      check(page, 'a', slug.replace(/^([^#]+)/, '$1.html'))
      if (key === 'flowSetup') check(page, 'a', 'widgets.html')
    }
  }
  if (questions[key]) {
    const options = lang => step[lang].options.map(([label,next]) => label && next)
    if (options('no').join() !== options('en').join()) error('Guide options differ: ' + key)
    for (const next of options('no')) visitGuide(next, [...trail,key])
  }
}
visitGuide('root')
for (const key of [...Object.keys(questions), ...Object.keys(answers)]) {
  if (!visited.has(key)) error('Unreachable step: ' + key)
}
for (const slug of ['flow-cards','glossary']) {
  const sections = lang => pages.get(lang + 'guide/' + slug + '.html')?.sections || []
  const no = sections(''), en = sections('en/')
  if (!no.length || new Set(no).size !== no.length || no.slice().sort().join() !== en.slice().sort().join()) {
    error('Inconsistent or duplicate reference IDs: ' + slug)
  }
}
if (problems.size) {
  for (const error of problems) console.error(error)
  process.exitCode = 1
} else console.log(required.length + ' article pairs, ' + ids.length + ' alert pairs, both home pages and ' + tested + ' references checked.')

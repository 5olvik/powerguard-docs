import { defineConfig } from 'vitepress'
import { renderSearch, resolveCardLinks } from './search.mjs'
import { release } from './release.mjs'
import { navigation } from './chapters.mjs'

const translations = {
  button: { buttonText: 'Søk', buttonAriaLabel: 'Søk i manualen' },
  modal: {
    resetButtonTitle: 'Tøm søket', backButtonTitle: 'Tilbake', noResultsText: 'Ingen treff på',
    displayDetails: 'Vis eller skjul detaljer',
    footer: { selectText:'Velg', selectKeyAriaLabel:'Enter', navigateText:'Bla', navigateUpKeyAriaLabel:'Pil opp',
      navigateDownKeyAriaLabel:'Pil ned', closeText:'Lukk', closeKeyAriaLabel:'Esc' }
  }
}
function menu(en = false) {
  const prefix = en ? '/en/guide/' : '/guide/'
  const nav = [
    ['getting-started','Kom i gang','Get started'],
    ['troubleshooting','Feilsøking','Troubleshooting'], ['news','Nyheter','What’s new']
  ].map(([slug, noTitle, enTitle]) => ({ text: en ? enTitle : noTitle, link: prefix + slug }))
  return {
    nav, sidebar: navigation(en),
    outline: { level: 2 as const, label: en ? 'On this page' : 'På denne siden' },
    docFooter: { prev: en ? 'Previous' : 'Forrige', next: en ? 'Next' : 'Neste' },
    returnToTopLabel: en ? 'Back to top' : 'Til toppen',
    sidebarMenuLabel: en ? 'Chapters' : 'Kapitler',
    skipToContentLabel: en ? 'Skip to content' : 'Hopp til innholdet',
    langMenuLabel: en ? 'Change language' : 'Velg språk',
    darkModeSwitchLabel: en ? 'Appearance' : 'Utseende',
    lightModeSwitchTitle: en ? 'Switch to light theme' : 'Bruk lyst tema',
    darkModeSwitchTitle: en ? 'Switch to dark theme' : 'Bruk mørkt tema',
    notFound: { title: en ? 'Page not found' : 'Fant ikke siden', quote: en ? 'Try searching for a chapter in the user guide.' : 'Prøv å søke etter et kapittel i manualen.',
      linkLabel: en ? 'Go home' : 'Gå til forsiden', linkText: en ? 'Go home' : 'Gå til forsiden', link: en ? '/en/' : '/' }
  }
}
export default defineConfig({
  title: 'Power Guard', base: release.base, cleanUrls: false, ignoreDeadLinks: false,
  markdown: { config: resolveCardLinks },
  vite: {
    plugins: [{
      // In VitePress 1.6.4 a trailing scroll callback can outlive the article
      // when the reader goes back to the home page. Recheck on upgrade.
      name: 'power-guard-outline-lifecycle',
      enforce: 'pre',
      transform(code, id) {
        if (!id.endsWith('/vitepress/dist/client/theme-default/composables/outline.js')) return
        return code.replace('function activateLink(hash) {',
          '$&\n        if (!container.value || !marker.value) return;')
      }
    }]
  },
  head: [['link', { rel:'icon', type:'image/svg+xml', href:release.base + 'images/power.svg' }]],
  locales: {
    root: { label:'Norsk', lang:'nb-NO', description:'Brukermanual for Power Guard på Homey', themeConfig: menu() },
    en: { label:'English', lang:'en', description:'Power Guard user guide for Homey', themeConfig: menu(true) }
  },
  themeConfig: {
    i18nRouting: true, logo: { src:'/images/power.svg', alt:'' },
    search: { provider:'local', options:{ locales: { root: { translations } }, detailedView:false, _render:renderSearch,
      miniSearch: { searchOptions: { boost: { title: 6, text: 2, titles: 1 } } }
    } }
  }
})

import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import ReleaseNote from './ReleaseNote.vue'
import StartPage from './StartPage.vue'
import ExampleShot from './ExampleShot.vue'
import PowerExample from './PowerExample.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-before': () => h(ReleaseNote) }),
  enhanceApp({app}) {
    for (const [id, component] of Object.entries({ StartPage, ReleaseNote, ExampleShot, PowerExample })) app.component(id,component)
  }
}

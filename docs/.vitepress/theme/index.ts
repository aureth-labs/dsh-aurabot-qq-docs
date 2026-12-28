import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DocsHome from './components/DocsHome.vue'
import ConsoleFigure from './components/ConsoleFigure.vue'
import Layout from './Layout.vue'
import './custom.css'
import './console.css'
import './motion.css'
import './interactions.css'
import Diagram from './components/Diagram.vue'
import ArchStack from './components/ArchStack.vue'
import MessageFlow from './components/MessageFlow.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('DocsHome', DocsHome)
    app.component('ConsoleFigure', ConsoleFigure)
    app.component('Diagram', Diagram)
    app.component('ArchStack', ArchStack)
    app.component('MessageFlow', MessageFlow)
  },
} satisfies Theme

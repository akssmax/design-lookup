import { defineExamples } from './types'

export default defineExamples({
  slug: 'top-navigation',
  load: () => import('./top-navigation/clickup-top-bar'),
  examples: [
    {
      id: 'clickup-top-bar',
      component: 'ClickupTopBar',
      title: 'Toolbar with centred search',
      caption: 'Pattern as seen in ClickUp: workspace menu left, one centred search with a ⌘K hint and an AI Mode pill, then quick-create icons and the account at the right.',
      uiSdk: ['button', 'toggle', 'menu', 'dialog', 'command'],
      frame: 'desktop',
      focus: { x: 0, w: 1 },
    },
  ],
})

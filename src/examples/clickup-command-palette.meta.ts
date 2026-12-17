import { defineExamples } from './types'

export default defineExamples({
  slug: 'command-palette',
  load: () => import('./command-palette/clickup-search-ai'),
  examples: [
    {
      id: 'clickup-search-ai',
      component: 'ClickupSearchAi',
      title: 'AI Command Bar',
      caption: 'Pattern as seen in ClickUp: one field searches, runs / commands or asks AI (Tab); source tabs and type chips sit above results showing location and age.',
      uiSdk: ['dialog', 'command', 'toggle', 'button'],
      frame: 'desktop',
      subject: 'Dialog',
      states: ['Open', 'Closed'],
    },
  ],
})

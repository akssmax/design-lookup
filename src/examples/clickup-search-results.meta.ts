import { defineExamples } from './types'

export default defineExamples({
  slug: 'search-results',
  load: () => import('./search-results/clickup-universal-search'),
  examples: [
    {
      id: 'clickup-universal-search',
      component: 'ClickupUniversalSearch',
      title: 'Expanded search with sources',
      caption: 'Pattern as seen in ClickUp: expanded search filters by source (workspace or a connected app) before type chips, over results tagged with location and age.',
      uiSdk: ['command', 'toggle', 'checkbox'],
      frame: 'desktop',
      subject: 'Query bar',
    },
  ],
})

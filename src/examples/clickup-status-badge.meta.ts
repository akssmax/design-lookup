import { defineExamples } from './types'

export default defineExamples({
  slug: 'status-badge',
  load: () => import('./status-badge/clickup-status-pill'),
  examples: [
    {
      id: 'clickup-status-pill',
      component: 'ClickupStatusPill',
      title: 'Solid status pill',
      caption: 'Pattern as seen in ClickUp: short uppercase status names on pills filled with each status colour, each with an icon so the status never rests on colour.',
      uiSdk: [],
      frame: 'component',
    },
  ],
})

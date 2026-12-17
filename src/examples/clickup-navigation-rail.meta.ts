import { defineExamples } from './types'

export default defineExamples({
  slug: 'navigation-rail',
  load: () => import('./navigation-rail/clickup-labelled-rail'),
  examples: [
    {
      id: 'clickup-labelled-rail',
      component: 'ClickupLabelledRail',
      title: 'Global Navigation',
      caption: 'Pattern as seen in ClickUp: a saturated 56px rail with a short label under every icon; Invite and Upgrade sit at the bottom, away from destinations.',
      uiSdk: ['tabs', 'tooltip', 'menu'],
      frame: 'desktop',
      focus: { x: 0, w: 0.45 },
    },
  ],
})

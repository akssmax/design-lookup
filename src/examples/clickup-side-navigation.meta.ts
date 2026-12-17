import { defineExamples } from './types'

export default defineExamples({
  slug: 'side-navigation',
  load: () => import('./side-navigation/clickup-rail-flyout'),
  examples: [
    {
      id: 'clickup-rail-flyout',
      component: 'ClickupRailFlyout',
      title: 'Labelled rail + hover flyout',
      caption: 'Pattern as seen in ClickUp: hovering or focusing a rail item previews its sidebar beside the rail; a click commits it, and leaving the rail goes back.',
      uiSdk: ['tooltip', 'collapsible'],
      frame: 'desktop',
      subject: 'Second panel',
    },
  ],
})

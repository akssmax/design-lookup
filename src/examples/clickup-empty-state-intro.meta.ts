import { defineExamples } from './types'

export default defineExamples({
  slug: 'empty-state',
  load: () => import('./empty-state/clickup-feature-intro'),
  examples: [
    {
      id: 'clickup-feature-intro',
      component: 'ClickupFeatureIntro',
      title: 'First-run feature intro',
      caption: 'Pattern as seen in ClickUp: a feature with nothing in it yet opens on a big headline, a short three-step carousel and one primary action, with a tour as the quiet second choice.',
      uiSdk: ['carousel', 'button'],
      frame: 'desktop',
      subject: 'Intro carousel',
    },
  ],
})

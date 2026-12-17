import { defineExamples } from './types'

export default defineExamples({
  slug: 'empty-state',
  load: () => import('./empty-state/clickup-action-cards'),
  examples: [
    {
      id: 'clickup-action-cards',
      component: 'ClickupActionCards',
      title: 'New channel action cards',
      caption: 'Pattern as seen in ClickUp: a new channel offers three tinted action cards, each an icon, a verb title and one line, with the composer still open below.',
      uiSdk: ['button', 'textarea'],
      frame: 'desktop',
      subject: 'Action cards',
    },
  ],
})

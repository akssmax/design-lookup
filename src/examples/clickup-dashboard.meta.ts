import { defineExamples } from './types'

export default defineExamples({
  slug: 'dashboard',
  load: () => import('./dashboard/clickup-home'),
  examples: [
    {
      id: 'clickup-personal-home',
      component: 'ClickupHome',
      title: 'Personal home cards',
      caption: 'Pattern as seen in ClickUp: a greeting over configurable cards; the Agenda card asks to connect a calendar until one is linked, and the comments card filters by who and by resolved.',
      uiSdk: ['tabs', 'toggle', 'button'],
      frame: 'desktop',
      subject: 'Agenda card',
      states: ['Not connected', 'Connected'],
    },
  ],
})

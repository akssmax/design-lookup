import { defineExamples } from './types'

export default defineExamples({
  slug: 'saved-views',
  load: () => import('./saved-views/clickup-views-bar'),
  examples: [
    {
      id: 'clickup-views-bar',
      component: 'ClickupSavedViewsBar',
      title: 'Views Bar',
      caption: 'Pattern as seen in ClickUp: Overview first, then pinned views in a set order; the rest sit behind "N more", and + View adds a new one.',
      uiSdk: ['tabs', 'menu', 'button'],
      frame: 'desktop',
      subject: 'Views Bar',
    },
  ],
})

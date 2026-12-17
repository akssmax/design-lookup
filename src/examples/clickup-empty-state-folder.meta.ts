import { defineExamples } from './types'

export default defineExamples({
  slug: 'empty-state',
  load: () => import('./empty-state/clickup-empty-folder'),
  examples: [
    {
      id: 'clickup-empty-folder',
      component: 'ClickupEmptyFolder',
      title: 'Empty folder',
      caption: 'Pattern as seen in ClickUp: an empty folder shows a line illustration, one sentence on what to do and a single Create List button.',
      uiSdk: ['button'],
      frame: 'desktop',
      subject: 'Headline',
    },
  ],
})

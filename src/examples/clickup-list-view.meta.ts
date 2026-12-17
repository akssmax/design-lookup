import { defineExamples } from './types'

export default defineExamples({
  slug: 'list-view',
  load: () => import('./list-view/clickup-list'),
  examples: [
    {
      id: 'clickup-list-populated',
      component: 'ClickupGroupedList',
      title: 'Populated list by status',
      caption:
        'Pattern as seen in ClickUp: rows group under solid status pills with counts, with subtask counts, past-due dates in red, tinted label chips, a + column picker and an Add task row closing every group.',
      uiSdk: ['collapsible', 'input', 'button', 'tooltip'],
      frame: 'desktop',
      subject: 'Status group header',
    },
  ],
})

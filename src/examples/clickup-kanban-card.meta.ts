import { defineExamples } from './types'

export default defineExamples({
  slug: 'kanban-card',
  load: () => import('./kanban-card/clickup-card'),
  examples: [
    {
      id: 'clickup-card',
      component: 'ClickupCard',
      title: 'Task card',
      caption:
        'Pattern as seen in ClickUp: rich board cards with location breadcrumb, tags, stacked custom fields and subtask progress over assignees, due date and priority. Customize sets card size and fields.',
      uiSdk: ['popover', 'segmented-control', 'switch', 'progress'],
      frame: 'desktop',
    },
  ],
})

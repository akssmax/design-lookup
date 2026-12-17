import { defineExamples } from './types'

export default defineExamples({
  slug: 'kanban-board',
  load: () => import('./kanban-board/clickup-board'),
  examples: [
    {
      id: 'clickup-board',
      component: 'ClickupBoard',
      title: 'Status columns with inline add',
      caption: 'Pattern as seen in ClickUp: tinted status columns headed by a pill and a count, an Add task line at the foot of each, and a ghost column to add a group.',
      uiSdk: ['button', 'input', 'tooltip'],
      frame: 'desktop',
      subject: 'Status column',
    },
  ],
})

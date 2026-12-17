import { defineExamples } from './types'

export default defineExamples({
  slug: 'task-checklist',
  load: () => import('./record-page/clickup-task-page'),
  examples: [
    {
      id: 'clickup-task-checklist',
      component: 'ClickupTaskChecklist',
      title: 'Inline checklist',
      caption: 'Pattern as seen in ClickUp: a named checklist inside a task with a done count and progress bar, tickable items and an inline Add item field.',
      uiSdk: ['checkbox', 'input'],
      frame: 'component',
      subject: 'Checklist item',
    },
  ],
})

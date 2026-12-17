import { defineExamples } from './types'

export default defineExamples({
  slug: 'activity-feed',
  load: () => import('./record-page/clickup-task-page'),
  examples: [
    {
      id: 'clickup-task-activity',
      component: 'ClickupTaskActivity',
      title: 'Task activity column',
      caption: 'Pattern as seen in ClickUp: a task’s history grouped by date, status changes shown as from → to pills, comments as cards, and a composer with Comment, Post and Email tabs.',
      uiSdk: ['tabs', 'textarea', 'tooltip'],
      frame: 'component',
      subject: 'Date group',
    },
  ],
})

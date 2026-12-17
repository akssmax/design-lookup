import { defineExamples } from './types'

export default defineExamples({
  slug: 'record-page',
  load: () => import('./record-page/clickup-task-page'),
  examples: [
    {
      id: 'clickup-task-page',
      component: 'ClickupTaskPage',
      title: 'Full task page with activity',
      caption:
        'Pattern as seen in ClickUp: content on the left (key facts, fields with empty ones folded away, subtasks, a checklist and attachments) and the activity feed with a comment box on the right, beside a rail of panels.',
      uiSdk: ['tabs', 'checkbox', 'collapsible', 'textarea', 'file-input', 'tooltip'],
      frame: 'desktop',
      subject: 'Property grid',
    },
  ],
})

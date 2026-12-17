import { defineExamples } from './types'

export default defineExamples({
  slug: 'kanban-board',
  load: () => import('./kanban-board/clickup-board-populated'),
  examples: [
    {
      id: 'clickup-board-populated',
      component: 'ClickupBoardPopulated',
      title: 'Populated board with rich cards',
      caption:
        'Pattern as seen in ClickUp: columns washed in their status colour, each headed by a pill and count; cards show where they live, assignee, due date, priority, custom fields, a subtask count and progress.',
      uiSdk: ['progress', 'avatar', 'button', 'tooltip'],
      frame: 'desktop',
      subject: 'Task card',
    },
  ],
})

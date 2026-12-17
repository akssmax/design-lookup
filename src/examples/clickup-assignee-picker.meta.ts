import { defineExamples } from './types'

export default defineExamples({
  slug: 'assignee-picker',
  load: () => import('./assignee-picker/clickup-multi-assignees'),
  examples: [
    {
      id: 'clickup-multi-assignees',
      component: 'ClickupMultiAssignees',
      title: 'Assignees and Teams',
      caption: 'Pattern as seen in ClickUp: the people control on a task assigns one person, several, or a whole Team; search covers both, ticks show who is on it, and picks toggle without closing.',
      uiSdk: ['popover', 'command'],
      frame: 'desktop',
      subject: 'Search box',
      states: ['Open', 'Closed'],
    },
  ],
})

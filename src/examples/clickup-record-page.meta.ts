import { defineExamples } from './types'

export default defineExamples({
  slug: 'record-page',
  load: () => import('./record-page/clickup-task-view'),
  examples: [
    {
      id: 'clickup-task-view',
      component: 'ClickupTaskView',
      title: 'Task view',
      caption: 'Pattern as seen in ClickUp: crumbs and previous/next on top, the title, an AI line and two-column fields on the left, activity beside an icon rail on the right.',
      uiSdk: ['collapsible', 'tooltip', 'textarea'],
      frame: 'desktop',
      subject: 'Record header',
    },
  ],
})

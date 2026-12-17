import { defineExamples } from './types'

export default defineExamples({
  slug: 'timeline-gantt',
  load: () => import('./timeline-gantt/clickup-gantt'),
  examples: [
    {
      id: 'clickup-gantt-split',
      component: 'ClickupGanttSplit',
      title: 'Task tree beside a day timeline',
      caption:
        'Pattern as seen in ClickUp: a collapsible task tree grouped by role beside a day-by-day timeline with week headers, weekend shading, a red today line, status-coloured bars, a dependency and a milestone.',
      uiSdk: ['collapsible', 'menu', 'toggle', 'button', 'tooltip'],
      frame: 'desktop',
      subject: 'Task tree',
    },
  ],
})

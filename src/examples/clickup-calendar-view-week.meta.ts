import { defineExamples } from './types'

export default defineExamples({
  slug: 'calendar-view',
  load: () => import('./calendar-view/clickup-calendar-week'),
  examples: [
    {
      id: 'clickup-calendar-week',
      component: 'ClickupCalendarWeek',
      title: 'Week with unscheduled tray',
      caption: 'Pattern as seen in ClickUp: Day, 4 days, Week and Month periods; blocks sized by time estimate and edged in their status colour, and a tray of unscheduled and overdue tasks to place.',
      uiSdk: ['segmented-control', 'tabs', 'menu'],
      frame: 'desktop',
      subject: 'Day grid',
    },
  ],
})

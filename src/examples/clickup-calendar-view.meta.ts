import { defineExamples } from './types'

export default defineExamples({
  slug: 'calendar-view',
  load: () => import('./calendar-view/clickup-calendar-month'),
  examples: [
    {
      id: 'clickup-calendar-month',
      component: 'ClickupCalendarMonth',
      title: 'Month grid with side trays',
      caption:
        'Pattern as seen in ClickUp: a Sunday-first month grid with today ringed, small coloured interview chips and "+n more", vertical side tabs that open Unscheduled and Overdue trays, and a dismissible promo card.',
      uiSdk: ['menu', 'popover', 'toggle', 'button', 'tooltip'],
      frame: 'desktop',
      subject: 'Month grid',
      states: ['Overdue open', 'Closed'],
    },
  ],
})

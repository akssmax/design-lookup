import { defineExamples } from './types'

export default defineExamples({
  slug: 'timesheet',
  load: () => import('./timesheet/clickup-timesheet'),
  examples: [
    {
      id: 'clickup-weekly-timesheet',
      component: 'ClickupTimesheet',
      title: 'Weekly timesheet grid',
      caption: 'Pattern as seen in ClickUp: tasks down the side, Sunday to Saturday across, hours typed in place, with row and daily totals.',
      uiSdk: ['tabs', 'segmented-control', 'menu', 'input', 'tooltip'],
      frame: 'desktop',
      focus: { x: 0.05, w: 0.65 },
      states: ['Filled', 'Empty'],
    },
  ],
})

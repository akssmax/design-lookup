import { defineExamples } from './types'

export default defineExamples({
  slug: 'status-badge',
  load: () => import('./status-badge/clickup-status-picker'),
  examples: [
    {
      id: 'clickup-status-picker',
      component: 'ClickupStatusPicker',
      title: 'Task status picker',
      caption:
        'Pattern as seen in ClickUp: the solid status pill is the control. It opens a searchable list in Not started, Active, Done and Closed groups, and the check beside it jumps to Complete.',
      uiSdk: ['popover', 'command'],
      frame: 'component',
      subject: 'Container',
      states: ['Open', 'Closed'],
    },
  ],
})

import { defineExamples } from './types'

export default defineExamples({
  slug: 'popover-menu',
  load: () => import('./popover-menu/clickup-status-picker'),
  examples: [
    {
      id: 'clickup-status-picker',
      component: 'ClickupStatusPickerMenu',
      title: 'Status picker',
      caption: 'Pattern as seen in ClickUp: status options grouped into Not started, Active, Done and Closed with dividers; the current one carries a check, and picking one sets it and closes.',
      uiSdk: ['popover', 'listbox'],
      frame: 'component',
      subject: 'Menu surface',
      states: ['Open', 'Closed'],
    },
  ],
})

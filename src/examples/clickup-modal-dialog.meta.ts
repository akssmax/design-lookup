import { defineExamples } from './types'

export default defineExamples({
  slug: 'modal-dialog',
  load: () => import('./modal-dialog/clickup-create-dialog'),
  examples: [
    {
      id: 'clickup-create-dialog',
      component: 'ClickupCreateDialog',
      title: 'Create dialog',
      caption:
        'Pattern as seen in ClickUp: one Create dialog switches Task, Doc, Reminder and more with tabs; a location chip and a name are enough, properties are chips, and a split button creates.',
      uiSdk: ['dialog', 'segmented-control', 'select', 'input', 'menu'],
      frame: 'desktop',
      subject: 'Dialog',
      states: ['Open', 'Closed'],
    },
  ],
})

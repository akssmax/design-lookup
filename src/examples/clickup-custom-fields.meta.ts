import { defineExamples } from './types'

export default defineExamples({
  slug: 'custom-fields',
  load: () => import('./custom-fields/clickup-custom-fields'),
  examples: [
    {
      id: 'clickup-custom-fields',
      component: 'ClickupCustomFields',
      title: 'Fields section in a task',
      caption: 'Pattern as seen in ClickUp: custom values sit in a collapsible Fields section, unset ones read Empty, and + asks where the new field applies before you search a type and name it.',
      uiSdk: ['collapsible', 'popover', 'select', 'command', 'input'],
      frame: 'desktop',
      subject: 'Field type picker',
      states: ['Open', 'Closed'],
    },
  ],
})

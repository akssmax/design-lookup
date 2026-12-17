import { defineExamples } from './types'

export default defineExamples({
  slug: 'property-panel',
  load: () => import('./property-panel/clickup-task-properties'),
  examples: [
    {
      id: 'clickup-task-properties',
      component: 'ClickupTaskProperties',
      title: 'Task fields',
      caption: 'Pattern as seen in ClickUp: fields sit under the title in two label–value columns with icons; unset values read Empty, and hidden and custom fields fold away.',
      uiSdk: ['collapsible'],
      frame: 'desktop',
      subject: 'Property rows',
    },
  ],
})

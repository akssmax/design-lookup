import { defineExamples } from './types'

export default defineExamples({
  slug: 'file-upload',
  load: () => import('./record-page/clickup-task-page'),
  examples: [
    {
      id: 'clickup-task-attachments',
      component: 'ClickupTaskAttachments',
      title: 'Task attachments',
      caption: 'Pattern as seen in ClickUp: attachments sit in the record as file tiles, with an Attach file button and a drop zone beside them.',
      uiSdk: ['file-input'],
      frame: 'component',
      subject: 'Drop zone',
    },
  ],
})

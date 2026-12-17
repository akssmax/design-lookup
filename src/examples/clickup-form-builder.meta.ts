import { defineExamples } from './types'

export default defineExamples({
  slug: 'form-builder',
  load: () => import('./form-builder/clickup-form-builder'),
  examples: [
    {
      id: 'clickup-form-builder',
      component: 'ClickupFormBuilder',
      title: 'Form builder canvas',
      caption: 'Pattern as seen in ClickUp: Build, Settings and Preview tabs over a page rail and a live canvas of two-column fields, a long answer and a file drop zone.',
      uiSdk: ['tabs', 'field', 'input', 'select', 'textarea', 'file-input', 'switch', 'button'],
      frame: 'desktop',
      subject: 'Form canvas',
    },
  ],
})

import { defineExamples } from './types'

export default defineExamples({
  slug: 'ai-suggestions-inline',
  load: () => import('./ai-suggestions-inline/clickup-inline-ai-entry'),
  examples: [
    {
      id: 'clickup-inline-ai-entry',
      component: 'ClickupInlineAiEntry',
      title: 'Write with AI in a task',
      caption: 'Pattern as seen in ClickUp: one muted AI line under the title names concrete outputs, and the empty description offers to write with AI, drafted in place to keep or discard.',
      uiSdk: ['collapsible', 'button'],
      frame: 'desktop',
      subject: 'Empty field AI hint',
      states: ['Empty', 'Draft'],
    },
  ],
})

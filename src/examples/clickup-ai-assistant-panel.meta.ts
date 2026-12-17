import { defineExamples } from './types'

export default defineExamples({
  slug: 'ai-assistant-panel',
  load: () => import('./ai-assistant-panel/clickup-ai-mode-split'),
  examples: [
    {
      id: 'clickup-ai-mode-split',
      component: 'ClickupAiModeSplit',
      title: 'AI split panel',
      caption: 'Pattern as seen in ClickUp: AI Mode opens a panel beside the List, not over it; quick actions fill the empty chat and the context defaults to the List in view.',
      uiSdk: ['toggle', 'segmented-control', 'textarea'],
      frame: 'desktop',
      subject: 'Prompt box',
      states: ['Open', 'Closed'],
    },
  ],
})

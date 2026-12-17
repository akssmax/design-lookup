import { defineExamples } from './types'

export default defineExamples({
  slug: 'ai-prompt-input',
  load: () => import('./ai-prompt-input/clickup-ai-home'),
  examples: [
    {
      id: 'clickup-ai-home',
      component: 'ClickupAiHome',
      title: 'AI home composer',
      caption: 'Pattern as seen in ClickUp: a large rounded composer with Ask and Agents tabs keeps context, skills, model and mic inside the box, with starter cards below.',
      uiSdk: ['segmented-control', 'textarea', 'menu'],
      frame: 'desktop',
      subject: 'Text area',
    },
  ],
})

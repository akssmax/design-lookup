import { defineExamples } from './types'

export default defineExamples({
  slug: 'beta-features',
  load: () => import('./beta-features/clickup-labs'),
  examples: [
    {
      id: 'clickup-labs',
      component: 'ClickupLabs',
      title: 'Labs opt-in page',
      caption: 'Pattern as seen in ClickUp: a join card, four lines on how the programme works, and a list of experiments that each switch on for you alone once you have joined.',
      uiSdk: ['switch', 'button'],
      frame: 'desktop',
      subject: 'Labs hero',
      states: ['Joined', 'Not joined'],
    },
  ],
})

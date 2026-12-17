import { defineExamples } from './types'

export default defineExamples({
  slug: 'upgrade-prompt',
  load: () => import('./upgrade-prompt/clickup-limit-wall'),
  examples: [
    {
      id: 'clickup-limit-wall',
      component: 'ClickupLimitWall',
      title: 'Limit reached',
      caption: 'Pattern as seen in ClickUp: hitting a use-based limit opens a dialog naming the limit, one plan with its price and a full-width button, a feature checklist and Compare all plans.',
      uiSdk: ['dialog', 'meter', 'button'],
      frame: 'desktop',
      subject: 'Dialog',
      states: ['Open', 'Closed'],
    },
  ],
})

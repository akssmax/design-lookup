import { defineExamples } from './types'

export default defineExamples({
  slug: 'list-view',
  load: () => import('./list-view/clickup-scorecard'),
  examples: [
    {
      id: 'clickup-scorecard-list',
      component: 'ClickupScorecard',
      title: 'Scorecard list with star ratings',
      caption: 'Pattern as seen in ClickUp: rows grouped under coloured status headers, with star-rating columns you can set inline, an average score and a short notes column.',
      uiSdk: ['collapsible', 'rating', 'button', 'tooltip'],
      frame: 'desktop',
      subject: 'Rating cell',
    },
  ],
})

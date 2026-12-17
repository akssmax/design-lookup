import { defineExamples } from './types'

export default defineExamples({
  slug: 'agent-gallery',
  load: () => import('./agent-gallery/hubspot-agent-marketplace'),
  examples: [
    {
      id: 'hubspot-agent-marketplace',
      component: 'HubspotAgentMarketplace',
      title: 'Agent marketplace',
      caption:
        'Pattern as seen in HubSpot: a marketplace of pre-built agents; a listing page names the builder, tools and credit price before the one Add agent button, and the instructions stay yours to edit. Neutral look.',
      uiSdk: ['button', 'input'],
      frame: 'desktop',
      subject: 'Listing page',
    },
  ],
})

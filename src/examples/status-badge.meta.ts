import { defineExamples } from './types'

const MENU = ['Closed', 'Open']

export default defineExamples({
  slug: 'status-badge',
  load: () => import('./status-badge'),
  examples: [
    // Variations: neutral skin
    { id: 'subtle-pill', component: 'SubtlePill', title: 'Subtle pill', caption: 'Payment and fulfilment as soft pills on every order row; the icon fills as the order moves on.', uiSdk: [], frame: 'component', subject: 'Container' },
    { id: 'bold-solid', component: 'BoldSolid', title: 'Bold / solid', caption: 'Each incident header leads with a filled state and an icon: Investigating, Monitoring, Resolved.', uiSdk: [], frame: 'component', subject: 'Container' },
    { id: 'dot-text', component: 'DotText', title: 'Dot + text', caption: 'A status page where a small dot carries the tone and plain words carry the meaning.', uiSdk: [], frame: 'component' },
    { id: 'interactive-status', component: 'InteractiveStatus', title: 'Interactive status', caption: 'Each task badge is a button that opens a grouped, searchable list to change the status in place.', uiSdk: ['popover', 'command'], frame: 'component', subject: 'Container', states: MENU },
    // Variants: system skins
    { id: 'atlassian-lozenge', component: 'AtlassianLozenge', title: 'Lozenge', caption: 'Pattern as seen in Atlassian: sentence-case lozenges, subtle and bold, truncating at 200px, with a lozenge dropdown to change status.', uiSdk: ['popover', 'command'], frame: 'component', subject: 'Container', states: MENU },
    { id: 'polaris-badge', component: 'ShopifyAdminBadge', title: 'Badge', caption: 'Pattern as seen in the Shopify admin: Payment and Fulfillment badges in the orders index, with icons that fill as the order progresses.', uiSdk: [], frame: 'component', subject: 'Container' },
    { id: 'geist-status-dot', component: 'GeistStatusDot', title: 'Status dot', caption: 'Pattern as seen in Geist: deployments as a dot and a word; the dot pulses while Queued or Building.', uiSdk: [], frame: 'component' },
    { id: 'primer-state-label', component: 'PrimerStateLabel', title: 'State label', caption: 'Pattern as seen in Primer: a solid Open, Draft, Merged or Closed label leads each pull request.', uiSdk: [], frame: 'component', subject: 'Container' },
  ],
})

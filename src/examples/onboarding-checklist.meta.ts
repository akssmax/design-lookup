import { defineExamples } from './types'

export default defineExamples({
  slug: 'onboarding-checklist',
  load: () => import('./onboarding-checklist'),
  examples: [
    { id: 'home-page-card', component: 'HomePageCard', title: 'Home page card', caption: 'A setup card on Home: tick tasks off, open one to read why it matters and jump to it, or hide the card.', uiSdk: ['accordion', 'checkbox', 'progress', 'button'], frame: 'desktop' },
    { id: 'floating-launcher', component: 'FloatingLauncher', title: 'Floating launcher', caption: 'A corner pill shows 2/5 and opens the checklist over any page, with the next task expanded.', uiSdk: ['collapsible', 'progress', 'button'], frame: 'desktop' },
    { id: 'team-checklist-page', component: 'TeamChecklistPage', title: 'Team checklist page', caption: 'A rollout split into phases; every task has an owner, a due date and a status, and finished ones can be hidden.', uiSdk: ['checkbox', 'switch', 'progress', 'button'], frame: 'desktop' },
    { id: 'polaris-setup-guide', component: 'ShopifyAdminSetupGuide', title: 'Setup guide card', caption: 'Pattern as seen in the Shopify admin: a collapsible, dismissible guide; each step opens to text, an illustration and one action, and ticks only once the work is confirmed.', uiSdk: ['accordion', 'menu', 'progress', 'button'], frame: 'desktop' },
    { id: 'shopify-home-setup', component: 'ShopifyHomeSetup', title: 'Guide cards on Home', caption: 'Pattern as seen in Shopify Admin: separate guide cards show tasks done and the next task, and each can be dismissed.', uiSdk: ['progress', 'button'], frame: 'desktop' },
    { id: 'intercom-messenger-tasks', component: 'IntercomMessengerTasks', title: 'Tasks in the messenger', caption: 'Pattern as seen in Intercom: the corner messenger has a Tasks space with time per step; finishing one opens the next.', uiSdk: ['collapsible', 'tabs', 'progress', 'button'], frame: 'desktop' },
    { id: 'hubspot-checklists', component: 'HubspotChecklists', title: 'Checklists page', caption: 'Pattern as seen in HubSpot: a list of checklists, owned tasks with due dates, a hide-completed switch and a details panel.', uiSdk: ['checkbox', 'switch', 'progress', 'button'], frame: 'desktop' },
  ],
})

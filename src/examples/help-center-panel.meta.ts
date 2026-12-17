import { defineExamples } from './types'

export default defineExamples({
  slug: 'help-center-panel',
  load: () => import('./help-center-panel'),
  examples: [
    { id: 'messenger-with-help-space', component: 'MessengerWithHelpSpace', title: 'Messenger with help space', caption: 'A corner messenger with Home, Messages, Help and News tabs; Help holds searchable collections and articles.', uiSdk: ['popover', 'tabs', 'input', 'button'], frame: 'desktop' },
    { id: 'search-first-widget', component: 'SearchFirstWidget', title: 'Search-first widget', caption: 'The widget opens on search with articles for this page; chat and message options stay below the results.', uiSdk: ['popover', 'input', 'button'], frame: 'desktop' },
    { id: 'header-help-menu', component: 'HeaderHelpMenu', title: 'Header help menu', caption: 'A “?” in the top bar opens help for this page, shortcuts and admin-added resources.', uiSdk: ['menu'], frame: 'desktop' },
    { id: 'salesforce-help-menu', component: 'SalesforceHelpMenu', title: 'Help panel with org resources', caption: 'Pattern as seen in Salesforce: the header “?” opens a Help panel with search, page help and a section of up to 15 admin-added resources.', uiSdk: ['popover', 'tabs', 'input'], frame: 'desktop' },
  ],
})

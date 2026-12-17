import { defineExamples } from './types'

export default defineExamples({
  slug: 'drawer',
  load: () => import('./drawer'),
  examples: [
    { id: 'detail-side-panel', component: 'DetailSidePanel', title: 'Detail side panel', caption: 'Pick an order and its details open on the right; the list stays usable beside it.', uiSdk: ['dialog', 'button', 'tooltip'], frame: 'desktop', subject: 'Panel' },
    { id: 'form-drawer', component: 'FormDrawer', title: 'Form drawer', caption: 'A modal panel with a scrim, a scrolling form and a footer that stays put.', uiSdk: ['dialog', 'field', 'input', 'select', 'radio', 'textarea'], frame: 'desktop', subject: 'Panel' },
    { id: 'navigation-drawer', component: 'NavigationDrawer', title: 'Navigation drawer', caption: 'On a phone the menu button slides the store navigation in from the left; choosing a page closes it.', uiSdk: ['dialog'], frame: 'mobile', subject: 'Panel' },
    { id: 'bottom-sheet', component: 'BottomSheet', title: 'Bottom sheet', caption: 'File actions rise from the bottom; the handle (or ↑ ↓) pulls the sheet up to show details.', uiSdk: ['dialog', 'button'], frame: 'mobile', subject: 'Panel' },
    { id: 'jira-issue-side-panel', component: 'JiraIssueSidePanel', title: 'Issue panel on the board', caption: 'Pattern as seen in Jira: a card opens the issue on the right with no scrim; changing its status moves the card.', uiSdk: ['dialog', 'menu', 'tooltip'], frame: 'desktop', subject: 'Panel' },
    { id: 'hubspot-record-preview', component: 'HubspotRecordPreview', title: 'Record preview', caption: 'Pattern as seen in HubSpot: Preview on a row opens key properties, quick actions and recent activity.', uiSdk: ['dialog', 'button'], frame: 'desktop', subject: 'Panel' },
    { id: 'fluent-overlay-drawer', component: 'FluentOverlayDrawer', title: 'Overlay drawer form', caption: 'Pattern as seen in Fluent: a modal drawer with a scrolling form and the primary action first in a fixed footer.', uiSdk: ['dialog', 'field', 'input', 'checkbox', 'switch'], frame: 'desktop', subject: 'Panel' },
    { id: 'material-navigation-drawer', component: 'MaterialNavigationDrawer', title: 'Modal navigation drawer', caption: 'Pattern as seen in Material 3: a rounded sheet with a section label and a filled pill on the current page.', uiSdk: ['dialog'], frame: 'mobile', subject: 'Panel' },
    { id: 'apple-sheet-detents', component: 'AppleSheetDetents', title: 'Sheet with detents', caption: 'Pattern as seen in Apple’s sheets: a medium-height sheet over a map that stays usable; the grabber pulls it to full height.', uiSdk: ['dialog', 'button', 'input'], frame: 'mobile', subject: 'Panel' },
  ],
})

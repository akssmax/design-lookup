import { defineExamples } from './types'

const APPLIED = ['Filtered', 'Unfiltered']
const OPEN = ['Open', 'Closed']
const SHEET = ['Closed', 'Open']

export default defineExamples({
  slug: 'filters',
  load: () => import('./filters'),
  examples: [
    // Variations: neutral skin
    { id: 'top-filter-bar', component: 'TopFilterBar', title: 'Top filter bar', caption: 'Search, removable pills and Add filter in one strip above the products; the count updates as you filter.', uiSdk: ['input', 'menu', 'popover', 'checkbox'], frame: 'desktop', subject: 'Applied filter pills', states: APPLIED },
    { id: 'side-panel', component: 'SidePanel', title: 'Side panel', caption: 'Grouped checkbox facets with counts beside a catalogue; below 640px the panel opens as a drawer.', uiSdk: ['checkbox', 'collapsible', 'dialog', 'input'], frame: 'desktop', subject: 'Facet groups', focus: { x: 0, w: 0.4 }, states: APPLIED },
    { id: 'condition-builder', component: 'ConditionBuilder', title: 'Condition builder', caption: 'Rows of field, operator and value joined by And, with an Or group nested inside.', uiSdk: ['popover', 'select', 'input', 'button'], frame: 'desktop', subject: 'Condition group', states: OPEN },
    { id: 'drawer-sheet', component: 'DrawerSheet', title: 'Drawer / sheet', caption: 'Quick chips under search; Filters opens every facet in a sheet with a Show results button.', uiSdk: ['dialog', 'input', 'button'], frame: 'mobile', subject: 'Filter chips', states: SHEET },
    // Variants: system skins
    { id: 'polaris-index-filters', component: 'ShopifyAdminIndexFilters', title: 'Index filters', caption: 'Pattern as seen in the Shopify admin: saved-view tabs, search, sort and removable pills; changed filters offer Save as.', uiSdk: ['tabs', 'input', 'menu', 'popover', 'checkbox'], frame: 'desktop', subject: 'Applied filter pills', states: APPLIED },
    { id: 'linear-filter-menu', component: 'LinearFilterMenu', title: 'Type-ahead filter menu', caption: 'Pattern as seen in Linear: F opens a menu you can type into, and each filter reads as a sentence with a switchable operator.', uiSdk: ['command', 'popover', 'checkbox'], frame: 'desktop', subject: 'Applied filter pills', states: ['Filtered', 'Open', 'Unfiltered'] },
    { id: 'carbon-filter-panel', component: 'CarbonFilterPanel', title: 'Multi-category filter panel', caption: 'Pattern as seen in Carbon: categories in a left panel, applied together with Apply filters.', uiSdk: ['checkbox', 'collapsible', 'dialog', 'input'], frame: 'desktop', subject: 'Facet groups', focus: { x: 0, w: 0.4 }, states: APPLIED },
    { id: 'airtable-condition-builder', component: 'AirtableConditionBuilder', title: 'Conditions with groups', caption: 'Pattern as seen in Airtable: "Where field operator value" rows, one And or Or per group, groups nested inside.', uiSdk: ['popover', 'select', 'input'], frame: 'desktop', subject: 'Condition group', states: OPEN },
    { id: 'material-filter-chips-sheet', component: 'MaterialFilterChipsSheet', title: 'Filter chips with bottom sheet', caption: 'Pattern as seen in Material 3: filter chips under search; the full list opens in a modal bottom sheet.', uiSdk: ['dialog', 'input', 'button'], frame: 'mobile', subject: 'Filter chips', states: SHEET },
  ],
})

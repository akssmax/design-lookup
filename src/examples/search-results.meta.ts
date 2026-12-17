import { defineExamples } from './types'

/** Each example also shows while loading and with no results. */
const STATES = ['Results', 'Loading', 'No results']

export default defineExamples({
  slug: 'search-results',
  load: () => import('./search-results'),
  examples: [
    { id: 'ranked-list', component: 'RankedList', title: 'Ranked list', caption: 'Help articles ranked by relevance as you type, with marked matches, snippets and labels like Most viewed.', uiSdk: ['input', 'pagination'], frame: 'desktop', states: STATES },
    { id: 'grouped-by-type', component: 'GroupedByType', title: 'Grouped by type', caption: 'Tabs with live counts per type; All shows the top matches of each type with a See all link.', uiSdk: ['input', 'tabs', 'button'], frame: 'desktop', states: STATES },
    { id: 'faceted-results-page', component: 'FacetedResultsPage', title: 'Faceted results page', caption: 'Checkbox facets with counts, a sort and numbered pages beside the results; facets move into a popover when narrow.', uiSdk: ['input', 'checkbox', 'select', 'pagination', 'popover'], frame: 'desktop', focus: { x: 0, w: 0.45 }, states: STATES },
    { id: 'notion-search-window', component: 'NotionSearchWindow', title: 'Search window', caption: 'Pattern as seen in Notion: a search window over the page with an Ask AI entry, filter chips and labelled page results.', uiSdk: ['input', 'menu', 'button'], frame: 'desktop', states: STATES },
    { id: 'slack-search-results', component: 'SlackSearchResults', title: 'Results by type', caption: 'Pattern as seen in Slack: a type list with counts beside the results, and From, In and Date filters above them.', uiSdk: ['input', 'tabs', 'menu', 'select'], frame: 'desktop', states: STATES },
    { id: 'salesforce-top-results', component: 'SalesforceTopResults', title: 'Top Results page', caption: 'Pattern as seen in Salesforce: a scope picker before the field, and Top Results grouped by object in order of use.', uiSdk: ['select', 'input', 'tabs'], frame: 'desktop', states: STATES },
    { id: 'govuk-site-search', component: 'GovukSiteSearch', title: 'Site search finder', caption: 'Pattern as seen in GOV.UK: a labelled search box, filters in a “Filter and sort” expander, a document list and next/previous links.', uiSdk: ['input', 'collapsible', 'select', 'checkbox', 'pagination'], frame: 'desktop', states: STATES },
    { id: 'github-code-search-results', component: 'GithubCodeSearchResults', title: 'Code search results', caption: 'Pattern as seen in GitHub: result types and languages in a sidebar; a language writes language: into the query.', uiSdk: ['input', 'tabs', 'select'], frame: 'desktop', focus: { x: 0, w: 0.5 }, states: STATES },
  ],
})

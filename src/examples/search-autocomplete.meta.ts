import { defineExamples } from './types'

export default defineExamples({
  slug: 'search-autocomplete',
  load: () => import('./search-autocomplete'),
  examples: [
    { id: 'dropdown-suggestions', component: 'DropdownSuggestions', title: 'Dropdown suggestions', caption: 'Focus shows recent searches; typing splits “search for this text” from jump-to issues, people and projects. Enter searches.', uiSdk: ['autocomplete', 'select'], frame: 'desktop', subject: 'Search field' },
    { id: 'full-screen-search-view', component: 'FullScreenSearchView', title: 'Full-screen search view', caption: 'Tapping the bar opens a search view over the whole screen with recents, completions and files.', uiSdk: ['dialog', 'command'], frame: 'mobile', subject: 'Search field' },
    { id: 'destination-picker', component: 'DestinationPicker', title: 'Destination picker', caption: 'Places come with their region so look-alikes are clear; picking one opens the dates step.', uiSdk: ['autocomplete', 'popover', 'select'], frame: 'desktop', subject: 'Search field' },
    { id: 'github-search-suggestions', component: 'GithubSearchSuggestions', title: 'Search with suggestions', caption: 'Pattern as seen in GitHub: press / to focus a repo-scoped search with recents, saved queries, qualifier completion and jump-to repos and files.', uiSdk: ['autocomplete'], frame: 'desktop', subject: 'Search field' },
    { id: 'google-workspace-gmail-search', component: 'GoogleWorkspaceGmailSearch', title: 'Mail search', caption: 'Pattern as seen in Gmail: suggestions mix contacts, labels and messages, options open advanced fields, and chips refine the results.', uiSdk: ['autocomplete', 'popover', 'menu', 'toggle', 'checkbox', 'input'], frame: 'desktop', subject: 'Search field' },
    { id: 'material-search-view', component: 'MaterialSearchView', title: 'Search bar and search view', caption: 'Pattern as seen in Material 3: a pill search bar opens a full-screen view; the arrow (or →) copies a suggestion into the field.', uiSdk: ['dialog', 'command'], frame: 'mobile', subject: 'Search field' },
    { id: 'airbnb-destination-search', component: 'AirbnbDestinationSearch', title: 'Destination field', caption: 'Pattern as seen in Airbnb: a segmented search bar where picking a place moves straight on to a date range, then guests.', uiSdk: ['autocomplete', 'popover', 'calendar'], frame: 'desktop', subject: 'Search field' },
  ],
})

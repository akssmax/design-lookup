import { defineExamples } from './types'

export default defineExamples({
  slug: 'search',
  load: () => import('./search'),
  examples: [
    { id: 'inline-field', component: 'InlineField', title: 'Inline field', caption: 'A search box in the table toolbar filters customers as you type; Esc or the clear button empties it.', uiSdk: ['input', 'button', 'tooltip'], frame: 'desktop', subject: 'Search field' },
    { id: 'global-search-overlay', component: 'GlobalSearchOverlay', title: 'Global search overlay', caption: 'The header field (/) opens a panel with a scope switch, recent searches and grouped matches across the app.', uiSdk: ['command', 'segmented-control', 'button'], frame: 'desktop', subject: 'Search field' },
    { id: 'expanding-search', component: 'ExpandingSearch', title: 'Expanding search', caption: 'The search icon grows into a full search view with recent searches, then live matches.', uiSdk: ['input', 'button', 'tooltip'], frame: 'mobile' },
    { id: 'github-search-bar', component: 'GithubSearchBar', title: 'Search bar with suggestions', caption: 'Pattern as seen in GitHub: a removable repo scope, recents, repositories to jump to, saved queries and qualifier completion.', uiSdk: ['command', 'button', 'tooltip'], frame: 'desktop', subject: 'Search field' },
    { id: 'slack-search-modifiers', component: 'SlackSearchModifiers', title: 'Search with modifiers', caption: 'Pattern as seen in Slack: from:, in: and during: chips narrow the search, and each completes people, channels or dates.', uiSdk: ['command', 'button'], frame: 'desktop', subject: 'Search field' },
    { id: 'apple-search-scope-tokens', component: 'AppleSearchScopeTokens', title: 'Scope bar and tokens', caption: 'Pattern as seen in Apple HIG: a scope bar switches mailboxes, and suggestions turn into tokens that narrow the results.', uiSdk: ['input', 'segmented-control', 'button'], frame: 'mobile', subject: 'Search field' },
  ],
})

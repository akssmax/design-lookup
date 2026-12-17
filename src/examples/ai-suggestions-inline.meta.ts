import { defineExamples } from './types'

export default defineExamples({
  slug: 'ai-suggestions-inline',
  load: () => import('./ai-suggestions-inline'),
  examples: [
    { id: 'code-ghost-text', component: 'CodeGhostText', title: 'Code ghost text', caption: 'A SQL report query: grey code after the caret, three alternatives, Tab accepts, Ctrl+→ takes one word.', uiSdk: ['textarea', 'toolbar', 'switch'], frame: 'desktop', subject: 'Ghost text' },
    { id: 'prose-ghost-text', component: 'ProseGhostText', title: 'Prose ghost text', caption: 'A CRM email reply finishes the sentence in a few grey words; Tab accepts, typing through keeps it.', uiSdk: ['textarea', 'switch', 'tooltip'], frame: 'desktop', subject: 'Ghost text' },
    { id: 'next-edit-suggestion', component: 'NextEditSuggestion', title: 'Next edit suggestion', caption: 'After a rename, a gutter arrow marks the next line to change; Tab jumps there, Tab again accepts.', uiSdk: ['textarea', 'switch'], frame: 'desktop', subject: 'Next edit marker' },
    { id: 'github-copilot-ghost-text', component: 'GithubCopilotGhostText', title: 'Code suggestions', caption: 'Pattern as seen in GitHub Copilot: a comment becomes a function body; a small toolbar cycles alternatives and accepts a word at a time.', uiSdk: ['textarea', 'toolbar', 'menu'], frame: 'desktop', subject: 'Ghost text' },
    { id: 'gmail-smart-compose', component: 'GmailSmartCompose', title: 'Smart compose', caption: 'Pattern as seen in Gmail: short phrase completions in a compose window, with separate switches for suggestions and personalization.', uiSdk: ['textarea', 'popover', 'switch'], frame: 'desktop', subject: 'Ghost text' },
    { id: 'vscode-next-edit-suggestions', component: 'VscodeNextEditSuggestions', title: 'Next edit suggestions', caption: 'Pattern as seen in VS Code: a gutter arrow plus a floating − / + preview of the edit; snooze from the status bar.', uiSdk: ['textarea', 'menu'], frame: 'desktop', subject: 'Next edit marker' },
    { id: 'cursor-tab', component: 'CursorTab', title: 'Tab to accept, Tab to jump', caption: 'Pattern as seen in Grok Build (formerly Cursor): a multi-line grey edit, then a bottom prompt to jump to the next edit in another file.', uiSdk: ['textarea', 'menu'], frame: 'desktop' },
  ],
})

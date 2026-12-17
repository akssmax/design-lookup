import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const contentRules: DesignRule[] = [
  {
    slug: 'microcopy-clarity',
    title: 'Clear microcopy',
    category: 'content',
    principle: 'Label buttons, fields and messages with plain words that say exactly what happens.',
    rationale:
      'People read interface text in fragments, mid-task, often in a second language. Specific verbs ("Send invoice") let them act without reading the surrounding paragraph, while vague ones ("OK", "Submit") force them to work it out. Error messages that name the problem and the fix turn a dead end into a next step.',
    howToApply: [
      'Start buttons with a verb and name the object.',
      'Write errors as what went wrong, then how to fix.',
      'Use your users’ words, not internal names.',
      'Use sentence case and keep labels short.',
    ],
    pitfalls: [
      '"Submit", "OK" and "Yes" as button labels',
      'Errors like "Invalid input" or "Error 422"',
      'Jokey copy in serious moments',
    ],
    checks: [
      'Primary buttons start with a verb and name the object or outcome',
      'No button is labelled only "OK", "Submit" or "Yes" in a dialog that changes data',
      'Every error message says what went wrong and how to fix it',
      'No raw error codes or internal identifiers are shown without a human explanation',
    ],
    example: ruleExamples['microcopy-clarity'],
    appliesTo: ['confirm-destructive', 'modal-dialog', 'inline-validation', 'error-page', 'toast', 'empty-state', 'form-layout'],
    references: [
      { label: 'NN/g: Error message guidelines', url: 'https://www.nngroup.com/articles/error-message-guidelines/' },
      { label: 'GOV.UK: Writing for user interfaces', url: 'https://www.gov.uk/service-manual/design/writing-for-user-interfaces' },
    ],
  },
  {
    slug: 'empty-state-design',
    title: 'Designed empty states',
    category: 'content',
    principle: 'When there’s nothing to show, explain why and offer the next step.',
    rationale:
      'An empty screen is ambiguous: is it broken, still loading, filtered out, or just new? People need to know which, because each needs a different action. Empty states are also the moment new users learn what a feature is for, so a good one teaches and invites action at the same time.',
    howToApply: [
      'Tell first-use, no-results, cleared and no-access states apart.',
      'Give first use one sentence and one primary action.',
      'Show active filters with a way to clear them.',
      'Keep page headers and filters in place.',
    ],
    pitfalls: [
      'A blank table with only column headers',
      '"No data" with no explanation or action',
      'Huge illustrations pushing the action below the fold',
    ],
    checks: [
      'Every list, table and board has an empty state with a message and action',
      'No-results states show the active query or filters and a way to clear them',
      'First-use and no-results empty states use different copy',
      'The empty state’s primary action is visible without scrolling at 1280×720',
    ],
    example: ruleExamples['empty-state-design'],
    appliesTo: ['empty-state', 'data-table', 'search-results', 'kanban-board', 'notifications-inbox', 'dashboard', 'filters'],
    references: [
      { label: 'NN/g: Designing empty states in complex applications', url: 'https://www.nngroup.com/articles/empty-state-interface-design/' },
      { label: 'Carbon: Empty states pattern', url: 'https://carbondesignsystem.com/patterns/empty-states-pattern/' },
    ],
  },
  {
    slug: 'realistic-sample-content',
    title: 'Design with realistic content',
    category: 'content',
    principle: 'Design and test with believable content, including long, empty and messy values.',
    rationale:
      'Lorem ipsum and "John Doe" hide the problems real content creates: long German words, 40-character project names, numbers in the millions, missing avatars. Layouts that look perfect with tidy placeholder text break the moment real data arrives. Realistic content also helps reviewers judge whether the screen actually answers the user’s question.',
    howToApply: [
      'Use plausible names, amounts and dates for the domain.',
      'Include the longest name, an empty field and a huge number.',
      'Mix text lengths to test truncation and wrapping.',
      'Never use real customer data in mockups.',
    ],
    pitfalls: [
      'Lorem ipsum in headings and buttons',
      'Every row the same length',
      'Round numbers that hide alignment issues',
    ],
    checks: [
      'No "Lorem ipsum" or "placeholder" text in shipped UI, demos or screenshots',
      'Long text fields truncate with an ellipsis and expose the full value (tooltip or detail)',
      'Each mock list includes a long value, an empty value and a large number',
      'Sample people use varied, plausible names rather than "John Doe" or "User 1"',
    ],
    example: ruleExamples['realistic-sample-content'],
    appliesTo: ['data-table', 'dashboard', 'kanban-card', 'list-view', 'avatar-group', 'activity-feed', 'pricing-table'],
    references: [
      { label: 'NN/g: Data tables', url: 'https://www.nngroup.com/articles/data-tables/' },
      { label: 'GOV.UK: Writing for user interfaces', url: 'https://www.gov.uk/service-manual/design/writing-for-user-interfaces' },
    ],
  },
]

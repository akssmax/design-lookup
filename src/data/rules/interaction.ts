import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const interactionRules: DesignRule[] = [
  {
    slug: 'undo-over-confirm',
    title: 'Undo instead of "Are you sure?"',
    category: 'interaction',
    principle: 'For everyday actions, offer undo afterwards instead of asking “Are you sure?”',
    rationale:
      'Confirmation dialogs become a habit: people click "Yes" without reading, so they stop protecting anyone while still slowing everyone down. Undo matches how people work: act quickly, and fix it if it was wrong. Reserve confirmation for actions that truly cannot be reversed, and make those rare enough that people actually read them.',
    howToApply: [
      'Make delete, archive and move reversible.',
      'Show an Undo toast for 5–10 seconds.',
      'Confirm only irreversible, high-impact actions.',
      'Ask people to type the name for very destructive deletes.',
    ],
    pitfalls: [
      'Confirm dialogs on easily recoverable actions',
      'Undo toasts that vanish in two seconds',
      'Generic "Are you sure?" text',
    ],
    checks: [
      'Reversible actions (archive, move, delete-to-trash) show an Undo action instead of a confirm dialog',
      'Undo toasts stay at least 5 seconds and pause on hover or focus',
      'Confirm dialogs name the item and consequence; the button is a verb, not OK',
    ],
    example: ruleExamples['undo-over-confirm'],
    appliesTo: ['toast', 'confirm-destructive', 'bulk-actions', 'list-view', 'kanban-board', 'notifications-inbox'],
    references: [
      { label: 'A List Apart: Never use a warning when you mean undo', url: 'https://alistapart.com/article/neveruseawarning/' },
      { label: 'NN/g: Confirmation dialogs', url: 'https://www.nngroup.com/articles/confirmation-dialog/' },
    ],
  },
  {
    slug: 'optimistic-ui',
    title: 'Optimistic UI',
    category: 'interaction',
    principle: 'Show the result of likely-to-succeed actions immediately; fix up quietly if needed.',
    rationale:
      'Most actions such as liking, ticking a checkbox, renaming or moving a card succeed nearly every time. Waiting for the server makes the product feel slow for no benefit. Updating the screen first keeps it under the instant-feeling threshold; the cost is having to handle the rare failure clearly.',
    howToApply: [
      'Use it for small, frequent, low-risk actions.',
      'Roll back visibly with a retry action on failure.',
      'Show a subtle pending hint for slow syncs.',
      'Never use it for payments or irreversible actions.',
    ],
    pitfalls: [
      'Rolling back without telling the user',
      'Optimistically showing a payment as complete',
      'Conflicts from several people editing, with no merge or warning',
    ],
    checks: [
      'Toggling, reordering and renaming update the UI within 100ms without waiting for the network',
      'A failed optimistic update reverts the change and shows an error with retry',
      'Payments and sends to other people are never shown as complete before server confirmation',
    ],
    example: ruleExamples['optimistic-ui'],
    appliesTo: ['kanban-board', 'kanban-card', 'inline-edit', 'list-view', 'comments-mentions', 'activity-feed'],
    references: [{ label: 'NN/g: Response times, the 3 important limits', url: 'https://www.nngroup.com/articles/response-times-3-important-limits/' }],
  },
  {
    slug: 'skeletons-over-spinners',
    title: 'Skeletons over spinners',
    category: 'interaction',
    principle: 'While content loads, show a grey outline of the coming layout, not a spinner.',
    rationale:
      'A skeleton tells people what is coming and where, so they can orient themselves before the data arrives. It also prevents the layout from jumping when content loads. A centred spinner says only "wait", gives no sense of progress and often feels longer.',
    howToApply: [
      'Match skeleton shapes to the real layout.',
      'Show skeletons only for loads over about 300ms.',
      'Keep loaded parts like headers and filters usable.',
      'Mark loading regions with aria-busy="true".',
    ],
    pitfalls: [
      'Skeletons that look nothing like the final content',
      'A full-page skeleton for a small update',
      'Skeletons that never resolve when the request fails',
    ],
    checks: [
      'Loading regions show placeholders matching the final layout, not a centred spinner alone',
      'Content loading does not cause layout shift (CLS under 0.1)',
      'Loading regions have aria-busy="true" while loading',
      'Skeleton animation is disabled under prefers-reduced-motion',
    ],
    example: ruleExamples['skeletons-over-spinners'],
    appliesTo: ['skeleton-loading', 'data-table', 'dashboard', 'list-view', 'activity-feed', 'search-results'],
    references: [{ label: 'NN/g: Skeleton screens 101', url: 'https://www.nngroup.com/articles/skeleton-screens/' }],
  },
  {
    slug: 'defaults-matter',
    title: 'Defaults matter',
    category: 'interaction',
    principle: 'Most people keep pre-selected values, so choose defaults that are safe and helpful.',
    rationale:
      'Defaults are the most powerful design decision in a form, because the majority of people never change them. A good default saves effort and guides people to a sensible choice; a self-serving one (pre-ticked marketing consent) quietly works against them and may break privacy law. Defaults should be the best guess for this user right now.',
    howToApply: [
      'Pre-fill the most common or recently used value.',
      'Default to the safest option for privacy and cost.',
      'Leave consent boxes unticked.',
      'Default views to the most useful sort and scope.',
    ],
    pitfalls: [
      'Pre-ticked newsletter or data-sharing checkboxes',
      'Defaulting to the most expensive plan or add-on',
      'No defaults at all, forcing people to configure everything',
    ],
    checks: [
      'Consent and marketing checkboxes are unchecked by default',
      'Date pickers default to today or the most relevant date, never 1970',
      'Optional paid add-ons are not pre-selected',
      'Sharing and visibility settings default to the least public option',
    ],
    example: ruleExamples['defaults-matter'],
    appliesTo: ['form-layout', 'settings-page', 'checkout', 'billing-plan', 'invite-members', 'date-range-picker', 'sort'],
    references: [{ label: 'NN/g: The power of defaults', url: 'https://www.nngroup.com/articles/the-power-of-defaults/' }],
  },
  {
    slug: 'keyboard-first',
    title: 'Keyboard first',
    category: 'interaction',
    principle: 'Everything works by keyboard, and frequent actions in power tools have shortcuts.',
    rationale:
      'Keyboard access is a hard requirement for people who cannot use a mouse, including many screen reader users. It is also how experts move fast: tools like issue trackers and email clients win loyal users with single-key shortcuts and a command palette. Designing for the keyboard first also tends to produce clearer focus order and structure.',
    howToApply: [
      'Make everything reachable by Tab and operable by Enter.',
      'Use arrow keys inside menus, tabs and grids.',
      'Offer a ⌘K palette and a "?" shortcut sheet.',
      'Keep single-key shortcuts from firing inside text fields.',
    ],
    pitfalls: [
      'Clickable divs that cannot be focused',
      'Keyboard traps in modals or embedded widgets',
      'Shortcuts that clash with browser or screen reader keys',
    ],
    checks: [
      'All interactive elements are reachable by Tab and operable by Enter or Space',
      'Escape closes dialogs, menus and popovers and returns focus to the trigger',
      'Composite widgets (tabs, menus, grids) use roving tabindex with arrow-key navigation',
      'Single-character shortcuts can be turned off or remapped, and do not fire inside text inputs',
    ],
    example: ruleExamples['keyboard-first'],
    appliesTo: ['command-palette', 'keyboard-shortcuts', 'data-table', 'list-view', 'kanban-board', 'popover-menu', 'tabs', 'modal-dialog'],
    references: [
      { label: 'WCAG 2.2: Keyboard (2.1.1)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html' },
      { label: 'WAI-ARIA APG: Keyboard interface', url: 'https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/' },
    ],
  },
]

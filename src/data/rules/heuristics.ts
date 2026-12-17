import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

/**
 * Jakob Nielsen's 10 usability heuristics (NN/g), in order, explained in our own words.
 */
export const heuristicRules: DesignRule[] = [
  {
    slug: 'feedback-and-system-status',
    title: 'Visibility of system status',
    category: 'heuristics',
    principle: 'Every action gets a visible response, and the system always shows its state.',
    rationale:
      'Heuristic #1. Without feedback, people cannot tell whether a click worked, so they click again, wait, or give up. Clear status (saving, saved, failed, offline, 3 of 10 done) builds trust and lets people plan their next move. It is the first of Nielsen’s ten usability heuristics for good reason.',
    howToApply: [
      'Show pressed, loading, success and error states for actions.',
      'Show save status near the content.',
      'Announce async results in a polite live region.',
      'Mark where people are: nav item, step, filter count.',
    ],
    pitfalls: [
      'Silent failures, where the UI looks saved but is not',
      'Status messages that disappear before people can read them',
      'Spinners with no end and no explanation',
    ],
    checks: [
      'Every form submit shows a busy state and then a success or error message',
      'Async status messages are in an aria-live region',
      'The current navigation item has aria-current and a visible selected style',
      'Failed saves keep the user’s input and show a retry action',
    ],
    example: ruleExamples['feedback-and-system-status'],
    appliesTo: ['toast', 'progress-indicator', 'inline-edit', 'file-upload', 'csv-import', 'stepper-wizard', 'notifications-inbox', 'presence'],
    references: [
      { label: 'NN/g: Visibility of system status', url: 'https://www.nngroup.com/articles/visibility-system-status/' },
      { label: 'NN/g: 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
    ],
  },
  {
    slug: 'match-real-world',
    title: 'Match between the system and the real world',
    category: 'heuristics',
    principle: 'Use the user’s words and real-world order, not the system’s internal terms.',
    rationale:
      'Heuristic #2. People understand a product by mapping it onto things they already know: their job, their paperwork, everyday objects. Internal jargon, database field names and an order that follows the code rather than the task force them to translate, which is slow and error-prone. Words, icons and sequences taken from the user’s world make the interface feel obvious.',
    howToApply: [
      'Use the terms users say in interviews and tickets.',
      'Order fields the way the real task happens.',
      'Use metaphors only where behaviour truly matches.',
      'Format dates, money and units for the user’s locale.',
    ],
    pitfalls: [
      'Showing enum values or IDs as labels ("STATUS_3", "usr_8f2a")',
      'Technical error codes shown to non-technical people',
      'Forms ordered by database schema rather than by task',
    ],
    checks: [
      'No label shows a raw enum, field name or ID without a readable name',
      'Dates, numbers and currency are formatted for the user’s locale',
      'Form fields follow the order of the matching real-world document or task',
      'Icons used for actions match their common real-world meaning (trash = delete, pencil = edit)',
    ],
    example: ruleExamples['match-real-world'],
    appliesTo: ['form-layout', 'status-badge', 'error-page', 'approval-workflow', 'checkout', 'data-table', 'audit-log'],
    references: [
      { label: 'NN/g: 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
      { label: 'NN/g: Match between system and real world', url: 'https://www.nngroup.com/articles/match-system-real-world/' },
    ],
  },
  {
    slug: 'user-control-freedom',
    title: 'User control and freedom',
    category: 'heuristics',
    principle: 'Always give people a clear way out: cancel, back, undo or close.',
    rationale:
      'Heuristic #3. People often take actions by mistake or change their mind halfway. If there is no obvious exit, they feel trapped and become afraid to explore. Easy undo, back and cancel make people confident enough to try things, which is how they learn a product.',
    howToApply: [
      'Give every overlay a visible Cancel or Close; support Escape.',
      'Support Undo for edits, moves and deletes.',
      'Keep browser Back working by storing view state in the URL.',
      'Let people stop long-running jobs.',
    ],
    pitfalls: [
      'Modals with no close button',
      'Wizards where Back erases earlier answers',
      'Imports or uploads that can’t be cancelled',
    ],
    checks: [
      'Every modal, drawer and popover has a visible close and closes on Escape',
      'Multi-step flows have a Back action that keeps entered data',
      'Filters, tabs and selections live in the URL so browser Back restores them',
      'Long-running operations (upload, import, export) show a Cancel action',
    ],
    example: ruleExamples['user-control-freedom'],
    appliesTo: ['modal-dialog', 'drawer', 'stepper-wizard', 'toast', 'file-upload', 'csv-import', 'confirm-destructive', 'checkout'],
    references: [
      { label: 'NN/g: 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
      { label: 'NN/g: User control and freedom', url: 'https://www.nngroup.com/articles/user-control-and-freedom/' },
    ],
  },
  {
    slug: 'consistency',
    title: 'Consistency and standards',
    category: 'heuristics',
    principle: 'The same thing should look and behave the same way everywhere.',
    rationale:
      'Heuristic #4. Once people learn how one screen works, they expect the next to work the same way. Inconsistency forces them to re-learn and makes them doubt what they already know. Internal consistency (within your product) and external consistency (with platform conventions) both reduce mistakes and make the product feel trustworthy.',
    howToApply: [
      'Use one name per concept across the product.',
      'Keep dialog button order and wording identical.',
      'Build from shared components, not one-off variants.',
      'Keep shortcuts and gestures the same across views.',
    ],
    pitfalls: [
      'Primary button switching sides between dialogs',
      '"Delete", "Remove" and "Trash" for one action',
      'Different date formats on different screens',
    ],
    checks: [
      'Dialog button order is identical across the product',
      'Each concept has exactly one name in the UI copy',
      'Dates use a single format per locale across all screens',
      'Equivalent actions use the same icon everywhere',
    ],
    example: ruleExamples['consistency'],
    appliesTo: ['modal-dialog', 'confirm-destructive', 'app-shell', 'status-badge', 'keyboard-shortcuts', 'settings-page'],
    references: [{ label: 'NN/g: Consistency and standards', url: 'https://www.nngroup.com/articles/consistency-and-standards/' }],
  },
  {
    slug: 'error-prevention',
    title: 'Error prevention',
    category: 'heuristics',
    principle: 'Design so mistakes are hard to make, rather than explaining them afterwards.',
    rationale:
      'Heuristic #5. Good error messages help, but every error still costs time and confidence. Slips (doing the wrong thing by accident) are prevented with constraints, good defaults and spacing; mistakes (the wrong plan) are prevented with clear information before the decision. Constraints that make invalid input impossible beat validation that rejects it.',
    howToApply: [
      'Use pickers and constrained inputs where free text invites errors.',
      'Disable invalid options and explain why.',
      'Validate when a field is left, not on every keystroke.',
      'Show a summary before costly or irreversible actions.',
    ],
    pitfalls: [
      'Rejecting phone numbers because of spaces or dashes',
      'Validation that fires while the user is still typing the first character',
      'Disabled submit buttons with no explanation of what is missing',
    ],
    checks: [
      'Inline validation runs on blur or after a pause, not on the first keystroke',
      'Number, card and phone inputs accept spaces and dashes',
      'Disabled buttons have a visible or accessible explanation of what is needed',
      'Actions that charge money or delete data show a summary before confirming',
    ],
    example: ruleExamples['error-prevention'],
    appliesTo: ['form-layout', 'inline-validation', 'date-range-picker', 'checkout', 'confirm-destructive', 'csv-import', 'permissions-matrix'],
    references: [
      { label: 'NN/g: Preventing user errors (slips)', url: 'https://www.nngroup.com/articles/slips/' },
      { label: 'WCAG 2.2: Error prevention (3.3.4)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html' },
    ],
  },
  {
    slug: 'recognition-over-recall',
    title: 'Recognition rather than recall',
    category: 'heuristics',
    principle: 'Let people pick from visible options instead of remembering commands or values.',
    rationale:
      'Heuristic #6. Recognising something you see is much easier than recalling it from memory, because the visible option itself acts as a cue. Menus, recent items, autocomplete and visible labels all trade memory work for a glance. This is why command palettes show suggestions and why icon-only toolbars are harder than labelled ones.',
    howToApply: [
      'Show recent and suggested items before people type.',
      'Autocomplete names, tags and assignees.',
      'Keep field labels visible; never rely on placeholders.',
      'Show shortcuts beside menu items.',
    ],
    pitfalls: [
      'Icon-only toolbars without tooltips or labels',
      'Placeholder text used as the field label',
      'Empty search boxes with no hint of what can be searched',
    ],
    checks: [
      'Every input has a persistent visible label (not only a placeholder)',
      'Icon-only buttons have an accessible name and a tooltip',
      'Search and pickers show recent or suggested items when opened empty',
      'Applied filters are visible as chips or a summary without opening a menu',
    ],
    example: ruleExamples['recognition-over-recall'],
    appliesTo: ['command-palette', 'search', 'assignee-picker', 'filters', 'keyboard-shortcuts', 'saved-views', 'popover-menu'],
    references: [{ label: 'NN/g: Recognition vs. recall', url: 'https://www.nngroup.com/articles/recognition-and-recall/' }],
  },
  {
    slug: 'flexibility-efficiency',
    title: 'Flexibility and efficiency of use',
    category: 'heuristics',
    principle: 'Keep the simple path simple and add shortcuts that let experts go faster.',
    rationale:
      'Heuristic #7. The same screen serves people on their first day and people on their thousandth. Accelerators such as keyboard shortcuts, bulk actions, saved views and templates are invisible to novices but save experts hours. Letting people tailor frequent actions respects how differently they work.',
    howToApply: [
      'Add shortcuts and a command palette for frequent actions.',
      'Offer bulk actions wherever people act on many items.',
      'Let people save views and start from templates.',
      'Give every shortcut a visible, clickable equivalent.',
    ],
    pitfalls: [
      'Features reachable only by a shortcut or hidden gesture',
      'No bulk actions in large enterprise lists',
      'Customisation so heavy that every screen differs',
    ],
    checks: [
      'Lists and tables with more than 20 items support multi-select and bulk actions',
      'Frequent actions have keyboard shortcuts, and each shortcut is shown in a tooltip or menu',
      'Every shortcut action is also available through a visible control',
      'Users can save a filtered view and return to it',
    ],
    example: ruleExamples['flexibility-efficiency'],
    appliesTo: ['keyboard-shortcuts', 'command-palette', 'bulk-actions', 'saved-views', 'data-table', 'list-view', 'custom-fields'],
    references: [
      { label: 'NN/g: 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
      { label: 'NN/g: Flexibility and efficiency of use', url: 'https://www.nngroup.com/articles/flexibility-efficiency-heuristic/' },
    ],
  },
  {
    slug: 'aesthetic-minimalist',
    title: 'Aesthetic and minimalist design',
    category: 'heuristics',
    principle: 'Show only what helps with the task; everything extra competes for attention.',
    rationale:
      'Heuristic #8. Every element on a screen takes a little attention, so irrelevant or rarely needed information quietly drowns out the important parts. Minimalist does not mean empty or flat: it means each element earns its place. Cutting the noise makes the real signal easier to find and the product feel calmer.',
    howToApply: [
      'Ask whether each element helps this screen’s task.',
      'Move rarely needed information behind a details view.',
      'Cut decorative chrome that carries no meaning.',
      'Remove intro paragraphs and repeated instructions.',
    ],
    pitfalls: [
      'Dashboards showing every available metric',
      'Marketing banners and tips inside working screens',
      'Minimalism that hides essential labels or controls behind icons',
    ],
    checks: [
      'Working screens contain no promotional banners unrelated to the current task',
      'Each card or panel has one clear purpose described by its heading',
      'Icon-only controls are limited to universally understood actions and all have accessible names',
      'Decorative images have empty alt text and are not the largest element on task screens',
    ],
    example: ruleExamples['aesthetic-minimalist'],
    appliesTo: ['dashboard', 'page-header', 'master-detail', 'settings-page', 'kanban-card', 'ai-assistant-panel'],
    references: [
      { label: 'NN/g: 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
      { label: 'NN/g: Aesthetic and minimalist design', url: 'https://www.nngroup.com/articles/aesthetic-minimalist-design/' },
    ],
  },
  {
    slug: 'error-recovery',
    title: 'Help users recognise, diagnose and recover from errors',
    category: 'heuristics',
    principle: 'When something fails, say what happened, where, and exactly how to fix it.',
    rationale:
      'Heuristic #9. Errors are stressful, and a vague message ("Something went wrong") leaves people guessing whether it was their fault, whether data was lost, and what to try next. A good error message is visible, placed where the problem is, written in plain language, and offers a direct way forward. It also keeps everything the person already entered.',
    howToApply: [
      'Show the message beside the problem field or row.',
      'Write what happened, then what to do now.',
      'Keep everything the person entered after an error.',
      'Offer Retry and say whether work was saved.',
    ],
    pitfalls: [
      '"Something went wrong" with no next step',
      'Clearing the form after a failed submit',
      'Errors only in a toast that disappears',
    ],
    checks: [
      'Each field error is shown adjacent to its field and linked with aria-describedby',
      'Forms with several errors show a top summary linking to each field',
      'Error messages state how to fix the problem, not only that it exists',
      'Submitted values are preserved after a failed submission',
      'System errors offer a Retry action and say whether work was saved',
    ],
    example: ruleExamples['error-recovery'],
    appliesTo: ['inline-validation', 'form-layout', 'error-page', 'file-upload', 'csv-import', 'toast', 'checkout'],
    references: [
      { label: 'NN/g: 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
      { label: 'NN/g: Error message guidelines', url: 'https://www.nngroup.com/articles/error-message-guidelines/' },
      { label: 'WCAG 2.2: Error suggestion (3.3.3)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html' },
    ],
  },
  {
    slug: 'help-documentation',
    title: 'Help and documentation',
    category: 'heuristics',
    principle: 'Put short, searchable help right where people get stuck.',
    rationale:
      'Heuristic #10. Most people never open a help centre; they want an answer in the moment, in context. Help that appears beside the confusing field, is written as concrete steps, and is searchable gets used. A separate manual is still needed for depth, but in-product help does most of the work.',
    howToApply: [
      'Add helper text under fields with unclear format or purpose.',
      'Define domain terms in tooltips or info popovers.',
      'Link "Learn more" to the exact article.',
      'Make help searchable inside the product.',
    ],
    pitfalls: [
      'Long walkthrough tours instead of fixing the confusing UI',
      'Help links that open the generic help centre',
      'Essential information only in tooltips that touch users cannot hover',
    ],
    checks: [
      'Fields with format rules show helper text before typing, not only on error',
      'Info tooltips open on focus and tap as well as hover',
      '"Learn more" links point to a specific article, not the help home page',
      'Help or docs are searchable from inside the product',
    ],
    example: ruleExamples['help-documentation'],
    appliesTo: ['settings-page', 'tooltip', 'login-sso', 'keyboard-shortcuts', 'onboarding-checklist', 'form-layout', 'command-palette'],
    references: [
      { label: 'NN/g: 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
      { label: 'NN/g: Help and documentation', url: 'https://www.nngroup.com/articles/help-and-documentation/' },
    ],
  },
]

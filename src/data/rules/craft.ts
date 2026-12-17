import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

/**
 * Craft & polish: practical guidance from a working designer's point of view,
 * including how to avoid interfaces that look generic or machine-made.
 */
export const craftRules: DesignRule[] = [
  {
    slug: 'one-primary-action',
    title: 'One primary action per view',
    category: 'craft',
    principle: 'Each screen, card or dialog gets exactly one filled primary button.',
    rationale:
      'A screen exists to help someone do one main thing next. A single strong button answers "what should I do here?" at a glance, and decisions get faster because the alternatives are visibly secondary. Several filled buttons look like they are all equally recommended, which is the same as recommending nothing.',
    howToApply: [
      'Name the view’s job; its completing button is primary.',
      'Make other actions secondary, ghost or overflow items.',
      'Put the dialog primary on the trailing side.',
      'Keep row and card actions quiet.',
    ],
    pitfalls: [
      'A header with Import, Export and New all filled',
      'A filled button on every card in a grid',
      'A primary-styled Cancel button',
    ],
    checks: [
      'At most one filled (primary) button is visible per view, card or dialog',
      'Cancel and dismiss actions never use the primary style',
      'In repeated cards or rows, actions use secondary or ghost styles',
      'The primary button label is a specific verb phrase',
    ],
    example: ruleExamples['one-primary-action'],
    appliesTo: ['page-header', 'modal-dialog', 'empty-state', 'form-layout', 'checkout', 'stepper-wizard', 'pricing-table', 'confirm-destructive'],
    references: [
      { label: 'NN/g: Visual hierarchy in UX', url: 'https://www.nngroup.com/articles/visual-hierarchy-ux-definition/' },
      { label: "Laws of UX: Hick's law", url: 'https://lawsofux.com/hicks-law/' },
    ],
  },
  {
    slug: 'craft-baseline',
    title: 'The craft baseline',
    category: 'craft',
    principle: 'Every screen passes the baseline: readable text, 16px inputs, 44px targets, focus, no sideways scroll.',
    rationale:
      'These are the details that separate a product that feels solid from one that feels fragile, and they are the ones most often skipped under deadline. Each is cheap to get right at the start and expensive to retrofit. Together they cover most of the everyday complaints people have on phones, with keyboards and with ageing eyes. The detailed reasoning lives in the linked rules: type-scale, line-length, input-font-size, target-size, focus-visible, no-horizontal-scroll and responsive-tables.',
    howToApply: [
      'Set body to 16–17px, lines under 70 characters, nothing under 13px.',
      'Use 16px inputs and 44px targets on touch.',
      'Show :focus-visible rings on every focusable element.',
      'Check 400px width, keyboard only and 200% zoom.',
    ],
    pitfalls: [
      'Shrinking text to 12px so a design fits a laptop mockup',
      'Removing focus outlines because they "look messy"',
      'Testing only at 1440px wide',
    ],
    checks: [
      'Body text is 16–17px; no text is smaller than 13px',
      'Paragraph containers are no wider than 75ch',
      'Inputs, selects and textareas compute to at least 16px font-size under 768px viewport width',
      'Touch targets are at least 44×44px',
      'Every focusable element shows a :focus-visible indicator',
      'At 400px viewport width, the page has no horizontal scroll and tables stack',
    ],
    example: ruleExamples['craft-baseline'],
    appliesTo: ['app-shell', 'form-layout', 'data-table', 'login-sso', 'checkout', 'settings-page', 'search'],
    references: [
      { label: 'WCAG 2.2: Reflow (1.4.10)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html' },
      { label: 'WCAG 2.2: Target size (enhanced) 2.5.5', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html' },
      { label: 'WCAG 2.2: Focus visible (2.4.7)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html' },
    ],
  },
  {
    slug: 'designed-empty-first-run',
    title: 'Design the first run',
    category: 'craft',
    principle: 'Design the first screen a new user sees, before any data exists, with care.',
    rationale:
      'The first run is where people decide whether a product is for them, and it is usually the least designed state because designers work with full mockups. A blank dashboard with zeroes and empty charts feels broken and gives no reason to continue. A designed first run explains the value, offers the one action that makes the screen useful, and may offer sample data or a template to explore.',
    howToApply: [
      'Mock every main screen in its zero-data state.',
      'Replace empty charts with one clear setup action.',
      'Offer a template, import or deletable sample data.',
      'Let people skip setup and reopen it later.',
    ],
    pitfalls: [
      'Dashboards full of zeros on day one',
      'Welcome tours dismissed before anyone reads them',
      'First-run help with no way back to it',
    ],
    checks: [
      'Every primary screen has a designed zero-data state with a message and one primary action',
      'First-run charts never show all-zero series; they show a setup prompt instead',
      'First-run setup offers a template, import or sample data option',
      'Onboarding tours can be skipped and reopened later',
    ],
    example: ruleExamples['designed-empty-first-run'],
    appliesTo: ['empty-state', 'dashboard', 'onboarding-checklist', 'kanban-board', 'data-table', 'report-builder', 'invite-members'],
    references: [
      { label: 'NN/g: Designing empty states in complex applications', url: 'https://www.nngroup.com/articles/empty-state-interface-design/' },
      { label: 'Carbon: Empty states pattern', url: 'https://carbondesignsystem.com/patterns/empty-states-pattern/' },
    ],
  },
  {
    slug: 'tools-open-mid-use',
    title: 'Show tools mid-use',
    category: 'craft',
    principle: 'Show tools mid-task in demos and mockups, filled with believable data.',
    rationale:
      'People judge a tool by imagining themselves using it, and an empty or perfectly tidy mockup gives them nothing to imagine. A board with 30 cards across five columns, a filter applied, a comment thread open and a few overdue items shows how the tool behaves under real load. It also forces the design to handle density, long names and edge states before launch instead of after.',
    howToApply: [
      'Pick a believable scenario and fill the screen to match.',
      'Show an item selected, a panel open, a filter applied.',
      'Use realistic volume and varied text lengths.',
      'Open interactive demos with sample data already loaded.',
    ],
    pitfalls: [
      'Showing a board with three perfect cards',
      'Everything green, on time and complete',
      'Placeholder names ("Task 1", "User A") that make the demo feel fake',
    ],
    checks: [
      'Product demos and screenshots show at least 15 items in list, table or board views',
      'Demo data shows a selected item, an open panel and an overdue or failed status',
      'Sample data contains no "Lorem ipsum", "Task 1" or "User A" style placeholders',
      'Interactive demos load with sample data already present',
    ],
    example: ruleExamples['tools-open-mid-use'],
    appliesTo: ['kanban-board', 'data-table', 'dashboard', 'calendar-view', 'timeline-gantt', 'master-detail', 'app-shell'],
    references: [
      { label: 'NN/g: Aesthetic–usability effect', url: 'https://www.nngroup.com/articles/aesthetic-usability-effect/' },
      { label: 'NN/g: Data tables', url: 'https://www.nngroup.com/articles/data-tables/' },
    ],
  },
  {
    slug: 'generic-ai-ui-tells',
    title: 'Avoid generic "AI-made" UI',
    category: 'craft',
    principle: 'Avoid stock visual habits that make an interface look auto-generated, not designed.',
    rationale:
      'A handful of default choices now appear in so many generated interfaces that people recognise them instantly: purple-to-blue gradients, emoji standing in for icons, coloured accent bars on the edge of every card, tiny tracked-out monospace labels above headings, "01 / 02 / 03" step numbers, one word of the headline in a gradient colour, and slogans that could describe any product. None is wrong in isolation, but together they signal that no one made a decision for this product, which undermines trust. Distinctive, quiet craft comes from choices tied to the content and the brand, not from decoration.',
    howToApply: [
      'Use one brand-derived accent, and only for meaning.',
      'Use one icon set; never emoji as icons.',
      'Write specific headlines and concrete claims, not slogans.',
      'Number steps only when order matters to the task.',
    ],
    pitfalls: [
      'Purple gradient heroes and emoji feature cards',
      'Coloured side-stripes on cards and tracked-caps mono eyebrows',
      'One gradient word in the headline; "01/02/03" numbering',
    ],
    checks: [
      'No purple or blue-to-purple gradient backgrounds unless part of the documented brand',
      'No emoji are used as icons in navigation, buttons, feature lists or headings',
      'Cards have no decorative coloured border on only one side',
      'No tracked-caps monospace eyebrow labels unless showing real data like status or date',
      'Zero-padded sequence numbers (01, 02, 03) appear only where order is meaningful',
      'Headlines use a single text colour; no individual word is coloured or gradient-filled for emphasis',
      'Hero and section copy contains no generic slogans ("unlock", "supercharge", "seamless", "next-level", "revolutionize")',
      'The interface uses at most one accent colour besides neutrals and semantic status colours',
    ],
    example: ruleExamples['generic-ai-ui-tells'],
    appliesTo: ['pricing-table', 'empty-state', 'onboarding-checklist', 'dashboard', 'page-header', 'ai-assistant-panel', 'login-sso'],
    references: [
      { label: 'Refactoring UI', url: 'https://www.refactoringui.com' },
      { label: 'NN/g: Aesthetic–usability effect', url: 'https://www.nngroup.com/articles/aesthetic-usability-effect/' },
    ],
  },
]

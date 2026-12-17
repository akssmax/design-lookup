import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const gestaltRules: DesignRule[] = [
  {
    slug: 'proximity',
    title: 'Proximity',
    category: 'gestalt',
    principle: 'Items placed close together read as a group, so spacing should mirror meaning.',
    rationale:
      'The visual system groups nearby elements automatically, before anyone reads a word. If a label sits as close to the field below it as to the field above it, people have to guess which one it describes. Using a smaller gap inside a group than between groups makes the structure obvious without any extra lines or boxes.',
    howToApply: [
      'Keep gaps inside groups at most half the gaps between groups.',
      'Place each label closer to its own field than the previous one.',
      'Put helper and error text directly under its field.',
      'Try whitespace before adding borders or dividers.',
    ],
    pitfalls: [
      'Equal spacing everywhere, so nothing groups',
      'A label floating halfway between two inputs',
      'Action buttons placed far from the content they act on',
    ],
    checks: [
      'Label-to-input gap is smaller than the gap between field groups',
      'Spacing between sections is at least twice the spacing between items within a section',
      'Error text is rendered directly below its field, not in a summary far away only',
      'Row actions sit in the same row as the item they affect',
    ],
    example: ruleExamples['proximity'],
    appliesTo: ['form-layout', 'settings-page', 'page-header', 'kanban-card', 'filters', 'list-view'],
    references: [
      { label: 'Laws of UX: Law of proximity', url: 'https://lawsofux.com/law-of-proximity/' },
      { label: 'NN/g: Proximity principle', url: 'https://www.nngroup.com/articles/gestalt-proximity/' },
    ],
  },
  {
    slug: 'similarity',
    title: 'Similarity',
    category: 'gestalt',
    principle: 'Things that look alike are assumed to work alike; style each kind consistently.',
    rationale:
      'People group items that share colour, shape or size, and they expect them to behave the same way. If links look like plain text, or two different actions share one style, people either miss them or misread them. Consistent styling lets people learn a pattern once and reuse that knowledge everywhere.',
    howToApply: [
      'Give every link one style, and never style plain text that way.',
      'Map each status to exactly one badge style.',
      'Change the look when two similar items behave differently.',
      'Break the pattern only for the one item that must stand out.',
    ],
    pitfalls: [
      'Underlined or blue text that is not a link',
      'Primary and destructive buttons sharing one style',
      'Status colours that drift between screens',
    ],
    checks: [
      'All text links share one colour and hover treatment; no non-interactive text uses it',
      'Each status value maps to exactly one badge style across the product',
      'Icons in one toolbar come from a single icon set with matching stroke and size',
      'Destructive buttons have a style distinct from primary buttons',
    ],
    example: ruleExamples['similarity'],
    appliesTo: ['status-badge', 'data-table', 'list-view', 'kanban-card', 'tabs', 'top-navigation'],
    references: [
      { label: 'Laws of UX: Law of similarity', url: 'https://lawsofux.com/law-of-similarity/' },
      { label: 'NN/g: Similarity principle', url: 'https://www.nngroup.com/articles/gestalt-similarity/' },
    ],
  },
  {
    slug: 'common-region',
    title: 'Common region',
    category: 'gestalt',
    principle: 'Elements inside one shared boundary, like a card or panel, read as one group.',
    rationale:
      'A shared container is one of the strongest grouping cues, stronger even than proximity. It is useful when spacing alone cannot separate groups, for example in dense layouts. Overused, though, boxes inside boxes add visual noise and blur which boundary means what.',
    howToApply: [
      'Use cards or tinted panels when spacing alone cannot group.',
      'Avoid bordered cards inside bordered cards.',
      'Use one container style per nesting level.',
      'Make a whole card clickable only if it has one destination.',
    ],
    pitfalls: [
      'Card-in-card-in-card layouts',
      'Borders around sections that whitespace already separates',
      'A boundary splitting a label from its value',
    ],
    checks: [
      'Bordered containers are nested at most 2 levels deep',
      'Each card contains information about exactly one object',
      'Container styles (border, radius, fill) are consistent at the same nesting level',
    ],
    example: ruleExamples['common-region'],
    appliesTo: ['kanban-card', 'kanban-board', 'dashboard', 'settings-page', 'pricing-table', 'master-detail'],
    references: [
      { label: 'Laws of UX: Law of common region', url: 'https://lawsofux.com/law-of-common-region/' },
      { label: 'NN/g: Common region', url: 'https://www.nngroup.com/articles/common-region/' },
    ],
  },
  {
    slug: 'figure-ground',
    title: 'Figure and ground',
    category: 'gestalt',
    principle: 'Make it obvious what sits in front and what sits behind.',
    rationale:
      'The eye separates any scene into a subject and a background. When a modal, popover or toast appears, people need to tell instantly that it sits on top and that the page behind is paused. A dimmed scrim, a clear edge and a contrasting surface create that separation; when they are missing, overlays blend into the page and people click the wrong layer.',
    howToApply: [
      'Dim the page behind modal dialogs with a scrim.',
      'Give popovers a distinct surface and a visible edge.',
      'Leave the page undimmed for non-blocking overlays like toasts.',
      'Raise elevated surfaces to lighter tones in dark mode.',
    ],
    pitfalls: [
      'A modal with the page’s colour and no scrim',
      'Dimming the page for a non-blocking popover',
      'Busy background imagery behind text',
    ],
    checks: [
      'Modal dialogs render a scrim that lowers the page behind',
      'Overlay surfaces have a visible border or shadow in light and dark themes',
      'Text over images meets contrast requirements, using an overlay if needed',
    ],
    example: ruleExamples['figure-ground'],
    appliesTo: ['modal-dialog', 'drawer', 'popover-menu', 'tooltip', 'toast', 'confirm-destructive', 'command-palette'],
    references: [
      { label: 'IxDF: Figure–ground', url: 'https://www.interaction-design.org/literature/topics/figure-ground' },
      { label: 'WCAG 2.2: Non-text contrast', url: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html' },
    ],
  },
  {
    slug: 'closure',
    title: 'Closure',
    category: 'gestalt',
    principle: 'People complete partly drawn shapes in their minds, so you can imply edges.',
    rationale:
      'The brain fills gaps to see whole, familiar forms; a dashed circle still reads as a circle. Designers use this to imply boundaries with less ink, and to signal that content continues, as when a card is cut off at the edge of a carousel. The same instinct can mislead: if a list ends exactly at the fold, people assume it is complete and stop scrolling.',
    howToApply: [
      'Let the next card peek at the edge of scroll areas.',
      'Imply containers with alignment and tint instead of full borders.',
      'Avoid content ending exactly at the fold.',
      'Keep icons simple; strokes need not fully close.',
    ],
    pitfalls: [
      'A full-width band at the fold that looks like the end',
      'Carousels with no partly visible next item',
      'Gaps so large the implied shape falls apart',
    ],
    checks: [
      'Horizontally scrolling rows show a partial next item or an explicit scroll control',
      'No full-width divider or footer-like band sits exactly at the 1280×720 fold above more content',
      'Scrollable containers show a fade, shadow or partial item when more content exists',
    ],
    example: ruleExamples['closure'],
    appliesTo: ['dashboard', 'tabs', 'kanban-board', 'list-view', 'activity-feed', 'onboarding-checklist'],
    references: [
      { label: 'IxDF: Gestalt principles', url: 'https://www.interaction-design.org/literature/topics/gestalt-principles' },
      { label: 'NN/g: The illusion of completeness', url: 'https://www.nngroup.com/articles/illusion-of-completeness/' },
    ],
  },
  {
    slug: 'continuity',
    title: 'Continuity',
    category: 'gestalt',
    principle: 'The eye follows lines, so items along one path read as an ordered sequence.',
    rationale:
      'Also called good continuation. Our visual system prefers smooth paths over abrupt changes, so a row of steps, a timeline or a column of aligned labels is read as one sequence. Breaking the line (a misaligned item, a jagged column) interrupts the flow and makes people re-scan.',
    howToApply: [
      'Lay out steps, timelines and breadcrumbs along one straight line.',
      'Keep labels in forms on one strong left edge.',
      'Draw connectors between steps and timeline events.',
      'Keep toolbar items on a shared baseline.',
    ],
    pitfalls: [
      'Stepper steps that wrap onto two lines in a zig-zag',
      'Breadcrumbs mixing sizes or baselines',
      'Timeline items that jump left and right without a visible connector',
    ],
    checks: [
      'Stepper and breadcrumb items sit in one row or one column at every breakpoint',
      'Labels in a vertical form share one left edge',
      'Timelines draw a continuous connector between consecutive events',
    ],
    example: ruleExamples['continuity'],
    appliesTo: ['stepper-wizard', 'breadcrumbs', 'timeline-gantt', 'activity-feed', 'audit-log', 'progress-indicator', 'approval-workflow'],
    references: [
      { label: 'IxDF: Gestalt principles', url: 'https://www.interaction-design.org/literature/topics/gestalt-principles' },
      { label: 'NN/g: Principles of visual design', url: 'https://www.nngroup.com/articles/principles-visual-design/' },
    ],
  },
  {
    slug: 'pragnanz',
    title: 'Prägnanz (simplicity)',
    category: 'gestalt',
    principle: 'People read visuals in the simplest way possible, so build from simple shapes.',
    rationale:
      'Also called the law of simplicity or good figure. The brain looks for the least effortful interpretation, seeing overlapping rings as circles rather than as a dozen curved pieces. Interfaces built from simple rectangles, consistent radii and plain icons are processed quickly; irregular shapes and fussy outlines cost attention without adding meaning.',
    howToApply: [
      'Use a few shapes and one corner-radius scale.',
      'Pick icons with simple, recognisable silhouettes.',
      'Prefer clean rectangular regions on working screens.',
      'Simplify charts: fewer series, fewer gridlines, direct labels.',
    ],
    pitfalls: [
      'Detailed illustrative icons at 16px',
      'Mixing many corner radii and shape styles on one screen',
      'Charts with 3D effects or decorative shapes',
    ],
    checks: [
      'The product uses at most 3 corner-radius values',
      'Icons at 16–24px come from one simple, consistent icon set',
      'Charts have no 3D, bevel or decorative effects',
    ],
    example: ruleExamples['pragnanz'],
    appliesTo: ['dashboard', 'status-badge', 'avatar-group', 'app-shell', 'kanban-card'],
    references: [
      { label: 'Laws of UX: Law of Prägnanz', url: 'https://lawsofux.com/law-of-pr%C3%A4gnanz/' },
      { label: 'IxDF: Gestalt principles', url: 'https://www.interaction-design.org/literature/topics/gestalt-principles' },
    ],
  },
  {
    slug: 'uniform-connectedness',
    title: 'Uniform connectedness',
    category: 'gestalt',
    principle: 'Elements joined by a line or shared shape look more related than neighbours.',
    rationale:
      'A physical connection is a very strong grouping cue, often stronger than proximity or similarity. Connector lines in steppers, the line between a toggle and its label, or a shared background behind a toolbar group tell people "these belong together" instantly. Used carelessly, lines create relationships that do not exist.',
    howToApply: [
      'Connect steps, dependencies and parent–child items with lines.',
      'Merge related view options into one segmented control.',
      'Check that no stray line links unrelated items.',
    ],
    pitfalls: [
      'Gantt dependencies shown only by colour instead of connector lines',
      'A divider that visually connects two unrelated sections',
      'Button groups spaced apart so they no longer read as one control',
    ],
    checks: [
      'Dependencies in timelines and workflows are drawn as connectors, not implied by colour alone',
      'Mutually exclusive view options are a single segmented control or tab list',
      'Tree views show nesting with indentation and/or connector lines',
    ],
    example: ruleExamples['uniform-connectedness'],
    appliesTo: ['view-switcher', 'stepper-wizard', 'timeline-gantt', 'approval-workflow', 'tabs', 'breadcrumbs'],
    references: [
      { label: 'Laws of UX: Law of uniform connectedness', url: 'https://lawsofux.com/law-of-uniform-connectedness/' },
      { label: 'IxDF: Gestalt principles', url: 'https://www.interaction-design.org/literature/topics/gestalt-principles' },
    ],
  },
  {
    slug: 'common-fate',
    title: 'Common fate',
    category: 'gestalt',
    principle: 'Things that move or change together are seen as one group.',
    rationale:
      'Our eyes group items that move in the same direction at the same time, like a flock of birds. In interfaces this means selected items that move, highlight or animate together read as one set, and a panel that slides in with its content reads as one object. Moving unrelated things together, or related things apart, confuses the grouping.',
    howToApply: [
      'Style all selected items identically and drag them together.',
      'Animate a panel and its contents as one unit.',
      'Keep motion to 150–250ms and honour reduced-motion settings.',
    ],
    pitfalls: [
      'Staggered animations that split one group into many',
      'Unrelated parts of the page moving at the same moment',
      'Multi-select drag that moves only the item under the cursor',
    ],
    checks: [
      'All selected items share one selected style and move together when dragged',
      'Opening and closing animations last 250ms or less',
      'Animations are reduced or removed under prefers-reduced-motion',
    ],
    example: ruleExamples['common-fate'],
    appliesTo: ['kanban-board', 'bulk-actions', 'list-view', 'drawer', 'data-table', 'kanban-card'],
    references: [
            { label: 'IxDF: Gestalt principles', url: 'https://www.interaction-design.org/literature/topics/gestalt-principles' },
    ],
  },
  {
    slug: 'symmetry-order',
    title: 'Symmetry and order',
    category: 'gestalt',
    principle: 'Balanced, orderly layouts feel stable; use them where calm and trust matter.',
    rationale:
      'People perceive symmetrical elements as belonging together and as a single, stable figure. Symmetry and regular rhythm make a layout feel trustworthy and finished, which suits sign-in screens, pricing grids and dialogs. Strict symmetry everywhere can feel static, though, and working screens usually need the clear reading path of an asymmetric, left-aligned layout.',
    howToApply: [
      'Centre short, focused screens like sign-in and confirmations.',
      'Give repeated cards equal size and rhythm.',
      'Balance asymmetric layouts by visual weight.',
      'Keep long text left-aligned inside symmetrical frames.',
    ],
    pitfalls: [
      'Pricing cards of different heights and widths',
      'Centring long forms and tables',
      'Uneven grid tiles that look accidental',
    ],
    checks: [
      'Repeated cards in a row share width and align headings, prices and buttons',
      'Centred layouts are limited to short content (under ~6 lines of text)',
      'Grid gutters are equal throughout a grid',
    ],
    example: ruleExamples['symmetry-order'],
    appliesTo: ['pricing-table', 'login-sso', 'empty-state', 'dashboard', 'modal-dialog', 'error-page'],
    references: [
            { label: 'IxDF: Gestalt principles', url: 'https://www.interaction-design.org/literature/topics/gestalt-principles' },
    ],
  },
  {
    slug: 'focal-point',
    title: 'Focal point',
    category: 'gestalt',
    principle: 'Whatever contrasts most grabs attention first, so give each view one deliberate focal point.',
    rationale:
      'Contrast in size, colour, weight or space makes an element a focal point that the eye lands on before anything else. Designing that point on purpose (the key metric, the primary button, the error) guides people through the screen. Without one, attention wanders; with several, they cancel each other out.',
    howToApply: [
      'Choose the one thing each view should draw the eye to.',
      'Create contrast with size, weight, space or accent—not all.',
      'Surround the focal point with space.',
      'Blur the screen to confirm the focal point still shows.',
    ],
    pitfalls: [
      'Several equally loud elements fighting for attention',
      'A decorative illustration becoming the focal point instead of the task',
      'Alerts styled so softly that they never become the focus',
    ],
    checks: [
      'Exactly one element per view uses the largest size or accent as emphasis',
      'Critical alerts sit above affected content and use the highest-emphasis style',
      'Decorative images are not larger than the primary content on task screens',
    ],
    example: ruleExamples['focal-point'],
    appliesTo: ['dashboard', 'page-header', 'empty-state', 'pricing-table', 'error-page', 'checkout'],
    references: [
      { label: 'IxDF: Gestalt principles', url: 'https://www.interaction-design.org/literature/topics/gestalt-principles' },
      { label: 'NN/g: Visual hierarchy in UX', url: 'https://www.nngroup.com/articles/visual-hierarchy-ux-definition/' },
    ],
  },
]

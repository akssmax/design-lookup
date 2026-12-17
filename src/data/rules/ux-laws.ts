import type { DesignRule } from '#/lib/types'
import { ruleExamples } from './examples'

export const uxLawRules: DesignRule[] = [
  {
    slug: 'hicks-law',
    title: "Hick's law",
    category: 'ux-laws',
    principle: 'More visible choices mean slower decisions, so cut, group or rank options.',
    rationale:
      'Decision time grows with the number of options, roughly with the logarithm of the count when the options are ordered and familiar, and faster when they are not. Every extra choice also raises the chance of picking the wrong one or giving up. Removing, grouping or ranking options speeds up the decision without taking power away.',
    howToApply: [
      'Remove unused options; move rare ones behind "More".',
      'Group long menus into labelled sections of 5–7.',
      'Highlight a recommended option to skip comparison.',
      'Add search to lists longer than about 10 items.',
    ],
    pitfalls: [
      'Oversimplifying until the needed option is hidden two levels deep',
      'Long flat menus with no grouping or ordering',
      'Pricing pages with five or more plans of near-identical value',
    ],
    checks: [
      'Menus with more than 10 items are grouped into labelled sections or offer search',
      'Top-level navigation has at most 7 items',
      'Pricing tables show at most 4 plans, with one marked as recommended',
      'Select inputs with more than 15 options use a searchable combobox',
    ],
    example: ruleExamples['hicks-law'],
    appliesTo: ['popover-menu', 'side-navigation', 'top-navigation', 'pricing-table', 'command-palette', 'filters', 'onboarding-checklist'],
    references: [
      { label: "Laws of UX: Hick's law", url: 'https://lawsofux.com/hicks-law/' },
    ],
  },
  {
    slug: 'fitts-law',
    title: "Fitts's law",
    category: 'ux-laws',
    principle: 'Bigger, closer targets are faster and easier to hit.',
    rationale:
      'The time to reach a target grows with the distance to it and shrinks as the target gets larger. Small, far-away buttons cause slow movements and misclicks, especially on touch screens and for people with motor impairments. Screen edges and corners act as huge targets because the pointer stops there.',
    howToApply: [
      'Make frequent actions large and near related content.',
      'Make whole rows, cards and labels clickable.',
      'Put mobile primary actions in the bottom thumb zone.',
      'Keep destructive actions away from common ones.',
    ],
    pitfalls: [
      'Tiny close icons in corners of large dialogs',
      'Checkbox clickable only on the 16px box, not on its label',
      'Delete placed right next to Save',
    ],
    checks: [
      'Interactive targets are at least 44×44px on touch layouts and 24×24px minimum on desktop',
      'Checkbox and radio labels are clickable',
      'Destructive actions sit 16px+ from the primary action or on the opposite side',
      'Primary mobile actions sit in the lower half of the screen',
    ],
    example: ruleExamples['fitts-law'],
    appliesTo: ['checkout', 'toast', 'modal-dialog', 'data-table', 'list-view', 'kanban-card', 'ai-prompt-input'],
    references: [
      { label: "Laws of UX: Fitts's law", url: 'https://lawsofux.com/fittss-law/' },
      { label: "NN/g: Fitts's law and its applications in UX", url: 'https://www.nngroup.com/articles/fitts-law/' },
    ],
  },
  {
    slug: 'jakobs-law',
    title: "Jakob's law",
    category: 'ux-laws',
    principle: 'People expect your product to work like the others they already use.',
    rationale:
      'Users bring habits from every other app they use: where the logo goes, what a magnifier icon does, how a cart works. Matching those habits lets them reuse what they already know instead of learning something new. Breaking a convention has a real learning cost, so it should only happen when the gain is clearly larger.',
    howToApply: [
      'Place logo top-left, account top-right, search near the top.',
      'Use familiar patterns for familiar jobs, like ⌘K palettes.',
      'Keep the familiar version available when you innovate.',
      'Study the tools your users open every day.',
    ],
    pitfalls: [
      'Reinventing scrolling, navigation or form controls for novelty',
      'Swapping the usual order of OK/Cancel inside one product',
      'Custom icons for universal actions (search, settings, close)',
    ],
    checks: [
      'Logo or product name sits top-left and links to the home or dashboard',
      'Search uses a magnifier icon and a text input, not just a custom glyph',
      'Native form controls (select, checkbox, date) keep their standard keyboard behaviour',
      'Close buttons on dialogs sit top-right (in left-to-right layouts)',
    ],
    example: ruleExamples['jakobs-law'],
    appliesTo: ['app-shell', 'top-navigation', 'search', 'checkout', 'login-sso', 'command-palette', 'keyboard-shortcuts'],
    references: [
      { label: "Laws of UX: Jakob's law", url: 'https://lawsofux.com/jakobs-law/' },
      { label: 'NN/g: Consistency and standards', url: 'https://www.nngroup.com/articles/consistency-and-standards/' },
    ],
  },
  {
    slug: 'millers-law',
    title: "Miller's law",
    category: 'ux-laws',
    principle: 'People hold only a few things in mind, so break information into chunks.',
    rationale:
      'Short-term memory holds only a few items at a time; the famous "seven, plus or minus two" is a rough figure and modern estimates are closer to four chunks. Chunking turns many small pieces into a few meaningful groups, like a phone number written in blocks. The point is not a magic number but avoiding layouts that force people to remember across screens.',
    howToApply: [
      'Format long numbers and codes in small groups.',
      'Split long forms into short titled sections.',
      'Keep things people compare on the same screen.',
      'Don’t cap visible menus at seven just because of this law.',
    ],
    pitfalls: [
      'Long unformatted strings like 4929123456781234',
      'Remembering a code from one step to type on the next',
      'Treating "7±2" as a hard limit for visible items',
    ],
    checks: [
      'Codes longer than 8 characters are displayed in groups of 3–4',
      'Forms with more than 8 fields are split into titled sections or steps',
      'No flow requires copying a value from a previous screen from memory',
    ],
    example: ruleExamples['millers-law'],
    appliesTo: ['form-layout', 'stepper-wizard', 'checkout', 'settings-page', 'onboarding-checklist', 'csv-import'],
    references: [
      { label: "Laws of UX: Miller's law", url: 'https://lawsofux.com/millers-law/' },
      { label: 'NN/g: Short-term memory and web usability', url: 'https://www.nngroup.com/articles/short-term-memory-and-web-usability/' },
    ],
  },
  {
    slug: 'teslers-law',
    title: "Tesler's law",
    category: 'ux-laws',
    principle: 'Some complexity can’t be removed; the product, not the user, should absorb it.',
    rationale:
      'Also called the law of conservation of complexity. Some effort is inherent: a payment needs an amount and a recipient, a schedule needs a time. Simplifying the interface does not remove that effort, it only moves it, and the question is whether it lands on the developer (smart defaults, detection, automation) or on the person using the product.',
    howToApply: [
      'Detect what you can: card type, city, timezone.',
      'Pre-fill from earlier answers and existing data.',
      'Offer defaults and templates instead of blank setup.',
      'Keep genuinely required choices visible.',
    ],
    pitfalls: [
      'Hiding necessary choices so the UI looks simpler',
      'Asking for data the system already has',
      'Exposing internal settings people can’t judge',
    ],
    checks: [
      'Address forms offer lookup or autocomplete instead of requiring every line manually',
      'Inputs use correct autocomplete attributes (name, email, address, cc-number)',
      'No form asks for a value the system already stores for that user',
    ],
    example: ruleExamples['teslers-law'],
    appliesTo: ['checkout', 'form-layout', 'csv-import', 'date-range-picker', 'assignee-picker', 'report-builder'],
    references: [{ label: "Laws of UX: Tesler's law", url: 'https://lawsofux.com/teslers-law/' }],
  },
  {
    slug: 'doherty-threshold',
    title: 'Doherty threshold',
    category: 'ux-laws',
    principle: 'Respond within about 400ms, or show progress, so people stay in flow.',
    rationale:
      'Research from the early 1980s found that productivity jumps when systems respond in under roughly 400ms, because people stop waiting and keep their train of thought. Around 100ms feels instant, about 1 second keeps flow but is noticed, and beyond 10 seconds attention drifts away. When real work takes longer, immediate feedback and perceived speed matter as much as raw speed.',
    howToApply: [
      'Acknowledge every click or keypress within 100ms.',
      'Show skeletons or progress for 1–10 second waits.',
      'Prefetch likely next views and cache recent ones.',
      'Update optimistically when success is near-certain.',
    ],
    pitfalls: [
      'Buttons that show no change until the server replies',
      'Full-page spinners for small updates',
      'Artificial delays added to "feel thorough"',
    ],
    checks: [
      'Every button shows a pressed or busy state within 100ms of activation',
      'Operations longer than 1 second show a progress indicator',
      'Operations over 10 seconds show determinate progress or run in the background',
      'Interaction to Next Paint (INP) is under 200ms at the 75th percentile',
    ],
    example: ruleExamples['doherty-threshold'],
    appliesTo: ['skeleton-loading', 'progress-indicator', 'search', 'inline-edit', 'kanban-board', 'ai-assistant-panel'],
    references: [
      { label: 'Laws of UX: Doherty threshold', url: 'https://lawsofux.com/doherty-threshold/' },
      { label: 'NN/g: Response times, the 3 important limits', url: 'https://www.nngroup.com/articles/response-times-3-important-limits/' },
    ],
  },
  {
    slug: 'serial-position',
    title: 'Serial position effect',
    category: 'ux-laws',
    principle: 'People remember first and last items best, so put key items at the ends.',
    rationale:
      'Items at the start of a sequence get extra rehearsal (primacy), and items at the end are still fresh in memory (recency). The middle of a list is where things get lost. In navigation and lists this means the ends are the strongest spots for the most important destinations.',
    howToApply: [
      'Put the most important navigation items first and last.',
      'Place Home first and Account last in tab bars.',
      'Put the most used toolbar actions at the start.',
    ],
    pitfalls: [
      'Burying the key action mid-toolbar',
      'Alphabetical order putting a rare item first',
    ],
    checks: [
      'The primary navigation destination is first in the nav list',
      'Settings or account is placed at the end of the navigation',
      'Toolbars with more than 5 actions put the most used actions at the start',
    ],
    example: ruleExamples['serial-position'],
    appliesTo: ['side-navigation', 'top-navigation', 'tabs', 'onboarding-checklist', 'popover-menu'],
    references: [
      { label: 'Laws of UX: Serial position effect', url: 'https://lawsofux.com/serial-position-effect/' },
    ],
  },
  {
    slug: 'von-restorff',
    title: 'Von Restorff effect',
    category: 'ux-laws',
    principle: 'The one item that looks different is the one people notice and remember.',
    rationale:
      'Also called the isolation effect. Among similar items, a distinct one pops out before conscious searching begins. That makes difference a powerful tool for the single thing you want noticed, but it only works if it is rare: if several things stand out, none does.',
    howToApply: [
      'Reserve the accent treatment for one element per region.',
      'Mark a recommended plan with one badge and stronger border.',
      'Pair colour with a label, icon or weight change.',
      'Reserve motion for the rare thing that must be seen.',
    ],
    pitfalls: [
      'Several highlighted items competing',
      'Ads or promos styled to stand out more than the core task',
      'Highlighting with colour only, which colour-blind users may miss',
    ],
    checks: [
      'At most one element per region uses the accent highlight treatment',
      'A highlighted item also differs by text, icon or weight, not only by colour',
      'Auto-playing motion is limited to one element per view and respects prefers-reduced-motion',
    ],
    example: ruleExamples['von-restorff'],
    appliesTo: ['pricing-table', 'status-badge', 'notifications-inbox', 'dashboard', 'billing-plan'],
    references: [{ label: 'Laws of UX: Von Restorff effect', url: 'https://lawsofux.com/von-restorff-effect/' }],
  },
  {
    slug: 'peak-end',
    title: 'Peak–end rule',
    category: 'ux-laws',
    principle: 'People judge experiences by their most intense moment and their ending.',
    rationale:
      'Memory does not average every moment of an experience; it keeps the emotional peak and the final moment. A smooth flow with a frustrating last step is remembered as frustrating, and a small delight at the end can redeem a long task. This is why success screens, error recovery and cancellation flows deserve as much attention as the main path.',
    howToApply: [
      'Find the most stressful step and make it calm.',
      'End flows on a confirmation with a clear next step.',
      'Give errors a direct way to recover.',
      'Keep celebrations proportional to the achievement.',
    ],
    pitfalls: [
      'A flow that ends on a blank page or a raw redirect',
      'Confetti on every save, which quickly becomes noise',
      'Spiteful or guilt-tripping cancellation endings',
    ],
    checks: [
      'Multi-step flows end on a confirmation naming what finished, plus a next step',
      'Error states in critical flows offer at least one direct recovery action',
      'Cancellation flows end with a plain confirmation, without guilt messaging',
    ],
    example: ruleExamples['peak-end'],
    appliesTo: ['checkout', 'csv-import', 'stepper-wizard', 'onboarding-checklist', 'billing-plan', 'error-page'],
    references: [
      { label: 'Laws of UX: Peak–end rule', url: 'https://lawsofux.com/peak-end-rule/' },
      { label: 'NN/g: The peak–end rule', url: 'https://www.nngroup.com/articles/peak-end-rule/' },
    ],
  },
  {
    slug: 'aesthetic-usability',
    title: 'Aesthetic–usability effect',
    category: 'ux-laws',
    principle: 'People see attractive interfaces as easier to use and forgive small flaws.',
    rationale:
      'Studies since the 1990s show that visual polish raises perceived usability and trust, and makes people more patient with minor problems. That is a benefit but also a trap: in usability tests, a beautiful prototype can hide real problems because people blame themselves instead. Polish should come from care and consistency, not decoration.',
    howToApply: [
      'Get alignment, spacing, type and colour consistent first.',
      'Test with real content so polish can’t hide problems.',
      'Judge usability tests by behaviour, not looks ratings.',
      'Spend polish on high-traffic screens and critical moments.',
    ],
    pitfalls: [
      'Decoration (gradients, illustrations, glass effects) standing in for clarity',
      'Trusting positive feedback on a pretty prototype without task-based testing',
      'Polishing marketing pages while the core app stays rough',
    ],
    checks: [
      'All spacing values come from the defined spacing scale',
      'All text sizes come from the defined type scale',
      'Interactive elements in the same role share one style across the product',
    ],
    example: ruleExamples['aesthetic-usability'],
    appliesTo: ['dashboard', 'pricing-table', 'login-sso', 'empty-state', 'settings-page'],
    references: [
      { label: 'Laws of UX: Aesthetic–usability effect', url: 'https://lawsofux.com/aesthetic-usability-effect/' },
      { label: 'NN/g: The aesthetic–usability effect', url: 'https://www.nngroup.com/articles/aesthetic-usability-effect/' },
    ],
  },
  {
    slug: 'choice-overload',
    title: 'Choice overload',
    category: 'ux-laws',
    principle: 'Too many similar options make people anxious and less likely to choose.',
    rationale:
      'Also called the paradox of choice. A wide selection feels attractive, but comparing many similar options is tiring and raises the fear of picking wrong, so people delay, abandon, or choose and then feel less satisfied. Unlike Hick’s law, which is about speed, this is about willingness to decide and confidence afterwards.',
    howToApply: [
      'Show a curated 3–5 first, with "See all".',
      'Recommend one option and say who it suits.',
      'Offer filters and comparison for large sets.',
      'Group templates by goal instead of one huge gallery.',
    ],
    pitfalls: [
      'Template galleries with dozens of equally weighted options',
      'Plans that differ by one minor feature each',
      'Removing choice entirely when people genuinely need to compare',
    ],
    checks: [
      'Galleries of templates or plans show at most 6 options before "See all" or filtering',
      'Large option sets offer filters or a comparison view',
      'One option is marked as recommended where a sensible default exists',
    ],
    example: ruleExamples['choice-overload'],
    appliesTo: ['pricing-table', 'onboarding-checklist', 'report-builder', 'filters', 'billing-plan', 'empty-state'],
    references: [{ label: 'Laws of UX: Choice overload', url: 'https://lawsofux.com/choice-overload/' }],
  },
  {
    slug: 'chunking',
    title: 'Chunking',
    category: 'ux-laws',
    principle: 'Break information into small, meaningful groups so it is easier to scan.',
    rationale:
      'People process information in chunks: a phone number in three blocks is easier than ten loose digits. Chunked content (short sections, grouped fields, formatted numbers) lets people scan for the part they need and hold it in mind. It is the practical technique behind Miller’s law.',
    howToApply: [
      'Split long pages into headed sections.',
      'Group related fields under titled fieldsets.',
      'Format long numbers and codes in groups of 3–4.',
      'Turn dense paragraphs into short paragraphs or lists.',
    ],
    pitfalls: [
      'Walls of text in settings descriptions',
      'Chunks so small the page becomes fragments',
      'Groupings that follow internal structure, not user goals',
    ],
    checks: [
      'Text blocks longer than about 5 lines are split into paragraphs or lists',
      'Codes, account numbers and long IDs are displayed in groups of 3–4 characters',
      'Settings pages group options under headed sections',
    ],
    example: ruleExamples['chunking'],
    appliesTo: ['form-layout', 'settings-page', 'checkout', 'stepper-wizard', 'billing-plan', 'csv-import'],
    references: [
      { label: 'Laws of UX: Chunking', url: 'https://lawsofux.com/chunking/' },
      { label: 'NN/g: How chunking helps content processing', url: 'https://www.nngroup.com/articles/chunking/' },
    ],
  },
  {
    slug: 'cognitive-load',
    title: 'Cognitive load',
    category: 'ux-laws',
    principle: 'Cut the mental effort the interface demands so attention goes to the task.',
    rationale:
      'Mental capacity is limited, and every unclear label, unnecessary choice or visual distraction uses some of it. Some load comes from the task itself (intrinsic); much comes from poor design (extraneous). Cutting the extraneous load makes people faster, less error-prone and less tired, especially in long sessions with enterprise tools.',
    howToApply: [
      'Remove visual clutter and redundant links.',
      'Build on patterns people already know.',
      'Let the system compute, default and remember for people.',
      'Show one task per step when the task is complex.',
    ],
    pitfalls: [
      'Asking people to calculate or convert values the system could compute',
      'Decorative motion running while people work',
      'Inconsistent placement of controls between similar screens',
    ],
    checks: [
      'Calculated values (totals, durations, conversions) are computed and shown by the system',
      'No auto-playing animation runs continuously on working screens',
      'Similar screens place shared controls (save, filters, search) in the same position',
    ],
    example: ruleExamples['cognitive-load'],
    appliesTo: ['form-layout', 'checkout', 'dashboard', 'report-builder', 'custom-fields', 'permissions-matrix'],
    references: [
      { label: 'Laws of UX: Cognitive load', url: 'https://lawsofux.com/cognitive-load/' },
      { label: 'NN/g: Minimize cognitive load', url: 'https://www.nngroup.com/articles/minimize-cognitive-load/' },
    ],
  },
  {
    slug: 'flow',
    title: 'Flow',
    category: 'ux-laws',
    principle: 'Keep people absorbed by balancing challenge and feedback and removing interruptions.',
    rationale:
      'Flow is the state of deep focus where time seems to disappear. It happens when the task is challenging enough to engage but not so hard that it frustrates, when goals are clear and when feedback is immediate. Interruptions such as modal prompts, slow loads and unexpected context switches break it, and getting back in takes minutes.',
    howToApply: [
      'Keep feedback immediate.',
      'Never interrupt active work with surveys, tours or upsells.',
      'Let people edit inline or in side panels.',
      'Batch non-urgent notifications.',
    ],
    pitfalls: [
      'Rating prompts or upgrade modals that pop up mid-task',
      'Navigating to a new page for every small edit',
      'Real-time notifications for low-priority events',
    ],
    checks: [
      'No unsolicited modal (survey, upsell, tour) opens while the user is typing or dragging',
      'Small edits work inline or in a side panel, without full navigation',
      'Users can mute or batch non-urgent notifications',
    ],
    example: ruleExamples['flow'],
    appliesTo: ['inline-edit', 'master-detail', 'drawer', 'notifications-inbox', 'ai-prompt-input', 'kanban-board'],
    references: [{ label: 'Laws of UX: Flow', url: 'https://lawsofux.com/flow/' }],
  },
  {
    slug: 'goal-gradient',
    title: 'Goal-gradient effect',
    category: 'ux-laws',
    principle: 'People speed up near a goal, so show progress and make the finish feel close.',
    rationale:
      'Motivation rises with perceived closeness to the goal; loyalty cards that start with two stamps already filled get completed faster. Visible progress turns an open-ended chore into a countdown. Showing people they have already made a start, honestly, gives them a reason to finish.',
    howToApply: [
      'Show "Step 2 of 4" or a progress bar in flows.',
      'Count steps already done toward setup checklists.',
      'Keep remaining steps visible and short.',
      'Celebrate completion lightly.',
    ],
    pitfalls: [
      'Progress bars that move backwards or stall at 99%',
      'Fake progress that inflates how much is done',
      'Hidden step counts that surprise people with more steps',
    ],
    checks: [
      'Multi-step flows show the current step and the total number of steps',
      'Onboarding checklists show completed items and an overall progress value',
      'Progress indicators never decrease unless the user removes completed work',
    ],
    example: ruleExamples['goal-gradient'],
    appliesTo: ['onboarding-checklist', 'stepper-wizard', 'progress-indicator', 'checkout', 'csv-import', 'file-upload'],
    references: [{ label: 'Laws of UX: Goal-gradient effect', url: 'https://lawsofux.com/goal-gradient-effect/' }],
  },
  {
    slug: 'mental-model',
    title: 'Mental model',
    category: 'ux-laws',
    principle: 'People act on what they believe the system does; match or reshape that belief.',
    rationale:
      'A mental model is a person’s internal picture of how something works, built from past experience. When the product matches it, people predict outcomes correctly and feel in control. When it does not, as with a "Save" that also publishes, or a "delete" that removes it for everyone, they make costly mistakes.',
    howToApply: [
      'Mirror how users describe their task and objects.',
      'Show consequences before acting, like "Visible to 24 people".',
      'Use metaphors only where behaviour truly matches.',
      'Explain differences at the moment they matter.',
    ],
    pitfalls: [
      'One button that does two things people think of as separate',
      'Delete that affects other people without saying so',
      'Sync behaviour people cannot predict (what is local, what is shared)',
    ],
    checks: [
      'Actions affecting other people state who will be affected before confirming',
      'Each button performs one action matching its label',
      'Shared versus private items are visibly marked',
    ],
    example: ruleExamples['mental-model'],
    appliesTo: ['permissions-matrix', 'invite-members', 'confirm-destructive', 'comments-mentions', 'app-shell', 'saved-views'],
    references: [
      { label: 'Laws of UX: Mental model', url: 'https://lawsofux.com/mental-model/' },
      { label: 'NN/g: Mental models', url: 'https://www.nngroup.com/articles/mental-models/' },
    ],
  },
  {
    slug: 'occams-razor',
    title: "Occam's razor",
    category: 'ux-laws',
    principle: 'When designs work equally well, choose the one with the fewest parts.',
    rationale:
      'Every element, option and step adds something to learn, build, test and maintain. If two solutions work equally well, the simpler one is easier to understand and has fewer ways to break. Simplicity here means removing what is not needed, not hiding what is.',
    howToApply: [
      'Prefer a good default over a new setting.',
      'Remove steps and fields that don’t change the outcome.',
      'Merge near-duplicate features and components.',
      'Favour one flexible pattern over special cases.',
    ],
    pitfalls: [
      'Settings added to avoid making a design decision',
      'Several components that do the same job slightly differently',
      'Over-simplifying by removing something people need',
    ],
    checks: [
      'Every form field maps to data that is used downstream',
      'No two components in the design system serve the same purpose',
      'Settings pages contain no option used by under ~1% of users without a documented reason',
    ],
    example: ruleExamples['occams-razor'],
    appliesTo: ['login-sso', 'form-layout', 'settings-page', 'onboarding-checklist', 'checkout'],
    references: [{ label: "Laws of UX: Occam's razor", url: 'https://lawsofux.com/occams-razor/' }],
  },
  {
    slug: 'paradox-active-user',
    title: 'Paradox of the active user',
    category: 'ux-laws',
    principle: 'People skip manuals and start using things immediately, so teach in context.',
    rationale:
      'Users want to get their task done now, so they skip tutorials and documentation even when reading them would save time later. Designs that rely on people reading first will fail. Guidance has to appear where and when it is needed, inside the workflow.',
    howToApply: [
      'Swap upfront tours for first-use hints.',
      'Teach with helper text, examples and smart empty states.',
      'Make the default path work without prior learning.',
      'Keep dismissed help findable later.',
    ],
    pitfalls: [
      'Ten-step product tours on first login',
      'Features that only make sense after reading docs',
      'Hints that reappear after being dismissed',
    ],
    checks: [
      'Onboarding tours are optional, skippable and at most 3–5 steps',
      'Complex features show a contextual hint or example on first use',
      'Dismissed hints stay dismissed and can be reopened from help',
    ],
    example: ruleExamples['paradox-active-user'],
    appliesTo: ['onboarding-checklist', 'empty-state', 'tooltip', 'search', 'command-palette', 'ai-prompt-input'],
    references: [
      { label: 'Laws of UX: Paradox of the active user', url: 'https://lawsofux.com/paradox-of-the-active-user/' },
      { label: 'NN/g: Paradox of the active user', url: 'https://www.nngroup.com/articles/paradox-of-the-active-user/' },
    ],
  },
  {
    slug: 'pareto-principle',
    title: 'Pareto principle',
    category: 'ux-laws',
    principle: 'A few features carry most of the use, so focus design effort there.',
    rationale:
      'Also known as the 80/20 rule: in many systems roughly 80% of effects come from 20% of causes. In products, a few screens get most visits and a few actions make up most clicks. Polishing those gives far more benefit than spreading effort evenly, and it tells you what to surface first.',
    howToApply: [
      'Use analytics to find the most-used screens and actions.',
      'Make top actions the most visible and fastest.',
      'Prioritise polish and bugs on high-traffic paths.',
      'Move rare features into menus rather than deleting them.',
    ],
    pitfalls: [
      'Treating every feature as equally important in navigation',
      'Removing features used rarely but critically (e.g. export at year end)',
      'Assuming the 80/20 split without data',
    ],
    checks: [
      'The 3–5 most used actions on a screen are reachable in one click',
      'Rarely used actions live in an overflow menu rather than in the main toolbar',
      'Top-level navigation is ordered by usage or task priority, not alphabetically',
    ],
    example: ruleExamples['pareto-principle'],
    appliesTo: ['page-header', 'bulk-actions', 'side-navigation', 'popover-menu', 'dashboard', 'settings-page'],
    references: [{ label: 'Laws of UX: Pareto principle', url: 'https://lawsofux.com/pareto-principle/' }],
  },
  {
    slug: 'parkinsons-law',
    title: "Parkinson's law",
    category: 'ux-laws',
    principle: 'Tasks expand to fill the time given, so let people finish faster than expected.',
    rationale:
      'Originally an observation about bureaucracy, it applies to interfaces too: a long, open-ended form invites dithering, while a short, focused one gets done. Reducing the effort and time a task appears to need, through autofill, smart defaults and fewer steps, helps people finish before their attention runs out.',
    howToApply: [
      'Use autofill and saved details to finish forms fast.',
      'State a time estimate and keep that promise.',
      'Move optional steps out of the critical path.',
      'Let people accept defaults now and refine later.',
    ],
    pitfalls: [
      'Time estimates that are wildly optimistic',
      'Artificial countdown timers used to pressure people (a dark pattern)',
      'Long optional questionnaires inside the sign-up flow',
    ],
    checks: [
      'Checkout and sign-up support browser autofill (correct autocomplete attributes)',
      'Stated time estimates match median completion time within 50%',
      'No fake countdown or urgency timers are used to rush decisions',
    ],
    example: ruleExamples['parkinsons-law'],
    appliesTo: ['checkout', 'form-layout', 'login-sso', 'stepper-wizard', 'onboarding-checklist'],
    references: [{ label: "Laws of UX: Parkinson's law", url: 'https://lawsofux.com/parkinsons-law/' }],
  },
  {
    slug: 'postels-law',
    title: "Postel's law",
    category: 'ux-laws',
    principle: 'Accept input generously and normalise it; output consistently.',
    rationale:
      'Also called the robustness principle, from early internet protocol design. People type phone numbers with spaces, dates in different formats and names with accents and apostrophes. A product that accepts all reasonable variations and normalises them quietly is far less frustrating than one that rejects anything not in its exact format. Output, by contrast, should be consistent and predictable.',
    howToApply: [
      'Accept spaces, dashes and brackets in numbers.',
      'Accept several date formats and echo the parsed result.',
      'Allow any characters in names.',
      'Trim whitespace and ignore case in emails and codes.',
    ],
    pitfalls: [
      'Rejecting "O’Brien" or names with accents',
      'Card number fields that refuse spaces',
      'Case-sensitive email matching at sign-in',
    ],
    checks: [
      'Phone, card and ID inputs accept spaces and dashes and normalise them',
      'Name fields accept apostrophes, hyphens, accents and non-Latin scripts',
      'Email inputs ignore leading/trailing whitespace and case for matching',
      'Date inputs accept at least two common formats or offer a picker',
    ],
    example: ruleExamples['postels-law'],
    appliesTo: ['form-layout', 'inline-validation', 'checkout', 'csv-import', 'date-range-picker', 'search', 'login-sso'],
    references: [{ label: "Laws of UX: Postel's law", url: 'https://lawsofux.com/postels-law/' }],
  },
  {
    slug: 'selective-attention',
    title: 'Selective attention',
    category: 'ux-laws',
    principle: 'People tune out anything unrelated to their goal, including ad-like elements.',
    rationale:
      'Attention is filtered by the current goal. Things that look like banners or promotions are ignored by habit ("banner blindness"), and changes outside the focus area often go unnoticed ("change blindness"). Important information has to sit where people are already looking and must not look like decoration.',
    howToApply: [
      'Place messages beside the content they affect.',
      'Don’t style important notices like ads or banners.',
      'Highlight changes that happen outside the focus area.',
      'Keep promotions away from the main task.',
    ],
    pitfalls: [
      'Important notices in a colourful banner at the top that everyone ignores',
      'Validation errors shown far from the submit button',
      'Silent updates to a list while the user looks elsewhere',
    ],
    checks: [
      'Messages about a specific field, row or item are placed adjacent to it',
      'Newly added or updated items are briefly highlighted or announced',
      'Critical notices are not styled like promotional banners (no imagery, no marketing tone)',
    ],
    example: ruleExamples['selective-attention'],
    appliesTo: ['inline-validation', 'toast', 'notifications-inbox', 'dashboard', 'activity-feed', 'page-header'],
    references: [
      { label: 'Laws of UX: Selective attention', url: 'https://lawsofux.com/selective-attention/' },
      { label: 'NN/g: Banner blindness revisited', url: 'https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/' },
    ],
  },
  {
    slug: 'working-memory',
    title: 'Working memory',
    category: 'ux-laws',
    principle: 'Don’t make people hold information between screens; keep it visible.',
    rationale:
      'Working memory is the small, short-lived mental workspace we use to hold and manipulate information right now. It fades in seconds and is easily disrupted. Interfaces that make people remember a value, an earlier choice or a comparison across pages overload it; showing that information in place removes the burden.',
    howToApply: [
      'Show a summary of earlier choices in multi-step flows.',
      'Put comparison data side by side.',
      'Mark visited links and recently viewed items.',
      'Add copy buttons for values people must reuse.',
    ],
    pitfalls: [
      'Checkout steps that hide the order summary',
      'Comparing plans across separate pages',
      'Verification codes shown on one screen and asked for on another',
    ],
    checks: [
      'Multi-step flows show a persistent summary of earlier choices',
      'Comparisons are shown side by side in one view',
      'Codes and IDs that users must reuse have a copy button',
    ],
    example: ruleExamples['working-memory'],
    appliesTo: ['checkout', 'stepper-wizard', 'pricing-table', 'master-detail', 'csv-import', 'login-sso'],
    references: [
      { label: 'Laws of UX: Working memory', url: 'https://lawsofux.com/working-memory/' },
      { label: 'NN/g: Working memory and external memory', url: 'https://www.nngroup.com/articles/working-memory-external-memory/' },
    ],
  },
  {
    slug: 'zeigarnik-effect',
    title: 'Zeigarnik effect',
    category: 'ux-laws',
    principle: 'Unfinished tasks stick in memory, so show what’s left and make resuming easy.',
    rationale:
      'An incomplete task stays active in the mind and nags for closure. Interfaces can use this honestly: an unfinished checklist, a saved draft or a "continue where you left off" link invites people back. Abused, it becomes nagging, so incomplete states should be visible but not shouted about.',
    howToApply: [
      'Autosave drafts and offer "Continue where you left off".',
      'Show incomplete setup items with a count.',
      'Mark records with missing fields.',
      'Let people dismiss reminders they don’t want.',
    ],
    pitfalls: [
      'Red badges and nags for optional tasks',
      'Losing partially entered data when people navigate away',
      'Progress indicators that never reach complete',
    ],
    checks: [
      'Long forms autosave drafts and restore them on return',
      'Incomplete items show what remains (e.g. "2 fields missing")',
      'Optional setup reminders can be dismissed permanently',
    ],
    example: ruleExamples['zeigarnik-effect'],
    appliesTo: ['onboarding-checklist', 'form-layout', 'stepper-wizard', 'dashboard', 'notifications-inbox', 'approval-workflow'],
    references: [{ label: 'Laws of UX: Zeigarnik effect', url: 'https://lawsofux.com/zeigarnik-effect/' }],
  },
]

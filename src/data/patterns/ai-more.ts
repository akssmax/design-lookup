import type { Pattern } from '#/lib/types'

export const aiMorePatterns: Pattern[] = [
  // ───────────────────────────────────────── ai-suggestions-inline
  {
    slug: 'ai-suggestions-inline',
    name: 'Inline AI suggestions',
    category: 'ai',
    level: 'component',
    domains: ['ai', 'dev-tools', 'saas', 'consumer'],
    composedOf: ['keyboard-shortcuts', 'tooltip'],
    aliases: ['ghost text', 'autocomplete', 'ai completion', 'smart compose', 'tab completion', 'next edit suggestion'],
    names: [
      { source: 'vscode', name: 'Inline suggestions', url: 'https://code.visualstudio.com/docs/editing/ai-powered-suggestions' },
      { source: 'google-workspace', name: 'Smart Compose', url: 'https://support.google.com/mail/answer/9116836' },
      { source: 'cursor', name: 'Tab', url: 'https://docs.grok.com/build/agents-window/help/ai-features/tab' },
    ],
    description: 'Dimmed AI-predicted text appears where you type; Tab accepts, typing on ignores.',
    beginner: {
      what: 'As you type, the app guesses what comes next in faint grey. Press Tab to keep it or keep typing.',
      analogy: 'Like a friend quietly finishing your sentence.',
      parts: [
        { name: 'Ghost text', what: 'Faint grey guess after the cursor, not yet your text.' },
        { name: 'Accept hint', what: 'Reminder of the key that accepts, usually Tab.' },
        { name: 'Suggestion toolbar', what: 'Hover bar to flip alternatives or accept one word.' },
        { name: 'Next edit marker', what: 'Arrow pointing to where you will likely edit next.' },
        { name: 'On/off control', what: 'Switch or status item to pause suggestions.' },
        { name: 'AI prompt line', what: 'One muted line with a sparkle that opens AI generation.' },
        { name: 'Empty field AI hint', what: 'Placeholder in an empty field offering to write it with AI.' },
      ],
    },
    variations: [
      { name: 'Code ghost text', what: 'Grey code after the cursor, with alternatives and partial accept.', bestFor: 'Code editors, query and formula fields' },
      { name: 'Prose ghost text', what: 'Short grey phrase completions tuned to the writer’s style.', bestFor: 'Email and chat writing' },
      { name: 'Next edit suggestion', what: 'Marks the next edit location and change; Tab jumps, Tab accepts.', bestFor: 'Refactors and rippling repeated edits' },
      { name: 'Inline AI entry point', what: 'A muted one-line prompt inside content that opens AI generation.', bestFor: 'Records and docs with empty content' },
    ],
    useWhen: [
      'Speed up predictable typing like boilerplate code or polite phrases',
      'Offer guesses only where ignoring one costs nothing',
      'Ship it when the model keeps up with typing speed',
    ],
    avoidWhen: [
      'Avoid fields where a wrong value harms, like amounts',
      'Skip it when latency makes suggestions jump under the cursor',
      'Hold off until screen reader users can hear suggestions',
    ],
    a11y: [
      'Keep ghost text out of the field value until accepted',
      'Capture Tab only while a suggestion shows; allow remapping',
      'Let Escape dismiss the suggestion with no side effects',
      'Provide a keyboard-reachable control to pause suggestions',
    ],
    uiSdk: ['textarea', 'tooltip', 'shortcuts', 'switch', 'toolbar', 'button'],
    related: ['ai-prompt-input', 'ai-assistant-panel', 'ai-generated-content-review', 'keyboard-shortcuts', 'search-autocomplete'],
    rules: ['keyboard-first', 'doherty-threshold', 'undo-over-confirm', 'generic-ai-ui-tells', 'feedback-and-system-status', 'focus-visible'],
    variants: [
      {
        id: 'github-copilot-ghost-text',
        source: 'github',
        variation: 'Code ghost text',
        name: 'Copilot code suggestions',
        summary: 'GitHub Copilot: grey suggestions as you type; Tab accepts, Esc rejects, hover control cycles alternatives and offers Accept Word.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', children: [{ t: 'tabs', items: ['pricing.ts', 'cart.ts'], active: 0 }] },
            { t: 'stack', gap: 1, pad: 2, grow: true, note: 'editor', subject: true, children: [
              { t: 'text', size: 'sm', label: '// apply percentage discount, never below zero', tone: 'muted', w: 60 },
              { t: 'text', size: 'sm', label: 'export function applyDiscount(total: number, pct: number) {', w: 70 },
              { t: 'row', gap: 0, note: 'Ghost text', children: [{ t: 'text', size: 'sm', label: '  return Math.max(0, total * (1 - pct / 100))', tone: 'muted', w: 60 }] },
              { t: 'text', size: 'sm', label: '}', w: 5 },
            ] },
            { t: 'row', gap: 2, pad: 1, frame: 'bar', justify: 'end', note: 'On/off control', children: [{ t: 'text', size: 'xs', label: 'Copilot', tone: 'muted', w: 10 }] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'appears on hover, just above the ghost text', children: [
              { t: 'row', gap: 1, align: 'center', frame: 'card', pad: 1, w: '360px', note: 'Suggestion toolbar', children: [
                { t: 'button', label: '‹', variant: 'icon' },
                { t: 'text', size: 'xs', label: '1/3', w: 10 },
                { t: 'button', label: '›', variant: 'icon' },
                { t: 'row', note: 'Accept hint', children: [{ t: 'button', label: 'Accept Tab', variant: 'ghost' }] },
                { t: 'button', label: 'Accept Word ⌘→', variant: 'ghost' },
                { t: 'button', label: '···', variant: 'icon' },
              ] },
            ] },
          ],
        },
        anatomy: ['Ghost text', 'Suggestion toolbar', 'Accept hint', 'On/off control'],
        do: [
          'Allow accepting the next word or next line only',
          'Let people cycle alternatives without leaving the line',
          'Complete code under a natural-language comment',
        ],
        dont: [
          'Show the toolbar permanently while typing',
          'Insert suggestions into the buffer before acceptance',
          'Steal Tab when no suggestion is visible',
        ],
        sourceUrl: 'https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/get-ide-code-suggestions',
      },
      {
        id: 'gmail-smart-compose',
        source: 'google-workspace',
        variation: 'Prose ghost text',
        name: 'Gmail Smart Compose',
        summary: 'Gmail Smart Compose: short grey phrase completions, Tab accepts; Settings has separate switches for writing suggestions and personalization.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 2, children: [
            { t: 'stack', gap: 1, frame: 'card', pad: 0, w: '60%', note: 'compose window', subject: true, children: [
              { t: 'row', pad: 1, frame: 'bar', tone: 'inverse', children: [{ t: 'text', size: 'sm', label: 'New Message', tone: 'inverse', w: 30 }] },
              { t: 'stack', gap: 1, pad: 2, children: [
                { t: 'input', placeholder: 'To: priya@example.com' },
                { t: 'input', placeholder: 'Subject: Q1 planning notes' },
                { t: 'text', size: 'sm', label: 'Hi Priya,', w: 20 },
                { t: 'row', gap: 0, wrap: true, children: [
                  { t: 'text', size: 'sm', label: 'Thanks for sending the deck. I’ll take a look', w: 55 },
                  { t: 'row', note: 'Ghost text', children: [{ t: 'text', size: 'sm', label: ' and get back to you', tone: 'muted', w: 30 }] },
                ] },
                { t: 'spacer', h: '80px' },
                { t: 'row', gap: 1, children: [{ t: 'button', label: 'Send', variant: 'primary' }, { t: 'button', label: 'Formatting', variant: 'icon' }] },
              ] },
            ] },
            { t: 'stack', gap: 2, grow: true, frame: 'panel', pad: 2, note: 'On/off control', children: [
              { t: 'text', size: 'sm', label: 'Settings › General' },
              { t: 'text', size: 'xs', label: 'Smart Compose', tone: 'muted' },
              { t: 'radio', label: 'Writing suggestions on', on: true },
              { t: 'radio', label: 'Writing suggestions off' },
              { t: 'text', size: 'xs', label: 'Smart Compose personalization', tone: 'muted' },
              { t: 'radio', label: 'Personalization on', on: true },
              { t: 'radio', label: 'Personalization off' },
            ] },
          ],
        },
        anatomy: ['Ghost text', 'On/off control'],
        do: [
          'Keep prose suggestions to a few words',
          'Separate the suggestions switch from personalization',
          'Learn the writer’s own phrasing privately',
        ],
        dont: [
          'Suggest facts, names or numbers in prose',
          'Hide the off switch in an admin console',
          'Show suggestions to anyone but the writer',
        ],
        sourceUrl: 'https://support.google.com/mail/answer/9116836',
      },
      {
        id: 'vscode-next-edit-suggestions',
        source: 'vscode',
        variation: 'Next edit suggestion',
        name: 'Ghost text and next edit suggestions',
        summary: 'VS Code: dimmed ghost text plus next edit suggestions; a gutter arrow marks the change, Tab jumps, Tab again accepts.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 1, w: '44px', frame: 'panel', note: 'activity bar', children: [{ t: 'icon' }, { t: 'icon' }, { t: 'icon' }] },
            { t: 'stack', gap: 0, grow: true, children: [
              { t: 'row', pad: 1, frame: 'bar', children: [{ t: 'tabs', items: ['point.ts'], active: 0 }] },
              { t: 'stack', gap: 1, pad: 2, subject: true, children: [
                { t: 'text', size: 'sm', label: 'class Point3D {', w: 30 },
                { t: 'text', size: 'sm', label: '  constructor(public x: number, public y: number, public z: number) {}', w: 80 },
                { t: 'text', size: 'sm', label: '  distance(other: Point3D) {', w: 40 },
                { t: 'row', gap: 1, align: 'center', frame: 'panel', pad: 1, note: 'Next edit marker', children: [
                  { t: 'icon', size: 'sm' },
                  { t: 'text', size: 'sm', label: '−  return Math.hypot(this.x - other.x, this.y - other.y)', tone: 'muted', w: 70 },
                ] },
                { t: 'row', gap: 1, align: 'center', frame: 'panel', pad: 1, children: [
                  { t: 'spacer', h: '1px' },
                  { t: 'text', size: 'sm', label: '+  return Math.hypot(…, this.z - other.z)', tone: 'accent', w: 70 },
                ] },
                { t: 'row', note: 'Accept hint', children: [{ t: 'badge', label: 'Tab to jump · Tab to accept' }] },
                { t: 'text', size: 'sm', label: '  }', w: 5 },
              ] },
              { t: 'row', gap: 2, pad: 1, frame: 'bar', justify: 'end', note: 'On/off control', children: [{ t: 'text', size: 'xs', label: 'Copilot · Snooze', tone: 'muted', w: 20 }] },
            ] },
          ],
        },
        anatomy: ['Next edit marker', 'Accept hint', 'On/off control'],
        do: [
          'Mark the next edit in the gutter before moving there',
          'Offer a snooze command for focused work',
          'Show removals and additions with − and + signs',
        ],
        dont: [
          'Move the cursor without a Tab press',
          'Keep requesting suggestions on metered connections',
          'Show full diffs everywhere when collapsed fits',
        ],
        sourceUrl: 'https://code.visualstudio.com/docs/editing/ai-powered-suggestions',
      },
      {
        id: 'cursor-tab',
        source: 'cursor',
        variation: 'Next edit suggestion',
        name: 'Grok Build Tab',
        summary: 'Grok Build (formerly Cursor) Tab: grey multi-line edits; Tab accepts, Esc rejects, Tab again jumps onward; a bottom portal offers cross-file jumps.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', pad: 1, frame: 'bar', children: [{ t: 'tabs', items: ['checkout.tsx', 'api.ts'], active: 0 }] },
            { t: 'stack', gap: 1, pad: 2, grow: true, subject: true, children: [
              { t: 'text', size: 'sm', label: 'const total = useCartTotal(items)', w: 50 },
              { t: 'stack', gap: 0, note: 'Ghost text', children: [
                { t: 'text', size: 'sm', label: 'const tax = calculateTax(total, region)', tone: 'muted', w: 55 },
                { t: 'text', size: 'sm', label: 'const grandTotal = total + tax', tone: 'muted', w: 45 },
              ] },
              { t: 'row', note: 'Accept hint', children: [{ t: 'badge', label: 'Tab' }] },
              { t: 'spacer', h: '40px' },
              { t: 'row', gap: 2, align: 'center', frame: 'card', pad: 1, note: 'Next edit marker', children: [
                { t: 'icon', size: 'sm' },
                { t: 'text', size: 'xs', label: 'api.ts: add region param to calculateTax', w: 60 },
                { t: 'badge', label: 'Tab to jump' },
              ] },
            ] },
            { t: 'row', gap: 2, pad: 1, frame: 'bar', justify: 'end', note: 'On/off control', children: [{ t: 'button', label: 'Tab', variant: 'ghost' }] },
          ],
        },
        anatomy: ['Ghost text', 'Accept hint', 'Next edit marker', 'On/off control'],
        do: [
          'Chain accept and jump on the same key',
          'Offer snooze and per-file-type off from the status item',
          'Use recent edits and lint errors as context',
        ],
        dont: [
          'Open another file without previewing the jump',
          'Hide how to turn Tab off',
          'Lock the accept key without allowing remapping',
        ],
        sourceUrl: 'https://docs.grok.com/build/agents-window/help/ai-features/tab',
      },
      {
        id: 'clickup-inline-ai-entry',
        source: 'clickup',
        variation: 'Inline AI entry point',
        name: 'Write with AI in a task',
        summary: "ClickUp: under a task title, a muted AI line offers output types, and the empty description reads 'Add description, or write with AI'.",
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'row', gap: 1, align: 'center', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Marketing / Website refresh' },
              { t: 'spacer', grow: true },
              { t: 'button', label: '‹', variant: 'icon' },
              { t: 'button', label: '›', variant: 'icon' },
            ] },
            { t: 'row', children: [{ t: 'badge', label: 'Task', tone: 'muted' }] },
            { t: 'text', size: 'xl', w: 50, label: 'Update pricing page' },
            { t: 'stack', gap: 2, subject: true, children: [
              { t: 'row', gap: 1, align: 'center', note: 'AI prompt line', children: [
                { t: 'icon', size: 'sm' },
                { t: 'text', size: 'sm', tone: 'muted', w: 20, label: 'Ask AI for a' },
                { t: 'button', label: 'presentation', variant: 'link' },
                { t: 'button', label: 'document', variant: 'link' },
                { t: 'button', label: 'prototype', variant: 'link' },
              ] },
              { t: 'grid', cols: '120px 1fr', gap: 1, children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Status' }, { t: 'badge', label: 'TO DO', tone: 'muted' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Assignees' }, { t: 'avatar', size: 'sm' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Dates' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Empty' },
              ] },
              { t: 'row', note: 'Empty field AI hint', children: [{ t: 'input', placeholder: 'Add description, or write with AI', multiline: true, grow: true }] },
            ] },
          ],
        },
        anatomy: ['AI prompt line', 'Empty field AI hint'],
        do: [
          'Keep the AI entry one muted line, not a banner',
          'Name concrete outputs so people know what they get',
          'Offer AI in empty fields, where a draft helps most',
        ],
        dont: [
          'Fill the field with AI text before anyone asks',
          'Show the AI line louder than the title',
          'Repeat the same AI prompt in every empty field',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/34958900405143-Use-Brain-AI-on-tasks',
      },
    ],
  },

  // ───────────────────────────────────────── ai-generated-content-review
  {
    slug: 'ai-generated-content-review',
    name: 'AI output review (accept / reject)',
    category: 'ai',
    level: 'pattern',
    domains: ['ai', 'saas', 'dev-tools', 'enterprise', 'erp'],
    composedOf: ['tooltip', 'popover-menu', 'toast'],
    aliases: ['accept reject', 'review ai changes', 'diff review', 'keep or undo', 'ai draft', 'suggested edits'],
    description: 'Show AI output as a pending change to accept, reject, retry or revert.',
    beginner: {
      what: 'When AI writes or changes something, the app shows it as a proposal with buttons to keep it, drop it or retry.',
      analogy: 'Like a teacher’s red-pen corrections you choose to take.',
      parts: [
        { name: 'Generated content', what: 'The AI’s text, code or values, marked apart from yours.' },
        { name: 'Accept action', what: 'Keeps the AI’s change.' },
        { name: 'Reject action', what: 'Drops the change and restores what was there.' },
        { name: 'Retry action', what: 'Asks the AI for another attempt.' },
        { name: 'Version switcher', what: 'Arrows to flip between AI attempts and your original.' },
        { name: 'AI label', what: 'Tag saying "made by AI", often opening an explanation.' },
        { name: 'Change list', what: 'Summary of every place that changed.' },
      ],
    },
    variations: [
      { name: 'Suggested edits', what: 'AI changes show like tracked changes, with per-change and all-at-once accept.', bestFor: 'Documents with suggestion mode' },
      { name: 'Inline draft', what: 'AI writes a highlighted block in place, with accept, discard, try again.', bestFor: 'Notes and docs' },
      { name: 'Multi-file diff review', what: 'Changed files with diffs, plus checkpoints to roll everything back.', bestFor: 'Coding agents and bulk edits' },
      { name: 'In-field AI value', what: 'One field holds AI text with a label, versions and revert.', bestFor: 'Enterprise forms with AI-filled fields' },
    ],
    useWhen: [
      'Gate AI changes to people’s own work, data or code',
      'Catch costly mistakes before they are committed',
      'Let people compare AI output with their original',
    ],
    avoidWhen: [
      'Skip it for throwaway chat answers that change nothing',
      'Batch micro-changes rather than asking a click for each',
      'Avoid it when changes are already reversible with plain undo',
    ],
    a11y: [
      'Name buttons with their target: "Accept suggestion 2 of 5"',
      'Mark insertions and deletions with more than colour',
      'Move focus to the next pending change after each decision',
      'Offer a text-based unified diff for code changes',
    ],
    uiSdk: ['button', 'toolbar', 'popover', 'tooltip', 'menu', 'toast', 'collapsible', 'tabs'],
    related: ['ai-assistant-panel', 'ai-prompt-input', 'ai-suggestions-inline', 'comments-mentions', 'approval-workflow', 'audit-log'],
    rules: ['undo-over-confirm', 'user-control-freedom', 'error-prevention', 'color-not-only', 'generic-ai-ui-tells', 'feedback-and-system-status'],
    variants: [
      {
        id: 'google-docs-gemini-suggestions',
        source: 'google-workspace',
        variation: 'Suggested edits',
        name: 'Gemini edits in Docs',
        summary: 'Google Docs: Gemini’s refinements arrive as suggestions; accept each one or use Accept all / Reject all.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, note: 'document', children: [
              { t: 'text', size: 'lg', label: 'Vendor onboarding policy', w: 50 },
              { t: 'stack', gap: 1, note: 'Generated content', children: [
                { t: 'row', gap: 1, wrap: true, children: [
                  { t: 'text', size: 'sm', label: 'New vendors must', w: 20 },
                  { t: 'text', size: 'sm', label: 'be reviewed by', tone: 'muted', w: 15 },
                  { t: 'text', size: 'sm', label: 'pass a security review with', tone: 'accent', w: 30 },
                  { t: 'text', size: 'sm', label: 'procurement within 10 days.', w: 30 },
                ] },
                { t: 'text', size: 'sm', lines: 3 },
              ] },
              { t: 'row', gap: 1, frame: 'card', pad: 1, w: '220px', children: [
                { t: 'text', size: 'xs', label: 'Gemini · Suggestion 1 of 4', w: 60 },
                { t: 'row', note: 'Accept action', children: [{ t: 'button', label: '✓', variant: 'icon' }] },
              ] },
            ] },
            { t: 'overlay', place: 'right', scrim: false, note: 'Gemini bar moved to the side panel; it sits at the bottom by default', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'panel', w: '300px', children: [
                { t: 'row', gap: 1, align: 'center', note: 'AI label', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Gemini', w: 40 }] },
                { t: 'text', size: 'xs', label: 'Refine › More formal', tone: 'muted' },
                { t: 'text', size: 'sm', label: '4 suggested changes', w: 50 },
                { t: 'row', gap: 1, children: [
                  { t: 'button', label: 'Accept all', variant: 'primary' },
                  { t: 'row', note: 'Reject action', children: [{ t: 'button', label: 'Reject all', variant: 'secondary' }] },
                ] },
                { t: 'input', placeholder: 'Refine further…' },
              ] },
            ] },
          ],
        },
        anatomy: ['Generated content', 'Accept action', 'AI label', 'Reject action'],
        do: [
          'Reuse the document’s existing suggestion style',
          'Offer per-change accept plus Accept all and Reject all',
          'Let the Gemini bar move to a side panel',
        ],
        dont: [
          'Overwrite paragraphs with no visible change',
          'Make AI suggestions look like a colleague’s',
          'Hide Reject all behind a menu',
        ],
        sourceUrl: 'https://support.google.com/docs/answer/13447609',
      },
      {
        id: 'notion-ai-inline-draft',
        source: 'notion',
        variation: 'Inline draft',
        name: 'Notion AI edits',
        summary: 'Notion AI: after it writes or edits on a page, you accept or discard the change, or ask it to try again.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, subject: true, children: [
            { t: 'text', size: 'xl', label: 'Launch retro — Payments v2' },
            { t: 'text', size: 'sm', lines: 3 },
            { t: 'stack', gap: 1, frame: 'panel', pad: 2, note: 'Generated content', children: [
              { t: 'text', size: 'md', label: 'Summary' },
              { t: 'text', size: 'sm', label: 'Shipped 2 weeks late due to card-network certification.', w: 90 },
              { t: 'text', size: 'sm', label: 'Error rate fell from 1.8% to 0.4% after the retry fix.', w: 85 },
              { t: 'text', size: 'sm', label: 'Action: add certification to the plan template.', w: 70 },
            ] },
            { t: 'text', size: 'sm', lines: 4 },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'action bar floats just under the generated block', children: [
              { t: 'row', gap: 1, align: 'center', frame: 'card', pad: 1, w: '420px', children: [
                { t: 'row', note: 'Accept action', children: [{ t: 'button', label: 'Accept', variant: 'primary' }] },
                { t: 'row', note: 'Reject action', children: [{ t: 'button', label: 'Discard', variant: 'ghost' }] },
                { t: 'row', note: 'Retry action', children: [{ t: 'button', label: 'Try again', variant: 'ghost' }] },
                { t: 'input', placeholder: 'Tell AI what to change…', grow: true },
              ] },
            ] },
          ],
        },
        anatomy: ['Generated content', 'Accept action', 'Reject action', 'Retry action'],
        do: [
          'Highlight the pending block as not yet final',
          'Keep a follow-up field beside the buttons',
          'Place accept, discard and retry right under the draft',
        ],
        dont: [
          'Show drafts to collaborators as if final',
          'Auto-accept when the person clicks elsewhere',
          'Lose the original text after discarding',
        ],
        sourceUrl: 'https://www.notion.com/help/notion-ai-faqs',
      },
      {
        id: 'vscode-agent-review',
        source: 'vscode',
        variation: 'Multi-file diff review',
        name: 'Review and revert agent changes',
        summary: 'VS Code: agent responses list changed files; View All File Changes opens a diff, Mark as Reviewed tracks files, checkpoints revert.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 2, w: '34%', frame: 'panel', note: 'Chat view', children: [
              { t: 'text', size: 'sm', label: 'Add rate limiting to the public API', w: 80 },
              { t: 'text', size: 'xs', lines: 3, tone: 'muted' },
              { t: 'stack', gap: 1, frame: 'card', pad: 1, note: 'Change list', children: [
                { t: 'row', justify: 'between', children: [{ t: 'text', size: 'xs', label: '3 files changed', w: 40 }, { t: 'text', size: 'xs', label: '+86 −12', tone: 'muted', w: 20 }] },
                { t: 'list', rows: 3, leading: 'icon', trailing: 'badge', lines: 1 },
                { t: 'button', label: 'View All File Changes', variant: 'link' },
              ] },
              { t: 'row', note: 'Reject action', children: [{ t: 'button', label: 'Restore Checkpoint', variant: 'ghost' }] },
              { t: 'input', placeholder: 'Ask for a follow-up change…' },
            ] },
            { t: 'stack', gap: 0, grow: true, children: [
              { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [
                { t: 'text', size: 'sm', label: 'middleware/rateLimit.ts', w: 40 },
                { t: 'spacer', grow: true },
                { t: 'row', note: 'Accept action', children: [{ t: 'button', label: 'Mark as Reviewed', variant: 'secondary' }] },
                { t: 'button', label: '···', variant: 'icon' },
              ] },
              { t: 'grid', cols: 2, gap: 0, note: 'Generated content', children: [
                { t: 'stack', gap: 1, pad: 2, children: [{ t: 'text', size: 'xs', label: '− app.use(cors())', tone: 'muted' }, { t: 'text', size: 'xs', lines: 6, tone: 'muted' }] },
                { t: 'stack', gap: 1, pad: 2, frame: 'panel', children: [{ t: 'text', size: 'xs', label: '+ app.use(rateLimit({ window: 60, max: 100 }))', tone: 'accent' }, { t: 'text', size: 'xs', lines: 6 }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Change list', 'Generated content', 'Accept action', 'Reject action'],
        do: [
          'Summarise files and line counts before diffs',
          'Let people mark files as reviewed',
          'Offer one-step rollback to a checkpoint',
        ],
        dont: [
          'Force file-by-file accept on huge refactors',
          'Hide that edits are already on disk',
          'Drop review state when the session reloads',
        ],
        sourceUrl: 'https://code.visualstudio.com/docs/agents/run/review-code-edits',
      },
      {
        id: 'fiori-ai-writing-assistant',
        source: 'fiori',
        variation: 'In-field AI value',
        name: 'AI writing assistant',
        summary: 'SAP Fiori: text area toolbar with AI menu, previous/next version arrows and the applied prompt; Stop Generating restores the field.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 1, pad: 2, w: '560px', subject: true, children: [
            { t: 'text', size: 'sm', label: 'Supplier rejection reason' },
            { t: 'stack', gap: 0, frame: 'card', children: [
              { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'AI writing assistant toolbar', children: [
                { t: 'row', note: 'AI label', children: [{ t: 'button', label: '✦', variant: 'icon' }] },
                { t: 'row', gap: 1, align: 'center', note: 'Version switcher', children: [
                  { t: 'button', label: '‹', variant: 'icon' },
                  { t: 'text', size: 'xs', label: '2 of 3', w: 10 },
                  { t: 'button', label: '›', variant: 'icon' },
                ] },
                { t: 'text', size: 'xs', label: 'Made shorter', tone: 'muted', w: 20 },
              ] },
              { t: 'stack', gap: 1, pad: 2, note: 'Generated content', children: [
                { t: 'text', size: 'sm', lines: 3, label: 'The quote exceeds the approved budget by 12% and the delivery date misses the plant shutdown window.' },
              ] },
            ] },
            { t: 'overlay', place: 'bottom', scrim: false, size: 'floating', note: 'AI menu', children: [
              { t: 'stack', gap: 0, frame: 'card', pad: 1, w: '220px', children: [
                { t: 'row', note: 'Retry action', children: [{ t: 'text', size: 'sm', label: 'Regenerate' }] },
                { t: 'text', size: 'sm', label: 'Change Tone' },
                { t: 'text', size: 'sm', label: 'Adjust Length' },
                { t: 'text', size: 'sm', label: 'Translate' },
                { t: 'text', size: 'sm', label: 'Make Bulleted List' },
              ] },
            ] },
          ],
        },
        anatomy: ['AI writing assistant toolbar', 'AI label', 'Version switcher', 'Generated content', 'Retry action'],
        do: [
          'Keep every version reachable with previous and next',
          'Name the prompt behind the current version',
          'Restore the field exactly when generation stops',
        ],
        dont: [
          'Add the AI menu to IDs or confident values',
          'Pair it with a separate quick-prompt button',
          'Overwrite the original text without a version',
        ],
        sourceUrl: 'https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/ai-writing-assistant/usage',
      },
      {
        id: 'carbon-ai-label-revert',
        source: 'carbon',
        variation: 'In-field AI value',
        name: 'AI label with revert',
        summary: 'Carbon for AI: AI-filled fields carry the AI label; after a manual edit it becomes a revert button restoring the AI value.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, w: '560px', frame: 'card', subject: true, children: [
            { t: 'text', size: 'md', label: 'Incident details' },
            { t: 'row', gap: 1, align: 'end', frame: 'panel', pad: 1, note: 'Generated content', children: [
              { t: 'input', label: 'Category', placeholder: 'Network outage', grow: true },
              { t: 'row', note: 'AI label', children: [{ t: 'badge', label: 'AI', tone: 'accent' }] },
            ] },
            { t: 'row', gap: 1, align: 'end', note: 'edited by person', children: [
              { t: 'input', label: 'Severity', placeholder: 'Sev 2', grow: true },
              { t: 'row', note: 'Revert to AI value', children: [{ t: 'button', label: '↺', variant: 'icon' }] },
            ] },
            { t: 'overlay', place: 'right', scrim: false, size: 'floating', note: 'Explainability popover', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '260px', children: [
                { t: 'text', size: 'sm', label: 'AI explained' },
                { t: 'text', size: 'xs', lines: 3, label: 'Predicted from 14 similar tickets.', tone: 'muted' },
                { t: 'button', label: 'View details', variant: 'link' },
              ] },
            ] },
          ],
        },
        anatomy: ['Generated content', 'AI label', 'Revert to AI value', 'Explainability popover'],
        do: [
          'Mark each AI-filled field when sources must be distinguished',
          'Swap the label for revert once the person edits',
          'Open explainability from the AI label',
        ],
        dont: [
          'Use the AI label to trigger regenerate',
          'Disable the AI label in read-only states',
          'Use the AI label as decoration',
        ],
        sourceUrl: 'https://carbondesignsystem.com/components/ai-label/usage/',
      },
    ],
  },

  // ───────────────────────────────────────── chat-history-sidebar
  {
    slug: 'chat-history-sidebar',
    name: 'Chat history sidebar',
    category: 'ai',
    level: 'pattern',
    domains: ['ai', 'saas', 'dev-tools', 'consumer'],
    composedOf: ['side-navigation', 'search', 'popover-menu'],
    aliases: ['conversation history', 'chat list', 'past chats', 'session list', 'thread list', 'conversations sidebar'],
    names: [
      { source: 'ant', name: 'Conversations', url: 'https://x.ant.design/components/conversations' },
      { source: 'vscode', name: 'Sessions list', url: 'https://code.visualstudio.com/docs/agents/run/sessions/manage-sessions' },
    ],
    description: 'A list of past AI chats or sessions, with new chat, search and archive.',
    beginner: {
      what: 'A column listing your earlier chats so you can reopen one, start fresh, or tidy old ones away.',
      analogy: 'Like past conversations in your phone’s messaging app.',
      parts: [
        { name: 'New chat button', what: 'Starts an empty conversation.' },
        { name: 'Search', what: 'Finds an old chat by a word in it.' },
        { name: 'Chat list', what: 'Past chats, newest first, each with a short title.' },
        { name: 'Time groups', what: 'Headings like Today that break the list up.' },
        { name: 'Row menu', what: 'Per-chat menu to archive, delete or pin.' },
        { name: 'Archive', what: 'Where finished chats go: hidden but still findable.' },
      ],
    },
    variations: [
      { name: 'Chronological sidebar', what: 'Left column with New chat, search, projects and chats by recency.', bestFor: 'General assistants, hundreds of chats' },
      { name: 'Session list with status', what: 'Task sessions showing progress and state, filterable and grouped by workspace.', bestFor: 'Background agents needing monitoring' },
      { name: 'Messenger conversation list', what: 'A support widget space listing past conversations with a start button.', bestFor: 'Embedded customer support chat' },
    ],
    useWhen: [
      'Let people return to earlier conversations to continue',
      'Preserve conversation state that is costly to rebuild',
      'Track several conversations running at once',
    ],
    avoidWhen: [
      'Skip it for one-shot help where history adds clutter',
      'Offer temporary chats first where history exposes sensitive content',
      'Avoid it when chats never get revisited',
    ],
    a11y: [
      'Use a navigation landmark; mark the open chat aria-current',
      'Expose row menus by keyboard, not only on hover',
      'Make time group labels real headings',
      'Confirm permanent delete; offer Undo for archive',
    ],
    uiSdk: ['button', 'input', 'listbox', 'menu', 'scroll-area', 'collapsible', 'alert-dialog', 'toast', 'tooltip'],
    related: ['ai-assistant-panel', 'ai-prompt-input', 'side-navigation', 'search', 'notifications-inbox'],
    rules: ['recognition-over-recall', 'undo-over-confirm', 'information-density', 'keyboard-first', 'empty-state-design'],
    variants: [
      {
        id: 'chatgpt-sidebar',
        source: 'chatgpt',
        variation: 'Chronological sidebar',
        name: 'ChatGPT sidebar',
        summary: 'ChatGPT: sidebar with New chat, Search (Cmd/Ctrl+K, filtered), Projects and chats; archived chats stay searchable.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '260px', frame: 'panel', note: 'Sidebar', subject: true, children: [
              { t: 'row', note: 'New chat button', children: [{ t: 'button', label: 'New chat', variant: 'ghost' }] },
              { t: 'row', note: 'Search', children: [{ t: 'button', label: 'Search chats', variant: 'ghost' }] },
              { t: 'text', size: 'sm', label: 'Library' },
              { t: 'text', size: 'xs', label: 'Projects', tone: 'muted' },
              { t: 'text', size: 'sm', label: 'Q1 pricing research' },
              { t: 'text', size: 'sm', label: 'Thesis chapter 3' },
              { t: 'stack', gap: 1, note: 'Chat list', children: [
                { t: 'text', size: 'xs', label: 'Chats', tone: 'muted' },
                { t: 'row', justify: 'between', frame: 'card', pad: 1, children: [
                  { t: 'text', size: 'sm', label: 'Fix flaky CI test', w: 70 },
                  { t: 'row', note: 'Row menu', children: [{ t: 'button', label: '···', variant: 'icon' }] },
                ] },
                { t: 'text', size: 'sm', label: 'Weekend trip packing list' },
                { t: 'text', size: 'sm', label: 'Explain OAuth scopes' },
                { t: 'text', size: 'sm', label: 'SQL window functions' },
                { t: 'text', size: 'sm', label: 'Birthday toast ideas' },
              ] },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', label: 'Sam Lee', w: 50 }] },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, align: 'center', justify: 'center', children: [
              { t: 'text', size: 'lg', label: 'What can I help with?' },
              { t: 'input', placeholder: 'Ask anything', w: '70%' },
            ] },
            { t: 'overlay', place: 'center', note: 'search dialog', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '520px', children: [
                { t: 'input', placeholder: 'Search chats…', icon: 'search' },
                { t: 'row', gap: 1, children: [{ t: 'chip', label: 'All', active: true }, { t: 'chip', label: 'Chats' }, { t: 'chip', label: 'Images' }, { t: 'chip', label: 'Documents' }, { t: 'chip', label: 'Projects' }] },
                { t: 'list', rows: 5, leading: 'icon', trailing: 'none', lines: 2 },
              ] },
            ] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'row menu, anchored to ··· on Fix flaky CI test', children: [
              { t: 'stack', gap: 0, frame: 'card', pad: 1, w: '160px', children: [
                { t: 'text', size: 'sm', label: 'Share' },
                { t: 'row', note: 'Archive', children: [{ t: 'text', size: 'sm', label: 'Archive' }] },
                { t: 'text', size: 'sm', label: 'Delete', tone: 'accent' },
              ] },
            ] },
          ],
        },
        anatomy: ['Sidebar', 'New chat button', 'Search', 'Chat list', 'Row menu', 'Archive'],
        do: [
          'Search titles and messages, including archived chats',
          'Explain that hidden old chats aren’t necessarily deleted',
          'Group related chats into projects',
        ],
        dont: [
          'Style delete like archive; delete is permanent',
          'Load the whole history at once',
          'Hide archived chats from search',
        ],
        sourceUrl: 'https://help.openai.com/en/articles/10056348-finding-your-chats-projects-and-files-in-chatgpt',
      },
      {
        id: 'clickup-ai-flyout',
        source: 'clickup',
        variation: 'Chronological sidebar',
        name: 'AI sidebar',
        summary: 'ClickUp: the AI sidebar lists Ask, Create Agent, Artifacts, Skills and Workflows, then a Manage group, recent chats and an AI credits footer.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 1, w: '56px', align: 'center', tone: 'accent', frame: 'panel', children: [
              { t: 'icon', size: 'md' }, { t: 'icon', size: 'md' }, { t: 'icon', size: 'md' }, { t: 'icon', size: 'md' },
            ] },
            { t: 'stack', gap: 1, pad: 2, w: '260px', frame: 'panel', note: 'Sidebar', subject: true, children: [
              { t: 'row', note: 'New chat button', children: [{ t: 'button', label: '+ Ask', variant: 'ghost' }] },
              { t: 'text', size: 'sm', w: 60, label: 'Create agent' },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', w: 40, label: 'Artifacts' }, { t: 'badge', label: 'New', tone: 'accent' }] },
              { t: 'text', size: 'sm', w: 40, label: 'Skills' },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', w: 40, label: 'Workflows' }, { t: 'badge', label: 'Beta', tone: 'muted' }] },
              { t: 'text', size: 'sm', w: 40, label: 'Scheduled' },
              { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Manage' },
              { t: 'text', size: 'sm', w: 40, label: 'All agents' },
              { t: 'text', size: 'sm', w: 40, label: 'My agents' },
              { t: 'text', size: 'sm', w: 40, label: 'Analytics' },
              { t: 'stack', gap: 1, note: 'Chat list', children: [
                { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Recent chats' },
                { t: 'row', note: 'Time groups', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Yesterday' }] },
                { t: 'row', justify: 'between', frame: 'card', pad: 1, children: [
                  { t: 'text', size: 'sm', w: 70, label: 'Sprint 14 summary' },
                  { t: 'row', note: 'Row menu', children: [{ t: 'button', label: '···', variant: 'icon' }] },
                ] },
                { t: 'text', size: 'sm', w: 70, label: 'Draft onboarding email' },
                { t: 'text', size: 'xs', tone: 'muted', w: 30, label: 'Older' },
                { t: 'text', size: 'sm', w: 70, label: 'Compare vendor quotes' },
              ] },
              { t: 'spacer', grow: true },
              { t: 'stack', gap: 1, frame: 'card', pad: 1, note: 'credits footer', children: [
                { t: 'text', size: 'xs', w: 70, label: '1,240 AI credits left' },
                { t: 'progress', value: 38 },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, align: 'center', justify: 'center', children: [
              { t: 'text', size: 'lg', w: 40, label: 'How can I help today?' },
              { t: 'input', placeholder: 'Ask anything', w: '70%' },
            ] },
          ],
        },
        anatomy: ['Sidebar', 'New chat button', 'Chat list', 'Time groups', 'Row menu'],
        do: [
          'Put creation entries above the chat history',
          'Group management pages under one quiet heading',
          'Show remaining AI credits at the foot of the sidebar',
        ],
        dont: [
          'Let recent chats push create actions off screen',
          'Mix agent admin pages into the chat list',
          'Hide credit usage until a request fails',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/36954958035863-AI-Hub',
      },
      {
        id: 'vscode-sessions-list',
        source: 'vscode',
        variation: 'Session list with status',
        name: 'Agent sessions list',
        summary: 'VS Code: sessions list grouped by time or workspace; rows show status and changes; hover to pin, Mark as Done to archive.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '300px', frame: 'panel', note: 'Sidebar', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'row', note: 'New chat button', children: [{ t: 'button', label: '+ New Session', variant: 'secondary' }] },
                { t: 'row', note: 'Search', children: [{ t: 'button', label: 'Filter', variant: 'icon' }] },
              ] },
              { t: 'row', gap: 1, note: 'Archive', children: [{ t: 'chip', label: 'Active', active: true }, { t: 'chip', label: 'Done' }, { t: 'chip', label: 'External' }] },
              { t: 'stack', gap: 1, note: 'Chat list', children: [
                { t: 'text', size: 'xs', label: 'Pinned', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', frame: 'card', pad: 1, children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Migrate auth to OIDC', w: 60 }, { t: 'badge', label: 'In progress' }] },
                { t: 'stack', gap: 1, note: 'Time groups', children: [
                  { t: 'text', size: 'xs', label: 'storefront-web', tone: 'muted' },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Fix checkout flake', w: 60 }, { t: 'badge', label: '+42 −8' }] },
                  { t: 'row', gap: 1, align: 'center', pad: 0, children: [{ t: 'spacer', h: '1px' }, { t: 'text', size: 'xs', label: '↳ Side chat: why retries?', tone: 'muted', w: 70 }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Add rate limiting', w: 60 }, { t: 'badge', label: 'Needs input', tone: 'accent' }] },
                  { t: 'text', size: 'xs', label: 'docs-site', tone: 'muted' },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Rewrite quickstart', w: 60 }, { t: 'badge', label: 'Done' }] },
                ] },
              ] },
            ] },
            { t: 'stack', gap: 2, pad: 2, grow: true, children: [
              { t: 'row', gap: 1, frame: 'bar', pad: 1, children: [{ t: 'text', size: 'sm', label: 'Fix checkout flake', w: 40 }, { t: 'spacer', grow: true }, { t: 'badge', label: 'Changes 3' }] },
              { t: 'text', size: 'sm', lines: 6 },
              { t: 'input', placeholder: 'Follow up…' },
            ] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'Row menu', children: [
              { t: 'stack', gap: 0, frame: 'card', pad: 1, w: '180px', note: 'opens on right-click of Fix checkout flake', children: [
                { t: 'text', size: 'sm', label: 'Mark as Done' },
                { t: 'text', size: 'sm', label: 'Resume in Terminal' },
                { t: 'text', size: 'sm', label: 'Delete', tone: 'accent' },
              ] },
            ] },
          ],
        },
        anatomy: ['Sidebar', 'New chat button', 'Search', 'Archive', 'Chat list', 'Time groups', 'Row menu'],
        do: [
          'Show each session’s state in the row',
          'Group by workspace or time; allow pinning',
          'Prefer archive over delete, and say what delete removes',
        ],
        dont: [
          'Bury sessions needing input among finished ones',
          'Show side chats as unrelated top-level rows',
          'Delete worktrees without warning',
        ],
        sourceUrl: 'https://code.visualstudio.com/docs/agents/run/sessions/manage-sessions',
      },
      {
        id: 'intercom-messenger-messages',
        source: 'intercom',
        variation: 'Messenger conversation list',
        name: 'Messenger Messages space',
        summary: 'Intercom Messenger: the always-on Messages space lists past conversations; its start button text can differ for Fin AI Agent.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', pad: 2, frame: 'bar', tone: 'inverse', align: 'center', children: [{ t: 'text', size: 'md', label: 'Messages', tone: 'inverse', w: 40 }] },
            { t: 'stack', gap: 0, grow: true, note: 'Chat list', subject: true, children: [
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', size: 'sm', label: 'Fin · Your refund was approved', w: 80 }, { t: 'text', size: 'xs', label: 'Fin AI Agent · 2h', tone: 'muted', w: 40 }] }, { t: 'icon', size: 'sm' }] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', size: 'sm', label: 'Maya · Thanks, that fixed the export', w: 80 }, { t: 'text', size: 'xs', label: 'Support team · 3d', tone: 'muted', w: 40 }] }, { t: 'icon', size: 'sm' }] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', size: 'sm', label: 'New: scheduled reports are live', w: 80 }, { t: 'text', size: 'xs', label: 'Product team · 1w', tone: 'muted', w: 40 }] }, { t: 'icon', size: 'sm' }] },
            ] },
            { t: 'row', pad: 2, justify: 'center', note: 'New chat button', children: [{ t: 'button', label: 'Ask a question', variant: 'primary' }] },
            { t: 'row', pad: 1, frame: 'bar', justify: 'between', note: 'Messenger spaces', children: [
              { t: 'text', size: 'xs', label: 'Home', w: 20 }, { t: 'text', size: 'xs', label: 'Messages', tone: 'accent', w: 20 }, { t: 'text', size: 'xs', label: 'Help', w: 20 }, { t: 'text', size: 'xs', label: 'News', w: 20 },
            ] },
          ],
        },
        anatomy: ['Chat list', 'New chat button', 'Messenger spaces'],
        do: [
          'Label each reply as AI agent or person',
          'Keep the start button visible below the list',
          'Match button wording to who will answer',
        ],
        dont: [
          'Show past conversations without identity verification',
          'Mix announcements and support threads indistinguishably',
          'Hide the Messages space',
        ],
        sourceUrl: 'https://www.intercom.com/help/en/articles/6612589-set-up-and-customize-the-messenger',
      },
    ],
  },

  // ───────────────────────────────────────── agent-gallery
  {
    slug: 'agent-gallery',
    name: 'Agent gallery',
    category: 'ai',
    level: 'screen',
    domains: ['ai', 'saas', 'enterprise', 'crm', 'project-management'],
    composedOf: ['ai-prompt-input', 'search', 'filters'],
    aliases: ['agent directory', 'agent catalog', 'agent marketplace', 'agent templates', 'agent store', 'AI agents hub'],
    names: [
      { source: 'clickup', name: 'Super Agent catalog', url: 'https://help.clickup.com/hc/en-us/articles/37733076868375-Super-Agent-catalog' },
      { source: 'hubspot', name: 'Agent Marketplace', url: 'https://knowledge.hubspot.com/ai/install-agents-from-the-agent-marketplace' },
    ],
    description: 'A browsable directory of AI agents and templates, with a delegate prompt.',
    beginner: {
      what: 'A page listing ready-made AI helpers. Pick one, tweak it, or describe a new one in your own words.',
      analogy: 'Like an app store, but for AI helpers.',
      parts: [
        { name: 'Delegate prompt', what: 'A box where you describe the job for a new agent.' },
        { name: 'Category chips', what: 'Filters that narrow agents by team or job.' },
        { name: 'Template card', what: 'A ready-made agent with avatar, name and one line.' },
        { name: 'Agent stats', what: 'Runs, time saved or rank for an agent.' },
        { name: 'Activity grid', what: 'Seven small squares showing which days an agent ran.' },
        { name: 'Listing page', what: 'Details of one agent: maker, features, tools and pricing.' },
      ],
    },
    variations: [
      { name: 'Template gallery', what: 'A prompt plus template cards; picking one opens a builder.', bestFor: 'Products where users build their own agents' },
      { name: 'Marketplace listing', what: 'Pre-built agents in a store, each with a detail page and Add.', bestFor: 'Vendor-built agents customers install' },
    ],
    useWhen: [
      'People need a starting point instead of a blank prompt',
      'A team runs many agents and needs to compare them',
      'Templates cover common jobs by department',
    ],
    avoidWhen: [
      'Skip it when the product has only one or two agents',
      'Avoid ranking agents by vanity metrics like run count alone',
      'Hold off while agents cannot be previewed before install',
    ],
    a11y: [
      'Make each card one link with the agent name as text',
      'Expose category chips as a toggle group with pressed state',
      'Summarise the activity grid in text, like "Ran 5 of 7 days"',
      'Keep the delegate prompt labelled, not placeholder-only',
    ],
    uiSdk: ['textarea', 'toggle', 'tabs', 'button', 'tooltip', 'menu', 'dialog'],
    related: ['ai-prompt-input', 'ai-assistant-panel', 'integrations-marketplace', 'chat-history-sidebar', 'search-results'],
    rules: ['choice-overload', 'recognition-over-recall', 'realistic-sample-content', 'generic-ai-ui-tells', 'hicks-law'],
    variants: [
      {
        id: 'clickup-agent-gallery',
        source: 'clickup',
        variation: 'Template gallery',
        name: 'Agent catalog',
        summary: 'ClickUp: a Delegate prompt tops the agent catalog, department chips filter template cards, and top agents show runs and a 7-day activity grid.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'text', size: 'xl', w: 40, label: 'Delegate work to an agent' },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Delegate prompt', children: [
              { t: 'input', placeholder: 'Describe a job, like a status post every Friday', multiline: true },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'button', label: '+', variant: 'icon' }, { t: 'spacer', grow: true }, { t: 'button', label: '🎙', variant: 'icon' }, { t: 'button', label: '↑', variant: 'primary' }] },
            ] },
            { t: 'row', gap: 1, wrap: true, note: 'Category chips', children: [
              { t: 'chip', label: 'Projects', active: true },
              { t: 'chip', label: 'Tasks' },
              { t: 'chip', label: 'Personal' },
              { t: 'chip', label: 'Meetings' },
              { t: 'chip', label: 'Sales' },
              { t: 'chip', label: 'Support' },
              { t: 'chip', label: 'Certified' },
            ] },
            { t: 'grid', cols: 3, gap: 2, note: 'Template card', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 70, label: 'Weekly status writer' }] }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Posts progress and blockers each Friday' }] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 70, label: 'Backlog tidier' }] }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Merges duplicates and fills priorities' }] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 70, label: 'Meeting prep' }] }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Builds an agenda from open tasks' }] },
            ] },
            { t: 'text', size: 'sm', w: 30, label: 'Top agents (last 30 days)' },
            { t: 'grid', cols: 2, gap: 2, children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: '#1', tone: 'accent' }, { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 60, label: 'Weekly status writer' }] },
                { t: 'row', note: 'Agent stats', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 90, label: '142 actions · 11 h saved' }] },
                { t: 'grid', cols: 7, gap: 1, note: 'Activity grid', children: [
                  { t: 'badge', label: 'S', tone: 'muted' }, { t: 'badge', label: 'M', tone: 'accent' }, { t: 'badge', label: 'T', tone: 'accent' },
                  { t: 'badge', label: 'W', tone: 'default' }, { t: 'badge', label: 'T', tone: 'accent' }, { t: 'badge', label: 'F', tone: 'accent' }, { t: 'badge', label: 'S', tone: 'muted' },
                ] },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: '#2', tone: 'muted' }, { t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 60, label: 'Intake triage' }] },
                { t: 'text', size: 'xs', tone: 'muted', w: 90, label: '96 actions · 7 h saved' },
                { t: 'grid', cols: 7, gap: 1, children: [
                  { t: 'badge', label: 'S', tone: 'muted' }, { t: 'badge', label: 'M', tone: 'default' }, { t: 'badge', label: 'T', tone: 'accent' },
                  { t: 'badge', label: 'W', tone: 'accent' }, { t: 'badge', label: 'T', tone: 'default' }, { t: 'badge', label: 'F', tone: 'muted' }, { t: 'badge', label: 'S', tone: 'muted' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Delegate prompt', 'Category chips', 'Template card', 'Agent stats', 'Activity grid'],
        do: [
          'Lead with a plain-language prompt above the templates',
          'Group templates by department so people spot their job',
          'Show recent activity so idle agents are easy to spot',
        ],
        dont: [
          'Fill the catalog with near-identical templates',
          'Rank agents by runs without showing value delivered',
          'Give agents human photos that imply a real colleague',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/37733076868375-Super-Agent-catalog',
      },
      {
        id: 'zapier-agent-templates',
        source: 'zapier',
        variation: 'Template gallery',
        name: 'New agent dialog',
        summary: 'Zapier: + New agent opens a dialog to write instructions or pick a template with preset instructions and apps, then connect each app.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '220px', frame: 'panel', children: [
              { t: 'button', label: '+ New agent', variant: 'primary' },
              { t: 'text', size: 'sm', w: 60, label: 'All agents' },
              { t: 'list', rows: 4, leading: 'icon', trailing: 'none', lines: 1 },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'text', size: 'lg', w: 30, label: 'All agents' },
              { t: 'table', cols: 3, rows: 4, header: ['Name', 'Trigger', 'Last run'] },
            ] },
            { t: 'overlay', place: 'center', note: 'modal dialog from + New agent', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '640px', subject: true, children: [
                { t: 'text', size: 'lg', w: 40, label: 'Create an agent' },
                { t: 'tabs', items: ['Custom agent', 'Template'], active: 1, style: 'pill' },
                { t: 'input', placeholder: 'Search templates', icon: 'search' },
                { t: 'grid', cols: 2, gap: 2, note: 'Template card', children: [
                  { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'text', size: 'sm', w: 70, label: 'Lead enricher' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Adds company details to new form leads' }, { t: 'row', gap: 1, children: [{ t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }] }] },
                  { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'text', size: 'sm', w: 70, label: 'Inbox sorter' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Labels support email and drafts replies' }, { t: 'row', gap: 1, children: [{ t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }] }] },
                  { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'text', size: 'sm', w: 70, label: 'Meeting notes filer' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Saves call notes to the right record' }, { t: 'row', gap: 1, children: [{ t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }] }] },
                  { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'text', size: 'sm', w: 70, label: 'Invoice chaser' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Reminds clients about overdue invoices' }, { t: 'row', gap: 1, children: [{ t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }] }] },
                ] },
                { t: 'row', gap: 2, justify: 'end', children: [{ t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Use this template', variant: 'primary' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Template card'],
        do: [
          'Offer a template path beside a blank instructions box',
          'Show which apps each template needs before picking',
          'Let people edit everything after creating from a template',
        ],
        dont: [
          'Create the agent before its apps are connected',
          'Hide the custom option behind the template list',
          'Name templates after features instead of jobs',
        ],
        sourceUrl: 'https://help.zapier.com/hc/en-us/articles/24393442652557-Build-an-agent-in-Zapier-Agents',
      },
      {
        id: 'salesforce-agent-templates',
        source: 'salesforce',
        variation: 'Template gallery',
        name: 'New Agent in Agentforce Studio',
        summary: 'Salesforce: in Agentforce Studio, New Agent on the Agents tab offers templates like a Service agent, or describe a custom agent for AI help.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', size: 'sm', w: 20, label: 'Northwind Studio' },
              { t: 'tabs', items: ['Agents'], active: 0 },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'New Agent', variant: 'primary' },
            ] },
            { t: 'stack', gap: 2, pad: 3, subject: true, children: [
              { t: 'text', size: 'lg', w: 30, label: 'Choose how to start' },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Delegate prompt', children: [
                { t: 'text', size: 'sm', w: 50, label: 'Describe what your agent should do' },
                { t: 'input', placeholder: 'Answer order status questions and hand refunds to a rep', multiline: true },
              ] },
              { t: 'grid', cols: 3, gap: 2, note: 'Template card', children: [
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 70, label: 'Service Agent' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Resolves common customer cases' }] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 70, label: 'Employee Agent' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Helps staff inside the CRM' }] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', w: 70, label: 'Field scheduling' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Books visits and confirms by message' }] },
              ] },
              { t: 'row', gap: 2, justify: 'end', children: [{ t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: "Let's Go", variant: 'primary' }] },
            ] },
          ],
        },
        anatomy: ['Delegate prompt', 'Template card'],
        do: [
          'Let people describe the agent in words as an alternative',
          'Pre-fill subagents from the template, then allow removal',
          'Preview with mock data before activating',
        ],
        dont: [
          'Activate an agent straight from the template step',
          'Hide which user permissions the agent will run as',
          'Offer templates without saying which licence they need',
        ],
        sourceUrl: 'https://help.salesforce.com/s/articleView?language=en_US&id=ai.service_agent_setup.htm&type=5',
      },
      {
        id: 'hubspot-agent-marketplace',
        source: 'hubspot',
        variation: 'Marketplace listing',
        name: 'Agent Marketplace',
        summary: 'HubSpot: Agents > Agent Marketplace shows pre-built agent cards; a listing page covers builder, features, tools, credit pricing and feedback before Add.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 2, pad: 3, subject: true, children: [
            { t: 'stack', gap: 2, grow: true, children: [
              { t: 'text', size: 'lg', w: 40, label: 'Agent Marketplace' },
              { t: 'input', placeholder: 'Search agents', icon: 'search' },
              { t: 'grid', cols: 2, gap: 2, note: 'Template card', children: [
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 80, label: 'Account research agent' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Briefs reps on a company before calls' }] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 80, label: 'Ticket summary agent' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Sums up long support threads' }] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 80, label: 'Meeting prep agent' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Pulls deal notes into an agenda' }] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', w: 80, label: 'Lead scoring agent' }, { t: 'text', size: 'xs', tone: 'muted', w: 90, label: 'Ranks new leads by fit' }] },
              ] },
              { t: 'row', justify: 'center', children: [{ t: 'button', label: 'Explore all', variant: 'link' }] },
            ] },
            { t: 'stack', gap: 2, pad: 2, w: '40%', frame: 'card', note: 'Listing page', children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'text', size: 'md', w: 70, label: 'Account research agent' }] },
              { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Built by HubSpot' },
              { t: 'text', size: 'sm', w: 30, label: 'Overview' },
              { t: 'text', size: 'sm', lines: 2, label: 'Collects public company facts and recent CRM activity into one brief.' },
              { t: 'text', size: 'sm', w: 30, label: 'Features' },
              { t: 'list', rows: 3, leading: 'icon', trailing: 'none', lines: 1 },
              { t: 'text', size: 'sm', w: 40, label: 'Agent functionality' },
              { t: 'row', gap: 1, wrap: true, children: [{ t: 'chip', label: 'Web search' }, { t: 'chip', label: 'CRM records' }] },
              { t: 'text', size: 'xs', tone: 'muted', w: 60, label: 'Pricing: uses credits per run' },
              { t: 'button', label: 'Add', variant: 'primary' },
            ] },
          ],
        },
        anatomy: ['Template card', 'Listing page'],
        do: [
          'Show who built an agent and which tools it uses',
          'State the credit cost before people add an agent',
          'Let people customise instructions after installing',
        ],
        dont: [
          'List agents that can no longer be installed',
          'Mix in-house custom agents into a vendor store',
          'Bury pricing below long marketing copy',
        ],
        sourceUrl: 'https://knowledge.hubspot.com/ai/install-agents-from-the-agent-marketplace',
      },
    ],
  },
]

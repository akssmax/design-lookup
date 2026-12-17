import type { Gap, Pattern, WireNode } from '#/lib/types'

/** A labelled region: wraps real-labelled leaves so anatomy markers land on the right spot. */
function part(note: string, children: WireNode[], dir: 'row' | 'stack' = 'row', gap: Gap = 1): WireNode {
  return { t: dir, gap, align: dir === 'row' ? 'center' : 'stretch', note, children }
}

export const formsMorePatterns: Pattern[] = [
  // ───────────────────────────────────────── split-button
  {
    slug: 'split-button',
    name: 'Split button',
    category: 'forms-input',
    level: 'component',
    domains: ['saas', 'enterprise', 'dev-tools', 'project-management', 'crm', 'consumer'],
    composedOf: ['popover-menu'],
    aliases: ['combo button', 'dropdown button', 'button with menu', 'menu button', 'split action', 'action with options'],
    names: [
      { source: 'material', name: 'Split buttons', url: 'https://m3.material.io/components/split-button/overview' },
      { source: 'atlassian', name: 'Split button', url: 'https://atlassian.design/components/button/split-button/examples' },
      { source: 'carbon', name: 'Combo button', url: 'https://carbondesignsystem.com/components/menu-buttons/usage/' },
      { source: 'fluent', name: 'Split button', url: 'https://fluent2.microsoft.design/components/web/react/core/button/usage' },
    ],
    description: 'One button runs the usual action; an attached arrow opens related alternatives.',
    beginner: {
      what: 'A button cut in two. The big half does the usual thing. The small arrow half lists other ways to do it.',
      analogy: 'Like a kettle button with a small dial for temperature.',
      parts: [
        { name: 'Primary action', what: 'The big half; one click runs the usual choice.' },
        { name: 'Menu toggle', what: 'The small arrow half that opens the other choices.' },
        { name: 'Divider', what: 'A thin line showing the two halves are separate.' },
        { name: 'Options menu', what: 'The pop-up list of related actions.' },
        { name: 'Option description', what: 'A short line explaining what a menu item does.' },
        { name: 'Confirm step', what: 'A second button that runs the choice you picked.' },
      ],
    },
    variations: [
      { name: 'Action + menu', what: 'The main half runs the default; menu items run immediately.', bestFor: 'One clear favourite action' },
      { name: 'Choose then confirm', what: 'Picking an option relabels the main button, then a confirm step runs it.', bestFor: 'Consequential actions with several methods' },
    ],
    useWhen: [
      'Offer one action used far more than its relatives',
      'Save space in page headers and composer footers',
      'Group variants of one verb: Save, Save as draft',
    ],
    avoidWhen: [
      'Avoid it for unrelated actions; use an overflow menu',
      'Skip it when no option is clearly the default',
      'Show options as buttons when used as often as the default',
    ],
    a11y: [
      'Render two real buttons; the arrow has aria-haspopup and aria-expanded',
      'Name the arrow half, e.g. “More send options”',
      'Close the menu on Escape and return focus to the arrow',
      'Keep each half at least 24×24 CSS px',
    ],
    uiSdk: ['button', 'menu', 'trigger-menu', 'tooltip'],
    related: ['popover-menu', 'page-header', 'loading-button', 'confirm-destructive'],
    rules: ['one-primary-action', 'progressive-disclosure', 'fitts-law', 'target-size', 'defaults-matter'],
    variants: [
      {
        id: 'material-split-button',
        source: 'material',
        variation: 'Action + menu',
        name: 'Split button (Expressive)',
        summary: 'Material 3: added in the May 2025 Expressive update; the menu half spins and reshapes when open; five sizes, four colour styles.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', gap: 1, align: 'center', note: 'Filled style, medium size', children: [
              part('Primary action', [{ t: 'button', label: 'Save', variant: 'primary' }]),
              { t: 'divider', vertical: true },
              part('Menu toggle', [{ t: 'button', label: '⌄', variant: 'primary' }]),
            ] },
            { t: 'row', gap: 2, wrap: true, note: 'Four colour styles: elevated, filled, tonal, outlined', children: [
              { t: 'chip', label: 'Elevated' },
              { t: 'chip', label: 'Filled', active: true },
              { t: 'chip', label: 'Tonal' },
              { t: 'chip', label: 'Outlined' },
            ] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'Menu anchored under the menu toggle', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '220px', note: 'Options menu', children: [
                { t: 'text', size: 'sm', label: 'Save as draft' },
                { t: 'text', size: 'sm', label: 'Save and close' },
                { t: 'text', size: 'sm', label: 'Save a copy' },
              ] },
            ] },
          ],
        },
        anatomy: ['Primary action', 'Menu toggle', 'Options menu'],
        do: [
          'Match split button size to neighbouring buttons',
          'Show a clear open state on the menu half',
          'Keep menu items close variants of the main action',
        ],
        dont: [
          'Put destructive actions beside a harmless default',
          'Mix sizes within one button row',
          'Hide the most common action inside the menu',
        ],
        sourceUrl: 'https://m3.material.io/components/split-button/overview',
      },
      {
        id: 'atlassian-split-button',
        source: 'atlassian',
        variation: 'Action + menu',
        name: 'Split button',
        summary: 'Atlassian: a default button joined to an icon-button dropdown; primary appearance once per container; compact spacing for dense views.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'row', gap: 2, align: 'center', frame: 'bar', pad: 1, note: 'Work item header', subject: true, children: [
              { t: 'text', w: 30, size: 'md', label: 'PAY-482 Refund fails for partial captures' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, align: 'center', children: [
                part('Primary action', [{ t: 'button', label: 'Link work item', variant: 'secondary' }]),
                part('Divider', [{ t: 'divider', vertical: true }]),
                part('Menu toggle', [{ t: 'button', label: '⌄', variant: 'icon' }]),
              ] },
              { t: 'button', label: 'In progress ⌄', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 1, frame: 'panel', pad: 2, children: [
              { t: 'text', size: 'sm', label: 'Description', tone: 'muted' },
              { t: 'text', lines: 3 },
            ] },
            { t: 'overlay', place: 'right', scrim: false, size: 'floating', note: 'Dropdown anchored under the arrow half', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '240px', note: 'Options menu', children: [
                { t: 'text', size: 'sm', label: 'Link to existing work item' },
                { t: 'text', size: 'sm', label: 'Link to Confluence page' },
                { t: 'text', size: 'sm', label: 'Add web link' },
              ] },
            ] },
          ],
        },
        anatomy: ['Primary action', 'Divider', 'Menu toggle', 'Options menu'],
        do: [
          'Label the icon half, e.g. “More link work item options”',
          'Keep the dropdown to a few similar actions',
          'Use compact spacing in dense headers',
        ],
        dont: [
          'Use two primary split buttons in one container',
          'Use it when every option matters equally',
          'Leave the arrow half unlabelled for screen readers',
        ],
        sourceUrl: 'https://atlassian.design/components/button/split-button/examples',
      },
      {
        id: 'carbon-combo-button',
        source: 'carbon',
        variation: 'Action + menu',
        name: 'Combo button',
        summary: 'Carbon: the “combo button” pairs a primary button, icon button and menu for page headers; menu rows match trigger height.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', tone: 'inverse', note: 'Dark UI shell header', children: [
              { t: 'text', w: 20, size: 'sm', label: 'Northwind cloud', tone: 'inverse' },
              { t: 'spacer', grow: true },
              { t: 'icon' },
              { t: 'icon' },
            ] },
            { t: 'row', gap: 2, pad: 2, align: 'center', note: 'Page header', subject: true, children: [
              { t: 'stack', gap: 0, children: [
                { t: 'text', size: 'xs', label: 'Resources / Virtual servers', tone: 'muted' },
                { t: 'text', size: 'lg', label: 'vsi-prod-eu-03' },
              ] },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, align: 'center', children: [
                part('Primary action', [{ t: 'button', label: 'Restart', variant: 'primary' }]),
                part('Menu toggle', [{ t: 'button', label: '⌄', variant: 'primary' }]),
              ] },
            ] },
            { t: 'table', cols: 4, rows: 5, header: ['Property', 'Value', 'Zone', 'Updated'] },
            { t: 'overlay', place: 'right', scrim: false, size: 'floating', note: 'Menu opens below the combo button, same row height as the trigger', children: [
              { t: 'stack', gap: 0, frame: 'card', w: '200px', note: 'Options menu', children: [
                { t: 'text', size: 'sm', label: 'Stop' },
                { t: 'text', size: 'sm', label: 'Reboot into rescue' },
                { t: 'text', size: 'sm', label: 'Create snapshot' },
              ] },
            ] },
          ],
        },
        anatomy: ['Primary action', 'Menu toggle', 'Options menu'],
        do: [
          'Use it only when one action clearly leads',
          'Match menu item height to the trigger size',
          'Place it in the page header',
        ],
        dont: [
          'Use it for equal actions; use a menu button',
          'Put combo buttons in table rows; use overflow menus',
          'Mix trigger and menu heights',
        ],
        sourceUrl: 'https://carbondesignsystem.com/components/menu-buttons/usage/',
      },
      {
        id: 'google-workspace-schedule-send',
        source: 'google-workspace',
        variation: 'Action + menu',
        name: 'Send with schedule option',
        summary: 'Gmail: the compose window’s Send button has a down arrow beside it that opens “Schedule send” for a date and time.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Compose window', subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', children: [
              { t: 'text', w: 30, size: 'sm', label: 'New message' },
              { t: 'spacer', grow: true },
              { t: 'button', label: '×', variant: 'icon' },
            ] },
            { t: 'input', label: 'To', placeholder: 'priya.shah@northwind.io' },
            { t: 'input', label: 'Subject', placeholder: 'Q3 vendor review notes' },
            { t: 'text', lines: 5 },
            { t: 'row', gap: 1, align: 'center', children: [
              part('Primary action', [{ t: 'button', label: 'Send', variant: 'primary' }]),
              part('Menu toggle', [{ t: 'button', label: '▾', variant: 'primary' }]),
              { t: 'icon', size: 'sm' },
              { t: 'icon', size: 'sm' },
              { t: 'spacer', grow: true },
              { t: 'icon', size: 'sm' },
            ] },
            { t: 'overlay', place: 'bottom', scrim: false, size: 'floating', note: 'Options menu', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '180px', children: [
                { t: 'text', size: 'sm', label: 'Schedule send' },
              ] },
            ] },
          ],
        },
        anatomy: ['Primary action', 'Menu toggle', 'Options menu'],
        do: [
          'Keep send-now on the big half',
          'Put rarer timing options behind the arrow',
          'Show where scheduled items went so people can edit them',
        ],
        dont: [
          'Make people open the menu for the common action',
          'Schedule without confirming the chosen time',
          'Hide scheduled items from the folder list',
        ],
        sourceUrl: 'https://support.google.com/mail/answer/9214606',
      },
      {
        id: 'github-merge-button',
        source: 'github',
        variation: 'Choose then confirm',
        name: 'Merge pull request',
        summary: 'GitHub: the merge dropdown switches between merge commit, squash and rebase; a Confirm button then runs the chosen method.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Merge box at the bottom of the pull request', subject: true, children: [
            { t: 'row', gap: 2, align: 'center', children: [
              { t: 'badge', label: '✓' },
              { t: 'stack', gap: 0, grow: true, children: [
                { t: 'text', size: 'sm', label: 'All checks have passed' },
                { t: 'text', size: 'xs', label: '4 successful checks', tone: 'muted' },
              ] },
            ] },
            { t: 'divider' },
            { t: 'row', gap: 0, align: 'center', children: [
              part('Primary action', [{ t: 'button', label: 'Squash and merge', variant: 'primary' }]),
              part('Menu toggle', [{ t: 'button', label: '▾', variant: 'primary' }]),
            ] },
            part('Confirm step', [
              { t: 'input', label: 'Commit message', placeholder: 'Fix refund rounding (#4821)' },
              { t: 'button', label: 'Confirm squash and merge', variant: 'primary' },
              { t: 'button', label: 'Cancel', variant: 'ghost' },
            ], 'stack'),
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'menu anchored below the ▾ toggle', children: [
            { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '360px', note: 'Options menu', children: [
              part('Option description', [
                { t: 'stack', gap: 0, children: [
                  { t: 'text', size: 'sm', label: 'Create a merge commit' },
                  { t: 'text', size: 'xs', label: 'Keeps every commit and joins them with one merge commit', tone: 'muted' },
                ] },
              ]),
              { t: 'text', size: 'sm', label: '✓ Squash and merge' },
              { t: 'text', size: 'sm', label: 'Rebase and merge' },
            ] },
            ] },
          ],
        },
        anatomy: ['Primary action', 'Menu toggle', 'Options menu', 'Option description', 'Confirm step'],
        do: [
          'Relabel the main button with the chosen method',
          'Explain each method in one line inside the menu',
          'Name the chosen method on the confirm button',
        ],
        dont: [
          'Run a consequential method straight from the menu',
          'Offer methods the repository has disabled',
          'Hide which method will run',
        ],
        sourceUrl: 'https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/merging-a-pull-request',
      },
    ],
  },

  // ───────────────────────────────────────── rich-text-editor
  {
    slug: 'rich-text-editor',
    name: 'Rich text editor',
    category: 'forms-input',
    level: 'component',
    domains: ['saas', 'project-management', 'enterprise', 'dev-tools', 'consumer', 'crm'],
    composedOf: ['popover-menu', 'mentions-autocomplete', 'tooltip'],
    aliases: ['WYSIWYG editor', 'text formatting toolbar', 'block editor', 'markdown editor', 'message composer', 'document editor'],
    names: [
      { source: 'salesforce', name: 'Rich Text Editor', url: 'https://www.lightningdesignsystem.com/2e1ef8501/p/35614c-rich-text-editor' },
    ],
    description: 'A text area that also formats text and inserts headings, lists, links and media.',
    beginner: {
      what: 'A writing box that does more than plain text: bold words, headings, lists, links and pictures, styled as you type.',
      analogy: 'Like a word processor squeezed into a web page.',
      parts: [
        { name: 'Editing area', what: 'Where you type and see the formatted result.' },
        { name: 'Formatting toolbar', what: 'A row of buttons for bold, lists, links and more.' },
        { name: 'Insert menu', what: 'A pop-up list, often opened with “/” or “@”, for adding things.' },
        { name: 'Block handle', what: 'A grip that appears on hover to move a paragraph.' },
        { name: 'Write / Preview tabs', what: 'One tab shows raw text, the other the finished look.' },
        { name: 'Send button', what: 'Posts or saves what you wrote.' },
      ],
    },
    variations: [
      { name: 'Fixed toolbar document', what: 'A permanent toolbar above a full-page document.', bestFor: 'Long documents, word-processor users' },
      { name: 'Block editor with slash menu', what: 'Each paragraph is a block; typing “/” adds or changes blocks.', bestFor: 'Wikis mixing text, tables, embeds' },
      { name: 'Compact composer', what: 'A small box with a thin toolbar and a send button.', bestFor: 'Chat messages and comments' },
      { name: 'Markdown with preview', what: 'Plain Markdown text with a helper toolbar and a Preview tab.', bestFor: 'Developer tools, Markdown storage' },
    ],
    useWhen: [
      'Use it when structure helps people communicate clearly',
      'Use it for docs, comments, descriptions and messages',
      'Embed mentions, dates or record links inside text',
    ],
    avoidWhen: [
      'Use a plain input for short single values',
      'Use form fields when output must be structured data',
      'Skip it where formatting gets stripped anyway',
    ],
    a11y: [
      'Give the editing area role="textbox" and aria-multiline="true"',
      'Use role="toolbar" with arrow keys and one tab stop',
      'Expose toggle state with aria-pressed; list shortcuts in tooltips',
      'Let Escape then Tab leave the editor',
    ],
    uiSdk: ['toolbar', 'toggle', 'menu', 'popover', 'textarea', 'tabs', 'tooltip', 'command'],
    related: ['comments-mentions', 'mentions-autocomplete', 'inline-edit', 'ai-prompt-input', 'file-upload'],
    rules: ['progressive-disclosure', 'recognition-over-recall', 'keyboard-first', 'jakobs-law', 'feedback-and-system-status'],
    variants: [
      {
        id: 'google-workspace-docs-editor',
        source: 'google-workspace',
        variation: 'Fixed toolbar document',
        name: 'Google Docs editor with @ menu',
        summary: 'Google Docs: a permanent toolbar above the page; the “@” menu inserts smart chips, building blocks and other elements.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', note: 'Title and menu bar', children: [
              { t: 'icon' },
              { t: 'stack', gap: 0, children: [
                { t: 'text', size: 'md', label: 'Q3 launch plan' },
                { t: 'text', size: 'xs', label: 'File  Edit  View  Insert  Format  Tools', tone: 'muted' },
              ] },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Share', variant: 'primary' },
            ] },
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'Formatting toolbar', children: [
              { t: 'button', label: '↶', variant: 'icon' },
              { t: 'button', label: '100%', variant: 'ghost' },
              { t: 'button', label: 'Normal text', variant: 'ghost' },
              { t: 'button', label: 'Arial', variant: 'ghost' },
              { t: 'button', label: '11', variant: 'ghost' },
              { t: 'button', label: 'B', variant: 'icon' },
              { t: 'button', label: 'I', variant: 'icon' },
              { t: 'button', label: 'U', variant: 'icon' },
              { t: 'button', label: '🔗', variant: 'icon' },
              { t: 'button', label: '☰', variant: 'icon' },
            ] },
            { t: 'stack', gap: 2, pad: 4, frame: 'card', note: 'Editing area', children: [
              { t: 'text', size: 'lg', label: 'Launch checklist' },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', w: 20, size: 'sm', label: 'Owner:' },
                { t: 'chip', label: 'Dana Whitfield' },
                { t: 'text', w: 15, size: 'sm', label: 'Due:' },
                { t: 'chip', label: 'Sep 30, 2026' },
              ] },
              { t: 'text', lines: 3 },
              { t: 'text', w: 10, size: 'sm', label: '@' },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'Insert menu', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '260px', children: [
                { t: 'text', size: 'xs', label: 'People', tone: 'muted' },
                { t: 'list', rows: 2, leading: 'avatar', lines: 1 },
                { t: 'text', size: 'xs', label: 'Files', tone: 'muted' },
                { t: 'list', rows: 2, leading: 'icon', lines: 1 },
                { t: 'text', size: 'xs', label: 'Building blocks', tone: 'muted' },
                { t: 'text', size: 'sm', label: 'Meeting notes · Email draft · Checklist' },
              ] },
            ] },
          ],
        },
        anatomy: ['Formatting toolbar', 'Editing area', 'Insert menu'],
        do: [
          'Let people narrow the @ menu by typing after it',
          'Say that mentioning someone does not share the doc',
          'Keep core formatting visible in the toolbar',
        ],
        dont: [
          'Hide basic formatting behind menus for doc writers',
          'Grant access silently when someone is mentioned',
          'Mix insert results with no group headings',
        ],
        sourceUrl: 'https://support.google.com/docs/answer/11276813',
      },
      {
        id: 'notion-block-editor',
        source: 'notion',
        variation: 'Block editor with slash menu',
        name: 'Block editor',
        summary: 'Notion: each paragraph is a block with hover “+” and “⋮⋮” handles; “/” opens the block menu, recent blocks first.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 4, note: 'Editing area', subject: true, children: [
            { t: 'text', size: 'xl', label: 'Onboarding guide' },
            { t: 'row', gap: 1, align: 'center', children: [
              part('Block handle', [{ t: 'button', label: '+', variant: 'icon' }, { t: 'button', label: '⋮⋮', variant: 'icon' }]),
              { t: 'text', w: 70, size: 'lg', label: 'First week' },
            ] },
            { t: 'checkbox', on: true, label: 'Get laptop from IT' },
            { t: 'checkbox', label: 'Read the engineering handbook' },
            { t: 'text', lines: 2 },
            { t: 'text', w: 20, size: 'sm', label: '/tab' },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'Insert menu', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '280px', children: [
                { t: 'text', size: 'xs', label: 'Suggested', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Table' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Table of contents' }] },
                { t: 'text', size: 'xs', label: 'Basic blocks', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Toggle list' }] },
                { t: 'text', size: 'xs', label: 'Type to filter · ↑↓ to move · ↵ to insert', tone: 'muted' },
              ] },
            ] },
          ],
        },
        anatomy: ['Editing area', 'Block handle', 'Insert menu'],
        do: [
          'Show recent and frequent blocks first in the slash menu',
          'Support Markdown shortcuts like ** for bold',
          'Move tools into a toolbar above the mobile keyboard',
        ],
        dont: [
          'Rely on hover-only handles on touch screens',
          'Force mouse trips to insert common blocks',
          'Hide the slash menu’s keyboard hints',
        ],
        sourceUrl: 'https://www.notion.com/help/writing-and-editing-basics',
      },
      {
        id: 'atlassian-confluence-editor',
        source: 'atlassian',
        variation: 'Block editor with slash menu',
        name: 'Confluence editor',
        summary: 'Atlassian Confluence: a toolbar plus a “/” menu with formatting, elements and macros; Ctrl/⌘+/ lists every shortcut.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'Formatting toolbar', children: [
              { t: 'button', label: 'Normal text ⌄', variant: 'ghost' },
              { t: 'button', label: 'B', variant: 'icon' },
              { t: 'button', label: 'I', variant: 'icon' },
              { t: 'button', label: '•≡', variant: 'icon' },
              { t: 'button', label: '☑', variant: 'icon' },
              { t: 'button', label: '@', variant: 'icon' },
              { t: 'button', label: '⊞', variant: 'icon' },
              { t: 'button', label: '+ ⌄', variant: 'ghost' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Close draft', variant: 'ghost' },
              { t: 'button', label: 'Publish', variant: 'primary' },
            ] },
            { t: 'stack', gap: 2, pad: 4, note: 'Editing area', children: [
              { t: 'text', size: 'xl', label: 'Incident review: checkout latency' },
              { t: 'row', gap: 1, children: [{ t: 'badge', label: 'IN REVIEW' }, { t: 'text', w: 30, size: 'xs', label: 'Owner: Marco Ruiz', tone: 'muted' }] },
              { t: 'text', lines: 3 },
              { t: 'text', w: 15, size: 'sm', label: '/sta' },
            ] },
            { t: 'overlay', place: 'center', scrim: false, note: 'Insert menu', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '260px', children: [
                { t: 'list', rows: 4, leading: 'icon', lines: 2 },
                { t: 'text', size: 'xs', label: 'View more', tone: 'muted' },
              ] },
            ] },
          ],
        },
        anatomy: ['Formatting toolbar', 'Editing area', 'Insert menu'],
        do: [
          'Offer elements from both the toolbar “+” and “/” menu',
          'Show a shortcut sheet on Ctrl/⌘+/',
          'Keep Publish as the single primary action',
        ],
        dont: [
          'Hide status, date or panel only behind “/”',
          'Clutter the toolbar with rarely used macros',
          'Lose drafts when people close the editor',
        ],
        sourceUrl: 'https://support.atlassian.com/confluence-cloud/docs/keyboard-shortcuts-markdown-and-autocomplete',
      },
      {
        id: 'slack-message-composer',
        source: 'slack',
        variation: 'Compact composer',
        name: 'Message composer',
        summary: 'Slack: a formatting icon in the message field toggles the toolbar; typing “*” or “1.” then space starts a list.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'list', rows: 4, leading: 'avatar', lines: 2 },
            { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Message field', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', note: 'Formatting toolbar', children: [
                { t: 'button', label: 'B', variant: 'icon' },
                { t: 'button', label: 'I', variant: 'icon' },
                { t: 'button', label: 'S', variant: 'icon' },
                { t: 'button', label: '🔗', variant: 'icon' },
                { t: 'button', label: '1.', variant: 'icon' },
                { t: 'button', label: '•', variant: 'icon' },
                { t: 'button', label: '</>', variant: 'icon' },
              ] },
              part('Editing area', [{ t: 'input', placeholder: 'Message #design-reviews', grow: true, multiline: true }]),
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'button', label: '+', variant: 'icon' },
                { t: 'button', label: 'Aa', variant: 'icon' },
                { t: 'button', label: '☺', variant: 'icon' },
                { t: 'button', label: '@', variant: 'icon' },
                { t: 'spacer', grow: true },
                part('Send button', [{ t: 'button', label: '➤', variant: 'primary' }]),
              ] },
            ] },
          ],
        },
        anatomy: ['Formatting toolbar', 'Editing area', 'Send button'],
        do: [
          'Show formatted results in the field before sending',
          'Let people hide the toolbar or use markup',
          'Keep the send button visible at all times',
        ],
        dont: [
          'Grow the composer before people write more',
          'Strip formatting silently on send',
          'Bury emoji and mentions in nested menus',
        ],
        sourceUrl: 'https://slack.com/help/articles/202288908-Format-your-messages-in-Slack',
      },
      {
        id: 'github-markdown-comment',
        source: 'github',
        variation: 'Markdown with preview',
        name: 'Comment field',
        summary: 'GitHub: every comment field has Write and Preview tabs and a toolbar adding Markdown, @-mentions, task lists and issue links.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 1, pad: 1, frame: 'card', subject: true, children: [
            { t: 'row', gap: 1, align: 'center', children: [
              part('Write / Preview tabs', [{ t: 'tabs', items: ['Write', 'Preview'], active: 0 }]),
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, align: 'center', note: 'Formatting toolbar', children: [
                { t: 'button', label: 'H', variant: 'icon' },
                { t: 'button', label: 'B', variant: 'icon' },
                { t: 'button', label: 'I', variant: 'icon' },
                { t: 'button', label: '<>', variant: 'icon' },
                { t: 'button', label: '🔗', variant: 'icon' },
                { t: 'button', label: '☑', variant: 'icon' },
                { t: 'button', label: '@', variant: 'icon' },
                { t: 'button', label: '#', variant: 'icon' },
              ] },
            ] },
            part('Editing area', [{ t: 'input', multiline: true, grow: true, placeholder: 'Looks good — one nit: **rename** `calcTotal` and close #4810. cc @mira-k' }]),
            { t: 'text', size: 'xs', label: 'Markdown is supported · Paste, drop, or click to add files', tone: 'muted' },
            { t: 'row', gap: 1, justify: 'end', children: [
              { t: 'button', label: 'Close with comment', variant: 'secondary' },
              part('Send button', [{ t: 'button', label: 'Comment', variant: 'primary' }]),
            ] },
          ],
        },
        anatomy: ['Write / Preview tabs', 'Formatting toolbar', 'Editing area', 'Send button'],
        do: [
          'Store exactly what people typed, render on Preview',
          'Make toolbar buttons insert visible Markdown syntax',
          'Support pasting and dropping files into the field',
        ],
        dont: [
          'Force raw Markdown on non-technical users without help',
          'Hide the Preview tab',
          'Lose text when switching between tabs',
        ],
        sourceUrl: 'https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/about-writing-and-formatting-on-github',
      },
    ],
  },

  // ───────────────────────────────────────── mentions-autocomplete
  {
    slug: 'mentions-autocomplete',
    name: 'Mentions autocomplete',
    category: 'forms-input',
    level: 'component',
    domains: ['saas', 'project-management', 'enterprise', 'consumer', 'crm', 'dev-tools'],
    composedOf: ['popover-menu', 'presence'],
    aliases: ['@mention', 'at-mention', 'people picker in text', 'tag a user', 'mention suggestions', 'user autocomplete'],
    names: [
      { source: 'ant', name: 'Mentions', url: 'https://ant.design/components/mentions/' },
      { source: 'slack', name: 'Mentions', url: 'https://slack.com/help/articles/205240127-Use-mentions-in-Slack' },
    ],
    description: 'Typing “@” inside text suggests people or items; picking one inserts a linked token.',
    beginner: {
      what: 'Type “@” while writing and a list of names pops up. Pick one and it becomes a link that notifies them.',
      analogy: 'Like writing a name and tapping that person’s shoulder.',
      parts: [
        { name: 'Trigger character', what: 'The symbol, usually “@”, that starts a mention.' },
        { name: 'Suggestion list', what: 'A pop-up list that narrows as you type.' },
        { name: 'Person row', what: 'One suggestion: picture, name and a hint like team.' },
        { name: 'Mention token', what: 'The highlighted name left in your text.' },
        { name: 'Access warning', what: 'A note saying the person won’t be notified or can’t see this.' },
      ],
    },
    variations: [
      { name: 'People mentions', what: 'The trigger lists people and groups to notify.', bestFor: 'Chat, comments, task threads' },
      { name: 'Universal @ menu', what: 'One trigger lists people, pages, files and dates together.', bestFor: 'Docs and wikis linking many things' },
      { name: 'Plain-text mention field', what: 'A textarea that suggests names but stores plain “@name” text.', bestFor: 'Simple forms and admin tools' },
    ],
    useWhen: [
      'Pull a specific colleague into a conversation',
      'Link pages, files or issues without pasting URLs',
      'Trigger notifications from what someone wrote',
    ],
    avoidWhen: [
      'Skip it when there is only one possible recipient',
      'Use an assignee field when ownership matters',
      'Avoid it in public spaces where mentions expose people',
    ],
    a11y: [
      'Treat the field as a combobox while suggestions are open',
      'Move with arrows; insert with Enter; close with Escape',
      'Announce the match count politely, e.g. “4 people found”',
      'Read inserted tokens as links with the full name',
    ],
    uiSdk: ['autocomplete', 'combobox', 'textarea', 'listbox', 'avatar', 'popover'],
    related: ['comments-mentions', 'rich-text-editor', 'assignee-picker', 'notifications-inbox', 'activity-feed'],
    rules: ['recognition-over-recall', 'keyboard-first', 'feedback-and-system-status', 'doherty-threshold', 'microcopy-clarity'],
    variants: [
      {
        id: 'slack-mentions',
        source: 'slack',
        variation: 'People mentions',
        name: '@mentions in messages',
        summary: 'Slack: non-members in private channels aren’t notified when mentioned; duplicate names show a dotted box with “?” to choose.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 1, pad: 1, subject: true, children: [
            { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
            { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Message field', children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', w: 40, size: 'sm', label: 'Can you review the empty states,' },
                part('Trigger character', [{ t: 'text', w: 15, size: 'sm', label: '@jord' }]),
              ] },
              { t: 'row', gap: 1, justify: 'end', children: [{ t: 'button', label: '➤', variant: 'primary' }] },
            ] },
            part('Access warning', [{ t: 'text', size: 'xs', label: 'Jordan Patel isn’t in #launch-private and won’t be notified. Invite them?', tone: 'muted' }]),
            { t: 'overlay', place: 'bottom', scrim: false, size: 'floating', note: 'Anchored above the message field', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '320px', note: 'Suggestion list', children: [
                part('Person row', [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Jordan Lee', match: 'Jord' }, { t: 'text', w: 30, size: 'xs', label: 'Design · away', tone: 'muted' }]),
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Jordan Patel', match: 'Jord' }, { t: 'text', w: 30, size: 'xs', label: 'Not in channel', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: '@design-team' }, { t: 'text', w: 30, size: 'xs', label: 'User group · 12', tone: 'muted' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Trigger character', 'Suggestion list', 'Person row', 'Access warning'],
        do: [
          'Warn before sending when someone won’t be notified',
          'Show status or team beside similar names',
          'Show group mention reach with member counts',
        ],
        dont: [
          'Drop mentions silently for people without access',
          'Show identical names with no way to tell apart',
          'Notify huge groups without a clear warning',
        ],
        sourceUrl: 'https://slack.com/help/articles/205240127-Use-mentions-in-Slack',
      },
      {
        id: 'notion-at-mentions',
        source: 'notion',
        variation: 'Universal @ menu',
        name: '@ people, pages and dates',
        summary: 'Notion: “@” in pages and comments suggests people, pages and dates in one menu; mentions pull people into threads.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'text', size: 'lg', label: 'Hiring plan FY27' },
            { t: 'text', lines: 2 },
            { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Comment thread', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', w: 30, size: 'sm', label: 'Ana Costa' }, { t: 'text', w: 15, size: 'xs', label: '2h', tone: 'muted' }] },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', w: 40, size: 'sm', label: 'Moving the start date to' },
                part('Mention token', [{ t: 'chip', label: '@October 5, 2026' }]),
                { t: 'text', w: 10, size: 'sm', label: '— ' },
                part('Trigger character', [{ t: 'text', w: 10, size: 'sm', label: '@sa' }]),
              ] },
            ] },
            { t: 'overlay', place: 'bottom', scrim: false, size: 'floating', note: 'Suggestion list', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '300px', children: [
                { t: 'text', size: 'xs', label: 'People', tone: 'muted' },
                part('Person row', [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', label: 'Sam Okafor', match: 'Sa' }]),
                { t: 'text', size: 'xs', label: 'Link to page', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Sales onboarding', match: 'Sa' }] },
                { t: 'text', size: 'xs', label: 'Date', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Saturday', match: 'Sa' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Trigger character', 'Suggestion list', 'Person row', 'Mention token'],
        do: [
          'Group results by type under small headings',
          'Turn natural dates like “Saturday” into date tokens',
          'Rank people in the current page first',
        ],
        dont: [
          'Mix people and pages with no visual difference',
          'Require exact names to match',
          'Lose the typed text when the menu closes',
        ],
        sourceUrl: 'https://www.notion.com/help/comments-mentions-and-reminders',
      },
      {
        id: 'google-workspace-docs-people-chip',
        source: 'google-workspace',
        variation: 'Universal @ menu',
        name: 'People smart chips',
        summary: 'Google Docs: “@” plus a name inserts a person chip, but this does not give that person access.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 4, frame: 'card', note: 'Document page', subject: true, children: [
            { t: 'text', size: 'lg', label: 'Vendor onboarding — action items' },
            { t: 'row', gap: 1, align: 'center', children: [
              { t: 'checkbox', label: 'Collect W-9 forms' },
              part('Mention token', [{ t: 'chip', label: 'Lena Fischer' }]),
            ] },
            { t: 'row', gap: 1, align: 'center', children: [
              { t: 'checkbox', label: 'Approve payment terms' },
              part('Trigger character', [{ t: 'text', w: 15, size: 'sm', label: '@rah' }]),
            ] },
            part('Access warning', [{ t: 'text', size: 'xs', label: 'Rahul Mehta doesn’t have access to this document. Share?', tone: 'muted' }, { t: 'button', label: 'Share', variant: 'link' }]),
            { t: 'overlay', place: 'center', scrim: false, note: 'Suggestion list', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '300px', children: [
                part('Person row', [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [{ t: 'text', size: 'sm', label: 'Rahul Mehta', match: 'Rah' }, { t: 'text', size: 'xs', label: 'rahul.mehta@northwind.io', tone: 'muted' }] }]),
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', label: 'Rahima Begum', match: 'Rah' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Trigger character', 'Suggestion list', 'Person row', 'Mention token', 'Access warning'],
        do: [
          'Show email under the name to pick the right account',
          'Offer sharing right there when access is missing',
          'Keep person chips clickable for contact details',
        ],
        dont: [
          'Share documents automatically just because of a mention',
          'Hide access problems until the person complains',
          'Show only first names in suggestions',
        ],
        sourceUrl: 'https://support.google.com/docs/answer/10710316',
      },
      {
        id: 'ant-mentions',
        source: 'ant',
        variation: 'Plain-text mention field',
        name: 'Mentions',
        summary: 'Ant Design: a textarea where a configurable prefix (default “@”, can be several) opens suggestions, with loading and empty states.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'text', size: 'sm', label: 'Reviewer note' },
            { t: 'stack', gap: 1, frame: 'card', pad: 1, note: 'Textarea', children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', w: 40, size: 'sm', label: 'Please double-check with' },
                part('Trigger character', [{ t: 'text', w: 15, size: 'sm', label: '@wei' }]),
              ] },
              { t: 'spacer', h: '32px' },
            ] },
            { t: 'row', gap: 1, children: [{ t: 'chip', label: 'Prefix: @' }, { t: 'chip', label: 'Prefix: #' }] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'Dropdown anchored under the caret in the textarea', children: [
              { t: 'stack', gap: 0, frame: 'card', pad: 1, w: '220px', note: 'Suggestion list', children: [
                part('Person row', [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', label: 'wei.zhang', match: 'wei' }]),
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'avatar', size: 'sm' }, { t: 'text', size: 'sm', label: 'weili.chen', match: 'wei' }] },
                { t: 'text', size: 'xs', label: 'Loading more…', tone: 'muted' },
              ] },
            ] },
          ],
        },
        anatomy: ['Trigger character', 'Suggestion list', 'Person row'],
        do: [
          'Use a second prefix like “#” for tags or tickets',
          'Show a loading row while remote results arrive',
          'Show a clear message when nothing matches',
        ],
        dont: [
          'Use plain text when you need reliable user IDs',
          'Open suggestions for every “@” in an email address',
          'Hide the list placement off-screen near the bottom',
        ],
        sourceUrl: 'https://ant.design/components/mentions/',
      },
    ],
  },

  // ───────────────────────────────────────── tag-input
  {
    slug: 'tag-input',
    name: 'Tag input',
    category: 'forms-input',
    level: 'component',
    domains: ['saas', 'project-management', 'dev-tools', 'commerce', 'crm', 'enterprise'],
    composedOf: ['popover-menu'],
    aliases: ['token input', 'chips input', 'labels field', 'multi-value input', 'tags field', 'keyword input'],
    names: [
      { source: 'material', name: 'Input chips', url: 'https://m3.material.io/components/chips/guidelines' },
      { source: 'fluent', name: 'Tag picker', url: 'https://fluent2.microsoft.design/components/web/react/core/tagpicker/usage' },
    ],
    description: 'A field that turns each entered value into a removable chip, with suggestions.',
    beginner: {
      what: 'A box where every label you add becomes a small bubble. Remove any bubble with its ×.',
      analogy: 'Like sticking coloured labels on a folder, and peeling some off.',
      parts: [
        { name: 'Text field', what: 'The box where you type a new tag.' },
        { name: 'Tag chip', what: 'A small bubble showing one tag.' },
        { name: 'Remove button', what: 'The × on a chip that takes it off.' },
        { name: 'Suggestion list', what: 'A pop-up list of existing tags that match.' },
        { name: 'Create option', what: 'A row that makes a brand-new tag from your text.' },
        { name: 'Overflow count', what: 'A “+3” bubble standing for hidden tags.' },
      ],
    },
    variations: [
      { name: 'Chips in the field', what: 'Chips sit inside the field; Enter or comma turns text into a chip.', bestFor: 'Emails, keywords, free-form tags' },
      { name: 'Pick or create', what: 'Existing tags are suggested, with an option to create new ones.', bestFor: 'Shared label sets kept consistent' },
      { name: 'Menu of coloured labels', what: 'A button opens a checklist of predefined coloured labels.', bestFor: 'Curated, admin-managed label sets' },
    ],
    useWhen: [
      'Store several short values per record',
      'Grow a shared tag list that people can extend',
      'Show every chosen value at once',
    ],
    avoidWhen: [
      'Use a select when only one value is allowed',
      'Use checkboxes for small, fixed sets',
      'Avoid chips for long sentences',
    ],
    a11y: [
      'Name each remove button, e.g. “Remove label backend”',
      'Focus, then remove, the last chip on Backspace',
      'Follow the combobox pattern for suggestions',
      'Carry meaning in chip text, not colour alone',
    ],
    uiSdk: ['token-input', 'combobox', 'autocomplete', 'checkbox', 'popover'],
    related: ['filters', 'custom-fields', 'status-badge', 'assignee-picker', 'search-autocomplete'],
    rules: ['recognition-over-recall', 'consistency', 'error-prevention', 'color-not-only', 'keyboard-first'],
    variants: [
      {
        id: 'material-input-chips',
        source: 'material',
        variation: 'Chips in the field',
        name: 'Input chips in a text field',
        summary: 'Material 3: typed text becomes input chips inside the field; a trailing remove icon is required; selected chips are editable.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [{ t: 'button', label: '←', variant: 'icon' }, { t: 'text', w: 40, size: 'md', label: 'New event' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Save', variant: 'ghost' }] },
            { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Text field', subject: true, children: [
              { t: 'text', size: 'xs', label: 'Guests', tone: 'muted' },
              { t: 'row', gap: 1, wrap: true, align: 'center', children: [
                part('Tag chip', [{ t: 'chip', label: 'Maya Lin', removable: true }]),
                { t: 'chip', label: 'Tomás Rivera', removable: true },
                { t: 'chip', label: 'ops@harbor.co', removable: true },
                { t: 'text', w: 20, size: 'sm', label: 'kel' },
              ] },
            ] },
            part('Remove button', [{ t: 'text', size: 'xs', label: '× on each chip removes it', tone: 'muted' }]),
            { t: 'overlay', place: 'top', scrim: false, size: 'floating', note: 'anchored below the Guests field', children: [
              { t: 'stack', gap: 0, frame: 'card', note: 'Suggestion list', children: [
                { t: 'list', rows: 2, leading: 'avatar', lines: 2 },
              ] },
            ] },
          ],
        },
        anatomy: ['Text field', 'Tag chip', 'Remove button', 'Suggestion list'],
        do: [
          'Convert text to a chip on Enter or comma',
          'Always show a trailing remove icon',
          'Let people edit a chip by selecting it',
        ],
        dont: [
          'Use filter chips for values people typed',
          'Wrap chips outside the field’s border',
          'Remove chips without any undo',
        ],
        sourceUrl: 'https://m3.material.io/components/chips/guidelines',
      },
      {
        id: 'ant-select-tags',
        source: 'ant',
        variation: 'Chips in the field',
        name: 'Select in tags mode',
        summary: 'Ant Design: Select in “tags” mode accepts new values, splits pasted text on separators, and can collapse extras into “+N”.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'text', size: 'sm', label: 'Keywords' },
            { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', note: 'Text field', children: [
              part('Tag chip', [{ t: 'chip', label: 'invoice', removable: true }]),
              { t: 'chip', label: 'net-30', removable: true },
              { t: 'chip', label: 'EMEA', removable: true },
              part('Overflow count', [{ t: 'chip', label: '+ 3 ...' }]),
              { t: 'text', w: 15, size: 'sm', label: 'refu' },
              { t: 'spacer', grow: true },
              { t: 'icon', size: 'sm' },
            ] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'Dropdown anchored under the Keywords field', children: [
              { t: 'stack', gap: 0, frame: 'card', pad: 1, w: '240px', note: 'Suggestion list', children: [
                part('Create option', [{ t: 'text', size: 'sm', label: 'refu' }]),
                { t: 'text', size: 'sm', label: 'refund' },
                { t: 'text', size: 'sm', label: 'refund-partial ✓' },
              ] },
            ] },
          ],
        },
        anatomy: ['Text field', 'Tag chip', 'Overflow count', 'Suggestion list', 'Create option'],
        do: [
          'Split pasted lists on commas into separate tags',
          'Collapse extras into “+N” in tight layouts',
          'Show all tags again on focus',
        ],
        dont: [
          'Drop duplicates silently; highlight the existing chip',
          'Let the field grow to push layout around',
          'Hide the create option when no match exists',
        ],
        sourceUrl: 'https://ant.design/components/select/',
      },
      {
        id: 'jira-labels-field',
        source: 'jira',
        variation: 'Pick or create',
        name: 'Labels field',
        summary: 'Jira: the Labels field suggests existing labels as you type; Enter creates a new one; spaces aren’t allowed.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 2, children: [
            { t: 'stack', gap: 2, grow: true, children: [
              { t: 'text', size: 'xs', label: 'SHOP-1294', tone: 'muted' },
              { t: 'text', size: 'lg', label: 'Coupon codes ignored on subscription renewals' },
              { t: 'text', size: 'sm', label: 'Description' },
              { t: 'text', lines: 4 },
            ] },
            { t: 'stack', gap: 2, w: '34%', frame: 'panel', pad: 2, note: 'Details panel', subject: true, children: [
              { t: 'row', gap: 1, children: [{ t: 'text', w: 40, size: 'xs', label: 'Assignee', tone: 'muted' }, { t: 'avatar', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Kenji Mori' }] },
              { t: 'row', gap: 1, children: [{ t: 'text', w: 40, size: 'xs', label: 'Priority', tone: 'muted' }, { t: 'text', w: 40, size: 'sm', label: 'High' }] },
              { t: 'text', size: 'xs', label: 'Labels', tone: 'muted' },
              { t: 'row', gap: 1, wrap: true, pad: 1, frame: 'card', align: 'center', note: 'Text field', children: [
                part('Tag chip', [{ t: 'chip', label: 'billing', removable: true }]),
                { t: 'chip', label: 'renewals', removable: true },
                { t: 'text', w: 30, size: 'sm', label: 'regress' },
              ] },
            ] },
            { t: 'overlay', place: 'right', scrim: false, size: 'floating', note: 'anchored below the Labels field', children: [
              { t: 'stack', gap: 0, frame: 'card', pad: 1, note: 'Suggestion list', children: [
                { t: 'text', size: 'sm', label: 'regression', match: 'regress' },
                { t: 'text', size: 'sm', label: 'regression-q3', match: 'regress' },
                part('Create option', [{ t: 'text', size: 'sm', label: 'regress (New label)' }]),
              ] },
            ] },
          ],
        },
        anatomy: ['Text field', 'Tag chip', 'Suggestion list', 'Create option'],
        do: [
          'Rank existing labels above the new-label option',
          'Explain the no-spaces rule and suggest hyphens',
          'Save on Enter or when focus leaves',
        ],
        dont: [
          'Let near-duplicates like bug and Bug pile up',
          'Reject spaces without saying why',
          'Hide labels used in other projects',
        ],
        sourceUrl: 'https://support.atlassian.com/jira/kb/how-to-create-and-use-labels-in-jira-cloud',
      },
      {
        id: 'github-labels-menu',
        source: 'github',
        variation: 'Menu of coloured labels',
        name: 'Labels menu',
        summary: 'GitHub: Labels in the issue sidebar opens a filterable checklist of coloured labels; applying needs triage access, creating needs write.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 2, children: [
            { t: 'stack', gap: 2, grow: true, children: [
              { t: 'text', size: 'lg', label: 'Dark mode toggle resets after reload #2231' },
              { t: 'row', gap: 1, children: [{ t: 'badge', label: 'Open' }, { t: 'text', w: 50, size: 'xs', label: 'opened by rkowalski · 3 comments', tone: 'muted' }] },
              { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
            ] },
            { t: 'stack', gap: 2, w: '30%', note: 'Sidebar', children: [
              { t: 'row', gap: 1, children: [{ t: 'text', w: 60, size: 'sm', label: 'Labels' }, { t: 'spacer', grow: true }, { t: 'icon', size: 'sm' }] },
              { t: 'row', gap: 1, wrap: true, children: [
                part('Tag chip', [{ t: 'chip', label: 'bug' }]),
                { t: 'chip', label: 'good first issue' },
              ] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'anchored below the Labels gear in the sidebar', children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 1, w: '260px', note: 'Suggestion list', subject: true, children: [
                part('Text field', [{ t: 'input', placeholder: 'Filter labels', icon: 'search' }]),
                { t: 'checkbox', on: true, label: 'bug' },
                { t: 'checkbox', label: 'documentation' },
                { t: 'checkbox', on: true, label: 'good first issue' },
                { t: 'checkbox', label: 'help wanted' },
                part('Create option', [{ t: 'button', label: 'Edit labels', variant: 'link' }]),
              ] },
            ] },
          ],
        },
        anatomy: ['Tag chip', 'Suggestion list', 'Text field', 'Create option'],
        do: [
          'Show each label’s colour and description',
          'Separate applying labels from editing them',
          'Let people filter labels by typing',
        ],
        dont: [
          'Use colour as the only cue',
          'Show edit controls to people without write access',
          'Apply labels before the menu closes without feedback',
        ],
        sourceUrl: 'https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels',
      },
    ],
  },

  // ───────────────────────────────────────── color-picker
  {
    slug: 'color-picker',
    name: 'Color picker',
    category: 'forms-input',
    level: 'component',
    domains: ['saas', 'commerce', 'consumer', 'dev-tools'],
    composedOf: ['popover-menu'],
    aliases: ['colour picker', 'color selector', 'swatch picker', 'hex input', 'eyedropper', 'brand color field'],
    names: [
      { source: 'ant', name: 'ColorPicker', url: 'https://ant.design/components/color-picker/' },
      { source: 'shopify', name: 'Color picker', url: 'https://shopify.dev/docs/api/app-home/latest/web-components/forms/color-picker' },
      { source: 'spectrum', name: 'ColorPicker', url: 'https://react-spectrum.adobe.com/v3/ColorPicker.html' },
    ],
    description: 'Choose a colour visually, from presets, or by typing a value like hex.',
    beginner: {
      what: 'A tool for choosing a colour: drag around a colourful square, pick a ready-made dot, or type a code like #1F6FEB.',
      analogy: 'Like a paint-mixing counter plus a fan of sample cards.',
      parts: [
        { name: 'Swatch trigger', what: 'A small square showing the colour; click it to open.' },
        { name: 'Saturation area', what: 'A big square for how vivid and how light the colour is.' },
        { name: 'Hue slider', what: 'A rainbow bar that picks the base colour.' },
        { name: 'Opacity slider', what: 'A bar that makes the colour more see-through.' },
        { name: 'Value field', what: 'A box showing the colour code that you can type into.' },
        { name: 'Preset swatches', what: 'Ready-made colour dots, such as brand colours.' },
        { name: 'Eyedropper', what: 'A tool that copies a colour from elsewhere on screen.' },
      ],
    },
    variations: [
      { name: 'Popover picker', what: 'A swatch button opens a floating panel with area, sliders and presets.', bestFor: 'Colour as one field in forms' },
      { name: 'Inline picker', what: 'The picker is always visible in the page.', bestFor: 'Theme editors focused on colour' },
      { name: 'Hex field with shortcut', what: 'A code field, live preview and a random-colour button.', bestFor: 'Technical users, label colours' },
    ],
    useWhen: [
      'Let people customise brand, theme or label colours',
      'Support exact values alongside visual picking',
      'Offer approved presets while allowing custom colours',
    ],
    avoidWhen: [
      'Use a swatch radio group for a few allowed colours',
      'Avoid free choice when contrast cannot be checked',
      'Skip it when colour has no meaning for the task',
    ],
    a11y: [
      'Make the area a 2D slider operable with arrow keys',
      'Announce hue and opacity values as standard sliders',
      'Always offer a typed value field as a drag alternative',
      'Name preset swatches, e.g. “Brand blue”',
    ],
    uiSdk: ['color-picker', 'color', 'slider', 'input', 'popover', 'button'],
    related: ['settings-page', 'tag-input', 'popover-menu', 'custom-fields'],
    rules: ['recognition-over-recall', 'contrast-ratio', 'color-not-only', 'defaults-matter', 'progressive-disclosure'],
    variants: [
      {
        id: 'ant-color-picker',
        source: 'ant',
        variation: 'Popover picker',
        name: 'ColorPicker',
        summary: 'Ant Design: a trigger opens a popup with picker, preset groups, optional alpha, hex/RGB/HSB switch and gradient mode.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'row', gap: 1, align: 'center', children: [
              { t: 'text', w: 30, size: 'sm', label: 'Primary color' },
              part('Swatch trigger', [{ t: 'chip', label: '■ #1677FF' }]),
            ] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'Popup anchored under the swatch trigger', children: [
            { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '260px', note: 'Popup panel', subject: true, children: [
              { t: 'stack', gap: 0, note: 'Saturation area', children: [{ t: 'image', ratio: '4/3' }] },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'stack', gap: 1, grow: true, children: [
                  part('Hue slider', [{ t: 'progress', value: 60 }]),
                  part('Opacity slider', [{ t: 'progress', value: 100 }]),
                ] },
                { t: 'icon' },
              ] },
              { t: 'row', gap: 1, note: 'Value field', children: [
                { t: 'button', label: 'HEX ⌄', variant: 'ghost' },
                { t: 'input', placeholder: '1677FF', grow: true },
                { t: 'input', placeholder: '100%', w: '56px' },
              ] },
              { t: 'stack', gap: 1, note: 'Preset swatches', children: [
                { t: 'text', size: 'xs', label: 'Recommended', tone: 'muted' },
                { t: 'row', gap: 1, wrap: true, children: [{ t: 'icon' }, { t: 'icon' }, { t: 'icon' }, { t: 'icon' }, { t: 'icon' }, { t: 'icon' }] },
              ] },
            ] },
            ] },
          ],
        },
        anatomy: ['Swatch trigger', 'Saturation area', 'Hue slider', 'Opacity slider', 'Value field', 'Preset swatches'],
        do: [
          'Group presets under headings like Brand or Recent',
          'Let people switch hex, RGB or HSB',
          'Show the colour value beside the trigger',
        ],
        dont: [
          'Show alpha when transparency isn’t allowed',
          'Close the popup before a drag finishes',
          'Hide the clear option when colour is optional',
        ],
        sourceUrl: 'https://ant.design/components/color-picker/',
      },
      {
        id: 'figma-fill-color-picker',
        source: 'figma',
        variation: 'Popover picker',
        name: 'Fill color picker',
        summary: 'Figma: clicking a fill swatch opens a picker with Custom and Libraries tabs, colour area, eyedropper, hue and opacity sliders.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 0, grow: true, frame: 'panel', note: 'Canvas', children: [{ t: 'image', ratio: '16/10' }] },
            { t: 'stack', gap: 2, w: '24%', pad: 2, frame: 'panel', note: 'Properties panel', children: [
              { t: 'text', size: 'xs', label: 'Fill', tone: 'muted' },
              part('Swatch trigger', [{ t: 'chip', label: '■ F24E1E  80%' }]),
              { t: 'text', size: 'xs', label: 'Stroke', tone: 'muted' },
              { t: 'chip', label: '■ 000000  100%' },
            ] },
            { t: 'overlay', place: 'right', scrim: false, size: 'floating', note: 'Picker opens beside the properties panel', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '250px', subject: true, children: [
                { t: 'tabs', items: ['Custom', 'Libraries'], active: 0 },
                { t: 'row', gap: 1, children: [{ t: 'chip', label: 'Solid', active: true }, { t: 'chip', label: 'Gradient' }, { t: 'chip', label: 'Image' }] },
                { t: 'stack', gap: 0, note: 'Saturation area', children: [{ t: 'image', ratio: '1/1' }] },
                { t: 'row', gap: 1, align: 'center', children: [
                  part('Eyedropper', [{ t: 'button', label: '⊙', variant: 'icon' }]),
                  { t: 'stack', gap: 1, grow: true, children: [
                    part('Hue slider', [{ t: 'progress', value: 30 }]),
                    part('Opacity slider', [{ t: 'progress', value: 80 }]),
                  ] },
                ] },
                part('Value field', [{ t: 'button', label: 'Hex ⌄', variant: 'ghost' }, { t: 'input', placeholder: 'F24E1E', grow: true }, { t: 'input', placeholder: '80%', w: '52px' }]),
                { t: 'text', size: 'xs', label: 'In this file', tone: 'muted' },
                part('Preset swatches', [{ t: 'icon' }, { t: 'icon' }, { t: 'icon' }, { t: 'icon' }, { t: 'icon' }]),
              ] },
            ] },
          ],
        },
        anatomy: ['Swatch trigger', 'Saturation area', 'Eyedropper', 'Hue slider', 'Opacity slider', 'Value field', 'Preset swatches'],
        do: [
          'Keep library styles and variables one tab away',
          'Place the eyedropper beside the sliders',
          'Show page colours for quick reuse',
        ],
        dont: [
          'Detach a library colour without saying so',
          'Hide opacity in a separate panel',
          'Lose the value model people last used',
        ],
        sourceUrl: 'https://help.figma.com/hc/en-us/articles/360041003774-Update-fills-using-the-color-picker',
      },
      {
        id: 'polaris-color-picker',
        source: 'shopify',
        variation: 'Inline picker',
        name: 'Color picker',
        summary: 'Shopify admin: a visual hue and saturation picker with optional alpha; it always emits hex and pairs with a color field.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', note: 'Theme settings card', subject: true, children: [
            { t: 'text', size: 'md', label: 'Checkout branding' },
            { t: 'row', gap: 3, children: [
              { t: 'stack', gap: 1, w: '50%', children: [
                { t: 'stack', gap: 0, note: 'Saturation area', children: [{ t: 'image', ratio: '4/3' }] },
                part('Hue slider', [{ t: 'progress', value: 45 }]),
                part('Opacity slider', [{ t: 'progress', value: 100 }]),
              ] },
              { t: 'stack', gap: 2, grow: true, children: [
                part('Value field', [{ t: 'input', label: 'Accent color', placeholder: '#008060', grow: true }], 'stack'),
                part('Swatch trigger', [{ t: 'chip', label: '■ Preview' }]),
                { t: 'text', size: 'xs', label: 'Used for buttons and links at checkout.', tone: 'muted' },
              ] },
            ] },
            { t: 'row', gap: 1, justify: 'end', children: [{ t: 'button', label: 'Save', variant: 'primary' }] },
          ],
        },
        anatomy: ['Saturation area', 'Hue slider', 'Opacity slider', 'Value field', 'Swatch trigger'],
        do: [
          'Pair the picker with a labelled text field',
          'Enable alpha only when transparency matters',
          'Preview the colour where it will be used',
        ],
        dont: [
          'Use the picker alone when people paste brand codes',
          'Emit mixed formats from the same field',
          'Hide what the colour affects',
        ],
        sourceUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/forms/color-picker',
      },
      {
        id: 'github-label-color',
        source: 'github',
        variation: 'Hex field with shortcut',
        name: 'Label colour',
        summary: 'GitHub: the new-label form has an editable hex field and a button for a random colour, with live label preview.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'New label form', subject: true, children: [
            part('Swatch trigger', [{ t: 'chip', label: 'needs-design' }]),
            { t: 'row', gap: 2, align: 'end', children: [
              { t: 'input', label: 'Label name', placeholder: 'needs-design', w: '28%' },
              { t: 'input', label: 'Description', placeholder: 'Waiting on mockups', grow: true },
              { t: 'row', gap: 1, align: 'end', children: [
                part('Eyedropper', [{ t: 'button', label: '↻', variant: 'icon' }]),
                part('Value field', [{ t: 'input', label: 'Color', placeholder: '#D876E3', w: '110px' }]),
              ] },
            ] },
            { t: 'row', gap: 1, justify: 'end', children: [{ t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Create label', variant: 'primary' }] },
          ],
        },
        anatomy: ['Swatch trigger', 'Value field', 'Eyedropper'],
        do: [
          'Preview the label with its text for contrast',
          'Offer a one-click random colour',
          'Validate hex codes as people type',
        ],
        dont: [
          'Reject codes just for a missing “#”',
          'Allow colours that make label text unreadable',
          'Hide the current colour value',
        ],
        sourceUrl: 'https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels',
      },
    ],
  },

  // ───────────────────────────────────────── segmented-control
  {
    slug: 'segmented-control',
    name: 'Segmented control',
    category: 'forms-input',
    level: 'component',
    domains: ['saas', 'consumer', 'analytics', 'dev-tools', 'commerce'],
    composedOf: [],
    aliases: ['segmented buttons', 'button group toggle', 'content switcher', 'toggle group', 'pill switch', 'view toggle'],
    names: [
      { source: 'apple', name: 'Segmented controls', url: 'https://developer.apple.com/design/human-interface-guidelines/segmented-controls' },
      { source: 'material', name: 'Segmented buttons', url: 'https://m3.material.io/components/segmented-buttons/overview' },
      { source: 'primer', name: 'SegmentedControl', url: 'https://primer.style/product/components/segmented-control/' },
      { source: 'ant', name: 'Segmented', url: 'https://ant.design/components/segmented/' },
      { source: 'carbon', name: 'Content switcher', url: 'https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/guidelines' },
    ],
    description: 'A row of joined buttons; choosing a segment applies that option immediately.',
    beginner: {
      what: 'A short strip of joined buttons like “Day | Week | Month”. Tap one and it lights up and applies right away.',
      analogy: 'Like the speed buttons on a fan.',
      parts: [
        { name: 'Container', what: 'The outline holding all the segments together.' },
        { name: 'Segment', what: 'One option in the strip.' },
        { name: 'Selected segment', what: 'The option that is on, shown filled or raised.' },
        { name: 'Segment icon', what: 'An optional small picture, sometimes instead of words.' },
        { name: 'Segment count', what: 'An optional number, like how many items it shows.' },
      ],
    },
    variations: [
      { name: 'Single-select', what: 'Exactly one segment is on at a time.', bestFor: 'Switching views or modes' },
      { name: 'Multi-select', what: 'Several segments can be on together.', bestFor: 'Combinable options like weekdays' },
      { name: 'Responsive collapse', what: 'At narrow widths labels hide or the control becomes a dropdown.', bestFor: 'Toolbars on small screens' },
    ],
    useWhen: [
      'Offer two to five related options that apply immediately',
      'Switch views of the same content, e.g. List / Board',
      'Use short labels that fit equal widths',
    ],
    avoidWhen: [
      'Use tabs, select or chips beyond about five options',
      'Use radio buttons when a Submit step follows',
      'Use tabs or navigation for moving between pages',
    ],
    a11y: [
      'Expose single-select as a radiogroup or aria-pressed toggles',
      'Name the group with a visible label or aria-label',
      'Give icon-only segments an accessible name and tooltip',
      'Show selection with weight or a check, not colour alone',
    ],
    uiSdk: ['segmented-control', 'toggle', 'tooltip', 'select'],
    related: ['tabs', 'view-switcher', 'filters', 'calendar-view'],
    rules: ['hicks-law', 'consistency', 'color-not-only', 'target-size', 'feedback-and-system-status'],
    variants: [
      {
        id: 'apple-segmented-control',
        source: 'apple',
        variation: 'Single-select',
        name: 'Segmented control',
        summary: 'Apple HIG: segments usually equal width; about five maximum on iPhone, five to seven when wide; macOS allows multi-select.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [{ t: 'button', label: '‹ Back', variant: 'ghost' }, { t: 'spacer', grow: true }, { t: 'text', w: 30, size: 'md', label: 'Activity' }, { t: 'spacer', grow: true }] },
            { t: 'stack', gap: 2, subject: true, children: [
              { t: 'row', gap: 0, pad: 0, frame: 'panel', note: 'Container', children: [
                { t: 'stack', gap: 0, grow: true, note: 'Selected segment', children: [{ t: 'button', label: 'Day', variant: 'secondary' }] },
                { t: 'stack', gap: 0, grow: true, note: 'Segment', children: [{ t: 'button', label: 'Week', variant: 'ghost' }] },
                { t: 'button', label: 'Month', variant: 'ghost' },
                { t: 'button', label: 'Year', variant: 'ghost' },
              ] },
              { t: 'text', size: 'xl', label: '8,412 steps' },
            ] },
            { t: 'stack', gap: 2, children: [
              { t: 'image', ratio: '16/9' },
              { t: 'list', rows: 3, leading: 'icon', trailing: 'chevron', lines: 1 },
            ] },
          ],
        },
        anatomy: ['Container', 'Selected segment', 'Segment'],
        do: [
          'Keep segments equal width with similar labels',
          'Use it for choices that change the current view',
          'Limit iPhone controls to about five segments',
        ],
        dont: [
          'Mix text and icons across segments',
          'Crowd other focusable controls right beside it',
          'Use it for navigation between screens',
        ],
        sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/segmented-controls',
      },
      {
        id: 'material-segmented-buttons',
        source: 'material',
        variation: 'Multi-select',
        name: 'Segmented buttons',
        summary: 'Material 3: single- and multi-select for two to five options with optional checks; Expressive now recommends connected button groups instead.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'text', size: 'md', label: 'Repeat on' },
            { t: 'row', gap: 0, frame: 'card', note: 'Container', children: [
              { t: 'stack', gap: 0, grow: true, note: 'Selected segment', children: [{ t: 'button', label: '✓ Mon', variant: 'secondary' }] },
              { t: 'button', label: 'Tue', variant: 'ghost' },
              { t: 'button', label: '✓ Wed', variant: 'secondary' },
              { t: 'stack', gap: 0, grow: true, note: 'Segment', children: [{ t: 'button', label: 'Thu', variant: 'ghost' }] },
              { t: 'button', label: '✓ Fri', variant: 'secondary' },
            ] },
            { t: 'text', size: 'md', label: 'Remind me' },
            { t: 'row', gap: 0, frame: 'card', children: [
              { t: 'button', label: '✓ 10 min', variant: 'secondary' },
              { t: 'button', label: '1 hr', variant: 'ghost' },
              { t: 'button', label: '1 day', variant: 'ghost' },
            ] },
            { t: 'switch', on: true, label: 'All-day' },
          ],
        },
        anatomy: ['Container', 'Selected segment', 'Segment'],
        do: [
          'Show a check on selected segments in multi-select',
          'Keep to two to five options',
          'Use connected button groups in new Expressive designs',
        ],
        dont: [
          'Use chips’ job for more than five options',
          'Rely on fill colour alone for selection',
          'Mix single and multi-select behaviour in one group',
        ],
        sourceUrl: 'https://m3.material.io/components/segmented-buttons/overview',
      },
      {
        id: 'primer-segmented-control',
        source: 'primer',
        variation: 'Responsive collapse',
        name: 'SegmentedControl',
        summary: 'Primer: applies the choice immediately; supports icons, counts, icon-only segments; hides labels or becomes a dropdown when narrow.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'row', gap: 2, align: 'center', note: 'Wide viewport', subject: true, children: [
              { t: 'text', w: 20, size: 'md', label: 'Pull requests' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, frame: 'card', note: 'Container', children: [
                { t: 'row', gap: 1, align: 'center', note: 'Selected segment', children: [
                  part('Segment icon', [{ t: 'icon', size: 'sm' }]),
                  { t: 'text', size: 'sm', label: 'Open' },
                  part('Segment count', [{ t: 'badge', label: '24' }]),
                ] },
                { t: 'row', gap: 1, align: 'center', note: 'Segment', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'Closed' }, { t: 'badge', label: '1,302' }] },
              ] },
            ] },
            { t: 'list', rows: 4, leading: 'icon', trailing: 'badge', lines: 2 },
            { t: 'row', gap: 2, align: 'center', note: 'Narrow viewport: becomes a dropdown', children: [
              { t: 'button', label: 'Open (24) ⌄', variant: 'secondary' },
            ] },
          ],
        },
        anatomy: ['Container', 'Selected segment', 'Segment icon', 'Segment count', 'Segment'],
        do: [
          'Name the control with aria-labelledby when labelled',
          'Give icon-only segments an aria-label and tooltip',
          'Collapse to a dropdown instead of wrapping',
        ],
        dont: [
          'Use it for page navigation; use UnderlineNav',
          'Wrap segments onto two lines',
          'Require a submit after selecting',
        ],
        sourceUrl: 'https://primer.style/product/components/segmented-control/',
      },
      {
        id: 'ant-segmented',
        source: 'ant',
        variation: 'Single-select',
        name: 'Segmented',
        summary: 'Ant Design: a segmented switch that can fill its parent, run vertically, and show icons with or without labels.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Dashboard card', children: [
            { t: 'row', gap: 2, align: 'center', subject: true, children: [
              { t: 'text', w: 30, size: 'md', label: 'Revenue' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 0, frame: 'panel', note: 'Container', children: [
                { t: 'button', label: 'Daily', variant: 'ghost' },
                { t: 'stack', gap: 0, note: 'Selected segment', children: [{ t: 'button', label: 'Weekly', variant: 'secondary' }] },
                { t: 'stack', gap: 0, note: 'Segment', children: [{ t: 'button', label: 'Monthly', variant: 'ghost' }] },
                { t: 'button', label: 'Quarterly', variant: 'ghost' },
              ] },
              { t: 'row', gap: 0, frame: 'panel', children: [
                part('Segment icon', [{ t: 'button', label: '☰', variant: 'icon' }]),
                { t: 'button', label: '▦', variant: 'icon' },
              ] },
            ] },
            { t: 'text', size: 'xl', label: '$184,290' },
            { t: 'image', ratio: '21/9' },
          ],
        },
        anatomy: ['Container', 'Selected segment', 'Segment', 'Segment icon'],
        do: [
          'Stretch segments evenly with the block option',
          'Pair icon-only segments with tooltips',
          'Keep labels short and parallel',
        ],
        dont: [
          'Disable most segments; hide options that never apply',
          'Use vertical layout for long option lists',
          'Mix navigation with view switching',
        ],
        sourceUrl: 'https://ant.design/components/segmented/',
      },
    ],
  },

  // ───────────────────────────────────────── slider-range
  {
    slug: 'slider-range',
    name: 'Slider and range slider',
    category: 'forms-input',
    level: 'component',
    domains: ['commerce', 'consumer', 'analytics', 'saas'],
    composedOf: ['tooltip'],
    aliases: ['range slider', 'price slider', 'dual slider', 'min max slider', 'range input', 'volume slider'],
    names: [
      { source: 'material', name: 'Sliders', url: 'https://m3.material.io/components/sliders/overview' },
      { source: 'carbon', name: 'Slider', url: 'https://www.carbondesignsystem.com/building-blocks/core/components/slider/guidelines' },
      { source: 'apple', name: 'Sliders', url: 'https://developer.apple.com/design/human-interface-guidelines/sliders' },
      { source: 'ant', name: 'Slider', url: 'https://ant.design/components/slider/' },
      { source: 'fluent', name: 'Slider', url: 'https://fluent2.microsoft.design/components/web/react/core/slider/usage' },
      { source: 'shadcn', name: 'Slider', url: 'https://ui.shadcn.com/docs/components/base/slider' },
      { source: 'geist', name: 'Slider', url: 'https://vercel.com/geist/slider' },
      { source: 'spectrum', name: 'RangeSlider', url: 'https://react-spectrum.adobe.com/v3/RangeSlider.html' },
    ],
    description: 'A track with one or two handles for picking a value or range.',
    beginner: {
      what: 'A line you slide a knob along to pick a number. Two knobs pick a range, like $80 to $240.',
      analogy: 'Like a volume fader, or two bookends on a shelf.',
      parts: [
        { name: 'Track', what: 'The line showing every value you could choose.' },
        { name: 'Handle', what: 'The knob you drag; range sliders have two.' },
        { name: 'Filled range', what: 'The coloured part of the line that is selected.' },
        { name: 'Min / max labels', what: 'The smallest and largest values at each end.' },
        { name: 'Number input', what: 'A box for typing the exact value instead.' },
        { name: 'Value tooltip', what: 'A bubble above the knob showing the number while dragging.' },
      ],
    },
    variations: [
      { name: 'Single value', what: 'One handle sets one value.', bestFor: 'Volume, brightness, settings' },
      { name: 'Range', what: 'Two handles set a lower and upper bound.', bestFor: 'Price, size or duration filters' },
      { name: 'Range with inputs', what: 'A range slider paired with min and max number fields.', bestFor: 'Precise filters with known figures' },
    ],
    useWhen: [
      'Use it when an approximate value is fine',
      'Give live feedback while dragging, like result counts',
      'Filter numeric attributes such as price or duration',
    ],
    avoidWhen: [
      'Use a number input for huge ranges needing exact values',
      'Use a segmented control for two or three options',
      'Avoid it for unordered or non-numeric values',
    ],
    a11y: [
      'Give each handle role="slider" with min, max and valuetext',
      'Step with arrows; jump with Page keys, Home and End',
      'Name range handles distinctly and stop them crossing',
      'Offer typed inputs for people who cannot drag precisely',
    ],
    uiSdk: ['slider', 'number-input', 'tooltip', 'field'],
    related: ['filters', 'search-results', 'settings-page', 'date-range-picker'],
    rules: ['fitts-law', 'target-size', 'feedback-and-system-status', 'error-prevention', 'doherty-threshold'],
    variants: [
      {
        id: 'material-range-slider',
        source: 'material',
        variation: 'Range',
        name: 'Slider (range)',
        summary: 'Material 3: standard, centered and range sliders; values apply immediately; in Expressive the handle narrows while dragging.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', children: [{ t: 'button', label: '×', variant: 'icon' }, { t: 'text', w: 40, size: 'md', label: 'Filters' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Reset', variant: 'ghost' }] },
            { t: 'text', size: 'sm', label: 'Trip length (hours)' },
            part('Value tooltip', [{ t: 'spacer', grow: true }, { t: 'badge', label: '3' }, { t: 'spacer', grow: true }, { t: 'badge', label: '9' }, { t: 'spacer', grow: true }]),
            { t: 'row', gap: 0, align: 'center', note: 'Track', children: [
              { t: 'divider' },
              part('Handle', [{ t: 'icon', size: 'sm' }]),
              { t: 'stack', gap: 0, grow: true, note: 'Filled range', children: [{ t: 'progress', value: 100 }] },
              { t: 'icon', size: 'sm' },
              { t: 'divider' },
            ] },
            part('Min / max labels', [{ t: 'text', w: 10, size: 'xs', label: '0', tone: 'muted' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'xs', label: '24', tone: 'muted' }]),
            { t: 'switch', on: true, label: 'Nonstop only' },
            { t: 'button', label: 'Show 128 flights', variant: 'primary' },
          ],
        },
        anatomy: ['Value tooltip', 'Track', 'Handle', 'Filled range', 'Min / max labels'],
        do: [
          'Show the full available range on the track',
          'Apply values live as the handle moves',
          'Show current values in labels or bubbles',
        ],
        dont: [
          'Hide the current value',
          'Let range handles cross',
          'Shrink handles below touch target size',
        ],
        sourceUrl: 'https://m3.material.io/components/sliders/overview',
      },
      {
        id: 'carbon-range-slider',
        source: 'carbon',
        variation: 'Range with inputs',
        name: 'Range slider',
        summary: 'Carbon: a labelled slider with a number input; the range variant has two handles and two inputs.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, frame: 'card', subject: true, children: [
            { t: 'text', size: 'sm', label: 'CPU utilisation alert threshold (%)' },
            { t: 'row', gap: 2, align: 'center', children: [
              part('Number input', [{ t: 'input', placeholder: '20', w: '64px' }]),
              part('Min / max labels', [{ t: 'text', w: 10, size: 'xs', label: '0' }]),
              { t: 'row', gap: 0, grow: true, align: 'center', note: 'Track', children: [
                { t: 'divider' },
                part('Handle', [{ t: 'icon', size: 'sm' }]),
                { t: 'stack', gap: 0, grow: true, note: 'Filled range', children: [{ t: 'progress', value: 100 }] },
                { t: 'icon', size: 'sm' },
                { t: 'divider' },
              ] },
              { t: 'text', w: 10, size: 'xs', label: '100' },
              { t: 'input', placeholder: '85', w: '64px' },
            ] },
            { t: 'text', size: 'xs', label: 'Alerts fire outside this band for 5 minutes.', tone: 'muted' },
          ],
        },
        anatomy: ['Number input', 'Min / max labels', 'Track', 'Handle', 'Filled range'],
        do: [
          'Sync inputs and handles in both directions',
          'Show min and max at the track ends',
          'Keep ranges moderate in size',
        ],
        dont: [
          'Use it for 1–1000 style ranges',
          'Use it for tiny 1–3 ranges',
          'Use it for non-numeric choices',
        ],
        sourceUrl: 'https://www.carbondesignsystem.com/building-blocks/core/components/slider/guidelines',
      },
      {
        id: 'apple-slider',
        source: 'apple',
        variation: 'Single value',
        name: 'Slider',
        summary: 'Apple HIG: minimum on the leading side, optional end icons, filled track; add a text field and stepper for exactness.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 3, pad: 2, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', children: [{ t: 'button', label: '‹ Settings', variant: 'ghost' }, { t: 'spacer', grow: true }, { t: 'text', w: 40, size: 'md', label: 'Display & Brightness' }, { t: 'spacer', grow: true }] },
            { t: 'text', size: 'xs', label: 'BRIGHTNESS', tone: 'muted' },
            { t: 'row', gap: 2, align: 'center', frame: 'card', pad: 2, note: 'Track', subject: true, children: [
              part('Min / max labels', [{ t: 'icon', size: 'sm' }]),
              { t: 'stack', gap: 0, grow: true, note: 'Filled range', children: [{ t: 'progress', value: 62 }] },
              part('Handle', [{ t: 'icon', size: 'md' }]),
              { t: 'icon', size: 'md' },
            ] },
            { t: 'row', gap: 2, align: 'center', frame: 'card', pad: 2, children: [
              { t: 'text', w: 40, size: 'sm', label: 'Text size' },
              { t: 'spacer', grow: true },
              part('Number input', [{ t: 'input', placeholder: '62%', w: '64px' }, { t: 'button', label: '− +', variant: 'secondary' }]),
            ] },
            { t: 'switch', on: true, label: 'True Tone' },
          ],
        },
        anatomy: ['Track', 'Min / max labels', 'Filled range', 'Handle', 'Number input'],
        do: [
          'Use end icons to explain min and max',
          'Add a text field and stepper for exact values',
          'Fill the track up to the thumb',
        ],
        dont: [
          'Put the maximum on the leading side',
          'Customise looks without adding meaning',
          'Hide the exact value on wide ranges',
        ],
        sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/sliders',
      },
      {
        id: 'airbnb-price-range',
        source: 'airbnb',
        variation: 'Range with inputs',
        name: 'Price range filter',
        summary: 'Airbnb: the Filters dialog’s price range filters on total price before taxes, with a two-handle slider and min/max fields.',
        frame: 'desktop',
        layout: {
          t: 'overlay', place: 'center', note: 'Filters dialog', children: [
            { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '560px', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'button', label: '×', variant: 'icon' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'md', label: 'Filters' }, { t: 'spacer', grow: true }] },
              { t: 'divider' },
              { t: 'text', size: 'md', label: 'Price range' },
              { t: 'text', size: 'xs', label: 'Total price, before taxes', tone: 'muted' },
              { t: 'row', gap: 0, align: 'center', note: 'Track', children: [
                { t: 'divider' },
                part('Handle', [{ t: 'icon', size: 'md' }]),
                { t: 'stack', gap: 0, grow: true, note: 'Filled range', children: [{ t: 'progress', value: 100 }] },
                { t: 'icon', size: 'md' },
                { t: 'divider' },
              ] },
              { t: 'row', gap: 3, align: 'center', note: 'Number input', children: [
                { t: 'input', label: 'Minimum', placeholder: '$310', grow: true },
                { t: 'input', label: 'Maximum', placeholder: '$1,450+', grow: true },
              ] },
              { t: 'divider' },
              { t: 'text', size: 'md', label: 'Rooms and beds' },
              { t: 'row', gap: 1, children: [{ t: 'chip', label: 'Any', active: true }, { t: 'chip', label: '1' }, { t: 'chip', label: '2' }, { t: 'chip', label: '3' }, { t: 'chip', label: '4+' }] },
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'button', label: 'Clear all', variant: 'link' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Show 214 places', variant: 'primary' }] },
            ] },
          ],
        },
        anatomy: ['Track', 'Handle', 'Filled range', 'Number input'],
        do: [
          'State which price the filter uses',
          'Update the result count on the apply button',
          'Mark the top end open, e.g. “$1,450+”',
        ],
        dont: [
          'Hide exact amounts behind the slider',
          'Reset other filters when price changes',
          'Cap the range so pricey stays vanish',
        ],
        sourceUrl: 'https://www.airbnb.com/help/article/479',
      },
    ],
  },

  // ───────────────────────────────────────── otp-verification
  {
    slug: 'otp-verification',
    name: 'One-time code verification',
    category: 'forms-input',
    level: 'pattern',
    domains: ['saas', 'consumer', 'public-services', 'commerce', 'enterprise'],
    composedOf: ['form-layout', 'inline-validation'],
    aliases: ['OTP input', 'verification code', 'security code', '2FA code', 'PIN input', 'SMS code'],
    names: [
      { source: 'shadcn', name: 'Input OTP', url: 'https://ui.shadcn.com/docs/components/base/input-otp' },
      { source: 'ant', name: 'Input.OTP', url: 'https://ant.design/components/input/' },
    ],
    description: 'Ask for a short code sent by text, email or app to confirm identity.',
    beginner: {
      what: 'A screen asking for the short number you just got by text or email, to prove it is really you.',
      analogy: 'Like a doorman asking you to repeat a texted password.',
      parts: [
        { name: 'Instruction', what: 'A sentence saying where the code was sent.' },
        { name: 'Code field', what: 'The box where you type the code.' },
        { name: 'Digit boxes', what: 'A row of small boxes, one per character.' },
        { name: 'Resend link', what: 'A link to get a new code.' },
        { name: 'Verify button', what: 'The button that checks the code.' },
        { name: 'Alternative method', what: 'Another way in, like a recovery code or app.' },
        { name: 'AutoFill suggestion', what: 'The code offered above the keyboard by the phone.' },
      ],
    },
    variations: [
      { name: 'Single field', what: 'One ordinary text box for the whole code.', bestFor: 'Accessible services, variable-length codes' },
      { name: 'Digit boxes', what: 'One box per character, often split into groups.', bestFor: 'Fixed-length codes in sign-in' },
      { name: 'System autofill', what: 'The operating system reads the code and offers it above the keyboard.', bestFor: 'Native mobile apps and mobile web' },
    ],
    useWhen: [
      'Confirm a phone number or email at sign-up',
      'Add a second factor at sign-in',
      'Re-check identity before sensitive changes',
    ],
    avoidWhen: [
      'Skip it on low-risk repeat sign-ins from trusted devices',
      'Prefer passkeys or app approvals when available',
      'Never make it the only route; some lack a phone',
    ],
    a11y: [
      'Set autocomplete="one-time-code" and inputmode="numeric"',
      'Make digit boxes act as one labelled, pasteable field',
      'Explain errors specifically and link them with aria-describedby',
      'Announce the result if you auto-verify',
    ],
    uiSdk: ['otp-input', 'field', 'input', 'button', 'label'],
    related: ['login-sso', 'two-factor-setup', 'inline-validation', 'form-layout'],
    rules: ['error-prevention', 'input-font-size', 'microcopy-clarity', 'feedback-and-system-status', 'teslers-law'],
    variants: [
      {
        id: 'govuk-confirm-phone',
        source: 'govuk',
        variation: 'Single field',
        name: 'Confirm a phone number',
        summary: 'GOV.UK: a 5-digit texted code goes into one short “Security code” input, with a “Not received a text message?” link.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 3, pad: 2, subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', tone: 'inverse', children: [{ t: 'text', w: 30, size: 'sm', label: 'Northwind services', tone: 'inverse' }] },
            { t: 'button', label: '‹ Back', variant: 'link' },
            { t: 'text', size: 'xl', label: 'Check your phone' },
            part('Instruction', [{ t: 'text', size: 'md', label: 'Enter the 5-digit code we texted to your mobile.' }]),
            part('Code field', [{ t: 'input', label: 'Security code', placeholder: '12345', w: '40%' }], 'stack'),
            part('Resend link', [{ t: 'button', label: 'Not received a text message?', variant: 'link' }]),
            part('Verify button', [{ t: 'button', label: 'Continue', variant: 'primary' }]),
          ],
        },
        anatomy: ['Instruction', 'Code field', 'Resend link', 'Verify button'],
        do: [
          'Use one input with one-time-code autocomplete',
          'Ignore spaces people type around the code',
          'Link to help getting a new code',
        ],
        dont: [
          'Split the code into separate boxes',
          'Bury the code mid-message in the text',
          'Time out without telling people why',
        ],
        sourceUrl: 'https://design-system.service.gov.uk/patterns/confirm-a-phone-number/',
      },
      {
        id: 'shadcn-input-otp',
        source: 'shadcn',
        variation: 'Digit boxes',
        name: 'Input OTP',
        summary: 'shadcn/ui: grouped slots with separators, copy-paste support, digits-only or alphanumeric patterns, and an invalid state on slots.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 3, frame: 'card', w: '380px', subject: true, children: [
            { t: 'text', size: 'lg', label: 'Check your inbox' },
            part('Instruction', [{ t: 'text', size: 'sm', label: 'Type the 6-digit code sent to m.ortiz@fieldwork.app', tone: 'muted' }]),
            { t: 'row', gap: 1, align: 'center', note: 'Digit boxes', children: [
              { t: 'row', gap: 0, children: [{ t: 'input', placeholder: '0', w: '40px' }, { t: 'input', placeholder: '0', w: '40px' }, { t: 'input', placeholder: '0', w: '40px' }] },
              { t: 'text', w: 10, size: 'md', label: '–' },
              { t: 'row', gap: 0, children: [{ t: 'input', placeholder: '0', w: '40px' }, { t: 'input', placeholder: '0', w: '40px' }, { t: 'input', placeholder: '0', w: '40px' }] },
            ] },
            part('Resend link', [{ t: 'button', label: 'Resend code', variant: 'link' }]),
            part('Verify button', [{ t: 'button', label: 'Verify', variant: 'primary', w: '100%' }]),
            part('Alternative method', [{ t: 'button', label: 'Can’t open this inbox?', variant: 'link' }]),
          ],
        },
        anatomy: ['Instruction', 'Digit boxes', 'Resend link', 'Verify button', 'Alternative method'],
        do: [
          'Group long codes, e.g. 3–3, for easy comparing',
          'Accept a pasted full code in the first slot',
          'Offer a route for lost email access',
        ],
        dont: [
          'Use digit boxes for variable-length codes',
          'Block paste into the slots',
          'Clear every slot after one wrong digit',
        ],
        sourceUrl: 'https://ui.shadcn.com/docs/components/base/input-otp',
      },
      {
        id: 'ant-input-otp',
        source: 'ant',
        variation: 'Digit boxes',
        name: 'Input.OTP',
        summary: 'Ant Design: Input.OTP defaults to six boxes, can mask characters, add separators, and accepts autocomplete="one-time-code".',
        frame: 'desktop',
        layout: {
          t: 'overlay', place: 'center', note: 'Security check modal', children: [
          { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '420px', subject: true, children: [
            { t: 'text', size: 'md', label: 'Confirm withdrawal to bank account ••••4410' },
            part('Instruction', [{ t: 'text', size: 'sm', label: 'Enter the 6-digit code from your authenticator app.', tone: 'muted' }]),
            { t: 'row', gap: 1, note: 'Digit boxes', children: [
              { t: 'input', placeholder: '•', w: '40px' }, { t: 'input', placeholder: '•', w: '40px' }, { t: 'input', placeholder: '•', w: '40px' },
              { t: 'input', placeholder: '', w: '40px' }, { t: 'input', placeholder: '', w: '40px' }, { t: 'input', placeholder: '', w: '40px' },
            ] },
            { t: 'text', size: 'xs', label: 'Characters are masked', tone: 'muted' },
            { t: 'row', gap: 1, justify: 'end', children: [
              { t: 'button', label: 'Cancel', variant: 'ghost' },
              part('Verify button', [{ t: 'button', label: 'Confirm', variant: 'primary' }]),
            ] },
          ] },
          ],
        },
        anatomy: ['Instruction', 'Digit boxes', 'Verify button'],
        do: [
          'Set one-time-code autocomplete on boxed inputs',
          'Mask only when shoulder-surfing is a real risk',
          'Restate what the code confirms',
        ],
        dont: [
          'Clear all boxes on one wrong digit',
          'Auto-submit without announcing the result',
          'Mask codes on private personal devices',
        ],
        sourceUrl: 'https://ant.design/components/input/',
      },
      {
        id: 'apple-one-time-code-autofill',
        source: 'apple',
        variation: 'System autofill',
        name: 'One-time code AutoFill',
        summary: 'Apple: iOS spots codes in incoming SMS and offers them above the keyboard; custom input views block this AutoFill.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'text', size: 'xl', label: 'Enter code' },
            part('Instruction', [{ t: 'text', size: 'sm', label: 'We texted a code to (415) 555-0132.', tone: 'muted' }]),
            part('Code field', [{ t: 'input', placeholder: '6-digit code', grow: true }]),
            part('Verify button', [{ t: 'button', label: 'Continue', variant: 'primary' }]),
            part('Resend link', [{ t: 'button', label: 'Send a new code', variant: 'link' }]),
            { t: 'spacer', grow: true },
            { t: 'stack', gap: 1, pad: 1, frame: 'panel', note: 'Keyboard with suggestion bar', children: [
              { t: 'row', gap: 1, justify: 'center', note: 'AutoFill suggestion', children: [{ t: 'chip', label: 'From Messages  482 913' }] },
              { t: 'grid', cols: 3, gap: 1, children: [
                { t: 'button', label: '1', variant: 'secondary' }, { t: 'button', label: '2', variant: 'secondary' }, { t: 'button', label: '3', variant: 'secondary' },
                { t: 'button', label: '4', variant: 'secondary' }, { t: 'button', label: '5', variant: 'secondary' }, { t: 'button', label: '6', variant: 'secondary' },
              ] },
            ] },
          ],
        },
        anatomy: ['Instruction', 'Code field', 'AutoFill suggestion', 'Verify button', 'Resend link'],
        do: [
          'Mark the field with the one-time-code content type',
          'Use the standard keyboard so AutoFill appears',
          'Show where the code was sent',
        ],
        dont: [
          'Build a custom input view for the code',
          'Hide the field behind a custom number pad',
          'Require typing when AutoFill is available',
        ],
        sourceUrl: 'https://developer.apple.com/documentation/security/one-time-codes',
      },
      {
        id: 'github-2fa-code',
        source: 'github',
        variation: 'Single field',
        name: 'Two-factor authentication',
        summary: 'GitHub: after the password, enter an app or SMS code, or use GitHub Mobile, a passkey or a security key.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, align: 'center', subject: true, children: [
            { t: 'icon', size: 'md' },
            { t: 'text', size: 'lg', label: 'Two-factor authentication' },
            { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '340px', children: [
              part('Instruction', [{ t: 'text', size: 'sm', label: 'Type the 6-digit code shown in your authenticator app.' }]),
              part('Code field', [{ t: 'input', label: 'Authentication code', placeholder: 'XXXXXX' }], 'stack'),
              part('Verify button', [{ t: 'button', label: 'Verify', variant: 'primary', w: '100%' }]),
            ] },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, w: '340px', note: 'Alternative method', children: [
              { t: 'text', size: 'sm', label: 'Having problems?' },
              { t: 'button', label: 'Use your passkey', variant: 'link' },
              { t: 'button', label: 'Use GitHub Mobile', variant: 'link' },
              { t: 'button', label: 'Use a recovery code', variant: 'link' },
            ] },
          ],
        },
        anatomy: ['Instruction', 'Code field', 'Verify button', 'Alternative method'],
        do: [
          'List every other method below the code form',
          'Skip codes on trusted devices until sessions expire',
          'Keep recovery codes easy to find',
        ],
        dont: [
          'Hide recovery codes',
          'Ask for codes on every low-risk page',
          'Offer only SMS as a second factor',
        ],
        sourceUrl: 'https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/accessing-github-using-two-factor-authentication',
      },
    ],
  },

  // ───────────────────────────────────────── address-form
  {
    slug: 'address-form',
    name: 'Address form',
    category: 'forms-input',
    level: 'pattern',
    domains: ['commerce', 'public-services', 'saas', 'consumer', 'erp', 'crm'],
    composedOf: ['form-layout', 'inline-validation'],
    aliases: ['shipping address', 'billing address', 'postcode lookup', 'address autocomplete', 'address lookup', 'delivery address'],
    names: [
      { source: 'govuk', name: 'Addresses', url: 'https://design-system.service.gov.uk/patterns/addresses/' },
      { source: 'stripe', name: 'Address Element', url: 'https://docs.stripe.com/elements/address-element' },
    ],
    description: 'Collect a postal address quickly and accurately via lookup, autocomplete or fields.',
    beginner: {
      what: 'The part of a form where you give your address. Good ones find it from a postcode or the start of your street.',
      analogy: 'Like a clerk finding your address from your postcode.',
      parts: [
        { name: 'Country selector', what: 'A dropdown for country that changes which fields appear.' },
        { name: 'Address lookup', what: 'Type a postcode or street, then pick from suggestions.' },
        { name: 'Address lines', what: 'Boxes for street, building and flat number.' },
        { name: 'Town or city', what: 'The box for the town or city name.' },
        { name: 'Postcode', what: 'The box for the postcode or ZIP code.' },
        { name: 'Manual entry link', what: 'A link to type the address yourself when lookup fails.' },
        { name: 'Same as billing', what: 'A tick box to reuse this address for billing.' },
      ],
    },
    variations: [
      { name: 'Postcode lookup', what: 'Enter a postcode, then pick the address from a list.', bestFor: 'Domestic UK-style services' },
      { name: 'Separate fields', what: 'One labelled input per address part.', bestFor: 'International addresses and fallbacks' },
      { name: 'Autocomplete', what: 'Type the start of the address; a suggestion fills every field.', bestFor: 'Checkout and SaaS billing' },
      { name: 'Wallet-provided', what: 'The address comes from a saved wallet and is only confirmed.', bestFor: 'Express checkout' },
    ],
    useWhen: [
      'Collect addresses when shipping, tax or eligibility depends on them',
      'Store addresses in a consistent, deliverable format',
      'Speed up checkout where typing hurts conversion',
    ],
    avoidWhen: [
      'Ask only for city or country when that suffices',
      'Defer optional addresses until they matter',
      'Skip shipping fields for digital goods',
    ],
    a11y: [
      'Group fields in a fieldset with a clear legend',
      'Use autocomplete tokens like address-line1 and postal-code',
      'Announce suggestion counts in autocomplete lists',
      'Keep a manual route that works without the lookup',
    ],
    uiSdk: ['field', 'input', 'select', 'autocomplete', 'combobox', 'checkbox'],
    related: ['checkout', 'form-layout', 'inline-validation', 'search-autocomplete', 'billing-plan'],
    rules: ['error-prevention', 'defaults-matter', 'teslers-law', 'microcopy-clarity', 'input-font-size', 'postels-law'],
    variants: [
      {
        id: 'govuk-address-lookup',
        source: 'govuk',
        variation: 'Postcode lookup',
        name: 'Address lookup',
        summary: 'GOV.UK: enter a postcode in any format, pick the address from a list; say it’s UK-only and offer manual entry.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 3, pad: 2, subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', tone: 'inverse', children: [{ t: 'text', w: 30, size: 'sm', label: 'Northwind services', tone: 'inverse' }] },
            { t: 'text', size: 'xl', label: 'What is your address?' },
            part('Address lookup', [
              { t: 'input', label: 'Postcode', placeholder: 'ls6 2dn', w: '50%' },
              { t: 'input', label: 'Property name or number (optional)', placeholder: '4' },
              { t: 'button', label: 'Find address', variant: 'primary' },
            ], 'stack', 2),
            { t: 'stack', gap: 1, frame: 'card', pad: 1, note: 'Results list', children: [
              { t: 'text', size: 'sm', label: '3 addresses found' },
              { t: 'radio', label: '4 Elm Grove, Leeds, LS6 2DN' },
              { t: 'radio', label: 'Flat 1, 4 Elm Grove, Leeds, LS6 2DN' },
              { t: 'radio', label: 'Flat 2, 4 Elm Grove, Leeds, LS6 2DN' },
            ] },
            part('Manual entry link', [{ t: 'button', label: 'Enter the address manually', variant: 'link' }]),
          ],
        },
        anatomy: ['Address lookup', 'Manual entry link'],
        do: [
          'State that the lookup works for UK addresses only',
          'Accept postcodes in any case and spacing',
          'Use a lookup returning property reference numbers (UPRN)',
        ],
        dont: [
          'Reject postcodes for extra spaces or lower case',
          'Trap unlisted addresses without a manual route',
          'Mix data from several lookup APIs',
        ],
        sourceUrl: 'https://design-system.service.gov.uk/patterns/addresses/',
      },
      {
        id: 'govuk-address-fields',
        source: 'govuk',
        variation: 'Separate fields',
        name: 'Multiple text inputs',
        summary: 'GOV.UK: a fieldset with Address line 1, optional line 2, Town or city, optional county, and a short postcode.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 2, pad: 2, note: 'Fieldset', subject: true, children: [
            { t: 'text', size: 'xl', label: 'What is your address?' },
            part('Address lines', [
              { t: 'input', label: 'Address line 1', placeholder: 'Flat 4, 27 Kingsley Road' },
              { t: 'input', label: 'Address line 2 (optional)', placeholder: '' },
            ], 'stack', 2),
            part('Town or city', [{ t: 'input', label: 'Town or city', placeholder: 'Leeds', w: '66%' }], 'stack'),
            { t: 'input', label: 'County (optional)', placeholder: 'West Yorkshire', w: '66%' },
            part('Postcode', [{ t: 'input', label: 'Postcode', placeholder: 'LS6 2DN', w: '40%' }], 'stack'),
            { t: 'button', label: 'Continue', variant: 'primary' },
          ],
        },
        anatomy: ['Address lines', 'Town or city', 'Postcode'],
        do: [
          'Size inputs to expected length',
          'Mark only the optional fields',
          'Add matching autocomplete attributes to each input',
        ],
        dont: [
          'Validate address formats strictly',
          'Require county when the postcode suffices',
          'Split house number into its own field',
        ],
        sourceUrl: 'https://design-system.service.gov.uk/patterns/addresses/',
      },
      {
        id: 'stripe-address-element',
        source: 'stripe',
        variation: 'Autocomplete',
        name: 'Address Element',
        summary: 'Stripe: one element in shipping or billing mode; 236 regional formats; autocomplete in supported countries; shipping reusable as billing.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 4, pad: 3, children: [
            { t: 'stack', gap: 2, grow: true, note: 'Checkout form', subject: true, children: [
              { t: 'text', size: 'lg', label: 'Shipping address' },
              { t: 'input', label: 'Full name', placeholder: 'Jenna Morales' },
              part('Country selector', [{ t: 'input', label: 'Country or region', placeholder: 'United States', icon: 'chevron' }], 'stack'),
              part('Address lookup', [{ t: 'input', label: 'Address', placeholder: '742 Maple Av', icon: 'search' }], 'stack'),
              part('Manual entry link', [{ t: 'button', label: 'Enter address manually', variant: 'link' }]),
              part('Same as billing', [{ t: 'checkbox', on: true, label: 'Billing address is same as shipping' }]),
              { t: 'button', label: 'Continue to payment', variant: 'primary' },
            ] },
            { t: 'stack', gap: 2, w: '34%', frame: 'panel', pad: 2, note: 'Order summary', children: [
              { t: 'text', size: 'md', label: 'Order summary' },
              { t: 'list', rows: 2, leading: 'icon', trailing: 'badge', lines: 2 },
              { t: 'divider' },
              { t: 'row', children: [{ t: 'text', w: 40, size: 'sm', label: 'Total' }, { t: 'spacer', grow: true }, { t: 'text', w: 30, size: 'md', label: '$148.00' }] },
            ] },
            { t: 'overlay', place: 'left', scrim: false, size: 'floating', note: 'anchored below the Address field', children: [
              { t: 'stack', gap: 0, frame: 'card', w: '50%', note: 'Suggestion list', children: [
                { t: 'list', rows: 3, leading: 'icon', lines: 2 },
              ] },
            ] },
          ],
        },
        anatomy: ['Country selector', 'Address lookup', 'Manual entry link', 'Same as billing'],
        do: [
          'Pick shipping or billing mode explicitly',
          'Reshape fields to the chosen country’s format',
          'Offer “same as shipping” for billing',
        ],
        dont: [
          'Collect billing twice when shipping can be reused',
          'Force autocomplete with no manual option',
          'Assume a single address format',
        ],
        sourceUrl: 'https://docs.stripe.com/elements/address-element',
      },
      {
        id: 'shopify-checkout-address',
        source: 'shopify',
        variation: 'Autocomplete',
        name: 'Checkout address autocompletion',
        summary: 'Shopify checkout: address suggestions appear as customers type; merchants can turn it off or choose an autocomplete app.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', children: [{ t: 'text', w: 40, size: 'md', label: 'Northwind Coffee' }, { t: 'spacer', grow: true }, { t: 'icon' }] },
            { t: 'text', size: 'lg', label: 'Delivery' },
            part('Country selector', [{ t: 'input', label: 'Country/Region', placeholder: 'Canada', icon: 'chevron' }], 'stack'),
            { t: 'row', gap: 2, children: [{ t: 'input', label: 'First name', placeholder: 'Léa', grow: true }, { t: 'input', label: 'Last name', placeholder: 'Tremblay', grow: true }] },
            part('Address lookup', [{ t: 'input', label: 'Address', placeholder: '1200 rue Sainte', icon: 'search' }], 'stack'),
            part('Address lines', [{ t: 'input', label: 'Apartment, suite, etc. (optional)', placeholder: '' }], 'stack'),
            { t: 'row', gap: 2, children: [
              part('Town or city', [{ t: 'input', label: 'City', placeholder: 'Montréal' }], 'stack'),
              part('Postcode', [{ t: 'input', label: 'Postal code', placeholder: 'H3B 1A7' }], 'stack'),
            ] },
            { t: 'button', label: 'Continue to shipping', variant: 'primary' },
            { t: 'overlay', place: 'bottom', scrim: false, size: 'floating', note: 'anchored below the Address field, over the fields beneath', children: [
              { t: 'stack', gap: 0, frame: 'card', note: 'Suggestion list', children: [{ t: 'list', rows: 3, leading: 'icon', lines: 2 }] },
            ] },
          ],
        },
        anatomy: ['Country selector', 'Address lookup', 'Address lines', 'Town or city', 'Postcode'],
        do: [
          'Fill every field from the chosen suggestion',
          'Suggest corrections instead of blocking orders',
          'Leave the apartment line for people to add',
        ],
        dont: [
          'Run two address validators at once',
          'Hide the manual fields entirely',
          'Block unsupported countries from checking out',
        ],
        sourceUrl: 'https://help.shopify.com/en/manual/checkout-settings/address-collection-preferences',
      },
      {
        id: 'apple-pay-sheet-address',
        source: 'apple',
        variation: 'Wallet-provided',
        name: 'Apple Pay payment sheet',
        summary: 'Apple HIG: the payment sheet supplies address and contact from Wallet; errors name the exact field; ZIP+4 is accepted.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 1, pad: 1, children: [
            { t: 'image', ratio: '4/3' },
            { t: 'overlay', place: 'bottom', note: 'Payment sheet', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', subject: true, children: [
                { t: 'row', gap: 1, children: [{ t: 'text', w: 30, size: 'md', label: 'Apple Pay' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Cancel', variant: 'ghost' }] },
                { t: 'row', gap: 1, align: 'center', note: 'Card', children: [{ t: 'icon' }, { t: 'text', w: 60, size: 'sm', label: 'Visa ••••1234' }, { t: 'spacer', grow: true }, { t: 'text', w: 5, size: 'sm', label: '›' }] },
                { t: 'row', gap: 1, align: 'center', note: 'Address lines', children: [
                  { t: 'stack', gap: 0, grow: true, children: [
                    { t: 'text', size: 'xs', label: 'Ship to', tone: 'muted' },
                    { t: 'text', size: 'sm', label: 'Sam Rivera, 77 Pine St, Portland OR 97209' },
                    { t: 'text', size: 'xs', label: 'Zip code doesn’t match city', tone: 'accent' },
                  ] },
                  { t: 'text', w: 5, size: 'sm', label: '›' },
                ] },
                { t: 'row', gap: 1, align: 'center', note: 'Contact', children: [{ t: 'text', w: 70, size: 'sm', label: 'sam.rivera@icloud.com' }, { t: 'spacer', grow: true }, { t: 'text', w: 5, size: 'sm', label: '›' }] },
                { t: 'row', children: [{ t: 'text', w: 50, size: 'md', label: 'Pay Northwind Outfitters' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'md', label: '$86.40' }] },
                { t: 'button', label: 'Confirm with Side Button', variant: 'secondary' },
              ] },
            ] },
          ],
        },
        anatomy: ['Payment sheet', 'Address lines', 'Contact'],
        do: [
          'Prefer the wallet address over older stored ones',
          'Name the exact field and problem in errors',
          'Accept ZIP+4 and varied phone formats',
        ],
        dont: [
          'Ask for a shipping address on digital goods',
          'Show vague errors like “Address is invalid”',
          'Require account creation before payment',
        ],
        sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/apple-pay',
      },
    ],
  },

  // ───────────────────────────────────────── search-autocomplete
  {
    slug: 'search-autocomplete',
    name: 'Search autocomplete',
    category: 'search-filter',
    level: 'component',
    domains: ['saas', 'consumer', 'commerce', 'dev-tools', 'enterprise'],
    composedOf: ['search'],
    aliases: ['typeahead', 'search suggestions', 'autosuggest', 'instant search', 'query completion', 'search-as-you-type'],
    names: [
      { source: 'material', name: 'Search', url: 'https://m3.material.io/components/search/overview' },
      { source: 'carbon', name: 'Search', url: 'https://carbondesignsystem.com/components/search/usage/' },
      { source: 'fluent', name: 'Searchbox', url: 'https://fluent2.microsoft.design/components/web/react/core/searchbox/usage' },
      { source: 'apple', name: 'Search fields', url: 'https://developer.apple.com/design/human-interface-guidelines/search-fields' },
      { source: 'ant', name: 'AutoComplete', url: 'https://ant.design/components/auto-complete/' },
      { source: 'primer', name: 'Autocomplete', url: 'https://primer.style/product/components/autocomplete/' },
      { source: 'spectrum', name: 'SearchField', url: 'https://react-spectrum.adobe.com/v3/SearchField.html' },
    ],
    description: 'Suggestions appear under a search box as you type, completing queries or opening results.',
    beginner: {
      what: 'Start typing in a search box and a list of guesses drops down. Pick one to finish the search or jump there.',
      analogy: 'Like a librarian pointing before you finish asking.',
      parts: [
        { name: 'Search field', what: 'The box you type into.' },
        { name: 'Suggestion list', what: 'The drop-down of guesses that updates as you type.' },
        { name: 'Recent searches', what: 'Searches you ran before, shown before typing.' },
        { name: 'Query completion', what: 'A suggestion that finishes your words and searches.' },
        { name: 'Jump-to result', what: 'A suggestion that opens one item directly.' },
        { name: 'Search options', what: 'A button for advanced fields or filters.' },
      ],
    },
    variations: [
      { name: 'Dropdown suggestions', what: 'A panel under the field mixing completions, recents and direct results.', bestFor: 'Desktop apps with many object types' },
      { name: 'Full-screen search view', what: 'Tapping the bar opens a full-screen view with suggestions.', bestFor: 'Mobile apps' },
      { name: 'Destination picker', what: 'A field that suggests places to fill a booking search.', bestFor: 'Travel, maps, location search' },
    ],
    useWhen: [
      'Help people who know roughly what they want',
      'Jump straight to named repos, people or places',
      'Resurface searches people are likely to repeat',
    ],
    avoidWhen: [
      'Skip suggestions slower than about 300 ms',
      'Show the full list when the data set is tiny',
      'Avoid personal suggestions on shared screens',
    ],
    a11y: [
      'Use the combobox pattern with aria-activedescendant',
      'Move with arrows; run with Enter; clear with Escape',
      'Announce the suggestion count in a polite live region',
      'Mark matched text with bold, not colour alone',
    ],
    uiSdk: ['autocomplete', 'combobox', 'input', 'listbox', 'command', 'dialog'],
    related: ['search', 'search-results', 'command-palette', 'filters', 'saved-views'],
    rules: ['recognition-over-recall', 'doherty-threshold', 'keyboard-first', 'hicks-law', 'feedback-and-system-status'],
    variants: [
      {
        id: 'github-search-suggestions',
        source: 'github',
        variation: 'Dropdown suggestions',
        name: 'Search with suggestions',
        summary: 'GitHub: focus shows recent searches, suggested repos and saved queries; typing adds completions and jump-to results.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', note: 'Global header', children: [
              { t: 'icon' },
              { t: 'text', w: 15, size: 'sm', label: 'acme / billing' },
              { t: 'spacer', grow: true },
              part('Search field', [{ t: 'input', placeholder: 'repo:acme/billing invoice', icon: 'search', w: '420px' }]),
            ] },
            { t: 'list', rows: 6, leading: 'icon', trailing: 'badge', lines: 2 },
            { t: 'overlay', place: 'top', scrim: false, size: 'floating', note: 'Suggestion list', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '520px', children: [
                part('Query completion', [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'repo:acme/billing invoice' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: 'Search all', tone: 'muted' }]),
                { t: 'text', size: 'xs', label: 'Code', tone: 'muted' },
                part('Jump-to result', [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'src/invoice/renderInvoice.ts', match: 'invoice' }, { t: 'spacer', grow: true }, { t: 'text', w: 15, size: 'xs', label: 'Jump to', tone: 'muted' }]),
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'src/invoice/InvoiceTotals.tsx', match: 'invoice' }] },
                { t: 'text', size: 'xs', label: 'Recent', tone: 'muted' },
                part('Recent searches', [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'is:pr author:@me is:open' }]),
                { t: 'text', size: 'xs', label: 'Saved queries', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'flaky-tests: path:/test/ "retry"' }] },
                { t: 'divider' },
                part('Search options', [{ t: 'button', label: 'Search syntax tips', variant: 'link' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Give feedback', variant: 'link' }]),
              ] },
            ] },
          ],
        },
        anatomy: ['Search field', 'Suggestion list', 'Query completion', 'Jump-to result', 'Recent searches', 'Search options'],
        do: [
          'Show useful suggestions on focus, before typing',
          'Separate “search this text” from “go to item”',
          'Narrow suggestions as qualifiers are added',
        ],
        dont: [
          'Suggest items the person cannot access',
          'Hide saved queries behind another page',
          'Reorder suggestions while people use arrows',
        ],
        sourceUrl: 'https://docs.github.com/en/search-github/github-code-search/using-github-code-search',
      },
      {
        id: 'google-workspace-gmail-search',
        source: 'google-workspace',
        variation: 'Dropdown suggestions',
        name: 'Gmail search',
        summary: 'Gmail: suggestions draw on contacts, labels, messages and past searches; search options open advanced fields; chips refine results.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', note: 'Header', children: [
              { t: 'button', label: '☰', variant: 'icon' },
              { t: 'text', w: 10, size: 'md', label: 'Northwind Mail' },
              { t: 'row', gap: 1, align: 'center', grow: true, frame: 'panel', pad: 1, children: [
                part('Search field', [{ t: 'input', placeholder: 'invoice from:', icon: 'search', grow: true }]),
                part('Search options', [{ t: 'button', label: '⚙︎', variant: 'icon' }]),
              ] },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'row', gap: 1, pad: 1, wrap: true, note: 'Search chips', children: [
              { t: 'chip', label: 'From ⌄' }, { t: 'chip', label: 'Any time ⌄' }, { t: 'chip', label: 'Has attachment' }, { t: 'chip', label: 'Is unread' }, { t: 'chip', label: 'Advanced search' },
            ] },
            { t: 'list', rows: 6, leading: 'checkbox', trailing: 'badge', lines: 1 },
            { t: 'overlay', place: 'top', scrim: false, size: 'floating', note: 'Suggestion list', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '560px', children: [
                part('Query completion', [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'invoice from:billing@figma.com', match: 'invoice from:' }]),
                part('Jump-to result', [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [{ t: 'text', size: 'sm', label: 'Invoice #20931 for October', match: 'Invoice' }, { t: 'text', size: 'xs', label: 'Stripe · Oct 3', tone: 'muted' }] }]),
                part('Recent searches', [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'invoice has:attachment', match: 'invoice' }]),
              ] },
            ] },
          ],
        },
        anatomy: ['Search field', 'Search options', 'Suggestion list', 'Query completion', 'Jump-to result', 'Recent searches'],
        do: [
          'Mix matching messages into suggestions for direct opening',
          'Offer one-click refinement chips after searching',
          'Keep advanced search one click away',
        ],
        dont: [
          'Force people to learn search operators',
          'Clear the query after showing results',
          'Hide how a chip changed the query',
        ],
        sourceUrl: 'https://support.google.com/mail/answer/6593',
      },
      {
        id: 'material-search-view',
        source: 'material',
        variation: 'Full-screen search view',
        name: 'Search bar and search view',
        summary: 'Material 3: search covers a search bar that widens on focus and a search view listing suggestions as you type.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 2, pad: 1, subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'panel', align: 'center', note: 'Search field', children: [
              { t: 'button', label: '←', variant: 'icon' },
              { t: 'input', placeholder: 'italian rest', grow: true },
              { t: 'button', label: '×', variant: 'icon' },
            ] },
            { t: 'divider' },
            { t: 'stack', gap: 1, note: 'Suggestion list', children: [
              part('Query completion', [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'italian restaurants near me', match: 'italian rest' }, { t: 'spacer', grow: true }, { t: 'icon', size: 'sm' }]),
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'italian restaurants open now', match: 'italian rest' }] },
              part('Recent searches', [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label: 'pizza delivery' }]),
              part('Jump-to result', [{ t: 'image', w: '48px', ratio: '1/1' }, { t: 'stack', gap: 0, children: [{ t: 'text', size: 'sm', label: 'Trattoria Lucca' }, { t: 'text', size: 'xs', label: '4.6 · 0.8 mi · Open until 10 PM', tone: 'muted' }] }]),
            ] },
            { t: 'spacer', grow: true },
          ],
        },
        anatomy: ['Search field', 'Suggestion list', 'Query completion', 'Recent searches', 'Jump-to result'],
        do: [
          'Expand to a full-screen view on mobile',
          'Let an arrow copy a suggestion into the field',
          'Show recent searches before typing',
        ],
        dont: [
          'Keep page content behind suggestions on small screens',
          'Remove the back button from the search view',
          'Hide the clear button once text exists',
        ],
        sourceUrl: 'https://m3.material.io/components/search/overview',
      },
      {
        id: 'airbnb-destination-search',
        source: 'airbnb',
        variation: 'Destination picker',
        name: 'Destination field',
        summary: 'Airbnb: typing a city or region in the “Where” field brings place suggestions; arrow keys move through them.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', gap: 0, frame: 'card', align: 'center', note: 'Segmented search bar', children: [
              { t: 'stack', gap: 0, grow: true, pad: 1, note: 'Search field', children: [
                { t: 'text', size: 'xs', label: 'Where' },
                { t: 'input', placeholder: 'Lisb', grow: true },
              ] },
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 0, pad: 1, w: '18%', children: [{ t: 'text', size: 'xs', label: 'Check in' }, { t: 'text', size: 'sm', label: 'Add dates', tone: 'muted' }] },
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 0, pad: 1, w: '18%', children: [{ t: 'text', size: 'xs', label: 'Check out' }, { t: 'text', size: 'sm', label: 'Add dates', tone: 'muted' }] },
              { t: 'divider', vertical: true },
              { t: 'stack', gap: 0, pad: 1, w: '18%', children: [{ t: 'text', size: 'xs', label: 'Who' }, { t: 'text', size: 'sm', label: 'Add guests', tone: 'muted' }] },
              { t: 'button', label: '⌕', variant: 'primary' },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'anchored below the Where field', children: [
            { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '420px', note: 'Suggestion list', children: [
              part('Query completion', [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Lisbon, Portugal', match: 'Lisb' }]),
              part('Jump-to result', [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Alfama, Lisbon', match: 'Lisb' }]),
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Lisbon District, Portugal', match: 'Lisb' }] },
              part('Recent searches', [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Porto · Nov 14–18 · 2 guests' }]),
            ] },
            ] },
          ],
        },
        anatomy: ['Search field', 'Suggestion list', 'Query completion', 'Jump-to result', 'Recent searches'],
        do: [
          'Suggest regions and areas, not just cities',
          'Move to dates after a place is picked',
          'Label ambiguous places with their region',
        ],
        dont: [
          'Require exact city names',
          'Show duplicate place names',
          'Clear dates when the destination changes',
        ],
        sourceUrl: 'https://www.airbnb.com/help/article/252',
      },
    ],
  },
]

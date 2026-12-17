import type { Pattern, WireNode } from '#/lib/types'

/** Wraps nodes in a row whose note is an anatomy part name, so the numbered marker lands on it. */
const part = (note: string, ...children: WireNode[]): WireNode => ({ t: 'row', gap: 1, align: 'center', note, children })
/** One sidebar entry: small text, muted unless active. */
const navItem = (label: string, active = false): WireNode =>
  active ? { t: 'text', size: 'sm', w: 70, label } : { t: 'text', size: 'sm', w: 70, tone: 'muted', label }
/** A template card: small preview over a name. */
const templateCard = (label: string): WireNode => ({
  t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'image', ratio: '16/9' }, { t: 'text', size: 'xs', label }],
})
/** A timesheet column: header over cells. */
const dayCol = (head: string, cells: string[], note?: string): WireNode => ({
  t: 'stack', gap: 1, grow: true, align: 'center', ...(note ? { note } : {}),
  children: [{ t: 'text', size: 'xs', tone: 'muted', label: head }, ...cells.map((c): WireNode => (c === '—' ? { t: 'text', size: 'sm', tone: 'muted', label: c } : { t: 'text', size: 'sm', label: c }))],
})

/** Workspace tools: object hubs, document and canvas editors, timesheets. */
export const workspaceToolsPatterns: Pattern[] = [
  // ───────────────────────────────────────── resource-hub
  {
    slug: 'resource-hub',
    name: 'Resource hub',
    category: 'data-display',
    level: 'screen',
    domains: ['saas', 'enterprise', 'project-management', 'consumer'],
    composedOf: ['data-table', 'search', 'filters'],
    aliases: ['docs hub', 'file library', 'all files', 'document home', 'templates and recents', 'object hub'],
    names: [
      { source: 'clickup', name: 'Docs Hub', url: 'https://help.clickup.com/hc/en-us/articles/14235667017495-Docs-Hub' },
      { source: 'google-workspace', name: 'Docs home screen', url: 'https://support.google.com/docs/answer/148817?hl=en' },
      { source: 'dropbox', name: 'All files', url: 'https://help.dropbox.com/organize/sort-files' },
    ],
    description: 'One home per object type: create, start from templates, and browse everything.',
    beginner: {
      what: 'A home page for one kind of thing, like documents, with a create button, starter templates and a list of everything.',
      analogy: 'Like a library lobby with new-book shelves and the catalogue.',
      parts: [
        { name: 'Hub header', what: 'The hub title with import, search and other page actions.' },
        { name: 'New button', what: 'The main button that creates a new item.' },
        { name: 'AI create composer', what: 'A box where you describe what you want made.' },
        { name: 'Template cards', what: 'Starter cards that create an item already filled in.' },
        { name: 'Resource table', what: 'A sortable list of every item with owner and date.' },
      ],
    },
    variations: [
      { name: 'Hub with templates', what: 'Create, starter templates and the full table together on one page.', bestFor: 'Docs, forms and boards in one tool' },
      { name: 'Plain library', what: 'A sortable list of files and folders with no starter content.', bestFor: 'File storage, large archives' },
    ],
    useWhen: [
      'Give each object type one place to find and start',
      'Offer templates people reuse often',
      'Let people sort and filter hundreds of items',
    ],
    avoidWhen: [
      'Skip templates when items are uploaded files, not made in-app',
      'Avoid a hub when items only make sense inside projects',
      'Avoid AI create unless the result stays editable',
    ],
    a11y: [
      'Use a real table with sortable column headers',
      'Make template cards buttons that name the template',
      'Label the composer with what it will create',
      'Announce the row count after search or filter',
    ],
    uiSdk: ['button', 'menu', 'input', 'textarea', 'checkbox', 'pagination'],
    related: ['data-table', 'empty-state', 'filters', 'search', 'bulk-actions'],
    rules: ['recognition-over-recall', 'defaults-matter', 'designed-empty-first-run', 'information-density', 'one-primary-action'],
    variants: [
      {
        id: 'clickup-docs-hub',
        source: 'clickup',
        variation: 'Hub with templates',
        name: 'Docs Hub',
        summary: 'ClickUp: Docs Hub stacks a New Doc button, an AI describe-to-create box, four template cards and a filterable table; Forms and Whiteboards hubs reuse it.',
        frame: 'desktop',
        layout: { t: 'row', gap: 0, children: [
          { t: 'stack', gap: 1, pad: 2, w: '200px', frame: 'panel', note: 'hub sidebar: pages, then Favorites and Recents', children: [
            navItem('All Docs', true), navItem('Created by me'), navItem('Shared with me'), navItem('Private'), navItem('Meeting notes'),
            { t: 'divider' },
            { t: 'text', size: 'xs', tone: 'muted', label: 'Favorites' }, navItem('Team handbook'),
            { t: 'text', size: 'xs', tone: 'muted', label: 'Recents' }, navItem('Q3 launch checklist'), navItem('Pricing page brief'),
          ] },
          { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
            { t: 'row', gap: 1, align: 'center', note: 'Hub header', children: [
              { t: 'text', size: 'lg', w: 30, label: 'All Docs' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Import', variant: 'ghost' },
              part('New button', { t: 'button', label: 'New Doc ▾', variant: 'primary' }),
            ] },
            { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'AI create composer', children: [
              { t: 'input', placeholder: 'Describe what you want to create…', multiline: true },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'chip', label: 'Project brief' }, { t: 'chip', label: 'Meeting agenda' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Create', variant: 'secondary' }] },
            ] },
            { t: 'grid', cols: 4, gap: 2, note: 'Template cards', children: [
              templateCard('Meeting notes'), templateCard('Project brief'), templateCard('Team wiki'), templateCard('Release notes'),
            ] },
            { t: 'stack', gap: 1, note: 'Resource table', children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'button', label: 'Filters', variant: 'ghost' }, { t: 'button', label: 'Sort', variant: 'ghost' }, { t: 'spacer', grow: true }, { t: 'input', placeholder: 'Search', icon: 'search', w: '200px' }] },
              { t: 'table', cols: 5, rows: 6, header: ['Name', 'Location', 'Tags', 'Date updated', 'Created by'], select: true },
            ] },
          ] },
        ] },
        anatomy: ['Hub header', 'New button', 'AI create composer', 'Template cards', 'Resource table'],
        do: [
          'Place templates between create and the full list',
          'Reuse the same hub layout for every object type',
          'Let people show, hide and reorder table columns',
        ],
        dont: [
          'Make the AI box the only way to create',
          'Drop the location column; people need the context',
          'Offer templates people cannot use on their plan',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/14235667017495-Docs-Hub',
      },
      {
        id: 'google-docs-home',
        source: 'google-workspace',
        variation: 'Hub with templates',
        name: 'Docs home screen',
        summary: 'Google Docs: the home screen puts a strip of recent templates and a Template gallery link above the recent documents list.',
        frame: 'desktop',
        layout: { t: 'stack', gap: 0, children: [
          { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', note: 'Hub header', children: [
            { t: 'button', label: '☰', variant: 'icon' },
            { t: 'text', size: 'md', w: 12, label: 'Documents' },
            { t: 'input', placeholder: 'Search', icon: 'search', grow: true },
            { t: 'avatar', size: 'sm' },
          ] },
          { t: 'stack', gap: 2, pad: 3, subject: true, children: [
            { t: 'stack', gap: 2, pad: 2, frame: 'panel', note: 'Template cards', children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', w: 30, label: 'Start a new document' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Template gallery ▾', variant: 'ghost' }] },
              { t: 'grid', cols: 5, gap: 2, children: [
                { t: 'stack', gap: 1, note: 'New button', children: [{ t: 'image', ratio: '3/4' }, { t: 'text', size: 'xs', label: 'Blank document' }] },
                { t: 'stack', gap: 1, children: [{ t: 'image', ratio: '3/4' }, { t: 'text', size: 'xs', label: 'Project plan' }] },
                { t: 'stack', gap: 1, children: [{ t: 'image', ratio: '3/4' }, { t: 'text', size: 'xs', label: 'Meeting notes' }] },
                { t: 'stack', gap: 1, children: [{ t: 'image', ratio: '3/4' }, { t: 'text', size: 'xs', label: 'Letter' }] },
                { t: 'stack', gap: 1, children: [{ t: 'image', ratio: '3/4' }, { t: 'text', size: 'xs', label: 'Newsletter' }] },
              ] },
            ] },
            { t: 'stack', gap: 1, note: 'Resource table', children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', w: 25, label: 'Recent documents' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Owned by anyone ▾', variant: 'ghost' }, { t: 'button', label: '▦', variant: 'icon' }, { t: 'button', label: 'AZ', variant: 'icon' }] },
              { t: 'table', cols: 3, rows: 6, header: ['Name', 'Owned by', 'Last opened'] },
            ] },
          ] },
        ] },
        anatomy: ['Hub header', 'New button', 'Template cards', 'Resource table'],
        do: [
          'Lead the template strip with a blank option',
          'Show recent files first; most visits are returns',
          'Let people hide the template strip once they know it',
        ],
        dont: [
          'Push the file list below the fold with templates',
          'Mix shared and owned files without an owner filter',
          'Hide the full gallery behind settings',
        ],
        sourceUrl: 'https://support.google.com/docs/answer/148817?hl=en',
      },
      {
        id: 'dropbox-all-files',
        source: 'dropbox',
        variation: 'Plain library',
        name: 'All files',
        summary: 'Dropbox: All files is a plain sortable list with Name first, columns you add, remove or reorder, and a switch to grid layouts.',
        frame: 'desktop',
        layout: { t: 'row', gap: 0, children: [
          { t: 'stack', gap: 1, pad: 2, w: '200px', frame: 'panel', children: [
            navItem('All files', true), navItem('Photos'), navItem('Shared'), navItem('File requests'), navItem('Deleted files'),
          ] },
          { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
            { t: 'row', gap: 1, align: 'center', note: 'Hub header', children: [
              { t: 'text', size: 'lg', w: 25, label: 'All files' },
              { t: 'spacer', grow: true },
              { t: 'input', placeholder: 'Search', icon: 'search', w: '220px' },
              part('New button', { t: 'button', label: '+ Create', variant: 'primary' }),
              { t: 'button', label: 'Upload', variant: 'secondary' },
            ] },
            { t: 'row', gap: 1, align: 'center', children: [{ t: 'chip', label: 'Recents' }, { t: 'chip', label: 'Starred' }, { t: 'spacer', grow: true }, { t: 'button', label: '☰ List ▾', variant: 'ghost' }] },
            { t: 'stack', gap: 0, note: 'Resource table', children: [
              { t: 'table', cols: 3, rows: 9, header: ['Name', 'Who can access', 'Modified'], select: true },
            ] },
          ] },
        ] },
        anatomy: ['Hub header', 'New button', 'Resource table'],
        do: [
          'Keep Name fixed as the first column',
          'Let people add, remove and reorder columns',
          'Offer grid layouts for image-heavy folders',
        ],
        dont: [
          'Pad a storage list with templates nobody asked for',
          'Hide sharing state; show who can access each item',
          'Offer size sorting for folders that have no size',
        ],
        sourceUrl: 'https://help.dropbox.com/organize/sort-files',
      },
    ],
  },
  // ───────────────────────────────────────── document-editor
  {
    slug: 'document-editor',
    name: 'Document editor',
    category: 'layout',
    level: 'screen',
    domains: ['saas', 'enterprise', 'project-management', 'consumer'],
    composedOf: ['rich-text-editor', 'nav-tree', 'breadcrumbs'],
    aliases: ['doc editor', 'wiki page', 'page editor', 'block editor', 'notes page', 'writing canvas'],
    names: [
      { source: 'clickup', name: 'Doc', url: 'https://help.clickup.com/hc/en-us/articles/6325167441175-Customize-Page-styles-in-Docs' },
      { source: 'notion', name: 'Page', url: 'https://www.notion.com/help/writing-and-editing-basics' },
      { source: 'google-workspace', name: 'Document', url: 'https://support.google.com/docs/answer/15499791?hl=en&co=GENIE.Platform%3DDesktop' },
    ],
    description: 'A full-page editor for writing documents, with page structure, metadata and formatting tools.',
    beginner: {
      what: 'The screen where you write a document: a title and text, with tools around it for pages, styles and sharing.',
      analogy: 'Like a notebook with tabbed sections and a pen tray.',
      parts: [
        { name: 'Pages tree', what: 'A side list of the document\'s pages and subpages.' },
        { name: 'Cover image', what: 'A wide banner picture across the top of the page.' },
        { name: 'Doc title', what: 'The big editable heading of the page.' },
        { name: 'Doc meta', what: 'Author and last update shown under the title.' },
        { name: 'Page styles panel', what: 'A side panel for font, text size and page width.' },
        { name: 'Tool rail', what: 'A thin column of icons opening side panels.' },
        { name: 'Block handle', what: 'A grip beside each block to move or change it.' },
      ],
    },
    variations: [
      { name: 'Wiki page editor', what: 'Nested pages beside a styled page with cover, meta and a style panel.', bestFor: 'Team wikis and project docs' },
      { name: 'Block doc', what: 'Every paragraph is a movable block, added with plus or slash.', bestFor: 'Notes mixing text, lists and data' },
      { name: 'Paged document', what: 'A printable page on a grey desk, under menus and a format toolbar.', bestFor: 'Formal documents, print and export' },
    ],
    useWhen: [
      'People write long-form content inside the product',
      'Documents need nested pages or rich blocks',
      'Several people edit and comment on one document',
    ],
    avoidWhen: [
      'Use a textarea for short notes or comments',
      'Use a form when content is structured fields',
      'Avoid a block editor when print layout must be exact',
    ],
    a11y: [
      'Expose headings as real heading levels',
      'Make the pages tree a tree with arrow-key movement',
      'Give every toolbar button a name and shortcut',
      'Keep focus in the text when side panels open',
    ],
    uiSdk: ['tree', 'toolbar', 'menu', 'segmented-control', 'switch', 'popover', 'tooltip'],
    related: ['rich-text-editor', 'nav-tree', 'comments-mentions', 'presence', 'page-header'],
    rules: ['visual-hierarchy', 'line-length', 'type-scale', 'progressive-disclosure', 'tools-open-mid-use'],
    variants: [
      {
        id: 'clickup-doc-editor',
        source: 'clickup',
        variation: 'Wiki page editor',
        name: 'Doc with Page styles',
        summary: 'ClickUp: Docs show a pages tree, cover image, title with author and date, and a Page styles panel for font, size, width and header toggles.',
        frame: 'desktop',
        layout: { t: 'stack', gap: 0, subject: true, children: [
          { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
            { t: 'text', size: 'sm', w: 25, label: 'Northwind / Handbook' },
            { t: 'tabs', items: ['Doc', 'List', '+ View'], active: 0 },
            { t: 'spacer', grow: true },
            { t: 'button', label: 'Share', variant: 'primary' },
          ] },
          { t: 'row', gap: 0, grow: true, children: [
            { t: 'stack', gap: 1, pad: 2, w: '190px', frame: 'panel', note: 'Pages tree', children: [
              navItem('Team handbook', true), navItem('  Onboarding'), navItem('  Benefits'), navItem('  Travel policy'), navItem('Office guide'),
              { t: 'button', label: '+ Add page', variant: 'ghost' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'stack', gap: 0, note: 'Cover image', children: [{ t: 'image', h: '90px' }] },
              { t: 'button', label: 'Link task or Doc', variant: 'link' },
              part('Doc title', { t: 'text', size: 'xl', w: 50, label: 'Team handbook' }),
              part('Doc meta', { t: 'avatar', size: 'sm' }, { t: 'text', size: 'xs', tone: 'muted', w: 40, label: 'Ana Silva · Updated Dec 12' }),
              { t: 'text', size: 'sm', lines: 3 },
              { t: 'text', size: 'md', w: 30, label: 'First week' },
              { t: 'text', size: 'sm', lines: 4 },
            ] },
            { t: 'stack', gap: 2, pad: 2, w: '250px', frame: 'card', note: 'Page styles panel', children: [
              { t: 'text', size: 'sm', label: 'Page styles' },
              { t: 'grid', cols: 3, gap: 1, children: [
                { t: 'stack', gap: 0, pad: 1, frame: 'card', align: 'center', children: [{ t: 'text', size: 'lg', label: 'Aa' }, { t: 'text', size: 'xs', label: 'Sans' }] },
                { t: 'stack', gap: 0, pad: 1, frame: 'card', align: 'center', children: [{ t: 'text', size: 'lg', label: 'Aa' }, { t: 'text', size: 'xs', label: 'Serif' }] },
                { t: 'stack', gap: 0, pad: 1, frame: 'card', align: 'center', children: [{ t: 'text', size: 'lg', label: 'Aa' }, { t: 'text', size: 'xs', label: 'Mono' }] },
              ] },
              { t: 'tabs', items: ['Small', 'Normal', 'Large'], active: 1, style: 'pill' },
              { t: 'tabs', items: ['Default', 'Full width'], active: 0, style: 'pill' },
              { t: 'divider' },
              { t: 'switch', on: true, label: 'Cover image' },
              { t: 'switch', on: true, label: 'Page icon' },
              { t: 'switch', on: true, label: 'Author' },
              { t: 'switch', on: false, label: 'Contributors' },
              { t: 'switch', on: false, label: 'Subtitle' },
              { t: 'switch', on: true, label: 'Last modified' },
            ] },
            { t: 'stack', gap: 2, pad: 1, w: '44px', align: 'center', frame: 'panel', note: 'Tool rail', children: [
              { t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' },
            ] },
          ] },
        ] },
        anatomy: ['Pages tree', 'Cover image', 'Doc title', 'Doc meta', 'Page styles panel', 'Tool rail'],
        do: [
          'Offer three font styles with a live Aa sample',
          'Let each page toggle its own header parts',
          'Keep nested pages visible in a side tree',
        ],
        dont: [
          'Stretch body text full width by default',
          'Bury page style settings in a deep menu',
          'Show empty header slots like an unused subtitle',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6325167441175-Customize-Page-styles-in-Docs',
      },
      {
        id: 'notion-block-page',
        source: 'notion',
        variation: 'Block doc',
        name: 'Page of blocks',
        summary: 'Notion: every line is a block with a ⋮⋮ handle and + on hover; typing / opens a menu of block types.',
        frame: 'desktop',
        layout: { t: 'row', gap: 0, children: [
          { t: 'stack', gap: 1, pad: 2, w: '200px', frame: 'panel', note: 'Pages tree', children: [
            { t: 'text', size: 'sm', label: 'Northwind' },
            navItem('Product roadmap'), navItem('Meeting notes', true), navItem('  Weekly sync'), navItem('Design system'),
          ] },
          { t: 'stack', gap: 1, pad: 3, grow: true, subject: true, children: [
            { t: 'row', gap: 2, children: [{ t: 'button', label: 'Add icon', variant: 'ghost' }, { t: 'button', label: 'Add cover', variant: 'ghost' }] },
            part('Doc title', { t: 'text', size: 'xl', w: 40, label: 'Weekly sync' }),
            { t: 'row', gap: 1, align: 'center', note: 'Block handle', children: [{ t: 'button', label: '+', variant: 'icon' }, { t: 'button', label: '⋮⋮', variant: 'icon' }, { t: 'text', size: 'sm', w: 60, label: 'Agenda for Thursday' }] },
            { t: 'row', gap: 1, align: 'center', children: [{ t: 'checkbox', on: true, label: 'Review Q3 launch checklist' }] },
            { t: 'row', gap: 1, align: 'center', children: [{ t: 'checkbox', on: false, label: 'Confirm pricing page copy' }] },
            { t: 'text', size: 'sm', w: 20, tone: 'muted', label: '/' },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'block menu anchored under the / line', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '240px', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Basic blocks' },
                { t: 'text', size: 'sm', label: 'Text' },
                { t: 'text', size: 'sm', label: 'Heading 1' },
                { t: 'text', size: 'sm', label: 'To-do list' },
                { t: 'text', size: 'sm', label: 'Bulleted list' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Database' },
                { t: 'text', size: 'sm', label: 'Board view' },
              ] },
            ] },
          ] },
        ] },
        anatomy: ['Pages tree', 'Doc title', 'Block handle'],
        do: [
          'Show block handles only on hover to keep pages calm',
          'Let / insert any block without leaving the keyboard',
          'Allow dragging blocks to reorder or nest them',
        ],
        dont: [
          'Bury recent blocks below rarely used ones in the menu',
          'Require the mouse to change a block\'s type',
          'Show grips permanently beside every line',
        ],
        sourceUrl: 'https://www.notion.com/help/writing-and-editing-basics',
      },
      {
        id: 'google-docs-editor',
        source: 'google-workspace',
        variation: 'Paged document',
        name: 'Document with tabs',
        summary: 'Google Docs: a white page sits on a grey desk under menus and a format toolbar; a left panel lists document tabs.',
        frame: 'desktop',
        layout: { t: 'stack', gap: 0, subject: true, children: [
          { t: 'row', gap: 2, pad: 1, align: 'center', children: [
            { t: 'icon', size: 'md' },
            { t: 'stack', gap: 0, grow: true, children: [
              part('Doc title', { t: 'text', size: 'md', w: 30, label: 'Q3 planning notes' }),
              { t: 'row', gap: 2, children: [
                { t: 'text', size: 'xs', label: 'File' }, { t: 'text', size: 'xs', label: 'Edit' }, { t: 'text', size: 'xs', label: 'View' }, { t: 'text', size: 'xs', label: 'Insert' }, { t: 'text', size: 'xs', label: 'Format' }, { t: 'text', size: 'xs', label: 'Tools' },
              ] },
            ] },
            { t: 'avatar', size: 'sm' },
            { t: 'button', label: 'Share', variant: 'primary' },
          ] },
          { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'bar', note: 'Formatting toolbar', children: [
            { t: 'button', label: '↶', variant: 'icon' }, { t: 'button', label: '100% ▾', variant: 'ghost' }, { t: 'button', label: 'Normal text ▾', variant: 'ghost' }, { t: 'button', label: 'Arial ▾', variant: 'ghost' }, { t: 'button', label: 'B', variant: 'icon' }, { t: 'button', label: 'I', variant: 'icon' }, { t: 'button', label: 'U', variant: 'icon' },
          ] },
          { t: 'row', gap: 2, pad: 2, grow: true, frame: 'panel', tone: 'muted', children: [
            { t: 'stack', gap: 1, w: '200px', note: 'Pages tree', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Document tabs' },
              navItem('Overview', true), navItem('  Goals'), navItem('  Risks'), navItem('Budget'),
              { t: 'button', label: '+ Add tab', variant: 'ghost' },
            ] },
            { t: 'stack', gap: 2, pad: 4, w: '60%', frame: 'card', children: [
              { t: 'text', size: 'lg', w: 40, label: 'Overview' },
              { t: 'text', size: 'sm', lines: 4 },
              { t: 'text', size: 'md', w: 25, label: 'Goals' },
              { t: 'text', size: 'sm', lines: 5 },
            ] },
          ] },
        ] },
        anatomy: ['Doc title', 'Formatting toolbar', 'Pages tree'],
        do: [
          'Keep a menu bar for the long tail of commands',
          'Use tabs to split long documents into parts',
          'Show page edges when print layout matters',
        ],
        dont: [
          'Hide formatting behind slash commands only',
          'Let the toolbar wrap onto several rows',
          'Stretch pages to full width in print layout',
        ],
        sourceUrl: 'https://support.google.com/docs/answer/15499791?hl=en&co=GENIE.Platform%3DDesktop',
      },
    ],
  },
  // ───────────────────────────────────────── canvas-editor
  {
    slug: 'canvas-editor',
    name: 'Canvas editor',
    category: 'layout',
    level: 'screen',
    domains: ['saas', 'enterprise', 'project-management', 'consumer'],
    composedOf: ['presence', 'avatar-group', 'tooltip'],
    aliases: ['whiteboard', 'infinite canvas', 'design canvas', 'board', 'diagram editor', 'mind map canvas'],
    names: [
      { source: 'clickup', name: 'Whiteboard', url: 'https://help.clickup.com/hc/en-us/articles/6326615000471-Intro-to-Whiteboards' },
      { source: 'figma', name: 'Board (FigJam)', url: 'https://help.figma.com/hc/en-us/articles/1500004362321-Guide-to-FigJam' },
      { source: 'figma', name: 'Canvas (Figma Design)', url: 'https://help.figma.com/hc/en-us/articles/360041064174-Access-design-tools-from-the-toolbar' },
    ],
    description: 'An endless zoomable surface for placing and connecting shapes, notes and frames.',
    beginner: {
      what: 'A huge zoomable surface where people place sticky notes, shapes and lines, and see each other\'s cursors live.',
      analogy: 'Like a wall-sized whiteboard the whole team draws on.',
      parts: [
        { name: 'Dot-grid canvas', what: 'The endless background with a faint dot grid.' },
        { name: 'Floating toolbar', what: 'A pill of drawing tools floating over the canvas.' },
        { name: 'Zoom control', what: 'Minus, percent and plus buttons to zoom.' },
        { name: 'Collaborator avatars', what: 'Faces of the people in the file right now.' },
        { name: 'Connector', what: 'A line or arrow joining two items.' },
        { name: 'Layers panel', what: 'A side list of every layer on the canvas.' },
        { name: 'Properties panel', what: 'A side panel of size, colour and type settings.' },
      ],
    },
    variations: [
      { name: 'Whiteboard', what: 'Free-form board of stickies, shapes and connectors; tools float at the bottom.', bestFor: 'Brainstorms, flows, workshops' },
      { name: 'Design canvas', what: 'Precise canvas with layers left, properties right and tools below.', bestFor: 'Interface and graphic design' },
    ],
    useWhen: [
      'People arrange ideas in space, not in lists',
      'Teams sketch flows or diagrams together live',
      'Work mixes notes, shapes and embedded items',
    ],
    avoidWhen: [
      'Use a list or table when order matters most',
      'Avoid it on phones where precise dragging is hard',
      'Skip it for content that must read as plain text',
    ],
    a11y: [
      'Offer a keyboard shortcut for every toolbar tool',
      'Provide an outline or list view of canvas items',
      'Announce collaborators joining and leaving',
      'Keep zoom reachable from the keyboard',
    ],
    uiSdk: ['toolbar', 'button', 'tooltip', 'avatar', 'popover', 'menu', 'slider'],
    related: ['presence', 'document-editor', 'comments-mentions', 'avatar-group', 'keyboard-shortcuts'],
    rules: ['figure-ground', 'fitts-law', 'tools-open-mid-use', 'keyboard-first', 'uniform-connectedness'],
    variants: [
      {
        id: 'clickup-whiteboard',
        source: 'clickup',
        variation: 'Whiteboard',
        name: 'Whiteboard',
        summary: 'ClickUp: Whiteboards float a tool pill bottom centre, zoom bottom left and live avatars top right; shapes and stickies convert into tasks.',
        frame: 'desktop',
        layout: { t: 'stack', gap: 0, subject: true, children: [
          { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
            { t: 'text', size: 'sm', w: 30, label: 'Northwind / Planning / Launch flow' },
            { t: 'spacer', grow: true },
            part('Collaborator avatars', { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'text', size: 'xs', tone: 'muted', label: '+2' }),
            { t: 'button', label: 'Share', variant: 'primary' },
          ] },
          { t: 'stack', gap: 3, pad: 4, grow: true, frame: 'panel', tone: 'muted', note: 'Dot-grid canvas', children: [
            { t: 'row', gap: 2, align: 'center', children: [
              { t: 'stack', gap: 0, pad: 2, frame: 'card', w: '140px', children: [{ t: 'text', size: 'sm', label: 'Brief' }] },
              { t: 'row', gap: 0, note: 'Connector', children: [{ t: 'text', size: 'sm', label: '──── ships to ───▶' }] },
              { t: 'stack', gap: 0, pad: 2, frame: 'card', w: '140px', children: [{ t: 'text', size: 'sm', label: 'Design review' }] },
              { t: 'text', size: 'sm', label: '───▶' },
              { t: 'stack', gap: 0, pad: 2, frame: 'card', w: '140px', children: [{ t: 'text', size: 'sm', label: 'Launch' }] },
            ] },
            { t: 'row', gap: 2, children: [
              { t: 'stack', gap: 0, pad: 2, frame: 'panel', tone: 'accent', w: '130px', children: [{ t: 'text', size: 'xs', label: 'Update pricing page' }] },
              { t: 'stack', gap: 0, pad: 2, frame: 'panel', tone: 'accent', w: '130px', children: [{ t: 'text', size: 'xs', label: 'Draft partner email' }] },
              { t: 'spacer', grow: true },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '160px', note: 'legend box', children: [{ t: 'text', size: 'xs', label: 'Legend' }, { t: 'text', size: 'xs', tone: 'muted', label: '■ Owner: Ana' }, { t: 'text', size: 'xs', tone: 'muted', label: '■ Owner: Ben' }] },
            ] },
          ] },
          { t: 'overlay', place: 'bottom-center', scrim: false, size: 'floating', note: 'floats over the canvas', children: [
            { t: 'row', gap: 1, pad: 1, frame: 'card', note: 'Floating toolbar', children: [
              { t: 'button', label: '↖', variant: 'icon' }, { t: 'button', label: '✋', variant: 'icon' }, { t: 'button', label: '☑', variant: 'icon' }, { t: 'button', label: '✎', variant: 'icon' },
              { t: 'button', label: '▭', variant: 'icon' }, { t: 'button', label: '◯', variant: 'icon' }, { t: 'button', label: '╱', variant: 'icon' }, { t: 'button', label: 'T', variant: 'icon' }, { t: 'button', label: '⋯', variant: 'icon' },
            ] },
          ] },
          { t: 'overlay', place: 'bottom-left', scrim: false, size: 'floating', note: 'zoom pinned bottom left', children: [
            { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', note: 'Zoom control', children: [{ t: 'button', label: '−', variant: 'icon' }, { t: 'text', size: 'xs', label: '33%' }, { t: 'button', label: '+', variant: 'icon' }] },
          ] },
        ] },
        anatomy: ['Dot-grid canvas', 'Floating toolbar', 'Zoom control', 'Collaborator avatars', 'Connector'],
        do: [
          'Float tools at the bottom, clear of the content',
          'Show who is here with live avatars and cursors',
          'Let a sticky become a real task in one step',
        ],
        dont: [
          'Dock heavy side panels over a brainstorm board',
          'Hide the zoom level; show the percentage',
          'Snap every item to a strict grid by default',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6326615000471-Intro-to-Whiteboards',
      },
      {
        id: 'figma-figjam-board',
        source: 'figma',
        variation: 'Whiteboard',
        name: 'FigJam board',
        summary: 'FigJam: a board under a slim file toolbar, with sections of stickies signed by their author and a bottom bar of stickies, shapes and connectors.',
        frame: 'desktop',
        layout: { t: 'stack', gap: 0, subject: true, children: [
          { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [
            { t: 'text', size: 'sm', w: 20, label: 'Sprint retro' },
            { t: 'spacer', grow: true },
            part('Collaborator avatars', { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }),
            { t: 'button', label: 'Share', variant: 'primary' },
          ] },
          { t: 'row', gap: 3, pad: 4, grow: true, frame: 'panel', tone: 'muted', note: 'Board', children: [
            { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '260px', note: 'section', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Went well' },
              { t: 'grid', cols: 2, gap: 1, children: [
                { t: 'stack', gap: 0, pad: 1, frame: 'panel', tone: 'accent', children: [{ t: 'text', size: 'xs', label: 'Faster reviews' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Priya' }] },
                { t: 'stack', gap: 0, pad: 1, frame: 'panel', tone: 'accent', children: [{ t: 'text', size: 'xs', label: 'Clear launch plan' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Sam' }] },
              ] },
            ] },
            { t: 'row', gap: 0, align: 'center', note: 'Connector', children: [{ t: 'text', size: 'sm', label: '────▶' }] },
            { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '260px', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'To improve' },
              { t: 'grid', cols: 2, gap: 1, children: [
                { t: 'stack', gap: 0, pad: 1, frame: 'panel', tone: 'accent', children: [{ t: 'text', size: 'xs', label: 'Fewer handoffs' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Ben' }] },
                { t: 'stack', gap: 0, pad: 1, frame: 'panel', tone: 'accent', children: [{ t: 'text', size: 'xs', label: 'Earlier QA' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Ana' }] },
              ] },
            ] },
          ] },
          { t: 'overlay', place: 'bottom-center', scrim: false, size: 'floating', note: 'main tools bar at the bottom of the board', children: [
            { t: 'row', gap: 1, pad: 1, frame: 'card', note: 'Floating toolbar', children: [
              { t: 'button', label: '↖', variant: 'icon' }, { t: 'button', label: '✎', variant: 'icon' }, { t: 'button', label: '▢', variant: 'icon' }, { t: 'button', label: '◇', variant: 'icon' },
              { t: 'button', label: '↗', variant: 'icon' }, { t: 'button', label: 'T', variant: 'icon' }, { t: 'button', label: '#', variant: 'icon' }, { t: 'button', label: '+', variant: 'icon' },
            ] },
          ] },
        ] },
        anatomy: ['Board', 'Floating toolbar', 'Collaborator avatars', 'Connector'],
        do: [
          'Group stickies in sections that move together',
          'Sign stickies with their author by default',
          'Keep the most used tools in one bottom bar',
        ],
        dont: [
          'Make newcomers learn design tools to take part',
          'Lock connector ends; let people re-attach them',
          'Crowd the bar with rarely used widgets',
        ],
        sourceUrl: 'https://help.figma.com/hc/en-us/articles/1500004362321-Guide-to-FigJam',
      },
      {
        id: 'figma-design-canvas',
        source: 'figma',
        variation: 'Design canvas',
        name: 'Design file canvas',
        summary: 'Figma Design: layers on the left, selection properties on the right, and a bottom toolbar of move, frame, shape, pen, text and comment tools.',
        frame: 'desktop',
        layout: { t: 'row', gap: 0, subject: true, children: [
          { t: 'stack', gap: 1, pad: 2, w: '210px', frame: 'panel', note: 'Layers panel', children: [
            { t: 'text', size: 'xs', tone: 'muted', label: 'Pages' },
            navItem('Checkout', true), navItem('Components'),
            { t: 'divider' },
            { t: 'text', size: 'xs', tone: 'muted', label: 'Layers' },
            navItem('Checkout – Desktop', true), navItem('  Header'), navItem('  Order summary'), navItem('  Pay button'),
          ] },
          { t: 'stack', gap: 2, pad: 4, grow: true, frame: 'panel', tone: 'muted', children: [
            { t: 'text', size: 'xs', tone: 'muted', label: 'Checkout – Desktop' },
            { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '70%', children: [
              { t: 'text', size: 'md', w: 30, label: 'Your order' },
              { t: 'text', size: 'sm', lines: 3 },
              { t: 'button', label: 'Pay $48.00', variant: 'primary' },
            ] },
            { t: 'overlay', place: 'bottom-center', scrim: false, size: 'floating', note: 'toolbar at the bottom of the canvas', children: [
              { t: 'row', gap: 1, pad: 1, frame: 'card', note: 'Floating toolbar', children: [
                { t: 'button', label: '↖', variant: 'icon' }, { t: 'button', label: '#', variant: 'icon' }, { t: 'button', label: '▭', variant: 'icon' }, { t: 'button', label: '✒', variant: 'icon' }, { t: 'button', label: 'T', variant: 'icon' }, { t: 'button', label: '💬', variant: 'icon' }, { t: 'button', label: '⚡', variant: 'icon' },
              ] },
            ] },
          ] },
          { t: 'stack', gap: 2, pad: 2, w: '240px', frame: 'panel', children: [
            { t: 'row', gap: 1, align: 'center', children: [
              part('Collaborator avatars', { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }),
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Share', variant: 'primary' },
            ] },
            { t: 'stack', gap: 1, note: 'Properties panel', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Frame' },
              { t: 'grid', cols: 2, gap: 1, children: [{ t: 'input', label: 'W', placeholder: '1440' }, { t: 'input', label: 'H', placeholder: '900' }] },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Fill' },
              { t: 'input', placeholder: 'FFFFFF  100%' },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Stroke' },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Effects' },
            ] },
          ] },
        ] },
        anatomy: ['Layers panel', 'Floating toolbar', 'Properties panel', 'Collaborator avatars'],
        do: [
          'Show properties only for the current selection',
          'Group related tools in menus, default tool on top',
          'Keep the layer list in step with the canvas',
        ],
        dont: [
          'Show every property when nothing is selected',
          'Leave frames named "Frame 12" in shared files',
          'Switch tools without showing which one is active',
        ],
        sourceUrl: 'https://help.figma.com/hc/en-us/articles/360041064174-Access-design-tools-from-the-toolbar',
      },
    ],
  },
  // ───────────────────────────────────────── timesheet
  {
    slug: 'timesheet',
    name: 'Timesheet',
    category: 'data-display',
    level: 'screen',
    domains: ['saas', 'enterprise', 'erp', 'project-management'],
    composedOf: ['data-table', 'tabs', 'date-range-picker'],
    aliases: ['time sheet', 'time card', 'work log', 'time entries', 'hours log', 'weekly timesheet'],
    names: [
      { source: 'clickup', name: 'Timesheets Hub', url: 'https://help.clickup.com/hc/en-us/articles/21302696626967-Timesheets-Hub' },
      { source: 'netsuite', name: 'Weekly Timesheet', url: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/subsect_161131809908.html' },
      { source: 'jira', name: 'Work log', url: 'https://support.atlassian.com/jira-software-cloud/docs/log-time-on-an-issue' },
    ],
    description: 'A record of hours worked, by day and task, ready for review.',
    beginner: {
      what: 'A page where people enter or check hours spent on each task, usually a week at a time, before sending it for approval.',
      analogy: 'Like a paper time card filled in each day.',
      parts: [
        { name: 'Timesheet tabs', what: 'Tabs for my sheet, everyone\'s sheets and approvals.' },
        { name: 'Week range', what: 'Arrows and dates that choose which week shows.' },
        { name: 'Day column', what: 'One column per day holding hours per task.' },
        { name: 'Row total', what: 'The sum of a task\'s hours across the week.' },
        { name: 'Suggested tasks', what: 'Tasks offered as rows to fill in quickly.' },
        { name: 'Entry row', what: 'One logged block of time with its date and note.' },
      ],
    },
    variations: [
      { name: 'Weekly grid', what: 'Tasks as rows, days as columns, with totals at the row end.', bestFor: 'Weekly approval and billing' },
      { name: 'Entry list', what: 'A dated list of single time entries with duration and note.', bestFor: 'Per-task logs and audits' },
    ],
    useWhen: [
      'People bill or report hours by task or project',
      'Managers approve time each week',
      'Teams compare tracked time with capacity',
    ],
    avoidWhen: [
      'Skip the grid when people only start and stop timers',
      'Avoid weekly approval for occasional time logs',
      'Avoid minute-level entry when estimates are enough',
    ],
    a11y: [
      'Use a real table with day and task headers',
      'Name each cell by task and date for screen readers',
      'Accept typed durations like 1h 30m',
      'Announce updated totals after a cell changes',
    ],
    uiSdk: ['tabs', 'button', 'date-picker', 'input', 'segmented-control', 'menu', 'time-input'],
    related: ['data-table', 'approval-workflow', 'calendar-view', 'date-range-picker', 'report-builder'],
    rules: ['information-density', 'alignment-grid', 'error-prevention', 'feedback-and-system-status', 'defaults-matter'],
    variants: [
      {
        id: 'clickup-weekly-timesheet',
        source: 'clickup',
        variation: 'Weekly grid',
        name: 'My timesheet',
        summary: 'ClickUp: My timesheet lists tasks as rows and Sun–Sat as columns with a Total, under a week range with arrows and a Timesheet/Time entries switch.',
        frame: 'desktop',
        layout: { t: 'stack', gap: 2, pad: 3, subject: true, children: [
          { t: 'row', gap: 2, align: 'center', children: [
            { t: 'text', size: 'lg', w: 15, label: 'Timesheets' },
            part('Timesheet tabs', { t: 'tabs', items: ['My timesheet', 'All timesheets', 'Approvals'], active: 0, style: 'underline' }),
            { t: 'spacer', grow: true },
            { t: 'button', label: 'Submit for approval', variant: 'primary' },
          ] },
          { t: 'row', gap: 1, align: 'center', children: [
            part('Week range', { t: 'button', label: '‹', variant: 'icon' }, { t: 'button', label: '›', variant: 'icon' }, { t: 'button', label: 'Dec 13 – Dec 19 ▾', variant: 'ghost' }),
            { t: 'chip', label: 'Billable status' }, { t: 'chip', label: 'Tag' }, { t: 'chip', label: 'Tracked time' },
            { t: 'spacer', grow: true },
            { t: 'tabs', items: ['Timesheet', 'Time entries'], active: 0, style: 'pill' },
          ] },
          { t: 'row', gap: 2, pad: 2, frame: 'card', children: [
            { t: 'stack', gap: 1, w: '26%', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Task' },
              { t: 'text', size: 'sm', label: 'Update pricing page' },
              { t: 'text', size: 'sm', label: 'Q3 launch checklist' },
              { t: 'text', size: 'sm', label: 'Fix invoice export' },
            ] },
            dayCol('Sun 13', ['—', '—', '—']),
            dayCol('Mon 14', ['2h', '1h 30m', '—'], 'Day column'),
            dayCol('Tue 15', ['3h', '—', '1h']),
            dayCol('Wed 16', ['—', '2h', '2h']),
            dayCol('Thu 17', ['1h', '—', '—']),
            dayCol('Fri 18', ['—', '—', '—']),
            dayCol('Sat 19', ['—', '—', '—']),
            dayCol('Total', ['6h', '3h 30m', '3h'], 'Row total'),
          ] },
          { t: 'stack', gap: 1, pad: 2, frame: 'panel', note: 'Suggested tasks', children: [
            { t: 'text', size: 'xs', tone: 'muted', label: 'Suggested tasks' },
            { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', w: 40, label: 'Draft partner email' }, { t: 'spacer', grow: true }, { t: 'button', label: '+ Add', variant: 'ghost' }] },
            { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', w: 40, label: 'Refresh team photos' }, { t: 'spacer', grow: true }, { t: 'button', label: '+ Add', variant: 'ghost' }] },
          ] },
        ] },
        anatomy: ['Timesheet tabs', 'Week range', 'Day column', 'Row total', 'Suggested tasks'],
        do: [
          'Let people type hours straight into a day cell',
          'Show capacity and overage when hovering a day',
          'Offer suggested tasks to fill rows quickly',
        ],
        dont: [
          'Lock approved weeks without saying why',
          'Hide the task location under each row',
          'Treat company holidays as missing hours',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/21302696626967-Timesheets-Hub',
      },
      {
        id: 'netsuite-weekly-timesheet',
        source: 'netsuite',
        variation: 'Weekly grid',
        name: 'Weekly Timesheet',
        summary: 'NetSuite: Weekly Timesheet picks an employee and a Week of date, then takes rows of customer or project with an hours cell per day.',
        frame: 'desktop',
        layout: { t: 'stack', gap: 2, pad: 3, children: [
          { t: 'row', gap: 1, align: 'center', children: [
            { t: 'text', size: 'lg', w: 25, label: 'Weekly Timesheet' },
            { t: 'spacer', grow: true },
            { t: 'button', label: 'Save', variant: 'primary' },
            { t: 'button', label: 'Cancel', variant: 'secondary' },
          ] },
          { t: 'row', gap: 2, align: 'end', children: [
            { t: 'input', label: 'Employee', placeholder: 'Ben Ortiz', icon: 'chevron', w: '240px' },
            part('Week range', { t: 'input', label: 'Week of', placeholder: '12/13/2026', icon: 'calendar', w: '200px' }),
            { t: 'button', label: 'Import Planned Time', variant: 'secondary' },
          ] },
          { t: 'tabs', items: ['Enter Time', 'Time Details'], active: 0, style: 'underline' },
          { t: 'stack', gap: 0, note: 'Entry grid', subject: true, children: [
            { t: 'table', cols: 10, rows: 4, header: ['Customer: Project', 'Service item', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Total'] },
            { t: 'row', gap: 1, pad: 1, children: [{ t: 'button', label: 'Add', variant: 'secondary' }, { t: 'spacer', grow: true }, { t: 'text', size: 'sm', w: 20, label: 'Week total 38:30' }] },
          ] },
        ] },
        anatomy: ['Week range', 'Entry grid'],
        do: [
          'Load the saved sheet when the week already has one',
          'Let planned project time import as rows',
          'Keep approved lines locked but allow new ones',
        ],
        dont: [
          'Accept edits to a submitted week without resubmission',
          'Start weeks on a day the company does not use',
          'Force start and end times when duration is enough',
        ],
        sourceUrl: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/subsect_161131809908.html',
      },
      {
        id: 'jira-work-log',
        source: 'jira',
        variation: 'Entry list',
        name: 'Work log',
        summary: 'Jira: time is logged per work item via Log work or the Time tracking field; entries list under the Work log tab.',
        frame: 'desktop',
        layout: { t: 'row', gap: 3, pad: 3, children: [
          { t: 'stack', gap: 2, grow: true, subject: true, children: [
            { t: 'text', size: 'xs', tone: 'muted', label: 'NW-142' },
            { t: 'text', size: 'lg', w: 50, label: 'Fix invoice export' },
            { t: 'text', size: 'sm', lines: 2 },
            { t: 'text', size: 'sm', w: 15, label: 'Activity' },
            { t: 'tabs', items: ['All', 'Comments', 'History', 'Work log'], active: 3, style: 'underline' },
            { t: 'row', gap: 2, align: 'start', note: 'Entry row', children: [
              { t: 'avatar', size: 'sm' },
              { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', size: 'sm', label: 'Ana Silva logged 2h · Dec 16' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Traced the rounding bug in CSV totals' }] },
              { t: 'button', label: 'Edit', variant: 'link' }, { t: 'button', label: 'Delete', variant: 'link' },
            ] },
            { t: 'divider' },
            { t: 'row', gap: 2, align: 'start', children: [
              { t: 'avatar', size: 'sm' },
              { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', size: 'sm', label: 'Ben Ortiz logged 1d 4h · Dec 15' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Rewrote export query and tests' }] },
              { t: 'button', label: 'Edit', variant: 'link' }, { t: 'button', label: 'Delete', variant: 'link' },
            ] },
          ] },
          { t: 'stack', gap: 2, pad: 2, w: '30%', frame: 'card', children: [
            { t: 'text', size: 'sm', label: 'Details' },
            { t: 'stack', gap: 1, note: 'Time tracking field', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Time tracking' },
              { t: 'progress', value: 75 },
              { t: 'text', size: 'xs', label: '1d 6h logged · 4h remaining' },
            ] },
            { t: 'button', label: 'Log work', variant: 'secondary' },
          ] },
        ] },
        anatomy: ['Time tracking field', 'Entry row'],
        do: [
          'Accept durations like 2d 4h 30m',
          'Show logged time against the remaining estimate',
          'Let people edit or delete their own entries',
        ],
        dont: [
          'Change remaining time after a delete without asking',
          'Hide the work log behind admin-only screens',
          'Require a full timesheet to log one entry',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/log-time-on-an-issue',
      },
    ],
  },
]

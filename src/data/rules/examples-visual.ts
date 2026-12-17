import type { WireNode } from '#/lib/types'
import {
  type Example, pair, mark, display, title, heading, body, meta, txt, primary, secondary, ghost, link, iconBtn, field,
  badge, chip, toggle, tabs, stack, row, between, card, panel, grid, actions, phone, divider, item, tableRows,
} from './wire'

/** Examples for hierarchy, gestalt, layout-spacing, typography and color-contrast rules. */
export const visualExamples: Record<string, Example> = {
  // ── Hierarchy ─────────────────────────────────────────────────────────────
  'visual-hierarchy': pair('Clear title, value and meta versus one flat size.', (bad) => {
    const t = (label: string, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl', muted = false) => txt(label, bad ? 'sm' : size, !bad && muted ? 'muted' : undefined)
    return card([
      mark(bad, 'Every line the same size and weight', stack([
        t('Northwind · Renewal', 'lg'),
        t('€48,000 annual contract', 'xl'),
        t('Closes Mar 31 · Owner Dana Whitfield', 'xs', true),
      ], { gap: 1 })),
      body('Legal approved the new terms. Waiting on the signed order form.'),
      actions(ghost('Edit'), primary('Log call')),
    ], { w: '360px' })
  }),

  'information-density': pair('Compact queue shows 7 tickets; roomy cards show 3.', (bad) => {
    const tickets = [
      ['Refund not received', 'Northwind', 'Open', '2h'],
      ['Can’t reset password', 'Contoso', 'Open', '3h'],
      ['Wrong VAT on invoice', 'Fabrikam', 'Pending', '5h'],
      ['Export fails on Safari', 'Litware', 'Open', '6h'],
      ['SSO loop after update', 'Tailspin', 'Urgent', '7h'],
      ['Seats not updating', 'Adatum', 'Open', '9h'],
      ['CSV import timeout', 'Proseware', 'Pending', '1d'],
    ]
    return card([
      between([title('Support queue'), chip(bad ? 'Comfortable' : 'Compact', true)]),
      mark(bad, 'Roomy cards: only 3 of 128 visible', bad
        ? stack(tickets.slice(0, 3).map(([t, c, s, a]) => card([heading(t), meta(`${c} · ${s} · ${a}`)], { pad: 3 })), { gap: 3 })
        : tableRows(['Ticket', 'Customer', 'Status', 'Age'], tickets, '2fr 1fr 1fr 40px')),
    ], { w: '420px' })
  }),

  'progressive-disclosure': pair('Three key fields plus “Advanced” versus every field.', (bad) =>
    card([
      title('New project'),
      field('Project name', 'Website relaunch'),
      field('Owner', 'Dana Whitfield', 'chevron'),
      field('Due date', 'Mar 31, 2027', 'calendar'),
      mark(bad, 'Rare options shown to everyone', bad
        ? grid(2, [field('Parent', 'None'), field('Sprint', 'Sprint 14'), field('Cost code', 'MKT-204'), field('Estimate', '40h'), field('Labels', 'web, q2'), field('Visibility', 'Team')])
        : row([link('Advanced options (6)')])),
      actions(ghost('Cancel'), primary('Create project')),
    ], { w: '380px' })),

  // ── Gestalt ───────────────────────────────────────────────────────────────
  proximity: pair('Labels hug their fields versus labels floating between fields.', (bad) => {
    const f = (label: string, value: string) => stack([meta(label, 'default'), { t: 'input', placeholder: value }], { gap: bad ? 2 : 0 })
    return card([
      title('Billing details'),
      mark(bad, 'Label as close to the previous field', stack([
        f('Company', 'Northwind Logistics GmbH'),
        f('VAT number', 'DE 811 907 231'),
        f('Billing email', 'ap@northwind.de'),
      ], { gap: bad ? 2 : 3 })),
      actions(primary('Save details')),
    ], { w: '340px' })
  }),

  similarity: pair('One badge style per status versus three different shapes.', (bad) => {
    const live = (i: number): WireNode => (bad && i === 1 ? chip('Live') : bad && i === 2 ? link('Live') : badge('Live'))
    return card([
      title('Deployments'),
      mark(bad, '“Live” drawn three different ways', stack([
        item('api-gateway', 'main · 4 min ago', live(0), 'icon'),
        item('billing-worker', 'main · 1 h ago', live(1), 'icon'),
        item('search-index', 'release/2.4 · 2 h ago', live(2), 'icon'),
        item('web-app', 'main · 3 h ago', badge('Failed', 'accent'), 'icon'),
      ])),
    ], { w: '360px' })
  }),

  'common-region': pair('One card per settings section versus boxes inside boxes.', (bad) => {
    const box = (n: WireNode) => (bad ? card([n], { pad: 1 }) : n)
    const section = (h: string, kids: WireNode[]) => card([heading(h), ...kids.map(box)], { pad: 3 })
    return stack([
      title('Workspace settings'),
      mark(bad, 'Every row boxed again', stack([
        section('Profile', [field('Workspace name', 'Northwind Ops'), field('URL', 'northwind.acme.app')]),
        section('Notifications', [toggle('Email me about mentions', true), toggle('Weekly digest')]),
      ])),
    ], { w: '360px' })
  }),

  'figure-ground': pair('Dialog over a dimmed page versus one lost in it.', (bad) => {
    const content = [
      title('Delete “Q3 forecast.xlsx”?'),
      body('It moves to Trash for 30 days, then is gone for good.'),
      actions(ghost('Cancel'), primary('Delete file')),
    ]
    // Breaks: no card frame either, so the dialog has no edge and melts into the page.
    const dialog = bad ? stack(content, { w: '300px', pad: 3 }) : card(content, { w: '300px' })
    const page = [title('Files'), item('Q3 forecast.xlsx', 'Edited 2 h ago', undefined, 'icon'), item('Board deck.pdf', 'Edited yesterday', undefined, 'icon')]
    // The rule page draws wireframes in a component frame, where an overlay node can't cover its siblings.
    // So the dimmed page is one box (inverse tone = scrim over the whole page) with the dialog inside it.
    return bad
      ? stack([...page, mark(true, 'Same tone as the page: dialog blends in', dialog)], { w: '380px', pad: 3 })
      : stack([...page, dialog], { w: '380px', pad: 3, tone: 'inverse' })
  }),

  closure: pair('Peeking card invites scrolling; neat row looks complete.', (bad) =>
    card([
      between([title('Add integrations'), meta('12 available')]),
      mark(bad, 'Row ends neatly: looks like all there is', row(
        [
          card([heading('Slack'), meta('Post updates to channels')], { pad: 2, w: '30%' }),
          card([heading('GitHub'), meta('Link pull requests')], { pad: 2, w: '30%' }),
          card([heading('Figma'), meta('Embed live designs')], { pad: 2, w: '30%' }),
          ...(bad ? [] : [card([heading('Jira')], { pad: 2, w: '12%', note: 'next card peeks in' })]),
        ],
        { align: 'stretch' },
      )),
    ], { w: '420px' })),

  continuity: pair('Steps on one connected line versus steps scattered.', (bad) => {
    const steps = [badge('1 Cart'), badge('2 Shipping'), badge('3 Payment', 'accent'), badge('4 Review')]
    return card([
      title('Checkout'),
      mark(bad, 'Order breaks the line of reading', bad
        ? grid(2, [steps[2], steps[0], steps[3], steps[1]])
        : row([steps[0], divider(), steps[1], divider(), steps[2], divider(), steps[3]], { gap: 1 })),
      field('Card number', '4242 4242 4242 4242'),
      actions(primary('Pay €129.00')),
    ], { w: '380px' })
  }),

  pragnanz: pair('Simple equal tiles versus irregular, effortful shapes.', (bad) => {
    const tile = (k: string, v: string, w?: string, pad: 1 | 2 | 3 = 2) => card([meta(k), display(v)], { pad, ...(w ? { w } : {}) })
    return card([
      title('Sales this month'),
      mark(bad, 'Odd sizes and offsets to parse', bad
        ? row([tile('Open deals', '42', '38%', 1), tile('Won', '€86k', '22%', 3), tile('Win rate', '31%', '30%', 1)], { align: 'end' })
        : grid(3, [tile('Open deals', '42'), tile('Won', '€86k'), tile('Win rate', '31%')])),
    ], { w: '400px' })
  }),

  'uniform-connectedness': pair('Joined view switcher versus three loose buttons.', (bad) =>
    card([
      between([
        title('Sprint 14'),
        mark(bad, 'Options look like unrelated actions', bad
          ? row([secondary('List'), ghost('Board'), secondary('Calendar')], { gap: 3 })
          : row([tabs(['List', 'Board', 'Calendar'], 1, 'pill')])),
      ]),
      item('Fix login redirect', 'Dana · Due Mar 3', badge('In review')),
      item('Update pricing page', 'Sam · Due Mar 5', badge('In progress')),
    ], { w: '400px' })),

  'common-fate': pair('Selected cards move together versus mixed selection states.', (bad) => {
    const c = (label: string, i: number) => card([body(label)], { pad: 2, tone: bad ? (i === 0 ? 'accent' : i === 2 ? 'muted' : 'default') : 'accent' })
    return panel([
      heading('Done'),
      meta('Moving 3 cards'),
      mark(bad, 'Selection styled differently per card', stack([c('Fix login redirect', 0), c('Update pricing page', 1), c('Draft Q2 roadmap', 2)], { gap: 1 })),
    ], { w: '260px' })
  }),

  'symmetry-order': pair('Equal plan cards versus uneven, off-balance cards.', (bad) => {
    const plan = (name: string, price: string, note: string, cta: WireNode, w: string, pad: 1 | 2 | 3) =>
      card([heading(name), display(price), meta(note), cta], { pad, w })
    return mark(bad, 'Card widths and padding vary', row([
      plan('Starter', '€0', 'For 1–3 people', secondary('Start free'), bad ? '24%' : '33%', bad ? 1 : 2),
      plan('Team', '€12', 'Per seat / month', primary('Choose Team'), bad ? '46%' : '33%', bad ? 3 : 2),
      plan('Business', '€29', 'SSO and audit log', secondary('Talk to sales'), bad ? '28%' : '33%', 2),
    ], { align: bad ? 'start' : 'stretch', w: '440px' }))
  }),

  'focal-point': pair('One headline metric versus four equally loud tiles.', (bad) => {
    const m: [string, string][] = [['Revenue this quarter', '€182,400'], ['Deals won', '42'], ['Win rate', '31%'], ['Sales cycle', '18 days']]
    return card([
      title('Q1 sales'),
      mark(bad, 'Four focal points compete', bad
        ? grid(4, m.map(([k, v]) => card([meta(k), display(v)], { pad: 1, tone: 'accent' })))
        : stack([stack([meta(m[0][0]), display(m[0][1])], { gap: 0 }), grid(3, m.slice(1).map(([k, v]) => stack([meta(k), body(v)], { gap: 0 })))])),
    ], { w: '420px' })
  }),

  // ── Layout & spacing ──────────────────────────────────────────────────────
  'spacing-scale': pair('Spacing from one scale versus arbitrary uneven gaps.', (bad) => {
    const gap = (h: string) => (bad ? [{ t: 'spacer', h } as WireNode] : [])
    return card([
      mark(bad, 'Gaps of 13, 3 and 22px', stack([
        stack([title('Notifications'), ...gap('13px'), meta('Choose what we email you about.')], { gap: bad ? 0 : 1 }),
        stack([toggle('Mentions and replies', true), ...gap('3px'), toggle('Tasks assigned to me', true), ...gap('22px'), toggle('Weekly digest')], { gap: bad ? 0 : 1 }),
      ], { gap: bad ? 1 : 4 })),
      actions(primary('Save preferences')),
    ], { w: '340px' })
  }),

  'alignment-grid': pair('One shared left edge versus four starting points.', (bad) =>
    card([
      mark(bad, 'Title, text, field and button all start differently', stack([
        row([title('Invite teammates')], { justify: bad ? 'center' : 'start' }),
        row([body('They’ll join Northwind Ops as members.')], { justify: bad ? 'end' : 'start' }),
        row([field('Email addresses', 'sam@northwind.de, lee@northwind.de')], { justify: 'start', pad: bad ? 2 : 0 }),
        row([primary('Send invites')], { justify: bad ? 'center' : 'start' }),
      ])),
    ], { w: '360px' })),

  'responsive-tables': pair('On a phone, rows become cards versus squeezed columns.', (bad) => {
    const orders = [['#4021', 'Northwind', '€1,240', 'Paid'], ['#4022', 'Contoso', '€380', 'Due'], ['#4023', 'Fabrikam', '€2,915', 'Paid']]
    return phone([
      title('Orders'),
      mark(bad, 'Four columns squeezed into 240px', bad
        ? tableRows(['Order', 'Customer', 'Total', 'Status'], orders)
        : stack(orders.map(([id, c, t, s]) => card([between([heading(c), badge(s, s === 'Due' ? 'accent' : undefined)]), between([meta(`Order ${id}`), body(t)])], { pad: 2, gap: 1 })), { gap: 1 })),
    ])
  }),

  'no-horizontal-scroll': pair('Toolbar collapses into a menu versus running off-screen.', (bad) =>
    phone([
      mark(bad, 'Row is 360px wide on a 240px screen', bad
        ? row([title('Invoices'), secondary('Filter'), secondary('Export'), primary('New invoice')], { w: '360px', gap: 1 })
        : between([title('Invoices'), row([iconBtn(), primary('New')], { gap: 1 })])),
      item('INV-2041 · Northwind', 'Due Mar 3', badge('€1,240'), 'none'),
      item('INV-2042 · Contoso', 'Due Mar 9', badge('€380'), 'none'),
    ])),

  // ── Typography ────────────────────────────────────────────────────────────
  'type-scale': pair('16px body on a clear scale versus tiny, muddled sizes.', (bad) =>
    card([
      title('Export your data'),
      mark(bad, 'Body at 12px; four sizes within 2px', stack([
        txt('We bundle every project, task and comment into one ZIP file and email you a download link.', bad ? 'xs' : 'sm'),
        txt('Large workspaces can take up to an hour.', bad ? 'sm' : 'sm'),
        txt('Files stay available for 7 days.', bad ? 'xs' : 'xs', bad ? undefined : 'muted'),
      ], { gap: 1 })),
      actions(primary('Start export')),
    ], { w: '360px' })),

  'line-length': pair('Readable 65-character column versus full-width lines.', (bad) =>
    card([
      title('Release notes · March'),
      mark(bad, 'Lines run past 120 characters', row([
        stack([
          body('Bulk edit now works across projects. Select tasks from any list, change owner, due date or status at once, and undo the whole change in one step.'),
        ], { w: bad ? '100%' : '62%' }),
        ...(bad ? [] : [stack([meta('In this release'), body('Bulk edit'), body('Faster search')], { gap: 1, grow: true })]),
      ], { align: 'start' })),
    ], { w: '440px' })),

  'input-font-size': pair('16px field fits on focus versus page zooming in.', (bad) =>
    phone([
      title('Sign in'),
      mark(bad, '14px input: iOS zooms the page on focus', bad
        ? row([stack([field('Work email', 'dana@northwind.de'), field('Password', '••••••••')], { w: '330px' })], { gap: 0 })
        : stack([field('Work email', 'dana@northwind.de'), field('Password', '••••••••')])),
      primary('Continue', '100%'),
    ])),

  // ── Color & contrast ──────────────────────────────────────────────────────
  'contrast-ratio': pair('Readable text and field edges versus faint grey.', (bad) => {
    const tone = bad ? 'muted' : undefined
    return card([
      title('Payment method'),
      mark(bad, 'Text and borders under 3:1', stack([
        txt('Cards are charged on the 1st of each month.', 'sm', tone),
        bad ? stack([meta('Card number'), meta('4242 4242 4242 4242')], { gap: 0 }) : field('Card number', '4242 4242 4242 4242'),
        bad ? stack([meta('Name on card'), meta('Dana Whitfield')], { gap: 0 }) : field('Name on card', 'Dana Whitfield'),
      ], { tone: bad ? 'muted' : 'default' })),
      actions(primary('Save card')),
    ], { w: '340px' })
  }),

  'color-not-only': pair('Status in words and symbols versus coloured dots only.', (bad) => {
    const s = (label: string, tone?: 'accent' | 'muted') => badge(bad ? '●' : label, tone)
    return card([
      title('Build checks'),
      mark(bad, 'Only colour tells pass from fail', stack([
        item('Unit tests', '412 passed · 1m 20s', s('✓ Passing'), 'icon'),
        item('Type check', '3 errors in billing/', s('! Failing', 'accent'), 'icon'),
        item('E2E · Safari', 'Queued behind 2 jobs', s('◷ Pending', 'muted'), 'icon'),
      ])),
    ], { w: '380px' })
  }),
}

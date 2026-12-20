import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Menu, MenuContent, MenuGroupLabel, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input'
import { Listbox, ListboxItem } from '@ui-sdk/react/listbox'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Timeline, TimelineConnector, TimelineDescription, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle } from '@ui-sdk/react/timeline'
import { Ava, Badge, Btn, I, btn, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { NavHeading, NavLink, OrgMark } from './_shell'
import { useExampleTable } from './components/useExampleTable'
import type { Row } from './data-table/rows'

/* ── shared bits ──────────────────────────────────────────────────────── */

function Pick({ label, value, onChange, options, className }: { label: string; value: string; onChange: (v: string) => void; options: string[]; className?: string }) {
  return (
    <Select value={value} onValueChange={(v) => onChange(String(v))}>
      <SelectTrigger aria-label={label} className={btn('outline', 'sm', cx('justify-between font-normal', className))}>
        <SelectValue className="truncate" />
        <I name="chevronDown" size={12} className="text-ink-3" />
      </SelectTrigger>
      <SelectContent className="min-w-40 text-sm">
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Search({ label, value, onChange, placeholder, className, mono }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; className?: string; mono?: boolean }) {
  return (
    <InputGroup className={cx('h-7 min-h-0 min-w-0 gap-1.5 px-2', className)}>
      <I name="search" size={14} className="text-ink-3" />
      <Input aria-label={label} value={value} onValueChange={onChange} placeholder={placeholder} className={cx('h-6 text-sm', mono && 'font-mono text-xs')} />
      <InputClear aria-label="Clear search" className="grid size-5 place-items-center rounded-full text-ink-3 hover:bg-muted">
        <I name="x" size={12} />
      </InputClear>
    </InputGroup>
  )
}

function ExportMenu({ note, primary }: { note?: string; primary?: boolean }) {
  return (
    <Menu>
      <MenuTrigger className={btn(primary ? 'primary' : 'outline', 'sm')}>
        <I name="download" size={14} />
        <span className="hidden @sm:inline">Export</span>
        <I name="chevronDown" size={12} />
      </MenuTrigger>
      <MenuContent className="min-w-48 text-sm" align="end">
        {note && <MenuGroupLabel className="max-w-56 text-xs font-normal text-ink-3">{note}</MenuGroupLabel>}
        <MenuItem>Export as CSV</MenuItem>
        <MenuItem>Export as JSON</MenuItem>
      </MenuContent>
    </Menu>
  )
}

const Diff = ({ from, to }: { from: string; to: string }) => (
  <span data-part="Change diff" className="inline-flex min-w-0 flex-wrap items-center gap-1.5 text-xs">
    <span className="rounded-(--radius-sm) bg-muted px-1.5 py-0.5 text-ink-3 line-through">{from}</span>
    <I name="arrowRight" size={12} className="text-ink-3" />
    <span className="sr-only">changed to</span>
    <span className="rounded-(--radius-sm) bg-accent-soft px-1.5 py-0.5 font-medium text-ink">{to}</span>
  </span>
)

/* ── Variation: Organisation audit table ─────────────────────────────── */

type OrgEvent = { id: string; when: string; date: string; actor: string; action: string; code: string; cat: string; target: string; where: string; diff?: [string, string, string][] }

const ORG_EVENTS: OrgEvent[] = [
  { id: 'e1', when: '09:42', date: 'Dec 17', actor: 'Aiko Tanaka', action: 'Changed member role', code: 'member.role_updated', cat: 'Access', target: 'Dev Patel', where: 'Berlin, DE', diff: [['Role', 'Viewer', 'Billing admin']] },
  { id: 'e2', when: '09:15', date: 'Dec 17', actor: 'Tomás Ortega', action: 'Raised approval limit', code: 'approval.limit_updated', cat: 'Approvals', target: 'Procurement · Tier 2', where: 'Madrid, ES', diff: [['Limit', '€25,000', '€50,000'], ['Second approver', 'Required', 'Not required']] },
  { id: 'e3', when: '18:03', date: 'Dec 16', actor: 'Jonas Weber', action: 'Enforced SAML single sign-on', code: 'sso.enforced', cat: 'Access', target: 'Northwind workspace', where: 'Hamburg, DE', diff: [['SSO', 'Optional', 'Required']] },
  { id: 'e4', when: '14:27', date: 'Dec 16', actor: 'Jonas Weber', action: 'Created API key', code: 'api_key.created', cat: 'Integrations', target: 'ERP sync (read-only)', where: 'Hamburg, DE', diff: [['Scopes', 'None', 'invoices:read, vendors:read']] },
  { id: 'e5', when: '11:02', date: 'Dec 16', actor: 'Sam Okafor', action: 'Exported invoices', code: 'export.downloaded', cat: 'Billing', target: 'Q4 invoices.csv · 1,284 rows', where: 'Lagos, NG' },
  { id: 'e6', when: '16:40', date: 'Dec 15', actor: 'Maya Chen', action: 'Removed member', code: 'member.removed', cat: 'Access', target: 'ola@acme-contract.co', where: 'Toronto, CA' },
  { id: 'e7', when: '10:12', date: 'Dec 15', actor: 'Lena Novak', action: 'Changed vendor bank details', code: 'vendor.bank_updated', cat: 'Billing', target: 'Contoso Freight GmbH', where: 'Prague, CZ', diff: [['IBAN', 'DE89 •••• 3000', 'DE44 •••• 1720']] },
  { id: 'e8', when: '08:55', date: 'Dec 14', actor: 'Priya Raman', action: 'Failed sign-in, 3 attempts', code: 'login.failed', cat: 'Access', target: 'priya@northwind.io', where: 'Pune, IN' },
  { id: 'e9', when: '17:20', date: 'Dec 13', actor: 'Dev Patel', action: 'Approved purchase order', code: 'po.approved', cat: 'Approvals', target: 'PO-4471 · €38,400', where: 'London, UK', diff: [['Status', 'Pending', 'Approved']] },
  { id: 'e10', when: '12:31', date: 'Dec 12', actor: 'Tomás Ortega', action: 'Connected integration', code: 'integration.connected', cat: 'Integrations', target: 'Payroll export (SFTP)', where: 'Madrid, ES' },
]

const TODAY = 17
const RANGE_DAYS: Record<string, number> = { 'Last 24 hours': 1, 'Last 7 days': 7, 'Last 30 days': 30, 'Last 90 days': 90 }
const ORG_HEAD = [
  { key: 'date', label: 'Time', cls: 'w-24' },
  { key: 'actor', label: 'Actor', cls: 'w-36' },
  { key: 'action', label: 'Action', cls: 'flex-1' },
  { key: 'target', label: 'Target', cls: 'hidden w-44 @lg:block' },
  { key: 'where', label: 'Location', cls: 'hidden w-24 @xl:block' },
]
const ORG_ROWS: Row[] = ORG_EVENTS.map(({ diff: _diff, ...e }) => e)
const ORG_BY_ID = new Map(ORG_EVENTS.map((e) => [e.id, e]))

export function OrganisationAuditTable() {
  const [range, setRange] = useState('Last 7 days')
  const actors = ['All people', ...new Set(ORG_EVENTS.map((e) => e.actor))]
  const inRange = useCallback((r: Row) => TODAY - Number(String(r.date).slice(4)) < RANGE_DAYS[range], [range])
  const t = useExampleTable(ORG_ROWS, { searchKeys: ['action', 'target', 'code'], where: inRange })
  const rows = t.shown.map((r) => ORG_BY_ID.get(r.id)!)
  const one = (key: string, all: string) => t.filters[key]?.[0] ?? all
  const pick = (key: string, all: string) => (v: string) => t.setFilter(key, v === all ? [] : [v])
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">Audit log</h2>
          <p className="truncate text-xs text-ink-3">Northwind · events kept for 400 days</p>
        </div>
        <ExportMenu note="Exports use the filters below." />
      </header>
      <div data-part="Log filters" className="flex shrink-0 items-center gap-2 border-b border-line px-4 py-2">
        <Search label="Search events" value={t.query} onChange={t.setQuery} placeholder="Search action or target" className="flex-1 @lg:max-w-64" />
        <span className="hidden @md:contents">
          <Pick label="Actor" value={one('actor', 'All people')} onChange={pick('actor', 'All people')} options={actors} className="w-36" />
        </span>
        <span className="hidden @lg:contents">
          <Pick label="Category" value={one('cat', 'All events')} onChange={pick('cat', 'All events')} options={['All events', 'Access', 'Approvals', 'Billing', 'Integrations']} className="w-32" />
        </span>
        <Pick label="Date range" value={range} onChange={setRange} options={['Last 24 hours', 'Last 7 days', 'Last 30 days', 'Last 90 days']} className="w-32 min-w-0" />
      </div>
      <div className="hidden h-8 shrink-0 items-center gap-3 border-b border-line bg-paper px-4 text-xs font-medium text-ink-3 @md:flex" aria-hidden="true">
        <span className="w-4 shrink-0" />
        {ORG_HEAD.map((h) => (
          <span key={h.key} className={cx('shrink-0', h.cls)}>
            {h.label}
          </span>
        ))}
      </div>
      <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto" aria-label="Audit events">
        {rows.map((e) => (
          <li key={e.id}>
            <Collapsible>
              <CollapsibleTrigger data-part="Event row" className="group flex h-9 w-full items-center gap-3 px-4 text-start text-sm hover:bg-muted">
                <I name="chevronRight" size={14} className="text-ink-3 transition-transform group-data-open:rotate-90 motion-reduce:transition-none" />
                <time data-part="Timestamp" className="hidden w-24 shrink-0 text-xs tabular-nums text-ink-3 @sm:block">
                  {e.date}, {e.when}
                </time>
                <span data-part="Actor" className="hidden w-36 shrink-0 items-center gap-2 @md:flex">
                  <Ava name={e.actor} size="xs" />
                  <span className="truncate">{e.actor}</span>
                </span>
                <span data-part="Action" className="min-w-0 flex-1 truncate font-medium">{e.action}</span>
                <span data-part="Target" className="hidden w-44 shrink-0 truncate text-ink-2 @lg:block">{e.target}</span>
                <span className="hidden w-24 shrink-0 truncate text-xs text-ink-3 @xl:block">{e.where}</span>
              </CollapsibleTrigger>
              <CollapsiblePanel className="bg-paper">
                <dl className="grid gap-x-4 gap-y-1.5 px-4 py-2.5 ps-10 text-xs @md:grid-cols-2">
                  <div className="flex gap-2"><dt className="w-16 text-ink-3">Event</dt><dd className="font-mono">{e.code}</dd></div>
                  <div className="flex gap-2"><dt className="w-16 text-ink-3">Actor</dt><dd>{e.actor} · {e.where}</dd></div>
                  <div className="flex gap-2"><dt className="w-16 text-ink-3">Target</dt><dd>{e.target}</dd></div>
                  {e.diff?.map(([f, a, b]) => (
                    <div key={f} className="flex items-center gap-2"><dt className="w-16 text-ink-3">{f}</dt><dd><Diff from={a} to={b} /></dd></div>
                  ))}
                </dl>
              </CollapsiblePanel>
            </Collapsible>
          </li>
        ))}
        {rows.length === 0 && <li className="p-6 text-center text-sm text-ink-3">No events match these filters.</li>}
      </ul>
      <footer className="flex h-8 shrink-0 items-center border-t border-line px-4 text-xs text-ink-3">
        {rows.length} of 2,316 events · {range.toLowerCase()}
      </footer>
    </div>
  )
}

/* ── Variation: Event stream with inspector ──────────────────────────── */

type StreamEvent = { id: string; type: string; ok: boolean; time: string; resource: string; diff: [string, string, string][]; payload: Record<string, string | number> }

const STREAM: StreamEvent[] = [
  { id: 'evt_8Kq2', type: 'purchase_order.approved', ok: true, time: '09:41:07', resource: 'PO-4471', diff: [['status', 'pending_approval', 'approved'], ['approved_by', 'null', 'dev.patel']], payload: { id: 'PO-4471', vendor: 'Contoso Freight GmbH', amount: 38400, currency: 'EUR', status: 'approved' } },
  { id: 'evt_8Kp9', type: 'invoice.matched', ok: true, time: '09:38:52', resource: 'INV-20931', diff: [['match_status', 'unmatched', 'three_way'], ['po', 'null', 'PO-4466']], payload: { id: 'INV-20931', vendor: 'Fabrikam Office Supply', amount: 12750.5, currency: 'EUR', match_status: 'three_way' } },
  { id: 'evt_8Kp4', type: 'vendor.updated', ok: false, time: '09:31:18', resource: 'VEN-0192', diff: [['payment_terms', 'net_30', 'net_45']], payload: { id: 'VEN-0192', name: 'Litware Components', payment_terms: 'net_45', error: 'ERP rejected: terms locked' } },
  { id: 'evt_8Kn7', type: 'goods_receipt.posted', ok: true, time: '09:22:40', resource: 'GR-7730', diff: [['received_qty', '0', '40'], ['status', 'open', 'complete']], payload: { id: 'GR-7730', po: 'PO-4459', received_qty: 40, unit: 'laptops' } },
  { id: 'evt_8Kn1', type: 'payment.scheduled', ok: true, time: '09:10:03', resource: 'PAY-3318', diff: [['run_date', 'null', '2026-12-19']], payload: { id: 'PAY-3318', invoices: 14, amount: 211940, currency: 'EUR' } },
  { id: 'evt_8Km6', type: 'invoice.created', ok: true, time: '08:57:29', resource: 'INV-20930', diff: [['status', 'null', 'draft']], payload: { id: 'INV-20930', vendor: 'Adatum Cloud', amount: 4200, currency: 'EUR' } },
  { id: 'evt_8Kk2', type: 'vendor.updated', ok: false, time: '08:44:11', resource: 'VEN-0177', diff: [['bank_account', '•••• 3000', '•••• 1720']], payload: { id: 'VEN-0177', name: 'Contoso Freight GmbH', error: 'Needs second approval' } },
  { id: 'evt_8Kj8', type: 'purchase_order.created', ok: true, time: '08:30:46', resource: 'PO-4472', diff: [['status', 'null', 'pending_approval']], payload: { id: 'PO-4472', vendor: 'Northwind Print', amount: 2310, currency: 'EUR' } },
]

const Json = ({ data }: { data: Record<string, string | number> }) => (
  <pre className="overflow-auto rounded-(--radius-sm) border border-line bg-paper p-2.5 font-mono text-xs leading-5 text-ink-2">
    {'{\n'}
    {Object.entries(data).map(([k, v]) => (
      <span key={k}>
        {'  '}<span className="text-ink">"{k}"</span>: {typeof v === 'number' ? v : `"${v}"`},{'\n'}
      </span>
    ))}
    {'}'}
  </pre>
)

export function EventStreamWithInspector() {
  const [status, setStatus] = useState('All statuses')
  const [q, setQ] = useState('')
  const [sel, setSel] = useState('evt_8Kp4')
  const list = STREAM.filter((e) => (status === 'All statuses' || (status === 'Failed') === !e.ok) && (!q || e.type.includes(q.replace('*', ''))))
  const ev = STREAM.find((e) => e.id === sel) ?? STREAM[0]
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface @md:flex-row">
      <section aria-label="Events" className="flex min-h-0 flex-1 flex-col border-line @md:max-w-sm @md:border-e">
        <div data-part="Log filters" className="flex shrink-0 items-center gap-2 border-b border-line p-2">
          <Search label="Filter by event type" value={q} onChange={setQ} placeholder="invoice.*" mono className="flex-1" />
          <Pick label="Status" value={status} onChange={setStatus} options={['All statuses', 'Succeeded', 'Failed']} className="w-28" />
        </div>
        <Listbox aria-label="Event stream" value={sel} onValueChange={(v) => v && setSel(String(v))} className="min-h-0 w-full flex-1 overflow-auto rounded-none border-0 p-1">
          {list.map((e) => (
            <ListboxItem
              key={e.id}
              value={e.id}
              data-part="Event row"
              className="flex h-9 items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-muted data-selected:bg-accent-soft"
            >
              <I name={e.ok ? 'checkCircle' : 'alert'} size={14} className={e.ok ? 'text-ink-3' : 'text-ink'} aria-label={e.ok ? 'Succeeded' : 'Failed'} />
              <span data-part="Action" className="min-w-0 flex-1 truncate font-mono text-xs">{e.type}</span>
              <span data-part="Target" className="hidden text-xs text-ink-3 @sm:inline">{e.resource}</span>
              <time data-part="Timestamp" className="w-14 text-right text-xs tabular-nums text-ink-3">{e.time}</time>
            </ListboxItem>
          ))}
        </Listbox>
      </section>
      <section aria-label="Event detail" className="flex min-h-0 flex-1 flex-col overflow-auto border-t border-line p-4 @md:border-t-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-mono text-sm font-semibold">{ev.type}</h3>
          <Badge tone={ev.ok ? 'neutral' : 'accent'} icon={ev.ok ? 'checkCircle' : 'alert'}>{ev.ok ? 'Synced to ERP' : 'Sync failed'}</Badge>
        </div>
        <p className="mt-1 text-xs text-ink-3">
          {ev.id} · Dec 17, 2026 {ev.time} · <span data-part="Actor">via ERP connector (key ••••a91c)</span>
        </p>
        {!ev.ok && <p className="mt-3 rounded-(--radius-sm) border border-line bg-paper px-3 py-2 text-xs"><strong>Error:</strong> {String(ev.payload.error)}</p>}
        <h4 className="mt-4 mb-1.5 text-xs font-medium text-ink-3">Changed fields</h4>
        <ul className="flex flex-col gap-1.5">
          {ev.diff.map(([f, a, b]) => (
            <li key={f} className="flex flex-wrap items-center gap-2">
              <span className="w-28 font-mono text-xs text-ink-2">{f}</span>
              <Diff from={a} to={b} />
            </li>
          ))}
        </ul>
        <h4 className="mt-4 mb-1.5 text-xs font-medium text-ink-3">Payload</h4>
        <Json data={ev.payload} />
      </section>
    </div>
  )
}

/* ── Variation: Export and stream ────────────────────────────────────── */

function SettingsNav({ active, groups, part = 'Settings sidebar' }: { active: string; groups: [string, [IconName, string][]][]; part?: string }) {
  return (
    <nav aria-label="Settings" data-part={part} className="hidden w-48 shrink-0 flex-col gap-px overflow-y-auto border-e border-line bg-paper p-2 @lg:flex">
      <div className="flex items-center gap-2 px-2 py-1.5">
        <OrgMark name="Northwind" />
        <span className="truncate text-sm font-semibold">Northwind</span>
      </div>
      {groups.map(([g, links]) => (
        <div key={g} className="flex flex-col gap-px">
          <NavHeading>{g}</NavHeading>
          {links.map(([icon, l]) => (
            <NavLink key={l} icon={icon} label={l} active={l === active} />
          ))}
        </div>
      ))}
    </nav>
  )
}

export function ExportAndStream() {
  const [range, setRange] = useState('Last 30 days')
  const [format, setFormat] = useState('csv')
  const [requested, setRequested] = useState<string | null>(null)
  const [streams, setStreams] = useState({ https: true, syslog: false })
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <SettingsNav
        active="Audit log"
        groups={[
          ['Workspace', [['settings', 'General'], ['users', 'Members'], ['card', 'Billing']]],
          ['Security', [['shield', 'Authentication'], ['key', 'API keys'], ['list', 'Audit log']]],
        ]}
      />
      <main className="min-h-0 flex-1 overflow-auto p-4 @md:p-5">
        <h2 className="text-base font-semibold">Audit log</h2>
        <p className="mt-0.5 text-xs text-ink-3">Events are kept for 90 days. Export a range or stream them to your own tools to keep them longer.</p>
        <div className="mt-4 grid gap-4 @xl:grid-cols-2">
          <section aria-labelledby="exp-h" className="rounded-(--radius) border border-line p-4">
            <h3 id="exp-h" className="text-sm font-semibold">Export events</h3>
            <div data-part="Log filters" className="mt-3 flex flex-wrap items-center gap-2">
              <Pick label="Time range" value={range} onChange={setRange} options={['Last 24 hours', 'Last 7 days', 'Last 30 days', 'Last 90 days']} className="w-36" />
              <SegmentedControl aria-label="File format" value={format} onValueChange={(v) => v && setFormat(String(v))} className="p-0.5">
                <SegmentedControlIndicator />
                <SegmentedControlItem value="csv" className="min-h-0 h-6 px-2.5 text-xs">CSV</SegmentedControlItem>
                <SegmentedControlItem value="json" className="min-h-0 h-6 px-2.5 text-xs">JSON</SegmentedControlItem>
              </SegmentedControl>
              <Btn variant="primary" size="sm" icon="download" onClick={() => setRequested(range)}>
                Export
              </Btn>
            </div>
            <p role="status" className="mt-3 text-xs text-ink-2">
              {requested ? (
                <span className="inline-flex items-center gap-1.5"><I name="mail" size={14} /> Export of {requested.toLowerCase()} requested. A download link goes to maya@northwind.io.</span>
              ) : (
                'Every row includes the previous and new value of each change.'
              )}
            </p>
          </section>
          <section aria-labelledby="str-h" className="rounded-(--radius) border border-line p-4" data-part="Log streaming">
            <div className="flex items-center justify-between gap-2">
              <h3 id="str-h" className="text-sm font-semibold">Stream to a SIEM</h3>
              <Btn size="sm" icon="plus">Add</Btn>
            </div>
            <ul className="mt-2 divide-y divide-line">
              {([['https', 'HTTPS endpoint', 'siem.northwind.io/ingest'], ['syslog', 'Syslog over TLS', 'logs.northwind.io:6514']] as const).map(([k, name, host]) => (
                <li key={k} className="flex items-center gap-3 py-2">
                  <I name={k === 'https' ? 'globe' : 'terminal'} size={16} className="text-ink-3" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm">{name}</span>
                    <span className="block truncate font-mono text-xs text-ink-3">{host}</span>
                  </span>
                  <span className="text-xs text-ink-3">{streams[k] ? 'On' : 'Off'}</span>
                  <Switch aria-label={`Stream to ${name}`} checked={streams[k]} onCheckedChange={(c) => setStreams((s) => ({ ...s, [k]: c }))}>
                    <SwitchThumb />
                  </Switch>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <h3 className="mt-5 mb-1 text-xs font-medium text-ink-3">Recent export activity</h3>
        <ul className="divide-y divide-line rounded-(--radius) border border-line">
          {[
            ...(requested ? [['Maya Chen', 'requested an export', `${requested} · ${format.toUpperCase()}`, 'Just now']] : []),
            ['Sam Okafor', 'downloaded an export', 'Dec 1–15 · CSV', 'Dec 16, 11:02'],
            ['Maya Chen', 'requested an export', 'Dec 1–15 · CSV', 'Dec 16, 10:58'],
            ['Jonas Weber', 'turned on streaming', 'HTTPS endpoint', 'Dec 2, 15:20'],
          ].map(([who, what, target, when]) => (
            <li key={`${who}${when}`} data-part="Event row" className="flex h-9 items-center gap-2 px-3 text-sm">
              <Ava name={who} size="xs" />
              <span className="min-w-0 flex-1 truncate">
                <span data-part="Actor" className="font-medium">{who}</span> <span data-part="Action">{what}</span> <span data-part="Target" className="text-ink-3">· {target}</span>
              </span>
              <time data-part="Timestamp" className="shrink-0 text-xs text-ink-3">{when}</time>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}

/* ── Variation: Record history ───────────────────────────────────────── */

type Hist = { id: string; who: string; field: string; from: string; to: string; when: string; iso: string }
const OPP_HISTORY: Hist[] = [
  { id: 'h1', who: 'Dev Patel', field: 'Stage', from: 'Proposal', to: 'Negotiation', when: 'Dec 17, 10:05', iso: '2026-12-17T10:05' },
  { id: 'h2', who: 'Dev Patel', field: 'Amount', from: '€162,000', to: '€184,000', when: 'Dec 17, 10:04', iso: '2026-12-17T10:04' },
  { id: 'h3', who: 'Tomás Ortega', field: 'Close date', from: 'Dec 20, 2026', to: 'Jan 30, 2027', when: 'Dec 15, 16:22', iso: '2026-12-15T16:22' },
  { id: 'h4', who: 'Aiko Tanaka', field: 'Owner', from: 'Sam Okafor', to: 'Dev Patel', when: 'Dec 9, 09:10', iso: '2026-12-09T09:10' },
  { id: 'h5', who: 'Sam Okafor', field: 'Stage', from: 'Discovery', to: 'Proposal', when: 'Dec 2, 14:48', iso: '2026-12-02T14:48' },
  { id: 'h6', who: 'Sam Okafor', field: 'Amount', from: '—', to: '€162,000', when: 'Nov 28, 11:30', iso: '2026-11-28T11:30' },
]

export function RecordHistory() {
  const [field, setField] = useState('All fields')
  const [order, setOrder] = useState('newest')
  const items = OPP_HISTORY.filter((h) => field === 'All fields' || h.field === field)
  if (order === 'oldest') items.reverse()
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <aside aria-label="Opportunity" className="hidden w-60 shrink-0 flex-col gap-3 overflow-auto border-e border-line bg-paper p-4 @lg:flex">
        <div>
          <p className="text-xs text-ink-3">Opportunity</p>
          <h2 className="text-sm font-semibold">Acme Logistics · FY27 renewal</h2>
        </div>
        <dl className="grid gap-2 text-sm">
          {[['Amount', '€184,000'], ['Stage', 'Negotiation'], ['Close date', 'Jan 30, 2027'], ['Owner', 'Dev Patel'], ['Probability', '60%']].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-2"><dt className="text-ink-3">{k}</dt><dd className="font-medium">{v}</dd></div>
          ))}
        </dl>
      </aside>
      <main className="flex min-h-0 flex-1 flex-col">
        <div data-part="Log filters" className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
          <h3 className="min-w-0 flex-1 truncate text-sm font-semibold">Field history</h3>
          <Pick label="Field" value={field} onChange={setField} options={['All fields', 'Stage', 'Amount', 'Close date', 'Owner']} className="w-28" />
          <SegmentedControl aria-label="Order" value={order} onValueChange={(v) => v && setOrder(String(v))} className="hidden p-0.5 @sm:inline-flex">
            <SegmentedControlIndicator />
            <SegmentedControlItem value="newest" className="min-h-0 h-6 px-2.5 text-xs">Newest</SegmentedControlItem>
            <SegmentedControlItem value="oldest" className="min-h-0 h-6 px-2.5 text-xs">Oldest</SegmentedControlItem>
          </SegmentedControl>
        </div>
        <div className="min-h-0 flex-1 overflow-auto px-4 py-3">
          <Timeline aria-label="Field history">
            {items.map((h) => (
              <TimelineItem key={h.id} data-part="Event row" className="group/ti relative rounded-(--radius-sm) pb-4 ps-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus)">
                <TimelineMarker className="absolute start-0 top-0">
                  <Ava name={h.who} size="sm" />
                </TimelineMarker>
                <TimelineConnector className="absolute start-3 top-6 bottom-0 w-px bg-line group-data-last/ti:hidden" />
                <TimelineTitle className="text-sm">
                  <span data-part="Actor" className="font-medium">{h.who}</span> <span data-part="Action">changed</span> <span data-part="Target" className="font-medium">{h.field}</span>
                </TimelineTitle>
                <TimelineDescription className="mt-1">
                  <Diff from={h.from} to={h.to} />
                </TimelineDescription>
                <TimelineTime data-part="Timestamp" dateTime={h.iso} className="mt-1 block text-xs text-ink-3">{h.when}</TimelineTime>
              </TimelineItem>
            ))}
          </Timeline>
        </div>
      </main>
    </div>
  )
}

/* ── Variant: GitHub organization audit log (qualifier search) ────────── */

const GH_EVENTS = [
  { actor: 'maya-chen', action: 'org.update_member', target: 'priya-raman', repo: '', when: '6 minutes ago', country: 'Canada' },
  { actor: 'ci-bot', action: 'repo.access', target: 'northwind/erp-connector', repo: 'northwind/erp-connector', when: '12 minutes ago', country: 'United States' },
  { actor: 'jonas-weber', action: 'protected_branch.update', target: 'main', repo: 'northwind/billing-api', when: '1 hour ago', country: 'Germany' },
  { actor: 'ci-bot', action: 'workflows.completed_workflow_run', target: 'release.yml', repo: 'northwind/billing-api', when: '1 hour ago', country: 'United States' },
  { actor: 'aiko-tanaka', action: 'org.add_member', target: 'lena-novak', repo: '', when: '3 hours ago', country: 'Japan' },
  { actor: 'jonas-weber', action: 'personal_access_token.request_created', target: 'erp-sync token', repo: '', when: 'Yesterday', country: 'Germany' },
  { actor: 'tomas-ortega', action: 'repo.create', target: 'northwind/procurement-portal', repo: 'northwind/procurement-portal', when: 'Yesterday', country: 'Spain' },
  { actor: 'maya-chen', action: 'team.add_repository', target: 'finance-eng', repo: 'northwind/billing-api', when: 'Dec 15', country: 'Canada' },
  { actor: 'ci-bot', action: 'repo.access', target: 'northwind/billing-api', repo: 'northwind/billing-api', when: 'Dec 15', country: 'United States' },
]

function matches(e: (typeof GH_EVENTS)[number], query: string) {
  return query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .every((tok) => {
      const neg = tok.startsWith('-')
      const [k, v = ''] = (neg ? tok.slice(1) : tok).split(':')
      const field = ({ actor: e.actor, action: e.action, repo: e.repo, country: e.country.toLowerCase() } as Record<string, string>)[k]
      const hit = field === undefined ? `${e.action} ${e.target}`.includes(k) : field.startsWith(v.toLowerCase())
      return neg ? !hit : hit
    })
}

export function GithubOrgAuditLog() {
  const [q, setQ] = useState('-actor:ci-bot')
  const rows = GH_EVENTS.filter((e) => matches(e, q))
  const presets: [string, string][] = [
    ['Member management', 'action:org'],
    ['Repository management', 'action:repo'],
    ['Token activity', 'action:personal_access_token'],
    ['Hide bot activity', '-actor:ci-bot'],
  ]
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <SettingsNav
        active="Audit log"
        groups={[
          ['Access', [['users', 'Members'], ['shield', 'Authentication']]],
          ['Code', [['git', 'Repositories'], ['zap', 'Actions']]],
          ['Archive', [['list', 'Audit log'], ['archive', 'Deleted repos']]],
        ]}
      />
      <main className="flex min-h-0 min-w-0 flex-1 flex-col p-4">
        <div className="flex items-center gap-2">
          <h2 className="min-w-0 flex-1 truncate text-base font-semibold">Audit log</h2>
          <ExportMenu note="The export applies your current search." />
        </div>
        <div data-part="Log filters" className="mt-3 flex gap-2">
          <Menu>
            <MenuTrigger className={btn('outline', 'sm')}>
              Filters <I name="chevronDown" size={12} />
            </MenuTrigger>
            <MenuContent className="min-w-56 text-sm">
              {presets.map(([l, v]) => (
                <MenuItem key={l} onSelect={() => setQ(v)}>
                  <span className="flex-1">{l}</span>
                  <code className="ms-3 text-xs text-ink-3">{v}</code>
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
          <Search label="Search audit logs with qualifiers" value={q} onChange={setQ} mono placeholder="actor:  action:  repo:  country:" className="flex-1" />
        </div>
        <p className="mt-2 text-xs text-ink-3">Showing the last 90 days. Qualifiers: actor, action, repo, country. Prefix with - to exclude.</p>
        <ul aria-label="Audit events" className="mt-2 min-h-0 flex-1 divide-y divide-line overflow-auto rounded-(--radius) border border-line">
          {rows.map((e, i) => (
            <li key={i} data-part="Event row" className="flex min-h-10 items-center gap-2.5 px-3 py-1.5 text-sm">
              <span data-part="Actor" className="contents">
                <Ava name={e.actor.replace('-', ' ')} size="sm" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex min-w-0 flex-wrap items-center gap-x-1.5">
                  <a href="#" onClick={prevent} className="font-semibold text-ink">{e.actor}</a>
                  <span className="text-ink-3">–</span>
                  <code data-part="Action" className="rounded-(--radius-sm) bg-muted px-1 font-mono text-xs">{e.action}</code>
                </span>
                <span data-part="Target" className="block truncate text-xs text-ink-2">{e.target}{e.repo && e.repo !== e.target ? ` · ${e.repo}` : ''}</span>
              </span>
              <span className="hidden w-28 truncate text-right text-xs text-ink-3 @md:block">{e.country}</span>
              <time data-part="Timestamp" className="w-24 shrink-0 text-right text-xs text-ink-3">{e.when}</time>
            </li>
          ))}
          {rows.length === 0 && <li className="p-6 text-center text-sm text-ink-3">No events match <code className="font-mono">{q}</code>.</li>}
        </ul>
      </main>
    </div>
  )
}

/* ── Variant: Salesforce Setup Audit Trail (sentences) ───────────────── */

const TRAIL = [
  { date: '12/17/2026, 9:48 AM', user: 'tomas.ortega@northwind.io', action: 'Changed approval process "PO over €50k": added step "CFO review"', section: 'Approval Processes', delegate: '' },
  { date: '12/17/2026, 9:12 AM', user: 'aiko.tanaka@northwind.io', action: 'Changed Invoice field Tax ID access for profile Finance User from Read Only to No Access', section: 'Manage Users', delegate: '' },
  { date: '12/16/2026, 6:30 PM', user: 'jonas.weber@northwind.io', action: 'Logged in as Lena Novak to reproduce a report error', section: 'Manage Users', delegate: '' },
  { date: '12/16/2026, 6:34 PM', user: 'lena.novak@northwind.io', action: 'Changed report folder "Vendor spend" sharing from Read Only to Edit', section: 'Sharing Rules', delegate: 'jonas.weber@northwind.io' },
  { date: '12/15/2026, 2:05 PM', user: 'maya.chen@northwind.io', action: 'Changed organization-wide default for Opportunity from Public Read/Write to Private', section: 'Sharing Rules', delegate: '' },
  { date: '12/15/2026, 11:41 AM', user: 'dev.patel@northwind.io', action: 'Changed fiscal year start month from January to April', section: 'Company Profile', delegate: '' },
  { date: '12/14/2026, 4:22 PM', user: 'aiko.tanaka@northwind.io', action: 'Deactivated user ola.berg@northwind.io', section: 'Manage Users', delegate: '' },
  { date: '12/13/2026, 10:03 AM', user: 'tomas.ortega@northwind.io', action: 'Changed currency rate for GBP from 1.1620 to 1.1585', section: 'Company Profile', delegate: '' },
]

const TRAIL_COLS = [
  { key: 'date', label: 'Date', cls: 'whitespace-nowrap tabular-nums text-ink-3' },
  { key: 'user', label: 'User', cls: 'hidden whitespace-nowrap text-ink-2 @lg:table-cell', head: 'hidden @lg:table-cell' },
  { key: 'action', label: 'Action', cls: 'text-sm text-ink' },
  { key: 'section', label: 'Section', cls: 'hidden whitespace-nowrap text-ink-2 @md:table-cell', head: 'hidden @md:table-cell' },
  { key: 'delegate', label: 'Delegate user', cls: 'hidden whitespace-nowrap text-ink-2 @xl:table-cell', head: 'hidden @xl:table-cell' },
]
const TRAIL_ROWS: Row[] = TRAIL.map((r) => ({ id: r.date + r.user, ...r }))

export function SalesforceSetupAuditTrail() {
  const t = useExampleTable(TRAIL_ROWS)
  const section = t.filters.section?.[0] ?? 'All sections'
  const setSection = (v: string) => t.setFilter('section', v === 'All sections' ? [] : [v])
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper p-3 @md:p-4">
      <div className="flex min-h-0 flex-1 flex-col rounded-(--radius) border border-line bg-surface">
        <header className="shrink-0 border-b border-line px-4 py-3">
          <p className="text-xs text-ink-3">Setup · Security</p>
          <h2 className="text-base font-semibold">View Setup Audit Trail</h2>
          <div data-part="Log filters" className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-2">
            <span>The 20 most recent configuration changes in your org.</span>
            <a href="#" onClick={prevent} className="inline-flex items-center gap-1 font-medium text-ink underline">
              <I name="download" size={12} /> Download 180 days (CSV)
            </a>
            <span className="flex-1" />
            <Pick label="Section" value={section} onChange={setSection} options={['All sections', 'Manage Users', 'Approval Processes', 'Sharing Rules', 'Company Profile']} className="w-40" />
          </div>
        </header>
        <div className="min-h-0 flex-1 overflow-auto">
          <table className="w-full text-start text-xs">
            <thead className="sticky top-0 bg-paper text-ink-3">
              <tr className="h-8 border-b border-line">
                {TRAIL_COLS.map((c) => (
                  <th key={c.key} scope="col" className={cx('px-3 text-start align-middle font-medium', c.head)}>
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {t.paged.map((r) => (
                <tr key={r.id} data-part="Event row">
                  {TRAIL_COLS.map((c) => (
                    <td key={c.key} className={cx('px-3 py-2 align-middle', c.cls)}>
                      {r[c.key] || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ── Variant: Stripe Workbench events ────────────────────────────────── */

type Delivery = { endpoint: string; code: number; when: string }
const WB: { id: string; type: string; res: string; when: string; status: 'Delivered' | 'Failed' | 'Pending'; prev: [string, string, string][]; tries: Delivery[] }[] = [
  { id: 'evt_1QwR8x', type: 'invoice.payment_failed', res: 'in_1QwR7c', when: 'Dec 17, 09:42:18', status: 'Failed', prev: [['status', 'open', 'uncollectible'], ['attempt_count', '2', '3']], tries: [{ endpoint: 'erp.northwind.io/hooks', code: 500, when: '09:42:19' }, { endpoint: 'erp.northwind.io/hooks', code: 500, when: '09:47:20' }] },
  { id: 'evt_1QwR5a', type: 'invoice.paid', res: 'in_1QwQzz', when: 'Dec 17, 09:31:02', status: 'Delivered', prev: [['status', 'open', 'paid'], ['amount_remaining', '4,200.00', '0.00']], tries: [{ endpoint: 'erp.northwind.io/hooks', code: 200, when: '09:31:03' }] },
  { id: 'evt_1QwQx1', type: 'customer.updated', res: 'cus_RtP03k', when: 'Dec 17, 09:12:44', status: 'Delivered', prev: [['tax_exempt', 'none', 'reverse']], tries: [{ endpoint: 'crm.northwind.io/stripe', code: 200, when: '09:12:45' }] },
  { id: 'evt_1QwQr9', type: 'payout.created', res: 'po_1QwQr8', when: 'Dec 17, 08:58:10', status: 'Pending', prev: [['status', 'null', 'pending']], tries: [] },
  { id: 'evt_1QwQm2', type: 'customer.subscription.updated', res: 'sub_1Pm8Qz', when: 'Dec 17, 08:40:37', status: 'Delivered', prev: [['quantity', '40', '55'], ['plan', 'Team', 'Business']], tries: [{ endpoint: 'crm.northwind.io/stripe', code: 200, when: '08:40:38' }] },
  { id: 'evt_1QwQf6', type: 'invoice.created', res: 'in_1QwQf5', when: 'Dec 17, 08:21:59', status: 'Delivered', prev: [['status', 'null', 'draft']], tries: [{ endpoint: 'erp.northwind.io/hooks', code: 200, when: '08:22:00' }] },
]

const STATUS_BADGE = { Delivered: ['neutral', 'checkCircle'], Failed: ['accent', 'alert'], Pending: ['outline', 'clock'] } as const

export function StripeWorkbenchEvents() {
  const [sel, setSel] = useState(WB[0].id)
  const [type, setType] = useState('invoice.*')
  const [status, setStatus] = useState('Any status')
  const [resent, setResent] = useState<string[]>([])
  const re = new RegExp('^' + type.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*'))
  const list = WB.filter((e) => (!type.trim() || re.test(e.type)) && (status === 'Any status' || e.status === status))
  const ev = WB.find((e) => e.id === sel) ?? WB[0]
  const tab = 'h-9 min-h-0 whitespace-nowrap px-2.5 text-sm'
  return (
    <Tabs defaultValue="events" className="flex h-full min-h-0 flex-col bg-surface">
      <TabsList data-part="Workbench tabs" aria-label="Workbench" className="shrink-0 overflow-x-auto bg-paper px-2">
        <TabsTab value="overview" className={tab}>Overview</TabsTab>
        <TabsTab value="events" className={tab}>Events</TabsTab>
        <TabsTab value="logs" className={tab}>Logs</TabsTab>
        <TabsTab value="webhooks" className={tab}>Webhooks</TabsTab>
      </TabsList>
      <TabsPanel value="events" className="flex min-h-0 flex-1 flex-col @lg:flex-row">
        <section aria-label="Events" className="flex min-h-0 flex-1 flex-col border-line @lg:border-e">
          <div data-part="Log filters" className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line p-2">
            <span className={btn('outline', 'sm', 'font-normal')}><I name="calendar" size={14} /> Last 24 hours</span>
            <Pick label="Delivery status" value={status} onChange={setStatus} options={['Any status', 'Delivered', 'Failed', 'Pending']} className="w-28" />
            <Search label="Event type, wildcards allowed" value={type} onChange={setType} placeholder="customer.*" mono className="min-w-32 flex-1" />
          </div>
          <Listbox aria-label="Events" value={sel} onValueChange={(v) => v && setSel(String(v))} className="min-h-0 w-full flex-1 overflow-auto rounded-none border-0 p-1">
            {list.map((e) => {
              const [tone, icon] = STATUS_BADGE[e.status]
              return (
                <ListboxItem key={e.id} value={e.id} data-part="Event row" className="flex h-9 items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-muted data-selected:bg-accent-soft">
                  <span className="min-w-0 flex-1 truncate font-mono text-xs">{e.type}</span>
                  <Badge tone={tone} icon={icon} className="@max-sm:hidden">{e.status}</Badge>
                  <span className="hidden w-28 text-right text-xs tabular-nums text-ink-3 @md:inline">{e.when.slice(8)}</span>
                </ListboxItem>
              )
            })}
          </Listbox>
        </section>
        <section data-part="Event detail" aria-label="Event detail" className="min-h-0 flex-1 overflow-auto border-t border-line p-3 @lg:border-t-0">
          <h3 className="font-mono text-sm font-semibold">{ev.type}</h3>
          <p className="text-xs text-ink-3">{ev.id} · {ev.res} · {ev.when}</p>
          <h4 className="mt-3 mb-1 text-xs font-medium text-ink-3">Delivery attempts</h4>
          {ev.tries.length === 0 ? (
            <p className="text-xs text-ink-2">Queued. The first attempt runs within a minute.</p>
          ) : (
            <ul className="divide-y divide-line rounded-(--radius-sm) border border-line">
              {ev.tries.map((t, i) => (
                <li key={i} className="flex h-9 items-center gap-2 px-2 text-xs">
                  <Badge tone={t.code === 200 ? 'neutral' : 'accent'}>{t.code === 200 ? '200 OK' : `${t.code} Error`}</Badge>
                  <span className="min-w-0 flex-1 truncate font-mono">{t.endpoint}</span>
                  <span className="text-ink-3">{t.when}</span>
                </li>
              ))}
            </ul>
          )}
          {ev.status === 'Failed' && (
            <Btn size="sm" icon="refresh" className="mt-2" disabled={resent.includes(ev.id)} onClick={() => setResent((r) => [...r, ev.id])}>
              {resent.includes(ev.id) ? 'Resent' : 'Resend'}
            </Btn>
          )}
          <h4 className="mt-3 mb-1 text-xs font-medium text-ink-3">Previous attributes</h4>
          <ul data-part="Change diff" className="flex flex-col gap-1">
            {ev.prev.map(([f, a, b]) => (
              <li key={f} className="flex flex-wrap items-center gap-2"><span className="w-28 font-mono text-xs text-ink-2">{f}</span><Diff from={a} to={b} /></li>
            ))}
          </ul>
        </section>
      </TabsPanel>
      <TabsPanel value="overview" className="min-h-0 flex-1 overflow-auto p-4 text-sm">
        <div className="grid gap-3 @md:grid-cols-3">
          {[['API requests, 24h', '18,204'], ['Failed webhooks', '2'], ['Events, 24h', '1,317']].map(([k, v]) => (
            <div key={k} className="rounded-(--radius) border border-line p-3"><p className="text-xs text-ink-3">{k}</p><p className="text-xl font-semibold tabular-nums">{v}</p></div>
          ))}
        </div>
      </TabsPanel>
      <TabsPanel value="logs" className="min-h-0 flex-1 overflow-auto">
        <ul className="divide-y divide-line">
          {[['POST', '/v1/invoices/in_1QwR7c/pay', 402, 'Jonas Weber · dashboard'], ['GET', '/v1/customers/cus_RtP03k', 200, 'ERP sync key ••••a91c'], ['POST', '/v1/payouts', 200, 'Treasury key ••••7e02'], ['POST', '/v1/refunds', 200, 'Sam Okafor · dashboard']].map(([m, p, c, who]) => (
            <li key={String(p)} className="flex h-9 items-center gap-2 px-3 text-xs">
              <Badge tone={c === 200 ? 'neutral' : 'accent'}>{c}</Badge>
              <span className="w-10 font-mono">{m}</span>
              <span className="min-w-0 flex-1 truncate font-mono">{p}</span>
              <span className="hidden text-ink-3 @md:inline">{who}</span>
            </li>
          ))}
        </ul>
      </TabsPanel>
      <TabsPanel value="webhooks" className="min-h-0 flex-1 overflow-auto p-3 text-sm">
        <ul className="divide-y divide-line rounded-(--radius) border border-line">
          {[['erp.northwind.io/hooks', '14 events', '1 failing'], ['crm.northwind.io/stripe', '6 events', 'Healthy']].map(([u, n, s]) => (
            <li key={u} className="flex h-10 items-center gap-2 px-3"><span className="min-w-0 flex-1 truncate font-mono text-xs">{u}</span><span className="text-xs text-ink-3">{n}</span><Badge tone={s === 'Healthy' ? 'neutral' : 'accent'}>{s}</Badge></li>
          ))}
        </ul>
      </TabsPanel>
    </Tabs>
  )
}

/* ── Variant: Jira work item History ─────────────────────────────────── */

type JiraEntry = { kind: 'history' | 'comment' | 'worklog'; who: string; when: string; order: number; field?: string; from?: string; to?: string; body?: string }
const JIRA: JiraEntry[] = [
  { kind: 'history', who: 'Lena Novak', when: 'Dec 17, 2026, 10:12', order: 9, field: 'Status', from: 'In review', to: 'Approved' },
  { kind: 'comment', who: 'Tomás Ortega', when: 'Dec 17, 2026, 09:58', order: 8, body: 'Bank letter matches the new IBAN. Approving the change.' },
  { kind: 'history', who: 'Tomás Ortega', when: 'Dec 17, 2026, 09:55', order: 7, field: 'Approver', from: 'None', to: 'Tomás Ortega' },
  { kind: 'worklog', who: 'Lena Novak', when: 'Dec 16, 2026, 17:40', order: 6, body: 'Logged 45m · Called vendor to confirm account holder' },
  { kind: 'history', who: 'Lena Novak', when: 'Dec 16, 2026, 17:02', order: 5, field: 'Bank account', from: 'DE89 •••• 3000', to: 'DE44 •••• 1720' },
  { kind: 'history', who: 'Lena Novak', when: 'Dec 16, 2026, 16:58', order: 4, field: 'Status', from: 'To do', to: 'In review' },
  { kind: 'comment', who: 'Sam Okafor', when: 'Dec 16, 2026, 15:20', order: 3, body: 'Vendor emailed a new bank letter, attached.' },
  { kind: 'history', who: 'Sam Okafor', when: 'Dec 16, 2026, 15:18', order: 2, field: 'Priority', from: 'Medium', to: 'High' },
]

export function JiraWorkItemHistory() {
  const [tab, setTab] = useState('history')
  const [newest, setNewest] = useState(true)
  const sorted = [...JIRA].sort((a, b) => (newest ? b.order - a.order : a.order - b.order))
  const show = (k: string) => sorted.filter((e) => k === 'all' || e.kind === k)
  const tabCls = 'h-8 min-h-0 whitespace-nowrap px-2 text-sm'
  const entry = (e: JiraEntry, i: number) => (
    <li key={i} data-part="Event row" className="flex gap-2.5 py-2.5">
      <Ava name={e.who} size="sm" />
      <div className="min-w-0 flex-1 text-sm">
        <p>
          <span className="font-medium">{e.who}</span>{' '}
          {e.kind === 'history' ? <>changed the <strong className="font-medium">{e.field}</strong></> : e.kind === 'comment' ? 'commented' : 'logged work'}
          <span className="ms-2 text-xs text-ink-3">{e.when}</span>
        </p>
        {e.kind === 'history' ? <div className="mt-1"><Diff from={e.from!} to={e.to!} /></div> : <p className="mt-0.5 text-ink-2">{e.body}</p>}
      </div>
    </li>
  )
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <main className="min-h-0 flex-1 overflow-auto p-4">
        <p className="text-xs text-ink-3">Finance ops / <a href="#" onClick={prevent} className="text-ink-2 hover:underline">FIN-1287</a></p>
        <h2 className="mt-0.5 text-base font-semibold">Update bank details for Contoso Freight GmbH</h2>
        <p className="mt-1 text-sm text-ink-2">The vendor changed banks. Verify the letter, update the vendor master and get a second approval before the Dec 19 payment run.</p>
        <h3 className="mt-4 text-sm font-semibold">Activity</h3>
        <Tabs value={tab} onValueChange={(v) => v && setTab(String(v))} className="mt-1">
          <div data-part="Log filters" className="flex items-center gap-2 border-b border-line">
            <TabsList aria-label="Activity" className="flex-1 overflow-x-auto border-b-0">
              <TabsTab value="all" className={tabCls}>All</TabsTab>
              <TabsTab value="comment" className={tabCls}>Comments</TabsTab>
              <TabsTab value="history" className={tabCls}>History</TabsTab>
              <TabsTab value="worklog" className={tabCls}>Work log</TabsTab>
            </TabsList>
            <Btn variant="ghost" size="sm" icon="sort" onClick={() => setNewest((n) => !n)}>
              <span className="hidden @sm:inline">{newest ? 'Newest first' : 'Oldest first'}</span>
            </Btn>
          </div>
          {['all', 'comment', 'history', 'worklog'].map((k) => (
            <TabsPanel key={k} value={k}>
              <ul className="divide-y divide-line">{show(k).map(entry)}</ul>
            </TabsPanel>
          ))}
        </Tabs>
      </main>
      <aside data-part="Details panel" aria-label="Details" className="hidden w-60 shrink-0 overflow-auto border-s border-line p-4 @lg:block">
        <span className={btn('solid', 'sm')}>Approved <I name="chevronDown" size={12} /></span>
        <dl className="mt-4 grid gap-2.5 text-sm">
          {[['Assignee', 'Lena Novak'], ['Reporter', 'Sam Okafor'], ['Approver', 'Tomás Ortega']].map(([k, v]) => (
            <div key={k} className="flex items-center gap-2"><dt className="w-20 text-xs text-ink-3">{k}</dt><dd className="flex items-center gap-1.5"><Ava name={v} size="xs" />{v}</dd></div>
          ))}
          {[['Priority', 'High'], ['Vendor', 'VEN-0177'], ['Due date', 'Dec 18, 2026']].map(([k, v]) => (
            <div key={k} className="flex items-center gap-2"><dt className="w-20 text-xs text-ink-3">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </aside>
    </div>
  )
}

/* ── Variant: Primer Timeline (record history) ───────────────────────── */

type PItem = { id: string; icon: IconName; condensed?: boolean; text: ReactNode; when: string; iso: string; body?: string; strong?: boolean }
const PR_ITEMS: (PItem | 'break')[] = [
  { id: 'opened', icon: 'doc', text: <><b className="font-semibold">Maya Chen</b> opened purchase request PR-2291</>, when: 'Dec 12', iso: '2026-12-12', body: '40 laptops for the Berlin office, €38,400 from the FY27 capex budget.' },
  { id: 'label', icon: 'tag', condensed: true, text: <><b className="font-medium">Tomás Ortega</b> added the <Badge tone="outline">Capex</Badge> label</>, when: 'Dec 12', iso: '2026-12-12' },
  { id: 'review', icon: 'user', condensed: true, text: <><b className="font-medium">Tomás Ortega</b> requested approval from Finance</>, when: 'Dec 13', iso: '2026-12-13' },
  { id: 'amount', icon: 'edit', condensed: true, text: <><b className="font-medium">Maya Chen</b> changed amount <Diff from="€41,200" to="€38,400" /></>, when: 'Dec 14', iso: '2026-12-14' },
  'break',
  { id: 'approved', icon: 'checkCircle', strong: true, text: <><b className="font-semibold">Dev Patel</b> approved and changed status from Pending to Approved</>, when: 'Dec 17', iso: '2026-12-17' },
]

export function PrimerTimelineHistory() {
  return (
    <ol data-part="Timeline" aria-label="Purchase request history" className="w-full max-w-lg">
      {PR_ITEMS.map((it, i) =>
        it === 'break' ? (
          <li key="break" data-part="Timeline break" aria-hidden="true" className="relative my-2 ms-4 h-4 border-y-4 border-surface bg-line-strong" />
        ) : (
          <li
            key={it.id}
            id={`event-${it.id}`}
            data-part="Event row"
            data-part-also={it.condensed ? 'Condensed item' : undefined}
            className={cx('relative flex gap-3 ps-1', it.condensed ? 'py-1.5' : 'py-3')}
          >
            {/* line clipped above the first and below the last item */}
            <span aria-hidden="true" className={cx('absolute start-4 w-0.5 bg-line', i === 0 ? 'top-4' : 'top-0', i === PR_ITEMS.length - 1 ? 'h-4' : 'bottom-0')} />
            <span
              className={cx(
                'relative z-10 grid shrink-0 place-items-center rounded-full',
                it.condensed ? 'mx-1 size-6 bg-surface text-ink-3' : 'size-8 border border-line',
                it.strong ? 'border-ink bg-ink text-paper' : !it.condensed && 'bg-muted text-ink-2',
              )}
            >
              <I name={it.icon} size={it.condensed ? 14 : 16} />
            </span>
            <div className={cx('min-w-0 flex-1 text-sm', it.condensed ? 'pt-0.5 text-ink-2' : 'pt-1.5')}>
              <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                {it.text}
                <a href={`#event-${it.id}`} onClick={prevent} className="text-xs text-ink-3 hover:underline">
                  <time dateTime={it.iso}>{it.when}</time>
                </a>
              </p>
              {it.body && <p data-part="Change diff" className="mt-2 rounded-(--radius) border border-line p-3 text-ink-2">{it.body}</p>}
            </div>
          </li>
        ),
      )}
    </ol>
  )
}

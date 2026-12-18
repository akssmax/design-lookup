import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { Menu, MenuContent, MenuItem, MenuItemIcon, MenuTrigger } from '@ui-sdk/react/menu'
import { Ava, Badge, Btn, I, INLINE, ISSUES, IconBtn, PriorityIcon, STATUS, btn, cx, prevent } from './_kit'
import type { IconName, Tone } from './_kit'
import { NavHeading, NavLink, OrgMark } from './_shell'
import { useExampleTable } from './components/useExampleTable'
import { SortHeader } from './components/SortHeader'
import type { Row } from './data-table/rows'

/* ── shared bits ──────────────────────────────────────────────────────── */

/** ui-sdk's button base draws a border; plain triggers and closes drop it, like IconBtn. */
const PLAIN = 'border border-transparent bg-transparent p-0'
const CLOSE = cx(PLAIN, 'inline-flex size-8 shrink-0 items-center justify-center rounded-(--radius-sm) text-ink-2 hover:bg-muted hover:text-ink')

function CloseX({ label = 'Close panel', size = 'md' }: { label?: string; size?: 'md' | 'lg' }) {
  return (
    <DialogClose aria-label={label} className={cx(CLOSE, size === 'lg' && 'size-11')}>
      <I name="x" size={size === 'lg' ? 20 : 16} />
    </DialogClose>
  )
}

/** Side panel that sits beside the page from @2xl, and covers it below. */
const SIDE =
  'absolute inset-y-0 end-0 start-auto z-30 m-0 h-full max-h-none w-full gap-0 overflow-hidden rounded-none border-y-0 border-e-0 p-0 shadow-(--shadow-pop) @2xl:static @2xl:w-80 @2xl:shrink-0 @2xl:shadow-none'

function Prop({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-3 items-center gap-2 py-1.5 text-sm">
      <dt className="text-xs text-ink-3">{label}</dt>
      <dd className="col-span-2 flex min-w-0 items-center gap-1.5">{children}</dd>
    </div>
  )
}

type Opt = { value: string; label: string }

function Pick({ label, items, defaultValue, description }: { label: string; items: Opt[]; defaultValue: string; description?: string }) {
  return (
    <Field className="flex flex-col gap-1.5">
      <FieldLabel className="text-xs font-medium text-ink-2">{label}</FieldLabel>
      <Select items={items} defaultValue={defaultValue}>
        <SelectTrigger className="flex h-8 w-full items-center justify-between gap-2 text-sm">
          <SelectValue />
          <I name="chevronDown" size={14} className="text-ink-3" />
        </SelectTrigger>
        <SelectContent>
          {items.map((o) => (
            <SelectItem key={o.value} value={o.value} className="text-sm">
              {o.label}
              <SelectItemIndicator>
                <I name="check" size={14} />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {description && <FieldDescription className="text-xs text-ink-3">{description}</FieldDescription>}
    </Field>
  )
}

function TextField({ label, description, ...rest }: { label: string; description?: string } & React.ComponentProps<typeof Input>) {
  return (
    <Field className="flex flex-col gap-1.5">
      <FieldLabel className="text-xs font-medium text-ink-2">{label}</FieldLabel>
      <Input className="h-8 w-full text-sm" {...rest} />
      {description && <FieldDescription className="text-xs text-ink-3">{description}</FieldDescription>}
    </Field>
  )
}

function PageBar({ title, children, count }: { title: string; children?: ReactNode; count?: string }) {
  return (
    <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
      <h2 className="min-w-0 truncate text-sm font-semibold">{title}</h2>
      {count && <span className="text-xs text-ink-3">{count}</span>}
      <span className="flex-1" />
      {children}
    </div>
  )
}

/* ── Detail side panel ────────────────────────────────────────────────── */

const ORDERS = [
  { id: '1048', customer: 'Hannah Fischer', email: 'hannah@fischer.studio', date: 'Dec 17', total: 248, status: 'Unfulfilled', items: [['Linen throw, oat', 1, 128], ['Stoneware mug set', 2, 60]] },
  { id: '1047', customer: 'Omar Haddad', email: 'omar.haddad@mail.com', date: 'Dec 17', total: 96, status: 'Fulfilled', items: [['Beeswax candle trio', 2, 48]] },
  { id: '1046', customer: 'Grace Liu', email: 'grace@liu.design', date: 'Dec 16', total: 412, status: 'Unfulfilled', items: [['Walnut side table', 1, 380], ['Felt coasters', 2, 16]] },
  { id: '1045', customer: 'Lucas Moreau', email: 'lucas@moreau.fr', date: 'Dec 16', total: 54, status: 'Refunded', items: [['Ceramic vase, small', 1, 54]] },
  { id: '1044', customer: 'Nadia Petrov', email: 'nadia.p@inbox.eu', date: 'Dec 15', total: 188, status: 'Fulfilled', items: [['Wool blanket', 1, 168], ['Gift wrap', 1, 20]] },
  { id: '1043', customer: 'Ben Adeyemi', email: 'ben@adeyemi.co', date: 'Dec 15', total: 72, status: 'Partially paid', items: [['Linen napkins, set of 4', 2, 36]] },
  { id: '1042', customer: 'Sofia Rossi', email: 'sofia@rossi.it', date: 'Dec 14', total: 316, status: 'Fulfilled', items: [['Oak serving board', 2, 92], ['Olive oil cruet', 3, 44]] },
  { id: '1041', customer: 'Kenji Mori', email: 'kenji@mori.jp', date: 'Dec 14', total: 140, status: 'Unfulfilled', items: [['Pour-over kettle', 1, 140]] },
  { id: '1040', customer: 'Ella Brooks', email: 'ella@brooks.me', date: 'Dec 13', total: 64, status: 'Fulfilled', items: [['Tea towel set', 2, 32]] },
] as const

const ORDER_STATUS: Record<string, { icon: IconName; tone: Tone }> = {
  Unfulfilled: { icon: 'circle', tone: 'accent' },
  Fulfilled: { icon: 'checkCircle', tone: 'neutral' },
  Refunded: { icon: 'refresh', tone: 'outline' },
  'Partially paid': { icon: 'circleHalf', tone: 'soft' },
}

const money = (n: number) => `$${n.toFixed(2)}`

/** Variation: Detail side panel. Pick an order; its details open on the right while the list stays usable. */
export function DetailSidePanel() {
  const [open, setOpen] = useState(true)
  const [id, setId] = useState<string>(ORDERS[0].id)
  const o = ORDERS.find((x) => x.id === id) ?? ORDERS[0]
  const st = ORDER_STATUS[o.status]
  return (
    <div className="relative flex h-full min-h-0 bg-surface">
      <Dialog open={open} onOpenChange={setOpen} modal={false}>
        <div className="flex min-w-0 flex-1 flex-col">
          <PageBar title="Orders" count="128">
            <IconBtn label="Filter" icon="filter" size="sm" />
            <Btn size="sm" icon="download">Export</Btn>
          </PageBar>
          <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
            {ORDERS.map((r) => {
              const active = open && r.id === id
              return (
                <li key={r.id}>
                  <a
                    href="#"
                    aria-current={active ? 'true' : undefined}
                    data-active={active ? '' : undefined}
                    onClick={(e) => {
                      prevent(e)
                      setId(r.id)
                      setOpen(true)
                    }}
                    className="flex h-10 items-center gap-3 px-4 text-sm text-ink no-underline hover:bg-muted data-active:bg-muted"
                  >
                    <span className="w-12 shrink-0 text-xs tabular-nums text-ink-2">#{r.id}</span>
                    <span className="min-w-0 flex-1 truncate">{r.customer}</span>
                    <span className="hidden w-12 text-xs text-ink-3 @md:inline">{r.date}</span>
                    <Badge tone={ORDER_STATUS[r.status].tone} icon={ORDER_STATUS[r.status].icon} className="hidden @sm:inline-flex">
                      {r.status}
                    </Badge>
                    <span className="w-16 text-right tabular-nums">{money(r.total)}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
        <DialogContent inline initialFocus="none" data-part="Panel" className={cx(SIDE, 'bg-surface')}>
          <div data-part="Panel header" className="flex h-12 shrink-0 items-center gap-2 border-b border-line ps-4 pe-2">
            <DialogTitle className="text-sm font-semibold">Order #{o.id}</DialogTitle>
            <Badge tone={st.tone} icon={st.icon}>
              {o.status}
            </Badge>
            <span className="flex-1" />
            <IconBtn label="Open full page" icon="expand" size="sm" />
            <CloseX label="Close order details" />
          </div>
          <div data-part="Panel body" className="min-h-0 flex-1 overflow-auto px-4 py-3 text-sm">
            <DialogDescription className="text-xs text-ink-3">Placed {o.date}, 2026 · Online store</DialogDescription>
            <div className="mt-3 flex items-center gap-2.5">
              <Ava name={o.customer} size="md" />
              <div className="min-w-0">
                <p className="truncate font-medium">{o.customer}</p>
                <p className="truncate text-xs text-ink-3">{o.email}</p>
              </div>
            </div>
            <h3 className="mt-4 mb-1 text-xs font-medium text-ink-3">Items</h3>
            <ul className="divide-y divide-line">
              {o.items.map(([name, qty, price]) => (
                <li key={name} className="flex items-center gap-2 py-2">
                  <span className="grid size-8 shrink-0 place-items-center rounded-(--radius-sm) bg-muted text-ink-3">
                    <I name="box" size={14} />
                  </span>
                  <span className="min-w-0 flex-1 truncate">{name}</span>
                  <span className="text-xs text-ink-3">×{qty}</span>
                  <span className="w-16 text-right tabular-nums">{money(qty * price)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-2 space-y-1 border-t border-line pt-2 text-sm">
              <div className="flex justify-between text-ink-2">
                <dt>Shipping</dt>
                <dd className="tabular-nums">Free</dd>
              </div>
              <div className="flex justify-between font-semibold">
                <dt>Total</dt>
                <dd className="tabular-nums">{money(o.total)}</dd>
              </div>
            </dl>
          </div>
          <div data-part="Panel footer" className="flex shrink-0 justify-end gap-2 border-t border-line px-4 py-3">
            <Btn size="sm">Refund</Btn>
            <Btn size="sm" variant="primary" disabled={o.status !== 'Unfulfilled'}>
              Mark as fulfilled
            </Btn>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* ── Form drawer ──────────────────────────────────────────────────────── */

const LEADS: Opt[] = [
  { value: 'maya', label: 'Maya Chen' },
  { value: 'jonas', label: 'Jonas Weber' },
  { value: 'priya', label: 'Priya Raman' },
  { value: 'tomas', label: 'Tomás Ortega' },
]

const PROJECTS = [
  ['Website relaunch', 'WEB', 'Maya Chen', '64%'],
  ['Payments v2', 'PAY', 'Jonas Weber', '38%'],
  ['Mobile onboarding', 'MOB', 'Priya Raman', '81%'],
  ['Data warehouse', 'DWH', 'Aiko Tanaka', '12%'],
  ['Support macros', 'SUP', 'Sam Okafor', '90%'],
  ['Billing portal', 'BIL', 'Lena Novak', '47%'],
  ['Partner API', 'API', 'Tomás Ortega', '23%'],
  ['Brand refresh', 'BRD', 'Maya Chen', '55%'],
] as const

function ProjectsPage({ trigger }: { trigger: ReactNode }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <PageBar title="Projects" count="8 active">
        {trigger}
      </PageBar>
      <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
        {PROJECTS.map(([name, key, lead, done]) => (
          <li key={key} className="flex h-10 items-center gap-3 px-4 text-sm">
            <span className="w-10 shrink-0 text-xs text-ink-3">{key}</span>
            <span className="min-w-0 flex-1 truncate">{name}</span>
            <span className="hidden w-28 truncate text-xs text-ink-2 @md:inline">{lead}</span>
            <span className="w-10 text-right text-xs tabular-nums text-ink-2">{done}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Variation: Form drawer. A modal panel with a scrolling form and a fixed footer. */
export function FormDrawer() {
  const [open, setOpen] = useState(true)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setOpen(false)
  }
  return (
    <div className="relative h-full">
      <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
        <ProjectsPage trigger={<DialogTrigger className={btn('primary', 'sm')}>New project</DialogTrigger>} />
        <DialogBackdrop data-part="Scrim" className={INLINE.backdrop} />
        <DialogContent inline initialFocus="none" data-part="Panel" className={INLINE.right}>
          <div data-part="Panel header" className="flex h-12 shrink-0 items-center gap-2 border-b border-line ps-4 pe-2">
            <DialogTitle className="flex-1 text-sm font-semibold">New project</DialogTitle>
            <CloseX />
          </div>
          <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
            <div data-part="Panel body" className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-4">
              <TextField label="Name" defaultValue="Holiday campaign" required />
              <TextField label="Key" defaultValue="HOL" description="Prefix for issue IDs, like HOL-12." />
              <Pick label="Lead" items={LEADS} defaultValue="maya" />
              <Field className="flex flex-col gap-1.5">
                <FieldLabel className="text-xs font-medium text-ink-2">Access</FieldLabel>
                <RadioGroup defaultValue="workspace" className="flex flex-col gap-2 text-sm">
                  <label className="flex items-center gap-2">
                    <Radio value="workspace">
                      <RadioIndicator />
                    </Radio>
                    Everyone at Northwind
                  </label>
                  <label className="flex items-center gap-2">
                    <Radio value="private">
                      <RadioIndicator />
                    </Radio>
                    Only invited members
                  </label>
                </RadioGroup>
              </Field>
              <Field className="flex flex-col gap-1.5">
                <FieldLabel className="text-xs font-medium text-ink-2">Description</FieldLabel>
                <Textarea rows={3} className="w-full text-sm" defaultValue="Gift guides, email sends and the storefront banner for the last two weeks of December." />
              </Field>
            </div>
            <div data-part="Panel footer" className="flex shrink-0 justify-end gap-2 border-t border-line px-4 py-3">
              <DialogClose className={btn('outline')}>Cancel</DialogClose>
              <Btn type="submit" variant="primary">
                Create project
              </Btn>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* ── Navigation drawer ────────────────────────────────────────────────── */

const STORE_NAV: [IconName, string, number?][] = [
  ['home', 'Home'],
  ['inbox', 'Orders', 12],
  ['box', 'Products'],
  ['users', 'Customers'],
  ['chart', 'Analytics'],
]

/** Variation: Navigation drawer. On a phone, the menu button slides the app's navigation in from the left. */
export function NavigationDrawer() {
  const [open, setOpen] = useState(true)
  const [active, setActive] = useState('Orders')
  const go = (l: string) => {
    setActive(l)
    setOpen(false)
  }
  return (
    <div className="relative flex h-full flex-col">
      <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
        <header className="flex h-14 shrink-0 items-center gap-1 border-b border-line px-1">
          <DialogTrigger aria-label="Open menu" className={cx(PLAIN, 'grid size-11 place-items-center rounded-(--radius-sm) hover:bg-muted')}>
            <I name="menu" size={20} />
          </DialogTrigger>
          <span className="flex-1 text-base font-semibold">{active}</span>
          <IconBtn label="Search" icon="search" className="size-11" />
        </header>
        <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
          {ORDERS.map((r) => (
            <li key={r.id} className="flex h-14 items-center gap-3 px-4 text-sm">
              <Ava name={r.customer} size="md" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{r.customer}</span>
                <span className="block text-xs text-ink-3">
                  #{r.id} · {r.status}
                </span>
              </span>
              <span className="tabular-nums">{money(r.total)}</span>
            </li>
          ))}
        </ul>
        <DialogBackdrop data-part="Scrim" className={INLINE.backdrop} />
        <DialogContent inline initialFocus="none" data-part="Panel" className={cx(INLINE.left, 'bg-paper')}>
          <div data-part="Panel header" className="flex h-16 shrink-0 items-center gap-2.5 border-b border-line ps-4 pe-1">
            <OrgMark name="Oak & Linen" />
            <div className="min-w-0 flex-1">
              <DialogTitle className="truncate text-sm font-semibold">Oak & Linen</DialogTitle>
              <p className="truncate text-xs text-ink-3">oakandlinen.shop</p>
            </div>
            <CloseX label="Close menu" size="lg" />
          </div>
          <nav aria-label="Main" data-part="Panel body" className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-auto p-2">
            {STORE_NAV.map(([icon, l, c]) => (
              <NavLink key={l} icon={icon} label={l} count={c} active={active === l} onSelect={go} className="h-11 text-base" />
            ))}
            <NavHeading>Sales channels</NavHeading>
            <NavLink icon="globe" label="Online store" active={active === 'Online store'} onSelect={go} className="h-11 text-base" />
            <NavLink icon="card" label="Point of sale" active={active === 'Point of sale'} onSelect={go} className="h-11 text-base" />
            <span className="flex-1" />
            <div className="border-t border-line pt-2">
              <NavLink icon="settings" label="Settings" active={active === 'Settings'} onSelect={go} className="h-11 text-base" />
            </div>
          </nav>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* ── Bottom sheet ─────────────────────────────────────────────────────── */

function Grabber({ expanded, onToggle }: { expanded: boolean; onToggle: (next: boolean) => void }) {
  return (
    <Button
      data-part="Drag handle"
      aria-label={expanded ? 'Collapse sheet' : 'Expand sheet'}
      aria-expanded={expanded}
      onClick={() => onToggle(!expanded)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowUp') onToggle(true)
        if (e.key === 'ArrowDown') onToggle(false)
      }}
      className="mx-auto grid h-6 w-16 shrink-0 cursor-grab place-items-center rounded-full border-0 bg-transparent p-0"
    >
      <span className="block h-1 w-10 rounded-full bg-line-strong" />
    </Button>
  )
}

const FILES: [string, string, IconName][] = [
  ['Q4 board deck.pdf', 'Edited 2h ago', 'file'],
  ['Holiday lookbook', 'Edited yesterday', 'image'],
  ['Supplier contracts', 'Folder · 14 files', 'folder'],
  ['Inventory December.xlsx', 'Edited Dec 15', 'table'],
  ['Brand guidelines.pdf', 'Edited Dec 11', 'file'],
  ['Store photos', 'Folder · 86 files', 'folder'],
  ['Shipping rates 2027.pdf', 'Edited Dec 9', 'file'],
]

/** Variation: Bottom sheet. File actions rise from the bottom; the handle pulls it up to show details. */
export function BottomSheet() {
  const [open, setOpen] = useState(true)
  const [expanded, setExpanded] = useState(false)
  const actions: [IconName, string][] = [
    ['send', 'Share'],
    ['link', 'Copy link'],
    ['edit', 'Rename'],
    ['folder', 'Move'],
  ]
  return (
    <div className="relative flex h-full flex-col">
      <Dialog open={open} onOpenChange={(o) => (setOpen(o), setExpanded(false))} modal="trap-focus">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line px-4">
          <span className="flex-1 text-base font-semibold">Files</span>
          <IconBtn label="Search files" icon="search" className="size-11" />
        </header>
        <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
          {FILES.map(([name, meta, icon], i) => (
            <li key={name} className="flex h-14 items-center gap-3 px-4 text-sm">
              <I name={icon} size={20} className="text-ink-2" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{name}</span>
                <span className="block text-xs text-ink-3">{meta}</span>
              </span>
              {i === 0 ? (
                <DialogTrigger aria-label={`More actions for ${name}`} className={cx(PLAIN, 'grid size-11 place-items-center rounded-full text-ink-2 hover:bg-muted')}>
                  <I name="moreV" size={18} />
                </DialogTrigger>
              ) : (
                <IconBtn label={`More actions for ${name}`} icon="moreV" className="size-11 rounded-full" />
              )}
            </li>
          ))}
        </ul>
        <DialogBackdrop data-part="Scrim" className={INLINE.backdrop} />
        <DialogContent
          inline
          initialFocus="none"
          data-part="Panel"
          className={cx(INLINE.bottom, // design-lint-ignore the detent changes the sheet's height
          'rounded-t-(--radius) bg-surface transition-[height,transform]', expanded ? 'h-5/6' : 'h-72')}
        >
          <div className="pt-1">
            <Grabber expanded={expanded} onToggle={setExpanded} />
          </div>
          <div data-part="Panel header" className="flex shrink-0 items-center gap-3 px-4 pb-3">
            <span className="grid size-10 place-items-center rounded-(--radius-sm) bg-muted text-ink-2">
              <I name="file" size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <DialogTitle className="truncate text-sm font-semibold">Q4 board deck.pdf</DialogTitle>
              <DialogDescription className="text-xs text-ink-3">2.4 MB · Edited 2h ago</DialogDescription>
            </div>
            <CloseX label="Close sheet" size="lg" />
          </div>
          <div data-part="Panel body" className="min-h-0 flex-1 overflow-auto border-t border-line px-2 py-2">
            <div className="grid grid-cols-4 gap-1">
              {actions.map(([icon, l]) => (
                <DialogClose key={l} className={cx(PLAIN, 'flex h-16 flex-col items-center justify-center gap-1 rounded-(--radius) text-xs text-ink-2 hover:bg-muted')}>
                  <I name={icon} size={20} className="text-ink" />
                  {l}
                </DialogClose>
              ))}
            </div>
            <div className="mt-2 border-t border-line pt-1">
              <DialogClose className={cx(PLAIN, 'flex h-11 w-full items-center gap-3 rounded-(--radius-sm) px-3 text-sm hover:bg-muted')}>
                <I name="download" size={18} className="text-ink-2" />
                Download
              </DialogClose>
              <DialogClose className={cx(PLAIN, 'flex h-11 w-full items-center gap-3 rounded-(--radius-sm) px-3 text-sm hover:bg-muted')}>
                <I name="trash" size={18} className="text-ink-2" />
                Move to trash
              </DialogClose>
            </div>
            {expanded && (
              <dl className="mt-2 border-t border-line px-3 pt-2">
                <h3 className="py-1 text-xs font-medium text-ink-3">Details</h3>
                <Prop label="Owner">Maya Chen</Prop>
                <Prop label="Location">Finance › Board</Prop>
                <Prop label="Created">Nov 28, 2026</Prop>
                <Prop label="Shared with">4 people</Prop>
              </dl>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const BOARD_COLS = ['Todo', 'In progress', 'In review', 'Done'] as const
const BOARD_ISSUES = ISSUES.filter((i) => i.status !== 'Backlog')

/** Pattern as seen in Jira: a card opens the issue on the right, with no scrim; the board stays usable. */
export function JiraIssueSidePanel() {
  const [open, setOpen] = useState(true)
  const [key, setKey] = useState<string>('NW-482')
  const [moved, setMoved] = useState<Record<string, string>>({})
  const statusOf = (k: string) => moved[k] ?? ISSUES.find((i) => i.key === k)!.status
  const issue = BOARD_ISSUES.find((i) => i.key === key) ?? BOARD_ISSUES[0]
  const status = statusOf(issue.key)
  return (
    <div className="relative flex h-full min-h-0 bg-paper">
      <Dialog open={open} onOpenChange={setOpen} modal={false}>
        <div className="flex min-w-0 flex-1 flex-col">
          <PageBar title="NW board" count="Sprint 25">
            <IconBtn label="Filter" icon="filter" size="sm" />
          </PageBar>
          <div className="grid min-h-0 flex-1 auto-rows-min grid-cols-1 gap-3 overflow-auto p-3 @sm:grid-cols-2 @5xl:grid-cols-4">
            {BOARD_COLS.map((col) => {
              const cards = BOARD_ISSUES.filter((i) => statusOf(i.key) === col)
              return (
                <section key={col} aria-label={col} className="flex flex-col gap-2 rounded-(--radius) bg-muted p-2">
                  <h3 className="flex items-center gap-1.5 px-1 text-xs font-medium text-ink-2">
                    <I name={STATUS[col].icon} size={12} />
                    {col}
                    <span className="text-ink-3">{cards.length}</span>
                  </h3>
                  {cards.map((c) => {
                    const active = open && c.key === key
                    return (
                      <a
                        key={c.key}
                        href="#"
                        aria-current={active ? 'true' : undefined}
                        data-active={active ? '' : undefined}
                        onClick={(e) => {
                          prevent(e)
                          setKey(c.key)
                          setOpen(true)
                        }}
                        className="flex flex-col gap-2 rounded-(--radius-sm) border border-line bg-surface p-2 text-sm text-ink no-underline hover:border-line-strong data-active:border-ink data-active:ring-1 data-active:ring-ink"
                      >
                        <span className="line-clamp-2">{c.title}</span>
                        <span className="flex items-center gap-1.5 text-xs text-ink-3">
                          <PriorityIcon level={c.priority} />
                          <span className="tabular-nums">{c.key}</span>
                          <span className="flex-1" />
                          <Ava name={c.assignee} size="xs" />
                        </span>
                      </a>
                    )
                  })}
                </section>
              )
            })}
          </div>
        </div>
        <DialogContent inline initialFocus="none" data-part="Panel" className={cx(SIDE, 'bg-surface @2xl:w-96')}>
          <div data-part="Panel header" className="flex h-12 shrink-0 items-center gap-1 border-b border-line ps-4 pe-2">
            <nav aria-label="Breadcrumb" className="flex min-w-0 flex-1 items-center gap-1 text-xs text-ink-3">
              <a href="#" onClick={prevent} className="text-ink-2 hover:underline">
                Northwind
              </a>
              <I name="chevronRight" size={12} />
              <span className="tabular-nums text-ink">{issue.key}</span>
            </nav>
            <IconBtn label="Watch" icon="eye" size="sm" />
            <IconBtn label="Open full page" icon="expand" size="sm" />
            <CloseX label="Close issue" />
          </div>
          <div data-part="Panel body" className="min-h-0 flex-1 overflow-auto px-4 py-3">
            <DialogTitle className="text-base font-semibold leading-snug">{issue.title}</DialogTitle>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Menu onAction={(v) => setMoved({ ...moved, [issue.key]: v })}>
                <MenuTrigger className={btn('solid', 'sm')}>
                  <I name={STATUS[status].icon} size={14} />
                  {status}
                  <I name="chevronDown" size={14} />
                </MenuTrigger>
                <MenuContent className="min-w-44">
                  {BOARD_COLS.map((s) => (
                    <MenuItem key={s} value={s} className="text-sm">
                      <MenuItemIcon>
                        <I name={STATUS[s].icon} size={14} />
                      </MenuItemIcon>
                      {s}
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
              <Btn size="sm" icon="git">Create branch</Btn>
            </div>
            <h3 className="mt-4 text-xs font-medium text-ink-3">Description</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-2">
              Customers who apply a coupon and then a gift card see a payment error. The total is recalculated twice and the second call is rejected.
            </p>
            <dl className="mt-4 rounded-(--radius) border border-line px-3 py-1">
              <Prop label="Assignee">
                <Ava name={issue.assignee} size="xs" />
                <span className="truncate">{issue.assignee}</span>
              </Prop>
              <Prop label="Reporter">
                <Ava name="Sam Okafor" size="xs" />
                <span className="truncate">Sam Okafor</span>
              </Prop>
              <Prop label="Priority">
                <PriorityIcon level={issue.priority} />
                {issue.priority}
              </Prop>
              <Prop label="Labels">
                {issue.labels.map((l) => (
                  <Badge key={l} tone="outline">
                    {l}
                  </Badge>
                ))}
              </Prop>
              <Prop label="Due">{issue.due}</Prop>
            </dl>
            <h3 className="mt-4 mb-2 text-xs font-medium text-ink-3">Activity</h3>
            <div className="flex gap-2 text-sm">
              <Ava name="Jonas Weber" size="sm" />
              <p className="text-ink-2">
                <span className="font-medium text-ink">Jonas Weber</span> Reproduced on staging with code HOLIDAY20. <span className="text-xs text-ink-3">2h</span>
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

const CONTACTS = [
  { name: 'Hannah Fischer', title: 'Head of Operations', company: 'Fischer Studio', email: 'hannah@fischer.studio', phone: '+49 30 5550 1820', stage: 'Customer', owner: 'Dev Patel' },
  { name: 'Omar Haddad', title: 'Procurement lead', company: 'Haddad Freight', email: 'omar@haddadfreight.com', phone: '+971 4 555 0192', stage: 'Opportunity', owner: 'Sam Okafor' },
  { name: 'Grace Liu', title: 'Founder', company: 'Liu Design Co.', email: 'grace@liu.design', phone: '+1 415 555 0144', stage: 'Lead', owner: 'Dev Patel' },
  { name: 'Lucas Moreau', title: 'CTO', company: 'Moreau Labs', email: 'lucas@moreaulabs.fr', phone: '+33 1 55 50 12 08', stage: 'Customer', owner: 'Tomás Ortega' },
  { name: 'Nadia Petrov', title: 'Finance manager', company: 'Petrov & Sons', email: 'nadia@petrov.eu', phone: '+359 2 555 0133', stage: 'Subscriber', owner: 'Sam Okafor' },
  { name: 'Ben Adeyemi', title: 'Marketing director', company: 'Brightline', email: 'ben@brightline.co', phone: '+44 20 5550 0918', stage: 'Opportunity', owner: 'Dev Patel' },
  { name: 'Sofia Rossi', title: 'COO', company: 'Rossi Imports', email: 'sofia@rossi.it', phone: '+39 02 5550 4471', stage: 'Lead', owner: 'Tomás Ortega' },
  { name: 'Kenji Mori', title: 'IT manager', company: 'Mori Systems', email: 'kenji@morisys.jp', phone: '+81 3 5550 7781', stage: 'Customer', owner: 'Sam Okafor' },
] as const
const CONTACT_ROWS: Row[] = CONTACTS.map((c) => ({ id: c.name, ...c }))
const CONTACT_COLS = [{ key: 'name' }, { key: 'company' }, { key: 'stage' }]

/** Pattern as seen in HubSpot: Preview on a table row opens key properties, quick actions and activity. */
export function HubspotRecordPreview() {
  const [open, setOpen] = useState(true)
  const [name, setName] = useState<string>(CONTACTS[0].name)
  const t = useExampleTable(CONTACT_ROWS, { columns: CONTACT_COLS })
  const c = (t.data.find((x) => x.id === name) ?? t.data[0]) as unknown as (typeof CONTACTS)[number]
  const quick: [IconName, string][] = [
    ['edit', 'Note'],
    ['mail', 'Email'],
    ['phone', 'Call'],
    ['checkCircle', 'Task'],
    ['calendar', 'Meeting'],
  ]
  return (
    <div className="relative flex h-full min-h-0 bg-surface">
      <Dialog open={open} onOpenChange={setOpen} modal={false}>
        <div className="flex min-w-0 flex-1 flex-col">
          <PageBar title="Contacts" count={`${t.data.length} records`}>
            <Btn
              size="sm"
              variant="primary"
              onClick={() => {
                const n = `New contact ${t.data.length - CONTACTS.length + 1}`
                t.add({ id: n, name: n, title: 'Unknown title', company: 'Unassigned', email: 'new@contact.test', phone: '—', stage: 'Lead', owner: 'Sam Okafor' })
                setName(n)
                setOpen(true)
              }}
            >
              Create contact
            </Btn>
          </PageBar>
          <div className="min-h-0 flex-1 overflow-auto">
            <table className="w-full table-fixed text-sm">
              <thead className="sticky top-0 z-10 border-b border-line bg-surface text-left text-xs text-ink-3">
                <tr className="h-8">
                  <SortHeader t={t} k="name" label="Name" className="px-4 font-medium" />
                  <SortHeader t={t} k="company" label="Company" className="hidden px-2 font-medium @lg:table-cell" />
                  <SortHeader t={t} k="stage" label="Stage" className="hidden w-28 px-2 font-medium @md:table-cell" />
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {t.shown.map((r) => {
                  const rn = String(r.name)
                  const active = open && rn === name
                  return (
                    <tr key={r.id} data-active={active ? '' : undefined} className="group h-10 hover:bg-muted data-active:bg-muted">
                      <td className="relative px-4">
                        <span className="flex min-w-0 items-center gap-2">
                          <Ava name={rn} size="xs" />
                          <span className="min-w-0 flex-1 truncate font-medium">{rn}</span>
                          <Btn
                            size="sm"
                            aria-label={`Preview ${rn}`}
                            onClick={() => {
                              setName(rn)
                              setOpen(true)
                            }}
                            className="absolute end-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-data-active:opacity-100 focus-visible:opacity-100"
                          >
                            Preview
                          </Btn>
                        </span>
                      </td>
                      <td className="hidden truncate px-2 text-ink-2 @lg:table-cell">{r.company}</td>
                      <td className="hidden w-28 px-2 text-ink-2 @md:table-cell">{r.stage}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
        <DialogContent inline initialFocus="none" data-part="Panel" className={cx(SIDE, 'bg-surface')}>
          <div data-part="Panel header" className="shrink-0 border-b border-line px-4 pt-2 pb-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-ink-3">Contact preview</span>
              <CloseX label="Close preview" />
            </div>
            <div className="flex items-center gap-3">
              <Ava name={c.name} size="lg" />
              <div className="min-w-0">
                <DialogTitle className="truncate text-base font-semibold">{c.name}</DialogTitle>
                <DialogDescription className="truncate text-xs text-ink-2">
                  {c.title} at {c.company}
                </DialogDescription>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-5 gap-1">
              {quick.map(([icon, l]) => (
                <Button key={l} className="flex h-12 flex-col items-center justify-center gap-1 rounded-(--radius-sm) border-0 bg-transparent p-0 text-xs text-ink-2 hover:bg-muted hover:text-ink">
                  <span className="grid size-6 place-items-center rounded-full border border-line-strong">
                    <I name={icon} size={12} />
                  </span>
                  {l}
                </Button>
              ))}
            </div>
          </div>
          <div data-part="Panel body" className="min-h-0 flex-1 overflow-auto px-4 py-2">
            <h3 className="py-1 text-xs font-medium text-ink-3">About this contact</h3>
            <dl>
              <Prop label="Email">
                <span className="truncate">{c.email}</span>
              </Prop>
              <Prop label="Phone">{c.phone}</Prop>
              <Prop label="Stage">
                <Badge tone="soft">{c.stage}</Badge>
              </Prop>
              <Prop label="Owner">
                <Ava name={c.owner} size="xs" />
                <span className="truncate">{c.owner}</span>
              </Prop>
            </dl>
            <h3 className="mt-2 py-1 text-xs font-medium text-ink-3">Recent activity</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2">
                <I name="mail" size={14} className="mt-0.5 text-ink-3" />
                <span className="text-ink-2">
                  Opened “December renewal” email <span className="text-xs text-ink-3">· Dec 16</span>
                </span>
              </li>
              <li className="flex gap-2">
                <I name="phone" size={14} className="mt-0.5 text-ink-3" />
                <span className="text-ink-2">
                  Call logged by {c.owner}, 12 min <span className="text-xs text-ink-3">· Dec 12</span>
                </span>
              </li>
            </ul>
          </div>
          <div data-part="Panel footer" className="shrink-0 border-t border-line px-4 py-3">
            <Btn variant="primary" className="w-full">
              View record
            </Btn>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

const EVENTS = ['Issue created', 'Issue updated', 'Comment added', 'Project archived', 'Member invited']

/** Pattern as seen in Fluent: an overlay drawer with a scrolling form; the footer puts the primary action first. */
export function FluentOverlayDrawer() {
  const [open, setOpen] = useState(true)
  return (
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden">
      <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
        <PageBar title="Webhooks" count="3 endpoints">
          <DialogTrigger className={btn('primary', 'sm')}>
            <I name="plus" size={14} />
            Add webhook
          </DialogTrigger>
        </PageBar>
        <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
          {[
            ['https://hooks.northwind.io/ci', 'Issue updated, Comment added', 'Active'],
            ['https://ops.northwind.io/pager', 'Issue created', 'Active'],
            ['https://analytics.acme.dev/in', 'All events', 'Paused'],
          ].map(([url, ev, st]) => (
            <li key={url} className="flex h-14 items-center gap-3 px-4 text-sm">
              <I name="zap" size={16} className="text-ink-3" />
              <span className="min-w-0 flex-1">
                {/* design-lint-ignore endpoint URLs are code */}
                <span className="block truncate font-mono text-xs">{url}</span>
                <span className="block truncate text-xs text-ink-3">{ev}</span>
              </span>
              <Badge tone={st === 'Active' ? 'neutral' : 'outline'} icon={st === 'Active' ? 'checkCircle' : 'pause'}>
                {st}
              </Badge>
            </li>
          ))}
        </ul>
        <DialogBackdrop data-part="Scrim" className={INLINE.backdrop} />
        <DialogContent inline initialFocus="none" data-part="Panel" className={INLINE.right}>
          <div data-part="Panel header" className="flex shrink-0 items-start gap-2 px-5 pt-4 pb-3">
            <div className="min-w-0 flex-1">
              <DialogTitle className="text-lg font-semibold">Add webhook</DialogTitle>
              <DialogDescription className="text-xs text-ink-3">We send a POST request when these events happen.</DialogDescription>
            </div>
            <CloseX label="Close" />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setOpen(false)
            }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div data-part="Panel body" className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto px-5 pb-4">
              <TextField label="Endpoint URL" type="url" placeholder="https://" defaultValue="https://hooks.northwind.io/releases" required />
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1.5 text-xs font-medium text-ink-2">Events</legend>
                {EVENTS.map((ev, i) => (
                  <label key={ev} className="flex items-center gap-2 text-sm">
                    <Checkbox defaultChecked={i < 2}>
                      <CheckboxIndicator>
                        <I name="check" size={12} />
                      </CheckboxIndicator>
                    </Checkbox>
                    {ev}
                  </label>
                ))}
              </fieldset>
              <TextField label="Signing secret" readOnly defaultValue="whsec_••••••••3f9a" description="Use it to verify that requests come from us." />
              <label className="flex items-center justify-between gap-3 text-sm">
                Active
                <Switch defaultChecked>
                  <SwitchThumb />
                </Switch>
              </label>
            </div>
            <div data-part="Panel footer" className="flex shrink-0 gap-2 border-t border-line px-5 py-3">
              <Btn type="submit" variant="primary">
                Save webhook
              </Btn>
              <DialogClose className={btn('outline')}>Cancel</DialogClose>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/** Pattern as seen in Material 3: a modal sheet with a headline, section labels and a pill on the current page. */
export function MaterialNavigationDrawer() {
  const [open, setOpen] = useState(true)
  const [active, setActive] = useState('My files')
  const main: [IconName, string, number?][] = [
    ['folder', 'My files'],
    ['users', 'Shared with me', 6],
    ['clock', 'Recent'],
    ['star', 'Starred'],
    ['trash', 'Trash'],
  ]
  const folders = ['Finance', 'Product photos', 'Contracts']
  const Item = ({ icon, label, count }: { icon: IconName; label: string; count?: number }) => {
    const on = active === label
    return (
      <a
        href="#"
        aria-current={on ? 'page' : undefined}
        data-active={on ? '' : undefined}
        onClick={(e) => {
          prevent(e)
          setActive(label)
          setOpen(false)
        }}
        className="flex h-14 items-center gap-3 rounded-full px-4 text-sm font-medium text-ink-2 no-underline hover:bg-muted data-active:bg-accent-soft data-active:font-semibold data-active:text-ink"
      >
        <I name={icon} size={20} />
        <span className="flex-1 truncate">{label}</span>
        {count !== undefined && <span className="text-xs tabular-nums">{count}</span>}
      </a>
    )
  }
  return (
    <div className="relative flex h-full flex-col">
      <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
        <header className="flex h-16 shrink-0 items-center gap-1 px-1">
          <DialogTrigger aria-label="Open navigation" className={cx(PLAIN, 'grid size-12 place-items-center rounded-full hover:bg-muted')}>
            <I name="menu" size={22} />
          </DialogTrigger>
          <span className="flex-1 text-lg">{active}</span>
          <Ava name="Maya Chen" size="md" className="me-3" />
        </header>
        <ul className="min-h-0 flex-1 overflow-auto px-2">
          {FILES.map(([name, meta, icon]) => (
            <li key={name} className="flex h-14 items-center gap-4 px-3 text-sm">
              <I name={icon} size={22} className="text-ink-2" />
              <span className="min-w-0 flex-1">
                <span className="block truncate">{name}</span>
                <span className="block text-xs text-ink-3">{meta}</span>
              </span>
            </li>
          ))}
        </ul>
        <DialogBackdrop data-part="Scrim" className={INLINE.backdrop} />
        <DialogContent inline initialFocus="none" data-part="Panel" className={cx(INLINE.left, 'rounded-e-(--radius) bg-paper p-3')}>
          <div data-part="Panel header" className="flex h-14 shrink-0 items-center ps-4 pe-0">
            <DialogTitle className="flex-1 text-sm font-semibold text-ink-2">Files</DialogTitle>
            <CloseX label="Close navigation" size="lg" />
          </div>
          <nav aria-label="Files" data-part="Panel body" className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-auto">
            {main.map(([icon, l, c]) => (
              <Item key={l} icon={icon} label={l} count={c} />
            ))}
            <hr className="mx-4 my-2 border-line" />
            <p className="px-4 py-2 text-xs font-medium text-ink-3">Folders</p>
            {folders.map((f) => (
              <Item key={f} icon="tag" label={f} />
            ))}
          </nav>
        </DialogContent>
      </Dialog>
    </div>
  )
}

const PLACES = [
  { name: 'Tartine Bakery', kind: 'Bakery', dist: '0.4 mi', x: 'left-1/4', y: 'top-1/4' },
  { name: 'Dolores Park', kind: 'Park', dist: '0.5 mi', x: 'left-2/3', y: 'top-1/6' },
  { name: 'Ritual Coffee', kind: 'Coffee', dist: '0.7 mi', x: 'left-1/2', y: 'top-1/3' },
  { name: 'Bi-Rite Market', kind: 'Grocery', dist: '0.8 mi', x: 'left-1/6', y: 'top-1/2' },
  { name: 'Alamo Square', kind: 'Park', dist: '1.1 mi', x: 'left-3/4', y: 'top-1/2' },
] as const

function MapArt() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full text-line-strong" preserveAspectRatio="none" viewBox="0 0 360 600">
      <rect width="360" height="600" className="fill-paper" />
      <path d="M0 140 360 90M0 330 360 300M0 480 360 520M70 0 110 600M200 0 180 600M300 0 330 600" stroke="currentColor" strokeWidth="10" fill="none" opacity="0.5" />
      <path d="M0 230 360 200M140 0 150 600M250 0 260 600" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.5" />
      <rect x="215" y="105" width="70" height="80" rx="6" className="fill-accent-soft" />
    </svg>
  )
}

/** Pattern as seen in Apple's sheets: a medium-height sheet over a map that stays usable; the grabber pulls it to full height. */
export function AppleSheetDetents() {
  const [open, setOpen] = useState(true)
  const [large, setLarge] = useState(false)
  const [place, setPlace] = useState<string | null>(null)
  return (
    <div className="relative h-full overflow-hidden">
      <Dialog open={open} onOpenChange={(o) => (setOpen(o), setLarge(false))} modal={false}>
        <MapArt />
        {PLACES.map((p) => (
          <Button
            key={p.name}
            aria-label={p.name}
            aria-pressed={place === p.name}
            onClick={() => {
              setPlace(p.name)
              setOpen(true)
            }}
            className={cx(
              'absolute grid size-8 min-h-0 min-w-0 -translate-x-1/2 place-items-center rounded-full border-2 border-surface bg-ink p-0 text-paper shadow-(--shadow-pop) aria-pressed:bg-accent aria-pressed:text-(--accent-ink)',
              p.x,
              p.y,
            )}
          >
            <I name="pin" size={14} />
          </Button>
        ))}
        <DialogTrigger aria-label="Search places" className="absolute end-3 top-3 grid size-11 place-items-center rounded-full border border-line bg-surface p-0 shadow-(--shadow-pop)">
          <I name="search" size={18} />
        </DialogTrigger>
        <DialogContent
          inline
          initialFocus="none"
          data-part="Panel"
          className={cx(INLINE.bottom, // design-lint-ignore the detent changes the sheet's height
          'rounded-t-(--radius) bg-surface transition-[height,transform]', large ? 'h-11/12' : 'h-1/2')}
        >
          <div className="pt-1">
            <Grabber expanded={large} onToggle={setLarge} />
          </div>
          <div data-part="Panel header" className="flex shrink-0 items-center gap-2 px-4 pb-2">
            <DialogTitle className="sr-only">Search places</DialogTitle>
            <div className="flex h-10 flex-1 items-center gap-2 rounded-(--radius) bg-muted px-3 text-ink-3 has-focus-visible:outline-2 has-focus-visible:outline-(--focus)">
              <I name="search" size={16} />
              <Input aria-label="Search places" placeholder="Search places" className="h-9 min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-ink shadow-none outline-none" />
            </div>
            <CloseX label="Close sheet" size="lg" />
          </div>
          <div data-part="Panel body" className="min-h-0 flex-1 overflow-auto px-4 pb-4">
            {place && (
              <p role="status" className="mb-2 rounded-(--radius-sm) bg-accent-soft px-3 py-2 text-sm">
                <span className="font-semibold">{place}</span> · selected on the map
              </p>
            )}
            <h3 className="py-1 text-xs font-medium text-ink-3">Favourites</h3>
            <div className="flex gap-4 py-1">
              {(
                [
                  ['home', 'Home', '12 min'],
                  ['box', 'Work', '24 min'],
                  ['plus', 'Add', ''],
                ] as [IconName, string, string][]
              ).map(([icon, l, t]) => (
                <a key={l} href="#" onClick={prevent} className="flex w-14 flex-col items-center gap-1 text-xs text-ink no-underline">
                  <span className="grid size-12 place-items-center rounded-full bg-muted">
                    <I name={icon} size={20} />
                  </span>
                  {l}
                  {t && <span className="text-ink-3">{t}</span>}
                </a>
              ))}
            </div>
            <h3 className="mt-2 py-1 text-xs font-medium text-ink-3">Nearby</h3>
            <ul className="divide-y divide-line">
              {PLACES.map((p) => (
                <li key={p.name}>
                  <a href="#" onClick={(e) => (prevent(e), setPlace(p.name))} className="flex h-12 items-center gap-3 text-sm text-ink no-underline">
                    <I name="pin" size={16} className="text-ink-3" />
                    <span className="flex-1 truncate">{p.name}</span>
                    <span className="text-xs text-ink-3">
                      {p.kind} · {p.dist}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@ui-sdk/react/menu'
import { Ava, Badge, Btn, Card, I, IconBtn, btn, cx, prevent } from './_kit'
import type { BtnVariant, IconName } from './_kit'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/* ── shared bits ──────────────────────────────────────────────────────── */

/** Two joined halves: a primary action and a menu toggle, with a divider between. */
function Split({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-stretch">
      {children}
    </div>
  )
}

function Divider({ variant }: { variant: BtnVariant }) {
  return (
    <span
      aria-hidden="true"
      data-part="Divider"
      className={cx('w-px self-stretch', variant === 'primary' ? 'bg-(--accent-ink) opacity-30' : variant === 'solid' ? 'bg-paper opacity-30' : 'bg-line-strong')}
    />
  )
}

const toggleCls = (variant: BtnVariant, size: 'sm' | 'md' = 'md') =>
  btn(variant, size, cx('rounded-s-none border-s-0 px-1.5 [&[data-open]>svg]:rotate-180', size === 'sm' ? 'w-7' : 'w-8')) // design-lint-ignore chevron turns while open

const ToggleChevron = () => <I name="chevronDown" size={14} className="transition-transform motion-reduce:transition-none" />

function OptionItem({ value, icon, label, hint, shortcut }: { value: string; icon: IconName; label: string; hint?: string; shortcut?: string }) {
  return (
    <MenuItem value={value} label={label} shortcut={shortcut} className="items-start gap-2 py-1.5">
      <MenuItemIcon className="mt-0.5">
        <I name={icon} size={16} />
      </MenuItemIcon>
      <span className="flex min-w-0 flex-1 flex-col">
        <span>{label}</span>
        {hint && (
          <span data-part="Option description" className="text-xs text-ink-3">
            {hint}
          </span>
        )}
      </span>
    </MenuItem>
  )
}

function StatusLine({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="flex min-h-5 items-center gap-1.5 text-xs text-ink-2">
      {children}
    </p>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

const SAVE_OPTIONS = [
  { value: 'send', icon: 'send', label: 'Save and send', hint: 'Email the invoice to Kofi Mensah' },
  { value: 'draft', icon: 'doc', label: 'Save as draft', hint: 'Keep editing later; nothing is sent' },
  { value: 'template', icon: 'copy', label: 'Save as template', hint: 'Reuse these line items next month' },
] as const

/** Variation: Action + menu. Save runs straight away; menu items run immediately too. */
export function ActionMenu() {
  const [status, setStatus] = useState('Last saved 10:12')
  const run = (what: string) => setStatus(`${what} · just now`)
  return (
    <Card className="w-full max-w-md overflow-hidden">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <I name="doc" className="text-ink-3" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Invoice INV-2041</p>
          <p className="text-xs text-ink-2">Kofi Mensah · due Jan 15, 2027</p>
        </div>
        <span className="text-sm font-medium tabular-nums">$4,860.00</span>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <StatusLine>
          <I name="clock" size={14} />
          {status}
        </StatusLine>
        <span className="flex-1" />
        <Btn variant="ghost">Preview</Btn>
        <Split label="Save">
          <Button data-part="Primary action" onClick={() => run('Saved')} className={btn('primary', 'md', 'rounded-e-none w-max')}>
            Save
          </Button>
          <Divider variant="primary" />
          <Menu onAction={(v) => run(SAVE_OPTIONS.find((o) => o.value === v)?.label.replace('Save', 'Saved') ?? 'Saved')}>
            <MenuTrigger aria-label="More save options" data-part="Menu toggle" className={toggleCls('primary')}>
              <ToggleChevron />
            </MenuTrigger>
            <MenuContent data-part="Options menu" align="end" className="w-72">
              {SAVE_OPTIONS.map((o) => (
                <OptionItem key={o.value} {...o} />
              ))}
            </MenuContent>
          </Menu>
        </Split>
      </div>
    </Card>
  )
}

const REFUND_METHODS = [
  { value: 'card', label: 'Refund to card', hint: 'Back to the original card in 5–10 business days', verb: 'to the original card' },
  { value: 'credit', label: 'Issue store credit', hint: 'Available to spend right away', verb: 'as store credit' },
  { value: 'manual', label: 'Record manual refund', hint: 'You paid by cash or bank transfer', verb: 'as a manual refund' },
]

/** Variation: Choose then confirm. Picking a method relabels the button; pressing it asks for confirmation. */
export function ChooseThenConfirm() {
  const [method, setMethod] = useState('card')
  const [confirming, setConfirming] = useState(false)
  const [done, setDone] = useState<string | null>(null)
  const m = REFUND_METHODS.find((x) => x.value === method) ?? REFUND_METHODS[0]
  return (
    <Card className="w-full max-w-md overflow-hidden">
      <div className="flex flex-col gap-1 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">Order #{1042}</span>
          <Badge tone={done ? 'strong' : 'soft'} icon={done ? 'checkCircle' : 'circleHalf'}>
            {done ? 'Refunded' : 'Return received'}
          </Badge>
        </div>
        <p className="text-xs text-ink-2">Ines Duarte · 2 items · paid $184.00</p>
      </div>
      <div className="flex flex-col gap-3 px-4 py-3">
        {done ? (
          <StatusLine>
            <I name="checkCircle" size={14} />
            {done}
          </StatusLine>
        ) : confirming ? (
          <div data-part="Confirm step" className="flex flex-col gap-3 rounded-(--radius-sm) border border-line-strong bg-paper p-3">
            <p className="text-sm">
              Refund <strong>$184.00</strong> {m.verb}? Ines gets an email receipt.
            </p>
            <div className="flex flex-wrap justify-end gap-2">
              <Btn variant="ghost" onClick={() => setConfirming(false)}>
                Back
              </Btn>
              <Button
                pendingAnnouncement="Refunding"
                onClick={async () => {
                  await wait(1200)
                  setDone(`$184.00 refunded ${m.verb}.`)
                }}
                className={btn('primary', 'md', 'w-max')}
              >
                Confirm refund
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-ink-2">Refund $184.00</span>
            <Split label="Refund">
              <Btn data-part="Primary action" variant="solid" className="rounded-e-none" onClick={() => setConfirming(true)}>
                {m.label}
              </Btn>
              <Divider variant="solid" />
              <Menu>
                <MenuTrigger aria-label="Choose refund method" data-part="Menu toggle" className={toggleCls('solid')}>
                  <ToggleChevron />
                </MenuTrigger>
                <MenuContent data-part="Options menu" align="end" className="w-72">
                  <MenuRadioGroup value={method} onValueChange={(v) => v && setMethod(v)}>
                    <MenuGroupLabel>Refund method</MenuGroupLabel>
                    {REFUND_METHODS.map((r) => (
                      <MenuRadioItem key={r.value} value={r.value} label={r.label} closeOnSelect className="items-start gap-2 py-1.5">
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span>{r.label}</span>
                          <span data-part="Option description" className="text-xs text-ink-3">
                            {r.hint}
                          </span>
                        </span>
                        <MenuItemIndicator className="mt-0.5">
                          <I name="check" size={14} />
                        </MenuItemIndicator>
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuContent>
              </Menu>
            </Split>
          </div>
        )}
      </div>
    </Card>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in Material 3: two rounded halves with a small gap; the menu half turns round and its chevron flips while open. */
export function MaterialSplitButton() {
  const [last, setLast] = useState('Choose a reply action')
  const sizes = [
    { size: 'sm' as const, h: 'h-8 text-xs', w: 'w-8' },
    { size: 'md' as const, h: 'h-10 text-sm', w: 'w-10' },
  ]
  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      {sizes.map(({ size, h, w }, i) => (
        <Split key={size} label={i ? 'Reply (medium)' : 'Reply (small)'}>
          <Button
            data-part="Primary action"
            onClick={() => setLast('Reply drafted')}
            className={cx(
              'inline-flex items-center gap-2 rounded-s-full rounded-e-(--radius-sm) border-0 px-4 font-medium',
              h,
              i ? 'bg-ink text-paper' : 'bg-accent-soft text-ink',
            )}
          >
            <I name="arrowLeft" size={16} />
            Reply
          </Button>
          <Menu onAction={(v) => setLast(`${v} drafted`)}>
            <MenuTrigger
              aria-label="More reply options"
              data-part="Menu toggle"
              className={cx(
                'ms-0.5 grid place-items-center rounded-s-(--radius-sm) rounded-e-full border-0 p-0 transition-[border-radius] data-open:rounded-full motion-reduce:transition-none [&[data-open]>svg]:rotate-180', // design-lint-ignore chevron turns while open
                h,
                w,
                i ? 'bg-ink text-paper' : 'bg-accent-soft text-ink',
              )}
            >
              <I name="chevronDown" size={16} className="transition-transform motion-reduce:transition-none" />
            </MenuTrigger>
            <MenuContent data-part="Options menu" align="end" sideOffset={6} className="min-w-48 rounded-(--radius)">
              <MenuItem value="Reply all">
                <MenuItemIcon>
                  <I name="users" />
                </MenuItemIcon>
                Reply all
              </MenuItem>
              <MenuItem value="Forward">
                <MenuItemIcon>
                  <I name="arrowRight" />
                </MenuItemIcon>
                Forward
              </MenuItem>
              <MenuItem value="Forward as attachment">
                <MenuItemIcon>
                  <I name="paperclip" />
                </MenuItemIcon>
                Forward as attachment
              </MenuItem>
            </MenuContent>
          </Menu>
        </Split>
      ))}
      <StatusLine>{last}</StatusLine>
    </div>
  )
}

/** Pattern as seen in Atlassian: a compact default button joined to a labelled icon dropdown, in a dense issue header. */
export function AtlassianSplitButton() {
  const [linked, setLinked] = useState<string[]>(['NW-476'])
  const add = (what: string) => setLinked((l) => (l.includes(what) ? l : [...l, what]))
  return (
    <div className="flex h-full min-h-0 bg-surface text-sm">
      <div className="flex min-w-0 flex-1 flex-col overflow-auto">
        <div className="flex items-center gap-1.5 px-5 pt-4 text-xs text-ink-3">
          <a href="#" onClick={prevent} className="no-underline hover:underline">
            Projects
          </a>
          <span>/</span>
          <a href="#" onClick={prevent} className="no-underline hover:underline">
            Northwind Web
          </a>
          <span>/</span>
          <span /* design-lint-ignore identifier set in mono, like code */ className="font-mono">NW-482</span>
        </div>
        <h2 className="px-5 pt-2 text-xl font-semibold">Checkout fails when coupon and gift card are combined</h2>
        <div className="flex flex-wrap items-center gap-1.5 px-5 py-3">
          <Btn size="sm" icon="paperclip" variant="outline">
            Attach
          </Btn>
          <Btn size="sm" icon="plus" variant="outline">
            Add child
          </Btn>
          <Split label="Link work item">
            <Btn data-part="Primary action" size="sm" icon="link" className="rounded-e-none" onClick={() => add('NW-479')}>
              Link work item
            </Btn>
            <Divider variant="outline" />
            <Menu onAction={(v) => add(v)}>
              <MenuTrigger aria-label="More link work item options" data-part="Menu toggle" className={toggleCls('outline', 'sm')}>
                <ToggleChevron />
              </MenuTrigger>
              <MenuContent data-part="Options menu" align="start" className="min-w-52">
                <MenuItem value="Web link">
                  <MenuItemIcon>
                    <I name="globe" />
                  </MenuItemIcon>
                  Add web link
                </MenuItem>
                <MenuItem value="Design file">
                  <MenuItemIcon>
                    <I name="image" />
                  </MenuItemIcon>
                  Link design file
                </MenuItem>
                <MenuItem value="Pull request">
                  <MenuItemIcon>
                    <I name="git" />
                  </MenuItemIcon>
                  Link pull request
                </MenuItem>
              </MenuContent>
            </Menu>
          </Split>
          <IconBtn label="More actions" icon="more" size="sm" />
        </div>
        <div className="flex flex-col gap-4 px-5 pb-5">
          <section>
            <h3 className="mb-1 text-xs font-semibold text-ink-2">Description</h3>
            <p className="text-ink-2">
              When a shopper applies SAVE15 and then pays part of the total with a gift card, the payment step returns a 500 and the cart empties. Reproduced on web and iOS.
            </p>
          </section>
          <section>
            <h3 className="mb-1 text-xs font-semibold text-ink-2">Linked work items · {linked.length}</h3>
            <ul className="divide-y divide-line rounded-(--radius-sm) border border-line">
              {linked.map((l) => (
                <li key={l} className="flex h-9 items-center gap-2 px-3">
                  <I name={l.startsWith('NW') ? 'checkCircle' : 'link'} size={14} className="text-ink-3" />
                  <span /* design-lint-ignore identifier set in mono, like code */ className="font-mono text-xs text-ink-3">{l.startsWith('NW') ? l : 'Link'}</span>
                  <span className="min-w-0 flex-1 truncate">
                    {l === 'NW-476' ? 'Onboarding checklist skips the invite step on mobile' : l === 'NW-479' ? 'Add bulk export to CSV for invoices' : `${l} added just now`}
                  </span>
                  <span className="hidden text-xs text-ink-3 @sm:inline">relates to</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3 className="mb-2 text-xs font-semibold text-ink-2">Activity</h3>
            <ul className="flex flex-col gap-3">
              {[
                ['Jonas Weber', '2h', 'Same stack trace as the gift card rounding bug last sprint. Linking it.'],
                ['Priya Raman', '40m', 'Fix is up for review; the coupon is now applied before the gift card split.'],
              ].map(([who, when, text]) => (
                <li key={who} className="flex gap-2.5">
                  <Ava name={who} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs">
                      <strong>{who}</strong> <span className="text-ink-3">· {when} ago</span>
                    </p>
                    <p className="text-ink-2">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <aside className="hidden w-64 shrink-0 flex-col gap-3 overflow-auto border-s border-line bg-paper p-4 @lg:flex">
        <Btn size="sm" variant="solid" icon="circleHalf" className="self-start">
          In progress
        </Btn>
        {[
          ['Assignee', 'Priya Raman'],
          ['Reporter', 'Sam Okafor'],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-2 text-xs">
            <span className="text-ink-3">{k}</span>
            <span className="flex items-center gap-1.5">
              <Ava name={v} size="xs" />
              {v}
            </span>
          </div>
        ))}
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-3">Labels</span>
          <span className="flex gap-1">
            <Badge tone="outline">Bug</Badge>
            <Badge tone="outline">Payments</Badge>
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-3">Due</span>
          <span>Dec 19, 2026</span>
        </div>
      </aside>
    </div>
  )
}

const THREADS = [
  { from: 'Kofi Mensah', subject: 'Re: Q1 retainer renewal', snippet: 'Thanks, the revised scope looks good to us…', when: '9:41 AM' },
  { from: 'Hana Sato', subject: 'Venue shortlist for the offsite', snippet: 'Three options attached, all near the station…', when: '8:15 AM' },
  { from: 'Lena Novak', subject: 'Incident review notes', snippet: 'Timeline and follow-ups from Tuesday…', when: 'Dec 16' },
  { from: 'Dev Patel', subject: 'Renewal call moved to Friday', snippet: 'Their CFO can only join after 2pm…', when: 'Dec 16' },
  { from: 'Aiko Tanaka', subject: 'Dashboard numbers for the board deck', snippet: 'Revenue by region is updated through…', when: 'Dec 15' },
  { from: 'Sam Okafor', subject: 'Support rota over the holidays', snippet: 'Please add your dates by Friday…', when: 'Dec 15' },
]

const SCHEDULE = [
  { value: 'Tomorrow morning', when: 'Fri, Dec 18, 8:00 AM' },
  { value: 'Tomorrow afternoon', when: 'Fri, Dec 18, 1:00 PM' },
  { value: 'Monday morning', when: 'Mon, Dec 21, 8:00 AM' },
]

/** Pattern as seen in Gmail: Send on the big half; the arrow holds schedule-send times. */
export function GoogleWorkspaceScheduleSend() {
  const [sent, setSent] = useState<string | null>(null)
  return (
    <div className="relative flex h-full min-h-0 flex-col bg-surface text-sm">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <I name="inbox" className="text-ink-3" />
        <h2 className="flex-1 font-semibold">Inbox</h2>
        <span className="text-xs text-ink-3">1–6 of 214</span>
      </div>
      <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
        {THREADS.map((t) => (
          <li key={t.subject} className="flex h-10 items-center gap-3 px-4">
            <span className="w-28 shrink-0 truncate font-medium">{t.from}</span>
            <span className="min-w-0 flex-1 truncate">
              {t.subject} <span className="text-ink-3">— {t.snippet}</span>
            </span>
            <span className="hidden text-xs text-ink-3 @sm:inline">{t.when}</span>
          </li>
        ))}
      </ul>
      {sent && (
        <div role="status" className="absolute bottom-4 start-4 z-10 flex items-center gap-3 rounded-(--radius-sm) bg-ink px-3 py-2 text-xs text-paper shadow-(--shadow-pop)">
          {sent}
          <a href="#" onClick={(e) => (prevent(e), setSent(null))} className="font-semibold underline">
            Undo
          </a>
        </div>
      )}
      {!sent && (
        <section
          aria-label="New message"
          className="absolute inset-x-2 bottom-0 z-10 flex h-80 flex-col overflow-hidden rounded-t-(--radius) border border-b-0 border-line-strong bg-surface shadow-(--shadow-pop) @md:inset-x-auto @md:end-6 @md:w-96"
        >
          <div className="flex h-9 items-center justify-between bg-muted px-3 text-xs font-semibold">
            New message
            <IconBtn label="Close" icon="x" size="sm" />
          </div>
          <div className="flex h-9 items-center gap-2 border-b border-line px-3 text-xs">
            <span className="text-ink-3">To</span>
            <Badge tone="neutral">Kofi Mensah</Badge>
          </div>
          <div className="flex h-9 items-center border-b border-line px-3 text-xs font-medium">Q1 retainer: signed scope</div>
          <p className="min-h-0 flex-1 overflow-auto px-3 py-2 text-xs leading-relaxed text-ink-2">
            Hi Kofi, attached is the countersigned scope for Q1. Invoices go out on the first of each month; let me know if your finance team needs a PO number on them.
          </p>
          <div className="flex items-center gap-1 border-t border-line px-3 py-2">
            <Split label="Send">
              <Btn data-part="Primary action" variant="primary" className="rounded-e-none rounded-s-full ps-4" onClick={() => setSent('Message sent.')}>
                Send
              </Btn>
              <Divider variant="primary" />
              <Menu onAction={(v) => setSent(`Scheduled for ${SCHEDULE.find((s) => s.value === v)?.when ?? 'later'}.`)}>
                <MenuTrigger aria-label="More send options" data-part="Menu toggle" className={cx(toggleCls('primary'), 'rounded-e-full')}>
                  <ToggleChevron />
                </MenuTrigger>
                <MenuContent data-part="Options menu" side="top" align="start" className="w-80">
                  <MenuGroup>
                    <MenuGroupLabel>Schedule send</MenuGroupLabel>
                    {SCHEDULE.map((s) => (
                      <MenuItem key={s.value} value={s.value} label={s.value} className="justify-between gap-3 whitespace-nowrap">
                        <span>{s.value}</span>
                        <span className="text-xs text-ink-3">{s.when}</span>
                      </MenuItem>
                    ))}
                  </MenuGroup>
                  <MenuSeparator />
                  <MenuItem value="custom" label="Pick date and time">
                    <MenuItemIcon>
                      <I name="calendar" />
                    </MenuItemIcon>
                    Pick date and time…
                  </MenuItem>
                </MenuContent>
              </Menu>
            </Split>
            <span className="flex-1" />
            <IconBtn label="Attach files" icon="paperclip" size="sm" />
            <IconBtn label="Discard draft" icon="trash" size="sm" />
          </div>
        </section>
      )}
    </div>
  )
}

const MERGE_METHODS = [
  { value: 'merge', label: 'Create a merge commit', button: 'Merge pull request', hint: 'All 4 commits are added to main with a merge commit.' },
  { value: 'squash', label: 'Squash and merge', button: 'Squash and merge', hint: 'The 4 commits are combined into one commit on main.' },
  { value: 'rebase', label: 'Rebase and merge', button: 'Rebase and merge', hint: 'The 4 commits are rebased and added to main.' },
]

/** Pattern as seen in GitHub: pick a merge method, the button relabels, then a confirm step runs it. */
export function GithubMergeButton() {
  const [method, setMethod] = useState('squash')
  const [confirming, setConfirming] = useState(false)
  const [merged, setMerged] = useState(false)
  const m = MERGE_METHODS.find((x) => x.value === method) ?? MERGE_METHODS[0]
  return (
    <div className="flex h-full min-h-0 flex-col overflow-auto bg-surface text-sm">
      <div className="border-b border-line px-5 py-3">
        <h2 className="text-lg font-semibold">
          Stack coupons with gift cards at checkout <span className="font-normal text-ink-3">#{1287}</span>
        </h2>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-2">
          <Badge tone={merged ? 'strong' : 'accent'} icon="git">
            {merged ? 'Merged' : 'Open'}
          </Badge>
          Priya Raman wants to merge 4 commits into <span /* design-lint-ignore identifier set in mono, like code */ className="font-mono">main</span> from <span className="font-mono">feature/coupon-stacking</span>
        </div>
      </div>
      <div className="flex flex-col gap-3 px-5 py-4">
        <ul className="flex flex-col gap-1.5 border-s-2 border-line ps-4 text-xs text-ink-2">
          {[
            ['a91f3c2', 'Apply coupon before splitting the gift card amount'],
            ['4be0d17', 'Add checkout test for coupon plus gift card'],
            ['c27e9a0', 'Show combined discount in the order summary'],
            ['f03b815', 'Address review: rename splitTender to splitPayment'],
          ].map(([sha, msg]) => (
            <li key={sha} className="flex items-center gap-2">
              <I name="git" size={14} className="text-ink-3" />
              <span className="min-w-0 flex-1 truncate">{msg}</span>
              <span /* design-lint-ignore identifier set in mono, like code */ className="font-mono text-ink-3">{sha}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 text-xs text-ink-2">
          <Ava name="Jonas Weber" size="xs" />
          <span>
            <strong className="text-ink">Jonas Weber</strong> approved these changes · 2 hours ago
          </span>
        </div>
        <Card className="overflow-hidden">
          {[
            ['checkCircle', 'All checks have passed', '3 successful checks'],
            ['checkCircle', 'This branch has no conflicts with the base branch', 'Merging can be performed automatically.'],
          ].map(([icon, title, sub]) => (
            <div key={title} className="flex items-start gap-2.5 border-b border-line px-4 py-2.5">
              <I name={icon as IconName} className="mt-0.5" />
              <div>
                <p className="font-medium">{title}</p>
                <p className="text-xs text-ink-3">{sub}</p>
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-3 bg-paper px-4 py-3">
            {merged ? (
              <p role="status" className="flex items-center gap-2 font-medium">
                <I name="git" /> Pull request merged with “{m.label.toLowerCase()}”.
                <a href="#" onClick={(e) => (prevent(e), setMerged(false), setConfirming(false))} className="text-xs font-normal text-ink-2 underline">
                  Reset demo
                </a>
              </p>
            ) : confirming ? (
              <div data-part="Confirm step" className="flex flex-col gap-2">
                <Field className="flex flex-col gap-1">
                  <FieldLabel className="text-xs font-medium">Commit message</FieldLabel>
                  <Input defaultValue={`Stack coupons with gift cards at checkout (#${1287})`} className="h-8 w-full rounded-(--radius-sm) border border-line-strong bg-surface px-2 text-xs" />
                </Field>
                <div className="flex flex-wrap gap-2">
                  <Button
                    pendingAnnouncement="Merging"
                    onClick={async () => {
                      await wait(1200)
                      setMerged(true)
                    }}
                    className={btn('primary', 'sm', 'w-max')}
                  >
                    Confirm {m.button.toLowerCase()}
                  </Button>
                  <Btn size="sm" variant="ghost" onClick={() => setConfirming(false)}>
                    Cancel
                  </Btn>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <Split label="Merge">
                  <Btn data-part="Primary action" variant="primary" className="rounded-e-none" onClick={() => setConfirming(true)}>
                    {m.button}
                  </Btn>
                  <Divider variant="primary" />
                  <Menu>
                    <MenuTrigger aria-label="Select merge method" data-part="Menu toggle" className={toggleCls('primary')}>
                      <ToggleChevron />
                    </MenuTrigger>
                    <MenuContent data-part="Options menu" align="start" className="w-80">
                      <MenuRadioGroup value={method} onValueChange={(v) => v && setMethod(v)}>
                        {MERGE_METHODS.map((x) => (
                          <MenuRadioItem key={x.value} value={x.value} label={x.label} closeOnSelect className="items-start gap-2 py-2">
                            <MenuItemIndicator keepMounted className="mt-0.5 w-4">
                              <I name="check" size={14} />
                            </MenuItemIndicator>
                            <span className="flex min-w-0 flex-1 flex-col">
                              <span className="font-medium">{x.label}</span>
                              <span data-part="Option description" className="text-xs text-ink-3">
                                {x.hint}
                              </span>
                            </span>
                          </MenuRadioItem>
                        ))}
                      </MenuRadioGroup>
                    </MenuContent>
                  </Menu>
                </Split>
                <span className="text-xs text-ink-3">Last used method is remembered for this repository.</span>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

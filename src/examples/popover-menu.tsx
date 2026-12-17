import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  Menu,
  MenuContent,
  MenuContextTrigger,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuRadioGroup,
  MenuRadioItem,
  MenuItemIndicator,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@ui-sdk/react/menu'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
  CommandPage,
  CommandSeparator,
  CommandShortcut,
} from '@ui-sdk/react/command'
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Ava, Badge, I, ISSUES, PEOPLE, PriorityIcon, STATUS, cx, prevent } from './_kit'
import type { IconName } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

const SURFACE = 'min-w-48 text-sm shadow-(--shadow-pop)'
const ITEM = 'h-8 text-sm'
const KEBAB =
  'inline-flex size-8 shrink-0 items-center justify-center rounded-(--radius-sm) text-ink-2 hover:bg-muted hover:text-ink data-open:bg-muted data-open:text-ink'

function Item({ icon, children, shortcut, value }: { icon?: IconName; children: ReactNode; shortcut?: string; value: string }) {
  return (
    <MenuItem value={value} shortcut={shortcut} data-part="Menu item" className={ITEM}>
      {icon && (
        <MenuItemIcon>
          <I name={icon} size={15} className="text-ink-2" />
        </MenuItemIcon>
      )}
      {children}
      {shortcut && <MenuShortcut data-part="Shortcut hint" />}
    </MenuItem>
  )
}

function Divider() {
  return <MenuSeparator data-part="Group divider" />
}

function Toast({ text }: { text: string | null }) {
  return (
    <p role="status" className="min-h-5 text-xs text-ink-3">
      {text ?? ''}
    </p>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

const DOCS = [
  { name: 'Q1 planning brief', meta: 'Maya Chen · Edited 2h ago', icon: 'doc' as IconName },
  { name: 'Pricing experiment results', meta: 'Aiko Tanaka · Edited yesterday', icon: 'chart' as IconName },
  { name: 'Support escalation playbook', meta: 'Sam Okafor · Edited Dec 14', icon: 'doc' as IconName },
  { name: 'Holiday on-call rota', meta: 'Jonas Weber · Edited Dec 11', icon: 'table' as IconName },
]

/** Variation: Action menu. The ⋯ button on each row opens a short list of actions for that document. */
export function ActionMenu() {
  const [log, setLog] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      <ul className="divide-y divide-line rounded-(--radius) border border-line bg-surface">
        {DOCS.map((d) => (
          <li key={d.name} className="flex h-12 items-center gap-3 ps-3 pe-2 text-sm">
            <I name={d.icon} size={16} className="text-ink-3" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{d.name}</span>
              <span className="block truncate text-xs text-ink-3">{d.meta}</span>
            </span>
            <Menu onAction={(v) => setLog(`${v} · ${d.name}`)}>
              <MenuTrigger aria-label={`Actions for ${d.name}`} data-part="Trigger" className={KEBAB}>
                <I name="more" size={16} />
              </MenuTrigger>
              <MenuContent align="end" data-part="Menu surface" className={SURFACE}>
                <Item value="Opened">Open</Item>
                <Item value="Renamed">Rename</Item>
                <Item value="Duplicated">Duplicate</Item>
                <Item value="Link copied">Copy link</Item>
                <Divider />
                <Item value="Moved to trash" icon="trash">
                  Move to trash
                </Item>
              </MenuContent>
            </Menu>
          </li>
        ))}
      </ul>
      <Toast text={log} />
    </div>
  )
}

const FILES: [string, IconName, string][] = [
  ['Launch plan', 'doc', 'Doc'],
  ['Hero banner', 'image', 'Image'],
  ['Pricing', 'table', 'Sheet'],
  ['Contracts', 'folder', 'Folder'],
  ['Brand kit', 'folder', 'Folder'],
  ['Moodboard', 'image', 'Image'],
  ['Roadmap', 'timeline', 'Timeline'],
  ['Q4 numbers', 'chart', 'Sheet'],
  ['Interview notes', 'doc', 'Doc'],
  ['Press photos', 'folder', 'Folder'],
  ['Release notes', 'doc', 'Doc'],
  ['Budget 2027', 'table', 'Sheet'],
]

/** Variation: Context menu. Right-click a file, or focus it and press Shift+F10, to act on it where it is. */
export function ContextMenu() {
  const [target, setTarget] = useState<string | null>(null)
  const [log, setLog] = useState<string | null>(null)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4 text-sm">
        <I name="folder" size={16} className="text-ink-3" />
        <span className="font-semibold">Marketing</span>
        <span className="text-ink-3">/ Holiday 2026</span>
        <span className="flex-1" />
        <span className="hidden text-xs text-ink-3 @md:inline">Right-click a file, or Shift+F10</span>
      </div>
      <Menu
        onPayloadChange={(p) => setTarget(p as string)}
        onAction={(v) => setLog(`${v}: ${target}`)}
      >
        <ul className="grid min-h-0 flex-1 auto-rows-min grid-cols-3 gap-2 overflow-auto p-4 @md:grid-cols-4 @2xl:grid-cols-6">
          {FILES.map(([name, icon, kind]) => (
            <li key={name}>
              <MenuContextTrigger
                payload={name}
                tabIndex={0}
                aria-label={`${name}, ${kind}`}
                data-part="Trigger"
                className="flex flex-col items-center gap-2 rounded-(--radius) border border-transparent p-3 text-center text-xs hover:bg-muted data-open:border-line-strong data-open:bg-muted"
              >
                <span className="grid size-12 place-items-center rounded-(--radius) border border-line bg-paper text-ink-2">
                  <I name={icon} size={22} />
                </span>
                <span className="w-full truncate">{name}</span>
              </MenuContextTrigger>
            </li>
          ))}
        </ul>
        <MenuContent data-part="Menu surface" className={SURFACE}>
          <Item value="Opened" icon="file">
            Open
          </Item>
          <Item value="Opened in new tab" icon="expand">
            Open in new tab
          </Item>
          <Divider />
          <Item value="Renamed" icon="edit" shortcut="f2">
            Rename
          </Item>
          <Item value="Duplicated" icon="copy" shortcut="mod+d">
            Duplicate
          </Item>
          <MenuSub>
            <MenuSubTrigger data-part="Submenu" className={ITEM}>
              <MenuItemIcon>
                <I name="send" size={15} className="text-ink-2" />
              </MenuItemIcon>
              Share
            </MenuSubTrigger>
            <MenuSubContent data-part="Menu surface" className={SURFACE}>
              <Item value="Link copied" icon="link">
                Copy link
              </Item>
              <Item value="Shared by email" icon="mail">
                Email…
              </Item>
              <Item value="Shared with team" icon="users">
                Share with team…
              </Item>
            </MenuSubContent>
          </MenuSub>
          <Divider />
          <Item value="Moved to trash" icon="trash" shortcut="mod+backspace">
            Move to trash
          </Item>
        </MenuContent>
      </Menu>
      <div className="shrink-0 border-t border-line px-4 py-2">
        <Toast text={log ?? 'Nothing chosen yet'} />
      </div>
    </div>
  )
}

type StatusOpt = [string, string, IconName]
const STATUSES: { group: string; items: StatusOpt[] }[] = [
  { group: 'Not started', items: [['backlog', 'Backlog', 'circleDashed'], ['todo', 'To do', 'circle']] },
  { group: 'Active', items: [['progress', 'In progress', 'circleHalf'], ['review', 'In review', 'circleDot'], ['blocked', 'Blocked', 'alert']] },
  { group: 'Closed', items: [['done', 'Done', 'checkCircle'], ['canceled', "Won't do", 'xCircle']] },
]

const statusLabel = (v: string) => STATUSES.flatMap((g) => g.items).find(([k]) => k === v)!

/** Variation: Searchable menu. The status opens a grouped list with a filter field at the top. */
export function SearchableMenu() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('progress')
  const [, label, icon] = statusLabel(value)
  return (
    <div className="w-full max-w-sm rounded-(--radius) border border-line bg-surface p-4 text-sm">
      <p className="tabular-nums text-xs text-ink-3">NW-482</p>
      <p className="mt-1 font-medium">Checkout fails when coupon and gift card are combined</p>
      <div className="mt-3 flex items-center gap-2">
        <span className="w-16 text-xs text-ink-3">Status</span>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger data-part="Trigger" className="inline-flex h-7 items-center gap-1.5 rounded-full border border-line-strong bg-surface px-2.5 text-xs font-medium hover:bg-muted">
            <I name={icon} size={14} />
            {label}
            <I name="chevronDown" size={12} className="text-ink-3" />
          </PopoverTrigger>
          <PopoverContent align="start" sideOffset={6} data-part="Menu surface" className="w-64 p-0 shadow-(--shadow-pop)">
            <Command
              defaultValue={value}
              onAction={(v) => {
                setValue(v)
                setOpen(false)
              }}
              className="w-full border-0"
            >
              <div data-part="Menu search">
                <I name="search" size={14} />
                <CommandInput aria-label="Filter statuses" placeholder="Change status…" className="h-9 text-sm" />
              </div>
              <CommandEmpty>No matching status</CommandEmpty>
              <CommandList className="max-h-64 overflow-auto p-1">
                {STATUSES.map((g, gi) => (
                  <div key={g.group}>
                    {gi > 0 && <CommandSeparator data-part="Group divider" />}
                    <CommandGroup>
                      <CommandGroupLabel>{g.group}</CommandGroupLabel>
                      {g.items.map(([k, l, ic]) => (
                        <CommandItem key={k} value={k} label={l} data-part="Menu item" className="h-8 text-sm">
                          <CommandItemIcon>
                            <I name={ic} size={14} />
                          </CommandItemIcon>
                          <span className="flex-1">{l}</span>
                          {k === value && <I name="check" size={14} aria-label="Current" />}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </div>
                ))}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const PRS = [
  { title: 'Retry webhook delivery with backoff', num: 1284, author: 'Lena Novak', state: 'Open' },
  { title: 'Add CSV export to invoices page', num: 1281, author: 'Priya Raman', state: 'Draft' },
  { title: 'Fix time zone on kanban due dates', num: 1279, author: 'Sam Okafor', state: 'Open' },
  { title: 'Bump payment SDK to 4.2', num: 1276, author: 'Jonas Weber', state: 'Merged' },
  { title: 'Audit log: hide deleted members', num: 1273, author: 'Aiko Tanaka', state: 'Open' },
  { title: 'Dark mode contrast for badges', num: 1270, author: 'Maya Chen', state: 'Merged' },
  { title: 'Rate-limit retries per endpoint', num: 1268, author: 'Jonas Weber', state: 'Closed' },
  { title: 'Slack digest at 9am local time', num: 1265, author: 'Dev Patel', state: 'Open' },
]
const PR_ICON: Record<string, IconName> = { Open: 'git', Draft: 'circleDashed', Merged: 'checkCircle', Closed: 'xCircle' }

/** Pattern as seen in Primer: a kebab on each row opens grouped actions with icons and a dangerous action last. */
export function PrimerActionMenu({ state }: { state?: string }) {
  const [log, setLog] = useState<string | null>(null)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-3 border-b border-line bg-paper px-4 text-sm">
        <span className="font-semibold">Pull requests</span>
        <Badge tone="neutral">5 open</Badge>
        <span className="flex-1" />
        <span className="truncate text-xs text-ink-3">{log ?? ''}</span>
      </div>
      <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
        {PRS.map((p, i) => (
          <li key={p.num} className="flex h-12 items-center gap-3 ps-4 pe-2 text-sm">
            <I name={PR_ICON[p.state]} size={16} className="text-ink-2" aria-label={p.state} />
            <span className="min-w-0 flex-1">
              <a href="#" onClick={prevent} className="block truncate font-medium text-ink no-underline hover:underline">
                {p.title}
              </a>
              <span className="block truncate text-xs text-ink-3">
                #{p.num} by {p.author}
              </span>
            </span>
            <Badge tone={p.state === 'Merged' ? 'strong' : 'outline'} className="@max-md:hidden">
              {p.state}
            </Badge>
            <Menu key={`${p.num}-${state}`} defaultOpen={i === 0 && state !== 'Closed'} onAction={(v) => setLog(`${v} #${p.num}`)}>
              <MenuTrigger aria-label={`More actions for #${p.num}`} data-part="Trigger" className={KEBAB}>
                <I name="moreV" size={16} />
              </MenuTrigger>
              <MenuContent align="end" data-part="Menu surface" className={cx(SURFACE, 'min-w-56')}>
                <MenuGroup>
                  <MenuGroupLabel className="text-xs">Pull request</MenuGroupLabel>
                  <Item value="Copied link to" icon="link">
                    Copy link
                  </Item>
                  <Item value="Subscribed to" icon="bell">
                    Subscribe
                  </Item>
                  <Item value="Pinned" icon="pin">
                    Pin to repository
                  </Item>
                </MenuGroup>
                <Divider />
                <MenuGroup>
                  <MenuGroupLabel className="text-xs">Review</MenuGroupLabel>
                  <Item value="Requested review on" icon="users">
                    Request review…
                  </Item>
                  <Item value="Converted to draft" icon="circleDashed">
                    Convert to draft
                  </Item>
                </MenuGroup>
                <Divider />
                <Item value="Closed" icon="xCircle">
                  Close pull request
                </Item>
              </MenuContent>
            </Menu>
          </li>
        ))}
      </ul>
    </div>
  )
}

type Row = { key: string; title: string; status: string; priority: string; assignee: string }
const PRIOS = ['Urgent', 'High', 'Medium', 'Low'] as const
const STATUS_KEYS = ['Backlog', 'Todo', 'In progress', 'In review', 'Done', 'Canceled'] as const

/** Pattern as seen in Linear: right-click an issue for property submenus, each with a one-key shortcut. */
export function LinearContextMenu() {
  const [rows, setRows] = useState<Row[]>(() =>
    ISSUES.slice(0, 9).map((i) => ({ key: i.key, title: i.title, status: i.status, priority: i.priority, assignee: i.assignee })),
  )
  const [key, setKey] = useState<string | null>(null)
  const patch = (k: string, change: Partial<Row>) => setRows(rows.map((r) => (r.key === k ? { ...r, ...change } : r)))
  const row = rows.find((r) => r.key === key)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4 text-sm">
        <span className="font-semibold">Active issues</span>
        <span className="flex-1" />
        <span className="hidden text-xs text-ink-3 @md:inline">Right-click a row, or Shift+F10</span>
      </div>
      <Menu onPayloadChange={(p) => setKey(p as string)}>
        <ul className="min-h-0 flex-1 overflow-auto">
          {rows.map((i) => (
            <li key={i.key}>
              <MenuContextTrigger
                payload={i.key}
                tabIndex={0}
                aria-label={`${i.key} ${i.title}`}
                data-part="Trigger"
                className="flex h-9 items-center gap-2.5 border-b border-line px-4 text-sm hover:bg-muted data-open:bg-muted"
              >
                <PriorityIcon level={i.priority} />
                <span className="tabular-nums hidden w-14 shrink-0 text-xs text-ink-3 @sm:inline">{i.key}</span>
                <I name={STATUS[i.status].icon} size={14} className="text-ink-2" aria-label={i.status} />
                <span className="min-w-0 flex-1 truncate">{i.title}</span>
                <Ava name={i.assignee} size="xs" />
              </MenuContextTrigger>
            </li>
          ))}
        </ul>
        <MenuContent data-part="Menu surface" className={cx(SURFACE, 'min-w-56')}>
          <MenuSub>
            <MenuSubTrigger data-part="Submenu" className={ITEM}>
              <MenuItemIcon>
                <I name="circleHalf" size={15} className="text-ink-2" />
              </MenuItemIcon>
              Status
              <span className="ms-auto text-xs text-ink-3">S</span>
            </MenuSubTrigger>
            <MenuSubContent data-part="Menu surface" className={SURFACE}>
              <MenuRadioGroup value={row?.status ?? null} onValueChange={(v) => key && patch(key, { status: v })}>
                {STATUS_KEYS.map((s) => (
                  <MenuRadioItem key={s} value={s} data-part="Menu item" className={ITEM}>
                    <MenuItemIndicator>
                      <I name="check" size={14} />
                    </MenuItemIndicator>
                    <I name={STATUS[s].icon} size={14} className="text-ink-2" />
                    {s}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuSubContent>
          </MenuSub>
          <MenuSub>
            <MenuSubTrigger data-part="Submenu" className={ITEM}>
              <MenuItemIcon>
                <I name="user" size={15} className="text-ink-2" />
              </MenuItemIcon>
              Assignee
              <span className="ms-auto text-xs text-ink-3">A</span>
            </MenuSubTrigger>
            <MenuSubContent data-part="Menu surface" className={SURFACE}>
              <MenuRadioGroup value={row?.assignee ?? null} onValueChange={(v) => key && patch(key, { assignee: v })}>
                {PEOPLE.slice(0, 6).map((p) => (
                  <MenuRadioItem key={p.name} value={p.name} data-part="Menu item" className={ITEM}>
                    <MenuItemIndicator>
                      <I name="check" size={14} />
                    </MenuItemIndicator>
                    <Ava name={p.name} size="xs" />
                    {p.name}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuSubContent>
          </MenuSub>
          <MenuSub>
            <MenuSubTrigger data-part="Submenu" className={ITEM}>
              <MenuItemIcon>
                <I name="chart" size={15} className="text-ink-2" />
              </MenuItemIcon>
              Priority
              <span className="ms-auto text-xs text-ink-3">P</span>
            </MenuSubTrigger>
            <MenuSubContent data-part="Menu surface" className={SURFACE}>
              <MenuRadioGroup value={row?.priority ?? null} onValueChange={(v) => key && patch(key, { priority: v })}>
                {PRIOS.map((p) => (
                  <MenuRadioItem key={p} value={p} data-part="Menu item" className={ITEM}>
                    <MenuItemIndicator>
                      <I name="check" size={14} />
                    </MenuItemIndicator>
                    <PriorityIcon level={p} />
                    {p}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuSubContent>
          </MenuSub>
          <Item value="labels" icon="tag" shortcut="l">
            Labels…
          </Item>
          <Item value="due" icon="calendar" shortcut="shift+d">
            Set due date…
          </Item>
          <Divider />
          <Item value="copy-id" icon="copy" shortcut="mod+.">
            Copy ID
          </Item>
          <Item value="copy-link" icon="link" shortcut="mod+shift+,">
            Copy link
          </Item>
          <Divider />
          <Item value="archive" icon="archive" shortcut="mod+backspace">
            Delete…
          </Item>
        </MenuContent>
      </Menu>
    </div>
  )
}

const BLOCKS = [
  { id: 'h', text: 'Holiday launch checklist', kind: 'Heading' },
  { id: 'p1', text: 'Everything that has to ship before the storefront banner goes live on December 20.', kind: 'Text' },
  { id: 't1', text: 'Final copy for the gift guide approved by Maya', kind: 'To-do' },
  { id: 't2', text: 'Discount codes tested with gift cards (see NW-482)', kind: 'To-do' },
  { id: 'q', text: 'Freeze deploys from Dec 23 to Jan 2, except hotfixes.', kind: 'Callout' },
]
const TURN_INTO: [string, IconName][] = [
  ['Text', 'doc'],
  ['Heading', 'hash'],
  ['To-do', 'checkCircle'],
  ['Bulleted list', 'list'],
  ['Callout', 'info'],
  ['Quote', 'message'],
]

/** Pattern as seen in Notion: the handle beside a block opens a menu that starts with search, with a Turn into page. */
export function NotionBlockMenu() {
  const [blocks, setBlocks] = useState(BLOCKS)
  const [openId, setOpenId] = useState<string | null>(null)
  const [pages, setPages] = useState<string[]>([])
  const run = (id: string, v: string) => {
    if (v.startsWith('turn:')) setBlocks(blocks.map((b) => (b.id === id ? { ...b, kind: v.slice(5) } : b)))
    if (v === 'delete') setBlocks(blocks.filter((b) => b.id !== id))
    if (v === 'duplicate') {
      const i = blocks.findIndex((b) => b.id === id)
      setBlocks([...blocks.slice(0, i + 1), { ...blocks[i], id: `${id}-copy${blocks.length}` }, ...blocks.slice(i + 1)])
    }
    setOpenId(null)
    setPages([])
  }
  const styleOf = (kind: string) =>
    ({
      Heading: 'text-xl font-semibold',
      'To-do': 'ps-6',
      Callout: 'rounded-(--radius-sm) bg-muted px-3 py-2',
      Quote: 'border-s-2 border-ink ps-3 italic',
      'Bulleted list': 'ps-6',
    })[kind] ?? ''
  return (
    <div className="h-full overflow-auto bg-surface">
      <article className="mx-auto flex max-w-xl flex-col gap-1 px-6 py-6 text-sm leading-relaxed">
        {blocks.map((b) => (
          <div key={b.id} className="group relative flex items-start gap-1">
            <Popover open={openId === b.id} onOpenChange={(o) => (setOpenId(o ? b.id : null), setPages([]))}>
              <PopoverTrigger
                aria-label={`Block actions: ${b.text.slice(0, 30)}`}
                data-part="Trigger"
                className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-(--radius-sm) text-ink-3 opacity-0 hover:bg-muted group-hover:opacity-100 focus-visible:opacity-100 data-open:bg-muted data-open:opacity-100"
              >
                <I name="drag" size={14} />
              </PopoverTrigger>
              <PopoverContent side="left" align="start" sideOffset={4} data-part="Menu surface" className="w-64 p-0 shadow-(--shadow-pop)">
                <Command pages={pages} onPagesChange={setPages} onAction={(v) => run(b.id, v)} className="w-full border-0">
                  <div data-part="Menu search">
                    <I name="search" size={14} />
                    <CommandInput aria-label="Search actions" placeholder={pages.length ? 'Turn into…' : 'Search actions…'} className="h-9 text-sm" />
                  </div>
                  <CommandEmpty>No results</CommandEmpty>
                  <CommandList className="max-h-72 overflow-auto p-1">
                    <CommandPage>
                      <CommandGroup>
                        <CommandGroupLabel>{b.kind}</CommandGroupLabel>
                        <CommandItem value="delete" data-part="Menu item" className="h-8 text-sm">
                          <CommandItemIcon>
                            <I name="trash" size={14} />
                          </CommandItemIcon>
                          <span className="flex-1">Delete</span>
                          <CommandShortcut data-part="Shortcut hint">Del</CommandShortcut>
                        </CommandItem>
                        <CommandItem value="duplicate" shortcut="mod+d" data-part="Menu item" className="h-8 text-sm">
                          <CommandItemIcon>
                            <I name="copy" size={14} />
                          </CommandItemIcon>
                          <span className="flex-1">Duplicate</span>
                          <CommandShortcut data-part="Shortcut hint" />
                        </CommandItem>
                        <CommandItem value="turn" page="turn" data-part="Submenu" className="h-8 text-sm">
                          <CommandItemIcon>
                            <I name="refresh" size={14} />
                          </CommandItemIcon>
                          <span className="flex-1">Turn into</span>
                          <I name="chevronRight" size={14} className="text-ink-3" />
                        </CommandItem>
                        <CommandItem value="link" data-part="Menu item" className="h-8 text-sm">
                          <CommandItemIcon>
                            <I name="link" size={14} />
                          </CommandItemIcon>
                          <span className="flex-1">Copy link to block</span>
                        </CommandItem>
                      </CommandGroup>
                      <CommandSeparator data-part="Group divider" />
                      <CommandGroup>
                        <CommandGroupLabel>Colour</CommandGroupLabel>
                        <CommandItem value="color-default" className="h-8 text-sm">
                          <span className="grid size-5 place-items-center rounded-(--radius-sm) border border-line text-xs">A</span>
                          Default
                        </CommandItem>
                        <CommandItem value="color-highlight" className="h-8 text-sm">
                          <span className="grid size-5 place-items-center rounded-(--radius-sm) bg-accent-soft text-xs">A</span>
                          Highlight
                        </CommandItem>
                      </CommandGroup>
                    </CommandPage>
                    <CommandPage value="turn">
                      {TURN_INTO.map(([k, ic]) => (
                        <CommandItem key={k} value={`turn:${k}`} label={k} data-part="Menu item" className="h-8 text-sm">
                          <CommandItemIcon>
                            <I name={ic} size={14} />
                          </CommandItemIcon>
                          <span className="flex-1">{k}</span>
                          {k === b.kind && <I name="check" size={14} aria-label="Current" />}
                        </CommandItem>
                      ))}
                    </CommandPage>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            <div className={cx('relative min-w-0 flex-1', styleOf(b.kind))}>
              {b.kind === 'To-do' && (
                <Checkbox aria-label={b.text} defaultChecked={b.id === 't1'} className="absolute start-0 top-0.5 size-4">
                  <CheckboxIndicator>
                    <I name="check" size={12} />
                  </CheckboxIndicator>
                </Checkbox>
              )}
              {b.kind === 'Bulleted list' && <span aria-hidden="true" className="absolute start-2 top-2 size-1.5 rounded-full bg-ink" />}
              {b.text}
            </div>
          </div>
        ))}
      </article>
    </div>
  )
}

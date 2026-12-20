import { useMemo, useState } from 'react'
import { columnFilteringFeature, createColumnHelper, createFilteredRowModel, tableFeatures, useTable } from '@tanstack/react-table'
import type { FilterFn } from '@tanstack/react-table'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Field, FieldError, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { Ava, Badge, Btn, I, INLINE, IconBtn, PEOPLE, btn, cx } from './_kit'
import type { IconName } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Opt = string | { value: string; label: string; note?: string }
const val = (o: Opt) => (typeof o === 'string' ? o : o.value)

/** A compact ui-sdk Select. Options can carry a one-line note shown in the list. */
function Pick({ items, value, onValueChange, label, className, disabled }: { items: readonly Opt[]; value: string; onValueChange: (v: string) => void; label: string; className?: string; disabled?: boolean }) {
  return (
    <Select value={value} onValueChange={(v) => v && onValueChange(v as string)} disabled={disabled}>
      <SelectTrigger aria-label={label} className={cx('h-7 min-w-0 text-sm', className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="text-sm">
        {items.map((o) => (
          <SelectItem key={val(o)} value={val(o)} label={typeof o === 'string' ? o : o.label}>
            <span className="flex min-w-0 flex-col">
              <span>{typeof o === 'string' ? o : o.label}</span>
              {typeof o !== 'string' && o.note && <span className="text-xs text-ink-3">{o.note}</span>}
            </span>
            <SelectItemIndicator />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** Appears only after a change; one primary action. */
function SaveBar({ count, onDiscard, onSave, saved }: { count: number; onDiscard: () => void; onSave: () => void; saved?: boolean }) {
  if (!count)
    return saved ? (
      <div role="status" className="flex h-11 shrink-0 items-center gap-1.5 border-t border-line bg-surface px-4 text-xs text-ink-2">
        <I name="checkCircle" size={14} /> Changes saved
      </div>
    ) : null
  return (
    <div data-part="Save bar" className="flex h-11 shrink-0 items-center gap-2 border-t border-line bg-surface px-4">
      <Dot />
      <span className="min-w-0 flex-1 truncate text-sm">
        {count} unsaved {count === 1 ? 'change' : 'changes'}
      </span>
      <Btn size="sm" variant="ghost" onClick={onDiscard}>Discard</Btn>
      <Btn size="sm" variant="primary" onClick={onSave}>Save changes</Btn>
    </div>
  )
}

const Dot = () => <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />

function Box({ checked, onChange, label, disabled }: { checked: boolean; onChange?: (c: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <Checkbox data-part="Permission checkbox" aria-label={label} checked={checked} disabled={disabled} onCheckedChange={(c) => onChange?.(c === true)}>
      <CheckboxIndicator />
    </Checkbox>
  )
}

/* ── Variation: Permission table ─────────────────────────────────────── */

const PERMS: [string, [string, string][]][] = [
  ['Projects', [['create', 'Create projects'], ['archive', 'Archive projects'], ['delete', 'Delete projects']]],
  ['Issues', [['edit', 'Edit any issue'], ['bulk', 'Bulk edit'], ['export', 'Export to CSV']]],
  ['Members', [['invite', 'Invite members'], ['roles', 'Change roles']]],
  ['Billing', [['invoices', 'View invoices'], ['plan', 'Change plan']]],
]
const ROLES = ['Admin', 'Member', 'Guest', 'Finance'] as const
type Role = (typeof ROLES)[number]
const START: Record<Role, string[]> = {
  Admin: PERMS.flatMap(([, p]) => p.map(([k]) => k)),
  Member: ['create', 'archive', 'edit', 'bulk', 'export', 'invite'],
  Guest: ['edit'],
  Finance: ['invoices', 'plan'],
}
/** Finance is a custom role based on Member: it inherits Member's grants unless overridden. */
const BASE: Partial<Record<Role, Role>> = { Finance: 'Member' }

/** TanStack rows: one per permission area, its permissions as sub-rows; one column per role. */
type PermRow = { id: string; label: string; group?: true; children?: PermRow[] }
const PERM_ROWS: PermRow[] = PERMS.map(([g, p]) => ({ id: g, label: g, group: true, children: p.map(([k, label]) => ({ id: k, label })) }))
const permFeatures = tableFeatures({ columnFilteringFeature, filteredRowModel: createFilteredRowModel() })
/** Matches permission labels only; an area stays while any of its permissions match. */
const labelMatch: FilterFn<typeof permFeatures, PermRow> = (row, _id, q: string) => !row.original.group && row.original.label.toLowerCase().includes(q.trim().toLowerCase())
const pc = createColumnHelper<typeof permFeatures, PermRow>()
const PERM_COLUMNS = pc.columns([pc.accessor('label', { header: 'Permission', filterFn: labelMatch }), ...ROLES.map((r) => pc.display({ id: r, header: r }))])

/** Variation: Permission table. Permissions as rows, a column per role, with an inherited marker for a custom role. */
export function PermissionTable() {
  const [saved, setSaved] = useState(START)
  const [grants, setGrants] = useState(START)
  const [overrides, setOverrides] = useState<Record<string, boolean>>({})
  const [query, setQuery] = useState('')
  const [justSaved, setJustSaved] = useState(false)
  const has = (r: Role, k: string): { on: boolean; inherited: boolean } => {
    const base = BASE[r]
    const key = `${r}:${k}`
    if (base && !(key in overrides)) return { on: grants[base].includes(k) || grants[r].includes(k), inherited: grants[base].includes(k) && !grants[r].includes(k) }
    return { on: key in overrides ? overrides[key] : grants[r].includes(k), inherited: false }
  }
  const toggle = (r: Role, k: string, on: boolean) => {
    setJustSaved(false)
    if (BASE[r]) setOverrides((o) => ({ ...o, [`${r}:${k}`]: on }))
    else setGrants((g) => ({ ...g, [r]: on ? [...g[r], k] : g[r].filter((x) => x !== k) }))
  }
  const changes = ROLES.reduce((n, r) => n + PERMS.flatMap(([, p]) => p).filter(([k]) => grants[r].includes(k) !== saved[r].includes(k)).length, 0) + Object.entries(overrides).filter(([key, on]) => {
      const [r, k] = key.split(':') as [Role, string]
      return on !== (grants[BASE[r]!].includes(k) || grants[r].includes(k))
    }).length
  const columnFilters = useMemo(() => [{ id: 'label', value: query }], [query])
  const table = useTable({ features: permFeatures, columns: PERM_COLUMNS, data: PERM_ROWS, getRowId: (r) => r.id, getSubRows: (r) => r.children, filterFromLeafRows: true, state: { columnFilters } })
  const groups = table.getRowModel().rows
  const colCount = table.getAllLeafColumns().length
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-4 py-2.5">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Roles and permissions</h2>
        <div className="relative w-40 @md:w-52">
          <I name="search" size={14} className="pointer-events-none absolute start-2.5 top-2 text-ink-3" />
          <Input aria-label="Search permissions" placeholder="Search permissions" value={query} onValueChange={setQuery} className="h-8 ps-8 text-sm" />
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full table-fixed border-collapse text-sm">
          <thead className="sticky top-0 z-10 bg-surface">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id} className="border-b border-line">
                {hg.headers.map((h) => {
                  const r = h.column.id as Role
                  return h.column.id === 'label' ? (
                    <th key={h.id} scope="col" className="px-4 py-2 text-start align-middle text-xs font-medium text-ink-3">
                      <table.FlexRender header={h} />
                      <span className="ms-2 hidden items-center gap-1 font-normal @lg:inline-flex">
                        <I name="circleDot" size={12} /> from Member
                      </span>
                    </th>
                  ) : (
                    <th key={h.id} data-part="Role columns" scope="col" className="w-14 py-2 text-center align-middle text-xs font-semibold @md:w-24">
                      <span className="flex flex-col items-center">
                        <span className="truncate"><table.FlexRender header={h} /></span>
                        <span className="hidden text-xs font-normal text-ink-3 @md:block">{r === 'Admin' ? 'All access' : BASE[r] ? 'Custom' : 'Built-in'}</span>
                      </span>
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          {groups.map((g) => (
            <tbody key={g.id}>
              <tr>
                <th colSpan={colCount} scope="colgroup" className="bg-paper px-4 py-1.5 text-start text-xs font-medium text-ink-3">{g.original.label}</th>
              </tr>
              {g.subRows.map((row) => (
                <tr key={row.id} data-part="Permission rows" className="h-9 border-b border-line">
                  {row.getAllCells().map((cell) => {
                    if (cell.column.id === 'label')
                      return (
                        <th key={cell.id} scope="row" className="truncate px-4 text-start align-middle font-normal">
                          <table.FlexRender cell={cell} />
                        </th>
                      )
                    const r = cell.column.id as Role
                    const { on, inherited } = has(r, row.id)
                    return (
                      <td key={cell.id} className="text-center align-middle">
                        <span className="relative inline-flex items-center">
                          <Box label={`${r}: ${row.original.label}`} checked={on} disabled={r === 'Admin'} onChange={(c) => toggle(r, row.id, c)} />
                          {inherited && (
                            <span data-part="Inherited indicator" className="absolute -end-4 text-ink-3" title="Inherited from Member">
                              <I name="circleDot" size={12} />
                              <span className="sr-only">Inherited from Member</span>
                            </span>
                          )}
                          {r === 'Admin' && <I name="lock" size={12} className="absolute -end-4 text-ink-3" />}
                        </span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
        {!groups.length && <p className="px-4 py-6 text-sm text-ink-3">No permissions match “{query}”.</p>}
      </div>
      <SaveBar
        count={changes}
        saved={justSaved}
        onDiscard={() => (setGrants(saved), setOverrides({}))}
        onSave={() => {
          const merged = { ...grants }
          for (const [key, on] of Object.entries(overrides)) {
            const [r, k] = key.split(':') as [Role, string]
            merged[r] = on ? [...new Set([...merged[r], k])] : merged[r].filter((x) => x !== k)
          }
          setGrants(merged)
          setSaved(merged)
          setOverrides({})
          setJustSaved(true)
        }}
      />
    </div>
  )
}

/* ── Variation: Member role list ─────────────────────────────────────── */

const TEAM_ROLES = [
  { value: 'Owner', label: 'Owner', note: 'Billing, members and every project' },
  { value: 'Member', label: 'Member', note: 'Create and edit projects' },
  { value: 'Viewer', label: 'Viewer', note: 'Read-only access' },
  { value: 'Billing', label: 'Billing', note: 'Invoices and plan only' },
]

/** Variation: Member role list. Invite with a role on one row; each person has one role select. */
export function MemberRoleList() {
  const [members, setMembers] = useState(PEOPLE.slice(0, 6).map((p, i) => ({ ...p, access: i === 0 ? 'Owner' : i === 4 ? 'Viewer' : i === 5 ? 'Billing' : 'Member' })))
  const [invites, setInvites] = useState([{ email: 'ines@acme.dev', access: 'Member', expires: 'in 6 days' }])
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Member')
  const [err, setErr] = useState('')
  const [note, setNote] = useState('')
  const invite = () => {
    const e = email.trim().toLowerCase()
    if (!/^\S+@\S+\.\S+$/.test(e)) return setErr('Enter an email like name@company.com.')
    if (members.some((m) => m.email === e) || invites.some((i) => i.email === e)) return setErr('This person is already on the team.')
    setInvites((x) => [{ email: e, access: role, expires: 'in 7 days' }, ...x])
    setEmail('')
    setErr('')
    setNote(`Invitation sent to ${e}.`)
  }
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="shrink-0 border-b border-line px-4 py-3">
        <h2 className="text-sm font-semibold">Team members</h2>
        <form
          className="mt-2 flex flex-wrap items-start gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            invite()
          }}
        >
          <Field invalid={err ? true : undefined} className="min-w-0 flex-1 basis-48 gap-1">
            <FieldLabel className="sr-only">Email</FieldLabel>
            <Input placeholder="Email address" value={email} onValueChange={(v) => (setEmail(v), setErr(''))} className="h-8 text-sm" />
            {err && (
              <FieldError match className="flex items-center gap-1 text-xs">
                <I name="alert" size={12} /> {err}
              </FieldError>
            )}
          </Field>
          <Pick label="Role for new member" items={TEAM_ROLES.slice(1)} value={role} onValueChange={setRole} className="h-8 w-28" />
          <Btn type="submit" variant="primary">Invite</Btn>
        </form>
        {note && <p role="status" className="mt-1.5 text-xs text-ink-3">{note}</p>}
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <ul data-part="Member list" aria-label="Members" className="divide-y divide-line">
          {members.map((m, i) => (
            <li key={m.email} className="flex h-12 items-center gap-3 px-4">
              <Ava name={m.name} size="md" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {m.name} {i === 0 && <span className="font-normal text-ink-3">(you)</span>}
                </span>
                <span className="block truncate text-xs text-ink-3">{m.email}</span>
              </span>
              <Pick
                label={`Role for ${m.name}`}
                items={TEAM_ROLES}
                value={m.access}
                disabled={i === 0}
                onValueChange={(v) => {
                  setMembers((x) => x.map((y) => (y.email === m.email ? { ...y, access: v } : y)))
                  setNote(`${m.name} is now ${v}.`)
                }}
                className="w-24 @md:w-28"
              />
              <IconBtn size="sm" label={`Remove ${m.name}`} icon="x" disabled={i === 0} onClick={() => setMembers((x) => x.filter((y) => y.email !== m.email))} />
            </li>
          ))}
        </ul>
        <h3 className="bg-paper px-4 py-1.5 text-xs font-medium text-ink-3">Pending invitations · {invites.length}</h3>
        <ul aria-label="Pending invitations" className="divide-y divide-line">
          {invites.map((v) => (
            <li key={v.email} className="flex h-11 items-center gap-3 px-4 text-sm">
              <span className="grid size-8 place-items-center rounded-full border border-dashed border-line-strong text-ink-3">
                <I name="mail" size={14} />
              </span>
              <span className="min-w-0 flex-1 truncate">{v.email}</span>
              <span className="hidden text-xs text-ink-3 @md:inline">Expires {v.expires}</span>
              <Badge tone="outline">{v.access}</Badge>
              <IconBtn size="sm" label={`Revoke invitation for ${v.email}`} icon="x" onClick={() => setInvites((x) => x.filter((y) => y.email !== v.email))} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ── Variation: Share dialog ─────────────────────────────────────────── */

/** Variation: Share dialog. Invite with a role, see who has access and why, set link reach. */
export function ShareDialog() {
  const [people, setPeople] = useState([
    { name: 'Maya Chen', email: 'maya@northwind.io', access: 'Owner' },
    { name: 'Jonas Weber', email: 'jonas@northwind.io', access: 'Can edit' },
    { name: 'Aiko Tanaka', email: 'aiko@northwind.io', access: 'Can view' },
  ])
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Can edit')
  const [err, setErr] = useState('')
  const [reach, setReach] = useState('Anyone at Northwind')
  const [linkRole, setLinkRole] = useState('Can view')
  const [copied, setCopied] = useState(false)
  const add = () => {
    const e = email.trim().toLowerCase()
    if (!/^\S+@\S+\.\S+$/.test(e)) return setErr('Enter a valid email address.')
    if (people.some((p) => p.email === e)) return setErr('Already has access.')
    const known = PEOPLE.find((p) => p.email === e)
    setPeople((x) => [...x, { name: known?.name ?? e.split('@')[0], email: e, access: role }])
    setEmail('')
    setErr('')
  }
  const reachIcon: Record<string, IconName> = { Restricted: 'lock', 'Anyone at Northwind': 'users', 'Anyone with the link': 'globe' }
  return (
    <div className="relative h-full overflow-hidden bg-paper">
      <Dialog defaultOpen modal="trap-focus">
        <div className="flex h-full flex-col">
          <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-surface px-4">
            <I name="doc" size={16} className="text-ink-3" />
            <span className="min-w-0 flex-1 truncate text-sm font-semibold">Q1 launch plan</span>
            <DialogTrigger className={btn('primary', 'sm', 'w-max')}>
              <I name="users" size={14} /> Share
            </DialogTrigger>
          </div>
          <article className="mx-auto flex w-full max-w-xl flex-col gap-2 p-6 text-sm leading-relaxed text-ink-2">
            <h1 className="text-xl font-semibold text-ink">Q1 launch plan</h1>
            <p>Northwind Checkout ships to all EU stores on March 3, with gift cards and coupons working together for the first time.</p>
            <p>Payments owns the rollout; Support gets a briefing a week before. We pause if refund tickets rise above 2% of orders.</p>
            <h2 className="mt-2 text-sm font-semibold text-ink">Milestones</h2>
            <p>Feb 10 beta for 5 stores · Feb 24 code freeze · Mar 3 launch</p>
          </article>
        </div>
        <DialogBackdrop className={INLINE.backdrop} />
        <DialogContent inline className={cx(INLINE.center, 'flex flex-col gap-0 overflow-hidden p-0')}>
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <DialogTitle className="text-sm font-semibold">Share “Q1 launch plan”</DialogTitle>
            <DialogClose render={<IconBtn label="Close" icon="x" size="sm" />} />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-4">
            <form
              data-part="Invite field"
              className="flex items-start gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                add()
              }}
            >
              <Field invalid={err ? true : undefined} className="min-w-0 flex-1 gap-1">
                <FieldLabel className="sr-only">Add people by email</FieldLabel>
                <Input placeholder="Add people by email" value={email} onValueChange={(v) => (setEmail(v), setErr(''))} className="h-8 text-sm" />
                {err && (
                  <FieldError match className="flex items-center gap-1 text-xs">
                    <I name="alert" size={12} /> {err}
                  </FieldError>
                )}
              </Field>
              <Pick label="Access for new people" items={['Can view', 'Can comment', 'Can edit']} value={role} onValueChange={setRole} className="h-8 w-28" />
              <Btn type="submit" variant="solid">Invite</Btn>
            </form>
            <div>
              <h3 className="mb-1 text-xs font-medium text-ink-3">Who has access</h3>
              <ul data-part="Member list" className="flex flex-col">
                {people.map((p) => (
                  <li key={p.email} className="flex h-10 items-center gap-2.5">
                    <Ava name={p.name} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm">{p.name}</span>
                      <span className="block truncate text-xs text-ink-3">{p.email}</span>
                    </span>
                    {p.access === 'Owner' ? (
                      <span className="px-2 text-xs text-ink-3">Owner</span>
                    ) : (
                      <Pick
                        label={`Access for ${p.name}`}
                        items={['Can view', 'Can comment', 'Can edit', 'Remove access']}
                        value={p.access}
                        onValueChange={(v) => setPeople((x) => (v === 'Remove access' ? x.filter((y) => y.email !== p.email) : x.map((y) => (y.email === p.email ? { ...y, access: v } : y))))}
                        className="w-28 border-transparent"
                      />
                    )}
                  </li>
                ))}
                <li data-part="Inherited indicator" className="flex h-10 items-center gap-2.5">
                  <span className="grid size-6 place-items-center rounded-full bg-muted text-ink-2">
                    <I name="folder" size={12} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm">Product team</span>
                    <span className="block truncate text-xs text-ink-3">From the “Planning” folder · 12 people</span>
                  </span>
                  <span className="px-2 text-xs text-ink-3">Can edit</span>
                </li>
              </ul>
            </div>
            <div data-part="Resource scope" className="rounded-(--radius) border border-line p-3">
              <h3 className="mb-2 text-xs font-medium text-ink-3">General access</h3>
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-ink-2">
                  <I name={reachIcon[reach]} size={14} />
                </span>
                <div className="min-w-0 flex-1">
                  <Pick label="Who can open the link" items={['Restricted', 'Anyone at Northwind', 'Anyone with the link']} value={reach} onValueChange={setReach} className="-ms-2 w-auto whitespace-nowrap border-transparent font-medium" />
                  <DialogDescription className="text-xs text-ink-3">
                    {reach === 'Restricted' ? 'Only people added above can open it.' : reach === 'Anyone at Northwind' ? 'People signed in to Northwind can find and open it.' : 'Anyone on the internet with the link.'}
                  </DialogDescription>
                </div>
                {reach !== 'Restricted' && <Pick label="Link access" items={['Can view', 'Can comment', 'Can edit']} value={linkRole} onValueChange={setLinkRole} className="w-28 border-transparent" />}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-3">
            <Btn data-part="Copy link" icon={copied ? 'check' : 'link'} onClick={() => setCopied(true)}>
              {copied ? 'Link copied' : 'Copy link'}
            </Btn>
            <DialogClose className={btn('primary')}>Done</DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* ── Variation: Layered permission sets ──────────────────────────────── */

const OBJECTS = ['Accounts', 'Opportunities', 'Invoices', 'Reports'] as const
const RIGHTS = ['Read', 'Create', 'Edit', 'Delete', 'View all'] as const
type Grant = Partial<Record<(typeof OBJECTS)[number], (typeof RIGHTS)[number][]>>
const PROFILE: Grant = { Accounts: ['Read', 'Create', 'Edit'], Opportunities: ['Read'], Reports: ['Read'] }
const SETS: { name: string; about: string; grants: Grant }[] = [
  { name: 'Sales pipeline', about: 'Work deals end to end', grants: { Opportunities: ['Read', 'Create', 'Edit'], Accounts: ['Read'] } },
  { name: 'Invoice approver', about: 'Approve and void invoices', grants: { Invoices: ['Read', 'Edit'] } },
  { name: 'Report builder', about: 'Build shared reports', grants: { Reports: ['Read', 'Create', 'Edit', 'Delete'] } },
  { name: 'Data steward', about: 'See every record', grants: { Accounts: ['View all'], Opportunities: ['View all'] } },
]

type ObjRow = { object: (typeof OBJECTS)[number] }
const OBJ_ROWS: ObjRow[] = OBJECTS.map((object) => ({ object }))
const objFeatures = tableFeatures({})
const oc = createColumnHelper<typeof objFeatures, ObjRow>()
const OBJ_COLUMNS = oc.columns([oc.accessor('object', { header: 'Object' }), ...RIGHTS.map((r) => oc.display({ id: r, header: r }))])

/** Variation: Layered permission sets. A base profile plus stackable sets; the grid shows their sum and the source of each right. */
export function LayeredPermissionSets() {
  const [savedOn, setSavedOn] = useState(['Sales pipeline'])
  const [on, setOn] = useState(savedOn)
  const [justSaved, setJustSaved] = useState(false)
  const sources = (o: (typeof OBJECTS)[number], r: (typeof RIGHTS)[number]) => [
    ...(PROFILE[o]?.includes(r) ? ['Profile'] : []),
    ...SETS.filter((s) => on.includes(s.name) && s.grants[o]?.includes(r)).map((s) => s.name),
  ]
  const changes = SETS.filter((s) => on.includes(s.name) !== savedOn.includes(s.name)).length
  const objTable = useTable({ features: objFeatures, columns: OBJ_COLUMNS, data: OBJ_ROWS, getRowId: (r) => r.object })
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-2.5">
        <Ava name="Aiko Tanaka" size="md" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">Aiko Tanaka</h2>
          <p className="truncate text-xs text-ink-3">Data analyst · Profile: Standard user</p>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col @xl:flex-row">
        <section aria-labelledby="sets-h" className="shrink-0 border-b border-line p-3 @xl:w-64 @xl:overflow-auto @xl:border-e @xl:border-b-0">
          <h3 id="sets-h" className="mb-1.5 text-xs font-medium text-ink-3">Permission sets</h3>
          <div className="grid grid-cols-2 gap-1 @xl:grid-cols-1">
            <div className="flex items-center gap-2 rounded-(--radius-sm) bg-muted px-2 py-1.5">
              <I name="lock" size={14} className="text-ink-3" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">Standard user</span>
                <span className="block truncate text-xs text-ink-3">Base profile</span>
              </span>
            </div>
            {SETS.map((s) => (
              <label key={s.name} className="flex cursor-pointer items-center gap-2 rounded-(--radius-sm) px-2 py-1.5 hover:bg-muted">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{s.name}</span>
                  <span className="hidden truncate text-xs text-ink-3 @md:block">{s.about}</span>
                </span>
                <Switch checked={on.includes(s.name)} onCheckedChange={(c) => (setJustSaved(false), setOn((x) => (c ? [...x, s.name] : x.filter((y) => y !== s.name))))}>
                  <SwitchThumb />
                </Switch>
              </label>
            ))}
          </div>
        </section>
        <section aria-labelledby="eff-h" data-part="Resource scope" className="min-h-0 flex-1 overflow-auto">
          <h3 id="eff-h" className="sticky top-0 z-10 bg-surface px-4 pt-3 pb-1 text-xs font-medium text-ink-3">Effective object access</h3>
          <table className="w-full table-fixed text-sm">
            <thead>
              {objTable.getHeaderGroups().map((hg) => (
                <tr key={hg.id} className="border-b border-line">
                  {hg.headers.map((h) => (
                    <th key={h.id} scope="col" className={cx('py-1.5 align-middle text-xs font-medium text-ink-3', h.column.id === 'object' ? 'px-4 text-start' : 'w-12 text-center @md:w-16')}>
                      <objTable.FlexRender header={h} />
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {objTable.getRowModel().rows.map((row) => (
                <tr key={row.id} data-part="Permission rows" className="h-10 border-b border-line">
                  {row.getAllCells().map((cell) => {
                    if (cell.column.id === 'object')
                      return (
                        <th key={cell.id} scope="row" className="truncate px-4 text-start align-middle font-normal">
                          <objTable.FlexRender cell={cell} />
                        </th>
                      )
                    const src = sources(row.original.object, cell.column.id as (typeof RIGHTS)[number])
                    const fromSet = src.length > 0 && !src.includes('Profile')
                    return (
                      <td key={cell.id} className="text-center align-middle" title={src.length ? `Granted by ${src.join(', ')}` : 'Not granted'}>
                        {src.length ? (
                          <span
                            data-part={src.includes('Profile') ? 'Inherited indicator' : 'Permission checkbox'}
                            className={cx('inline-grid size-5 place-items-center rounded-(--radius-sm)', fromSet ? 'bg-accent-soft text-ink' : 'bg-muted text-ink-2')}
                          >
                            <I name="check" size={12} />
                            <span className="sr-only">{`Granted by ${src.join(', ')}`}</span>
                          </span>
                        ) : (
                          <span className="text-ink-3" aria-label="Not granted">–</span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="flex flex-wrap gap-x-4 gap-y-1 px-4 py-2 text-xs text-ink-3">
            <span className="inline-flex items-center gap-1.5"><span className="size-3 rounded-sm bg-muted" /> From profile</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-3 rounded-sm bg-accent-soft" /> Added by a set</span>
          </p>
        </section>
      </div>
      <SaveBar count={changes} saved={justSaved} onDiscard={() => setOn(savedOn)} onSave={() => (setSavedOn(on), setJustSaved(true))} />
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const REPO_ROLES = [
  { value: 'Read', label: 'Read', note: 'View and clone' },
  { value: 'Triage', label: 'Triage', note: 'Manage issues, no code' },
  { value: 'Write', label: 'Write', note: 'Push to branches' },
  { value: 'Maintain', label: 'Maintain', note: 'Settings, no deletes' },
  { value: 'Admin', label: 'Admin', note: 'Full control' },
]

/** GitHub: repository access, with the organisation base role above teams and people. */
export function GithubRepoRoles() {
  const [base, setBase] = useState('Read')
  const [filter, setFilter] = useState('All roles')
  const [rows, setRows] = useState([
    { name: 'platform', team: true, members: 9, access: 'Maintain' },
    { name: 'payments', team: true, members: 5, access: 'Write' },
    { name: 'Priya Raman', team: false, members: 0, access: 'Write' },
    { name: 'Lena Novak', team: false, members: 0, access: 'Admin' },
    { name: 'Sam Okafor', team: false, members: 0, access: 'Triage' },
    { name: 'Dev Patel', team: false, members: 0, access: 'Read' },
  ])
  const rank = (r: string) => REPO_ROLES.findIndex((x) => x.value === r)
  const shown = rows.filter((r) => filter === 'All roles' || r.access === filter)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div data-part="Resource scope" className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4 text-sm">
        <I name="git" size={16} className="text-ink-3" />
        <span className="truncate text-ink-2">northwind /</span>
        <span className="truncate font-semibold">checkout-service</span>
        <Badge tone="outline" icon="lock">Private</Badge>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-4">
        <div data-part="Inherited indicator" className="mb-4 flex flex-wrap items-center gap-3 rounded-(--radius) border border-line bg-paper p-3">
          <I name="layers" size={16} className="text-ink-3" />
          <div className="min-w-0 flex-1 basis-48">
            <p className="text-sm font-medium">Base role for organisation members</p>
            <p className="text-xs text-ink-3">All 48 members of northwind get at least this on every repository.</p>
          </div>
          <Pick label="Organisation base role" items={[{ value: 'None', label: 'No access' }, ...REPO_ROLES.slice(0, 3)]} value={base} onValueChange={setBase} className="w-28" />
        </div>
        <div className="flex items-center gap-2">
          <h3 className="min-w-0 flex-1 text-sm font-semibold">Manage access</h3>
          <Pick label="Filter by role" items={['All roles', ...REPO_ROLES.map((r) => r.value)]} value={filter} onValueChange={setFilter} className="w-28" />
          <Btn size="sm" variant="solid" icon="plus">Add people</Btn>
        </div>
        <ul data-part="Member list" aria-label="People and teams with access" className="mt-2 divide-y divide-line rounded-(--radius) border border-line">
          {shown.map((r) => (
            <li key={r.name} className="flex h-11 items-center gap-3 px-3">
              {r.team ? (
                <span className="grid size-6 place-items-center rounded-(--radius-sm) bg-muted text-ink-2">
                  <I name="users" size={14} />
                </span>
              ) : (
                <Ava name={r.name} size="sm" />
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{r.team ? `@northwind/${r.name}` : r.name}</span>
                <span className="block truncate text-xs text-ink-3">{r.team ? `Team · ${r.members} members` : 'Collaborator'}</span>
              </span>
              {rank(r.access) <= rank(base) && <span className="hidden text-xs text-ink-3 @md:inline">Same as base role</span>}
              <Pick label={`Role for ${r.name}`} items={REPO_ROLES} value={r.access} onValueChange={(v) => setRows((x) => x.map((y) => (y.name === r.name ? { ...y, access: v } : y)))} className="w-24 @md:w-28" />
              <IconBtn size="sm" label={`Remove ${r.name}`} icon="trash" onClick={() => setRows((x) => x.filter((y) => y.name !== r.name))} />
            </li>
          ))}
          {!shown.length && <li className="px-3 py-4 text-sm text-ink-3">Nobody has the {filter} role.</li>}
        </ul>
      </div>
    </div>
  )
}


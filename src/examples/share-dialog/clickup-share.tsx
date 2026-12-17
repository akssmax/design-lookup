import { useEffect, useState } from 'react'
import { DialogTrigger } from '@ui-sdk/react/dialog'
import { Input } from '@ui-sdk/react/input'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Ava, AvaStack, Badge, Btn, I, PEOPLE, btn, cx } from '../_kit'
import { CANDIDATES, CuRoot, Due, StatusIcon, StatusPill } from '../_clickup'
import type { StatusName } from '../_clickup'
import { DialogHeader, Modal, useDialog } from '../components/Dialog'
import { CuLocation } from '../list-view/clickup-list'

const PERMS = ['Full edit', 'Edit', 'Comment', 'View']

function Perm({ label, value, onChange, part }: { label: string; value: string; onChange: (v: string) => void; part?: string }) {
  return (
    <Select items={PERMS} value={value} onValueChange={(v) => v && onChange(v as string)}>
      <SelectTrigger data-part={part} aria-label={label} className="h-7 w-auto shrink-0 gap-1 border-transparent bg-transparent px-2 text-xs text-ink-2 hover:bg-(--cu-fill)">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="text-sm shadow-(--shadow-pop)">
        {PERMS.map((p) => (
          <SelectItem key={p} value={p} className="gap-2">
            <span className="flex-1">{p}</span>
            <SelectItemIndicator />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

type Person = { name: string; role: string; perm: string }
const START: Person[] = [
  { name: 'Jonas Weber', role: 'Hiring manager', perm: 'Full edit' },
  { name: 'Aiko Tanaka', role: 'Recruiter', perm: 'Edit' },
  { name: 'Sam Okafor', role: 'Interviewer', perm: 'Comment' },
]

/** The hiring list behind the dialog. */
function Page() {
  const groups: StatusName[] = ['Interview', 'Screening', 'Offer']
  return (
    <div className="flex h-full flex-col">
      <CuLocation
        end={
          <DialogTrigger className={btn('primary', 'sm')}>
            <I name="users" size={14} />
            Share
          </DialogTrigger>
        }
      />
      <div className="min-h-0 flex-1 overflow-auto bg-paper px-3 py-2">
        {groups.map((g) => {
          const rows = CANDIDATES.filter((c) => c.status === g)
          return (
            <section key={g} className="mb-3">
              <StatusPill name={g} count={rows.length} />
              <ul className="mt-1">
                {rows.map((c) => (
                  <li key={c.id} className="flex h-9 items-center gap-2 border-b border-line px-1 text-sm">
                    <StatusIcon name={c.status} size={14} />
                    <span className="min-w-0 flex-1 truncate">{c.name}</span>
                    <span className="hidden w-48 truncate text-xs text-ink-2 @md:block">{c.role}</span>
                    <Due c={c} className="w-14" />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export function ClickupShare({ state = 'Open' }: { state?: string }) {
  const dialog = useDialog(state !== 'Closed')
  const [invite, setInvite] = useState('')
  const [people, setPeople] = useState(START)
  const [defaultPerm, setDefaultPerm] = useState('Full edit')
  const [space, setSpace] = useState(true)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(null), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const copy = (what: string) => {
    navigator.clipboard?.writeText(`https://app.example.com/northwind/hiring/${what}`).catch(() => {})
    setCopied(what)
  }
  const add = () => {
    const v = invite.trim()
    if (!v) return
    setPeople((p) => [...p, { name: v, role: 'Invited', perm: defaultPerm }])
    setInvite('')
  }

  return (
    <CuRoot className="flex flex-col">
      <Modal state={dialog} page={<Page />} className="gap-2 overflow-auto! rounded-none! border-0! bg-transparent! shadow-none!">
        <div className="flex min-h-48 flex-col rounded-(--radius) border border-line bg-surface shadow-(--shadow-pop)">
          <DialogHeader title="Share this List" description={`Sharing List with all views · Northwind hiring`} />
          <div className="flex min-h-0 flex-col gap-3 overflow-auto px-5 pt-1 pb-4">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                add()
              }}
            >
              <Input data-part="Invite input" value={invite} onValueChange={setInvite} aria-label="Invite by name or email" placeholder="Invite by name or email" autoComplete="off" className="h-8 min-w-0 flex-1 text-sm" />
              <Btn type="submit" variant="primary">
                Invite
              </Btn>
            </form>

            <div data-part="Private link" className="flex items-center gap-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-(--radius-sm) bg-(--cu-fill) text-ink-2">
                <I name="link" size={14} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm">Private link</p>
                <p className="truncate text-xs text-ink-3">Only people with access can open it</p>
              </div>
              <Btn size="sm" icon={copied === 'list' ? 'check' : 'copy'} onClick={() => copy('list')} aria-live="polite">
                {copied === 'list' ? 'Copied' : 'Copy link'}
              </Btn>
            </div>

            <div className="flex items-center gap-2">
              <p className="min-w-0 flex-1 text-sm">Default permission</p>
              <Perm part="Default permission" label="Default permission" value={defaultPerm} onChange={setDefaultPerm} />
            </div>

            <div className="border-t border-line pt-3">
              <p id="share-with" className="mb-1 text-xs font-semibold text-ink-3">
                Share with
              </p>
              <ul data-part="Share-with tree" aria-labelledby="share-with" className="flex flex-col">
                <li className="flex min-h-10 items-center gap-2">
                  <span data-cu-c="purple" className="cu-solid grid size-6 shrink-0 place-items-center rounded-(--radius-sm)">
                    <I name="folder" size={14} />
                  </span>
                  <span className="min-w-0 truncate text-sm">Hiring space</span>
                  <span className="hidden @sm:contents"><Badge>8 members</Badge></span>
                  <span className="flex-1" />
                  <span className="hidden @md:contents"><AvaStack names={PEOPLE.map((p) => p.name)} max={3} size="xs" /></span>
                  <Switch checked={space} onCheckedChange={setSpace} aria-label="Share with everyone in Hiring space">
                    <SwitchThumb />
                  </Switch>
                </li>
                <li className="flex min-h-10 items-center gap-2">
                  <Ava name="Maya Chen" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm">Maya Chen (you)</p>
                    <p className="truncate text-xs text-ink-3">Owner</p>
                  </div>
                  <span className="px-2 text-xs text-ink-3">Full edit</span>
                </li>
                {people.map((p, i) => (
                  <li key={p.name} className="flex min-h-10 items-center gap-2">
                    <Ava name={p.name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">{p.name}</p>
                      <p className="truncate text-xs text-ink-3">{p.role}</p>
                    </div>
                    <Perm label={`Permission for ${p.name}`} value={p.perm} onChange={(v) => setPeople((xs) => xs.map((x, j) => (j === i ? { ...x, perm: v } : x)))} />
                  </li>
                ))}
              </ul>
            </div>

            <Btn data-part="Make private" icon="lock" className="self-start" disabled={!space} onClick={() => setSpace(false)}>
              {space ? 'Make private' : 'Private to people listed'}
            </Btn>
          </div>
        </div>

        <Collapsible data-part="View share card" className="shrink-0 rounded-(--radius) border border-line bg-surface shadow-(--shadow-pop)">
          <CollapsibleTrigger className="group flex h-11 w-full items-center gap-2 border-0 bg-transparent px-5 text-start text-sm font-medium hover:bg-(--cu-hover)">
            <I name="eye" size={14} className="text-ink-3" />
            <span className="flex-1">
              Share this view <span className="font-normal text-ink-3">(single view)</span>
            </span>
            <I name="chevronRight" size={14} className="text-ink-3 transition-transform duration-150 group-data-open:rotate-90 motion-reduce:transition-none" />
          </CollapsibleTrigger>
          <CollapsiblePanel className="px-5 pb-3">
            <div className="flex items-center gap-2">
              <p className={cx('min-w-0 flex-1 truncate text-xs text-ink-2')}>People with the link see only the List view, not the other views.</p>
              <Btn size="sm" icon={copied === 'view' ? 'check' : 'copy'} onClick={() => copy('view')}>
                {copied === 'view' ? 'Copied' : 'Copy link'}
              </Btn>
            </div>
          </CollapsiblePanel>
        </Collapsible>
      </Modal>
    </CuRoot>
  )
}

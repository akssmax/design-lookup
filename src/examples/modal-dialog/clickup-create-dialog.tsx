/**
 * Pattern as seen in ClickUp: one Create dialog for many object types. Tabs switch Task / Doc / Reminder /
 * Whiteboard / Dashboard; only a location and a name are needed; properties are one-click chips, not form fields;
 * a split button creates, with "and open" / "and start another" in its menu.
 */
import { useState } from 'react'
import { DialogTitle } from '@ui-sdk/react/dialog'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Btn, I, IconBtn, btn, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import { DialogFooter, Modal, useDialog } from '../components/Dialog'
import { CuFrame, CuSpacePage, CuTopBar } from '../components/clickup'

type Kind = 'Task' | 'Doc' | 'Reminder' | 'Whiteboard' | 'Dashboard'
const KINDS: [Kind, IconName, string][] = [
  ['Task', 'checkCircle', "Task name or type '/' for commands"],
  ['Doc', 'doc', 'Name this Doc'],
  ['Reminder', 'clock', 'Remind me to…'],
  ['Whiteboard', 'grid', 'Name this Whiteboard'],
  ['Dashboard', 'dashboard', 'Name this Dashboard'],
]
const CHIPS: Record<Kind, [string, IconName, string[]][]> = {
  Task: [
    ['Status', 'circleDashed', ['To do', 'In progress', 'In review', 'Done']],
    ['Assignee', 'user', ['Unassigned', 'Maya Chen', 'Tomás Ortega', 'Dev Patel']],
    ['Due date', 'calendar', ['No date', 'Today', 'Tomorrow', 'Next week']],
    ['Priority', 'flag', ['No priority', 'Urgent', 'High', 'Normal', 'Low']],
    ['Tags', 'tag', ['No tags', 'launch', 'web', 'email']],
  ],
  Doc: [
    ['Sharing', 'users', ['Workspace', 'Private']],
    ['Template', 'layers', ['Blank', 'Brief', 'Meeting notes']],
  ],
  Reminder: [
    ['When', 'clock', ['Tomorrow 9:00', 'Today 17:00', 'Next Monday']],
    ['For', 'user', ['Me', 'Maya Chen', 'Dev Patel']],
  ],
  Whiteboard: [['Sharing', 'users', ['Workspace', 'Private']]],
  Dashboard: [
    ['Sharing', 'users', ['Workspace', 'Private']],
    ['Template', 'layers', ['Blank', 'Sprint', 'Campaign']],
  ],
}
const LOCATIONS = ['Marketing › Q1 launch', 'Marketing › Campaigns', 'Product › Roadmap', 'Personal List']
const CHIP = 'flex h-7 w-auto items-center gap-1.5 rounded-(--radius-sm) border border-line bg-surface px-2 text-xs font-medium text-ink-2 hover:bg-(--cu-fill) data-open:bg-(--cu-fill)'

function Chip({ label, icon, items }: { label: string; icon: IconName; items: string[] }) {
  return (
    <Select items={items.map((v) => ({ value: v, label: v }))} defaultValue={items[0]}>
      <SelectTrigger aria-label={label} className={CHIP}>
        <I name={icon} size={14} />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((v) => (
          <SelectItem key={v} value={v} className="text-sm">
            {v}
            <SelectItemIndicator className="ms-auto">
              <I name="check" size={14} />
            </SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function ClickupCreateDialog({ state }: { state?: string }) {
  const dialog = useDialog(state !== 'Closed')
  const [kind, setKind] = useState<Kind>('Task')
  const [name, setName] = useState(state === 'Closed' ? '' : 'Book venue for partner day')
  const [made, setMade] = useState<string | null>(null)
  const ph = KINDS.find((k) => k[0] === kind)?.[2]
  const create = (then: 'close' | 'another' | 'open' = 'close') => {
    if (!name.trim()) return
    setMade(`${kind} “${name.trim()}” created in Marketing › Q1 launch${then === 'open' ? ', opening it' : ''}.`)
    setName('')
    if (then !== 'another') dialog.setOpen(false)
  }
  return (
    <CuFrame>
      <Modal
        state={dialog}
        size="lg"
        initialFocus='[data-part="Name field"]'
        page={
          <>
            <CuTopBar />
            <div className="relative flex min-h-0 flex-1 px-1.5 pb-1.5">
              <CuSpacePage className="flex-1" shown={3} />
              <div className="absolute end-4 bottom-4 flex items-center gap-2">
                {made && (
                  <p role="status" className="rounded-(--radius) bg-ink px-3 py-1.5 text-xs text-paper shadow-(--shadow-pop)">
                    {made}
                  </p>
                )}
                <Btn variant="primary" icon="plus" onClick={() => dialog.setOpen(true)} aria-keyshortcuts="T">
                  Create
                </Btn>
              </div>
            </div>
          </>
        }
      >
        <DialogTitle className="sr-only">Create {kind}</DialogTitle>
        <div className="flex items-center gap-1 border-b border-line ps-3 pe-1">
          <SegmentedControl
            aria-label="Object type"
            data-part="Object type tabs"
            value={kind}
            onValueChange={(v) => v && setKind(v as Kind)}
            className="flex min-w-0 gap-0.5 overflow-x-auto border-0 bg-transparent p-0"
          >
            {KINDS.map(([k, icon]) => (
              <SegmentedControlItem
                key={k}
                value={k}
                className="relative flex h-10 shrink-0 items-center gap-1.5 rounded-none border-0 bg-transparent px-2 text-xs font-medium text-ink-2 hover:text-ink data-checked:text-ink data-checked:after:absolute data-checked:after:inset-x-2 data-checked:after:bottom-0 data-checked:after:h-0.5 data-checked:after:rounded-full data-checked:after:bg-accent"
              >
                <I name={icon} size={14} />
                {k}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <span className="flex-1" />
          <IconBtn size="sm" label="Close" icon="x" onClick={() => dialog.setOpen(false)} />
        </div>
        <form
          className="flex min-h-0 flex-col gap-3 overflow-auto px-4 pt-3 pb-2"
          onSubmit={(e) => {
            e.preventDefault()
            create()
          }}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <div data-part="Location chip">
              <Chip label="Location" icon="list" items={LOCATIONS} />
            </div>
            {kind === 'Task' && <Chip label="Task type" icon="task" items={['Task', 'Milestone', 'Bug']} />}
          </div>
          <Input
            data-part="Name field"
            aria-label={`${kind} name`}
            value={name}
            onValueChange={setName}
            placeholder={ph}
            autoComplete="off"
            className="h-10 border-0 bg-transparent px-0 text-lg font-semibold text-ink shadow-none outline-none placeholder:text-ink-3"
          />
          {kind !== 'Reminder' && (
            <p className="text-sm text-ink-3">
              Add description, or{' '}
              <a href="#" onClick={prevent} className="text-(--cu-link) no-underline hover:underline">
                write with AI
              </a>
            </p>
          )}
          <div data-part="Attribute chips" className="flex flex-wrap gap-1.5">
            {CHIPS[kind].map(([l, icon, items]) => (
              <Chip key={`${kind}-${l}`} label={l} icon={icon} items={items} />
            ))}
          </div>
        </form>
        <DialogFooter className="items-center border-t border-line pt-2.5 pb-2.5">
          <Btn size="sm" variant="ghost" icon="layers" className="me-auto">
            Templates
          </Btn>
          <span className="hidden items-center gap-1 text-xs text-ink-3 @md:flex">
            <I name="eye" size={14} /> 2 watching
          </span>
          <div data-part="Create split button" className="flex">
            <Btn size="sm" variant="primary" disabled={!name.trim()} onClick={() => create()} className="rounded-e-none">
              Create {kind}
            </Btn>
            <Menu>
              <MenuTrigger aria-label="More create options" disabled={!name.trim()} className={btn('primary', 'sm', cx('w-7 min-w-0 rounded-s-none border-s-(--accent-ink)/30 px-0'))}>
                <I name="chevronDown" size={14} />
              </MenuTrigger>
              <MenuContent align="end" className="min-w-52">
                <MenuItem onClick={() => create('open')} className="text-sm">
                  Create and open
                </MenuItem>
                <MenuItem onClick={() => create('another')} className="text-sm">
                  Create and start another
                </MenuItem>
              </MenuContent>
            </Menu>
          </div>
        </DialogFooter>
      </Modal>
    </CuFrame>
  )
}

import { useState } from 'react'
import type { ReactNode } from 'react'
import { Menu, MenuCheckboxItem, MenuContent, MenuItem, MenuItemIndicator, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@ui-sdk/react/toolbar'
import { Ava, I, PEOPLE, cx } from '../_kit'
import type { IconName } from '../_kit'
import { STATUSES, StatusIcon } from '../_clickup'
import type { StatusName } from '../_clickup'
import { CuGroupedFrame, CuGroupedList, useRows } from '../list-view/clickup-list'

const BTN = 'cu-inverse-hover inline-flex h-8 min-w-8 justify-center border-0 bg-transparent text-current shrink-0 items-center gap-1.5 rounded-(--radius-sm) px-2 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-(--focus) data-open:bg-(--cu-fill-pressed)'
const ITEM = 'flex h-8 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-xs font-medium text-ink outline-none data-highlighted:bg-muted'
const SURFACE = 'w-56 rounded-(--radius) border border-line bg-surface p-1 text-ink shadow-(--shadow-pop)'

/** Icon and label; the label hides as the frame narrows, and the icon keeps an accessible name. */
function Label({ icon, children, wide }: { icon: IconName; children: string; wide?: boolean }) {
  return (
    <>
      <I name={icon} size={14} />
      <span className={cx('hidden', wide ? '@5xl:inline' : '@3xl:inline')}>{children}</span>
    </>
  )
}

function MenuAction({ icon, label, wide, children, part }: { icon: IconName; label: string; wide?: boolean; children: ReactNode; part?: string }) {
  return (
    <Menu>
      <ToolbarButton render={<MenuTrigger />} aria-label={label} data-part={part ?? 'Bulk action buttons'} className={BTN}>
        <Label icon={icon} wide={wide}>
          {label}
        </Label>
      </ToolbarButton>
      <MenuContent side="top" className={SURFACE}>
        {children}
      </MenuContent>
    </Menu>
  )
}

export function ClickupBulkToolbar() {
  const [rows, setRows, add] = useRows()
  const [sel, setSel] = useState(['NW-202', 'NW-206'])
  const [notify, setNotify] = useState(true)
  const [note, setNote] = useState('')
  const n = sel.length
  const done = (msg: string) => setNote(`${msg} ${n} ${n === 1 ? 'task' : 'tasks'}${notify ? ', assignees notified' : ''}`)
  const setStatus = (s: StatusName) => {
    setRows((r) => r.map((x) => (sel.includes(x.id) ? { ...x, status: s } : x)))
    done(`Moved to ${s}:`)
  }
  const setOwner = (name: string) => {
    setRows((r) => r.map((x) => (sel.includes(x.id) ? { ...x, owner: name } : x)))
    done(`Assigned to ${name}:`)
  }
  const remove = () => {
    setRows((r) => r.filter((x) => !sel.includes(x.id)))
    done('Deleted')
    setSel([])
  }
  return (
    <CuGroupedFrame>
      <CuGroupedList rows={rows} selected={sel} onSelected={setSel} onAdd={add} />
      <p role="status" className="pointer-events-none absolute bottom-16 inset-x-0 text-center text-xs text-ink-3">
        {note}
      </p>
      {n > 0 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4">
          <Toolbar
            aria-label="Bulk actions"
            data-part="Bulk Action Toolbar"
            onKeyDown={(e) => e.key === 'Escape' && setSel([])}
            className="cu-inverse pointer-events-auto shadow-(--shadow-pop) flex min-w-0 items-center gap-0.5 overflow-x-auto rounded-(--radius) p-1"
          >
            <span data-part="Selection count" className="flex h-8 shrink-0 items-center gap-1 ps-2 text-xs font-semibold whitespace-nowrap">
              {n} {n === 1 ? 'task' : 'tasks'} selected
            </span>
            <ToolbarButton aria-label="Clear selection" data-part="Clear selection" onClick={() => setSel([])} className={cx(BTN, 'size-8 px-0')}>
              <I name="x" size={14} />
            </ToolbarButton>
            <ToolbarSeparator className="mx-1 h-5 w-px bg-(--cu-fill-hover)" />
            <ToolbarButton aria-label="Ask AI about the selection" data-part="Bulk action buttons" onClick={() => setNote(`AI is summarising ${n} candidates…`)} className={BTN}>
              <Label icon="sparkle">AI</Label>
            </ToolbarButton>
            <MenuAction icon="circleHalf" label="Status">
              {STATUSES.map((s) => (
                <MenuItem key={s.name} value={s.name} onSelect={() => setStatus(s.name)} className={ITEM}>
                  <StatusIcon name={s.name} size={14} />
                  {s.name}
                </MenuItem>
              ))}
            </MenuAction>
            <MenuAction icon="users" label="Assignees">
              {PEOPLE.slice(0, 5).map((p) => (
                <MenuItem key={p.name} value={p.name} onSelect={() => setOwner(p.name)} className={ITEM}>
                  <Ava name={p.name} size="xs" />
                  {p.name}
                </MenuItem>
              ))}
            </MenuAction>
            <ToolbarButton aria-label="Dates" data-part="Bulk action buttons" className={BTN}>
              <Label icon="calendar">Dates</Label>
            </ToolbarButton>
            <span className="hidden @4xl:contents"><ToolbarButton aria-label="Custom fields" data-part="Bulk action buttons" className={BTN}>
              <Label icon="sliders" wide>
                Custom fields
              </Label>
            </ToolbarButton></span>
            <span className="hidden @4xl:contents"><ToolbarButton aria-label="Tags" data-part="Bulk action buttons" className={BTN}>
              <Label icon="tag" wide>
                Tags
              </Label>
            </ToolbarButton></span>
            <span className="hidden @2xl:contents"><ToolbarButton aria-label="Move or add to another list" data-part="Bulk action buttons" className={BTN}>
              <Label icon="arrowRight" wide>
                Move/Add
              </Label>
            </ToolbarButton></span>
            <span className="hidden @2xl:contents">
              <ToolbarButton aria-label="Duplicate" data-part="Bulk action buttons" onClick={() => done('Duplicated')} className={BTN}>
                <I name="copy" size={14} />
              </ToolbarButton>
            </span>
            <ToolbarButton aria-label="Delete" data-part="Bulk action buttons" onClick={remove} className={BTN}>
              <I name="trash" size={14} />
            </ToolbarButton>
            <MenuAction icon="more" label="More" part="More actions menu">
              <MenuCheckboxItem value="notify" checked={notify} onCheckedChange={setNotify} data-part="Send notifications" className={ITEM}>
                <I name="bell" size={14} className="text-ink-3" />
                Send notifications
                <MenuItemIndicator className="ms-auto">
                  <I name="check" size={14} />
                </MenuItemIndicator>
              </MenuCheckboxItem>
              <MenuSeparator className="my-1 h-px bg-line" />
              <MenuItem value="merge" onSelect={() => done('Merged')} className={ITEM}>
                <I name="git" size={14} className="text-ink-3" />
                Merge
              </MenuItem>
              <MenuItem value="subtasks" onSelect={() => done('Converted to subtasks:')} className={ITEM}>
                <I name="list" size={14} className="text-ink-3" />
                Convert to subtasks
              </MenuItem>
              <MenuItem value="archive" onSelect={() => done('Archived')} className={ITEM}>
                <I name="archive" size={14} className="text-ink-3" />
                Archive
              </MenuItem>
            </MenuAction>
          </Toolbar>
        </div>
      )}
    </CuGroupedFrame>
  )
}

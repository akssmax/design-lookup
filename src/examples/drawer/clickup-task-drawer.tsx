/**
 * Pattern as seen in ClickUp: in sidebar mode a task docks on the right with no scrim, so the list stays usable;
 * Switch layout flips it between sidebar, modal and full screen, and the choice sticks for the next task.
 */
import { useState } from 'react'
import { DialogTitle } from '@ui-sdk/react/dialog'
import { Menu, MenuContent, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { I, IconBtn, cx } from '../_kit'
import { Modal, useDialog } from '../components/Dialog'
import { PropertyList } from '../components/PropertyList'
import { CU_TASKS, CuCard, CuFrame, CuLocationHeader, CuTaskList } from '../components/clickup'
import type { CuTask } from '../components/clickup'
import { AiPromptLine, TASK_FIELDS } from '../record-page/clickup-task-view'

type Layout = 'Sidebar' | 'Modal' | 'Full screen'

function Panel({ task, layout, setLayout, onClose }: { task: CuTask; layout: Layout; setLayout: (l: Layout) => void; onClose: () => void }) {
  const Title = layout === 'Modal' ? DialogTitle : 'h2'
  return (
    <>
      <div data-part="Panel header" className="flex h-10 shrink-0 items-center gap-1 border-b border-line ps-3 pe-1">
        <Title className="min-w-0 flex-1 truncate text-sm font-semibold">{task.name}</Title>
        <Menu>
          <MenuTrigger
            data-part="Layout switch"
            aria-label={`Layout: ${layout}`}
            className="flex h-7 items-center gap-1 rounded-(--radius-sm) px-2 text-xs text-ink-2 hover:bg-(--cu-fill) data-open:bg-(--cu-fill)"
          >
            <I name="sidebar" size={14} />
            <span className="hidden @md:inline">{layout}</span>
            <I name="chevronDown" size={12} />
          </MenuTrigger>
          <MenuContent align="end" className="min-w-40">
            <MenuRadioGroup value={layout} onValueChange={(v) => setLayout(v as Layout)}>
              {(['Sidebar', 'Modal', 'Full screen'] as Layout[]).map((l) => (
                <MenuRadioItem key={l} value={l} className="text-sm">
                  {l}
                  <MenuItemIndicator className="ms-auto">
                    <I name="check" size={14} />
                  </MenuItemIndicator>
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
        <IconBtn size="sm" label="Close task" icon="x" onClick={onClose} />
      </div>
      <div data-part="Panel body" className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-4">
        <AiPromptLine />
        <PropertyList items={TASK_FIELDS} columns={1} />
      </div>
    </>
  )
}

export function ClickupTaskDrawer({ state }: { state?: string }) {
  const [task, setTask] = useState<CuTask | null>(state === 'Closed' ? null : CU_TASKS[0])
  const [layout, setLayout] = useState<Layout>('Sidebar')
  const modal = useDialog(false)
  const open = (t: CuTask) => {
    setTask(t)
    if (layout === 'Modal') modal.setOpen(true)
  }
  const pick = (l: Layout) => {
    setLayout(l)
    modal.setOpen(l === 'Modal')
  }
  const close = () => {
    setTask(null)
    modal.setOpen(false)
  }
  const panel = task && <Panel task={task} layout={layout} setLayout={pick} onClose={close} />
  return (
    <CuFrame className="flex-row gap-1.5 p-1.5">
      <Modal
        state={{ ...modal, setOpen: (o) => (o ? modal.setOpen(true) : close()) }}
        size="md"
        page={
          <>
            <CuCard>
              <CuLocationHeader crumbs={['Northwind', 'Marketing']} title="Q1 launch" />
              <CuTaskList onOpen={open} openId={task?.id} className="flex-1" />
            </CuCard>
            {task && layout === 'Sidebar' && (
              // design-lint-ignore the docked task never takes more than about half the frame
              <aside aria-label="Task" data-part="Panel" className="flex w-80 max-w-[55%] shrink-0 flex-col overflow-hidden rounded-(--radius) border border-line bg-surface shadow-(--cu-e2)">
                {panel}
              </aside>
            )}
            {task && layout === 'Full screen' && (
              <section aria-label="Task" data-part="Panel" className={cx('absolute inset-1.5 z-10 flex flex-col overflow-hidden rounded-(--radius) border border-line bg-surface shadow-(--cu-e3)')}>
                {panel}
              </section>
            )}
          </>
        }
      >
        <div data-part="Panel" className="flex max-h-96 min-h-0 flex-col">
          {layout === 'Modal' && panel}
        </div>
      </Modal>
    </CuFrame>
  )
}

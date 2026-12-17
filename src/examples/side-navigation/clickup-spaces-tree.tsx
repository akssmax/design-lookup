/**
 * Pattern as seen in ClickUp: the Home sidebar lists Inbox and Favorites, then Spaces that expand to Folders and Lists
 * with task counts. Picking a List opens it and marks the row; the sidebar collapses to give the List more room.
 */
import { useState } from 'react'
import { IconBtn } from '../_kit'
import { CuCard, CuFrame, CuHomeSidebar, CuLocationHeader, CuRail, CuTaskList, cuNode } from '../components/clickup'

export function ClickupSpacesTree({ state }: { state?: string }) {
  const [current, setCurrent] = useState('q1-launch')
  const [open, setOpen] = useState(state !== 'Collapsed')
  const hit = cuNode(current)
  return (
    <CuFrame className="flex-row">
      <span className="hidden @md:contents">
        <CuRail active="Home" onSelect={() => setOpen(true)} />
      </span>
      {open && <CuHomeSidebar current={current} onCurrent={setCurrent} onCollapse={() => setOpen(false)} />}
      <div className="flex min-w-0 flex-1 py-1.5 pe-1.5 @max-md:ps-1.5">
        <CuCard className="@container">
          <div className="flex shrink-0 items-center">
            {!open && <IconBtn size="sm" label="Show sidebar" icon="sidebar" onClick={() => setOpen(true)} className="ms-2" />}
            <CuLocationHeader crumbs={hit?.trail ?? ['Northwind']} title={hit?.node.label ?? 'Q1 launch'} className="min-w-0 flex-1" />
          </div>
          <CuTaskList key={current} className="flex-1" />
        </CuCard>
      </div>
    </CuFrame>
  )
}

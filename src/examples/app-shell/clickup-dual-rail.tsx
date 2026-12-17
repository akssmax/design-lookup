/**
 * Pattern as seen in ClickUp: a top bar with the workspace menu and centred search, a labelled global rail, and a Home
 * sidebar with Inbox, Favorites and the Spaces tree. Picking a List swaps the page; the rail and top bar stay put.
 */
import { useState } from 'react'
import { CuFrame, CuHomeSidebar, CuRail, CuSpacePage, CuTopBar, cuNode } from '../components/clickup'

export function ClickupDualRail() {
  const [rail, setRail] = useState('Home')
  const [current, setCurrent] = useState('q1-launch')
  const hit = cuNode(current)
  return (
    <CuFrame>
      <CuTopBar data-part="Global header" searchPart="Search / command bar" />
      <div className="flex min-h-0 flex-1">
        <span className="hidden @md:contents">
          <CuRail active={rail} onSelect={setRail} />
        </span>
        <CuHomeSidebar data-part="Sidebar" current={current} onCurrent={setCurrent} className="hidden @lg:flex" />
        <main data-part="Content area" className="flex min-w-0 flex-1 pe-1.5 pb-1.5 @max-md:ps-1.5">
          <CuSpacePage key={current} title={hit?.node.label ?? 'Q1 launch'} crumbs={hit?.trail ?? ['Northwind']} headerPart="Page header" />
        </main>
      </div>
    </CuFrame>
  )
}

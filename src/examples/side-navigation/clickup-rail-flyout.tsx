/**
 * Pattern as seen in ClickUp: the labelled rail stays put; hovering or focusing an item previews its sidebar in the
 * second panel, and a click commits it. Leaving the rail returns to the committed section.
 */
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Btn, IconBtn } from '../_kit'
import { NavHeading, NavLink } from '../_shell'
import { CuCard, CuFrame, CuLocationHeader, CuRail, CuTaskList } from '../components/clickup'

const PANELS: Record<string, { title: string; body: ReactNode }> = {
  Home: {
    title: 'Home',
    body: (
      <>
        <div data-part="Section group" className="flex flex-col gap-px">
          <NavLink icon="inbox" label="Inbox" count={3} />
          <NavLink icon="reply" label="Replies" />
          <NavLink icon="at" label="Assigned comments" count={2} />
          <NavLink icon="megaphone" label="Posts" />
          <NavLink icon="checkCircle" label="My tasks" active />
        </div>
        <div data-part="Section group" className="flex flex-col gap-px">
          <NavHeading>Favorites</NavHeading>
          <NavLink icon="list" label="Q1 launch plan" />
          <NavLink icon="doc" label="Brand voice guide" />
        </div>
        <div data-part="Section group" className="flex flex-col gap-px">
          <NavHeading>AI chats · Yesterday</NavHeading>
          <NavLink icon="sparkle" label="Summarise launch risks" />
          <NavHeading>Older</NavHeading>
          <NavLink icon="sparkle" label="Draft webinar outline" />
          <NavLink icon="sparkle" label="Compare Q3 and Q4 spend" />
        </div>
      </>
    ),
  },
  Planner: {
    title: 'Planner',
    body: (
      <div data-part="Section group" className="flex flex-col gap-px">
        <NavLink icon="calendar" label="Today" count={4} />
        <NavLink icon="clock" label="This week" count={11} />
        <NavLink icon="note" label="Unscheduled" count={6} />
      </div>
    ),
  },
  AI: {
    title: 'AI',
    body: (
      <div data-part="Section group" className="flex flex-col gap-px">
        <NavLink icon="message" label="Ask" />
        <NavLink icon="bot" label="Create agent" />
        <NavLink icon="zap" label="Skills" />
        <NavLink icon="cycle" label="Workflows" />
      </div>
    ),
  },
  Teams: {
    title: 'Teams',
    body: (
      <div data-part="Section group" className="flex flex-col gap-px">
        <NavLink icon="users" label="Marketing" count={9} />
        <NavLink icon="users" label="Product" count={14} />
        <NavLink icon="users" label="Support" count={6} />
      </div>
    ),
  },
  Docs: {
    title: 'Docs',
    body: (
      <div data-part="Section group" className="flex flex-col gap-px">
        <NavLink icon="doc" label="All Docs" />
        <NavLink icon="star" label="Favorites" />
        <NavLink icon="user" label="Created by me" />
      </div>
    ),
  },
}

export function ClickupRailFlyout() {
  const [active, setActive] = useState('Home')
  const [preview, setPreview] = useState<string | null>(null)
  const shown = preview && PANELS[preview] ? preview : active
  const panel = PANELS[shown] ?? PANELS.Home
  return (
    <CuFrame className="flex-row">
      <div data-part="Icon rail" className="flex" onMouseLeave={() => setPreview(null)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPreview(null)}>
        <CuRail active={active} onSelect={(l) => (setActive(l), setPreview(null))} onPreview={setPreview} />
      </div>
      <nav
        aria-label={`${panel.title} sidebar`}
        data-part="Second panel"
        data-preview={preview && preview !== active ? '' : undefined}
        className="hidden w-60 shrink-0 flex-col gap-3 overflow-y-auto p-2 data-preview:bg-surface data-preview:shadow-(--cu-e3) @md:flex"
      >
        <div data-part="Sidebar header" className="flex h-8 items-center gap-1 px-1">
          <h2 className="flex-1 truncate text-sm font-semibold">{panel.title}</h2>
          <IconBtn size="sm" label="New" icon="plus" />
          <IconBtn size="sm" label="Collapse sidebar" icon="chevronLeft" data-part="Collapse toggle" />
        </div>
        {panel.body}
        <Btn size="sm" variant="ghost" icon="user" className="mt-auto justify-start">
          Invite people
        </Btn>
      </nav>
      <div className="flex min-w-0 flex-1 py-1.5 pe-1.5">
        <CuCard>
          <CuLocationHeader crumbs={['Northwind', 'Marketing']} title="My tasks" />
          <CuTaskList className="flex-1" />
          <p className="sr-only" aria-live="polite">
            {preview && preview !== active ? `Previewing ${preview}` : ''}
          </p>
        </CuCard>
      </div>
    </CuFrame>
  )
}

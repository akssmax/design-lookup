/**
 * Pattern as seen in ClickUp: the AI sidebar puts creation entries (Ask, Create agent, Artifacts, Skills, Workflows)
 * above a quiet Manage group, then recent chats by day, with remaining AI credits at the foot.
 */
import { useState } from 'react'
import { Meter, MeterIndicator, MeterTrack } from '@ui-sdk/react/meter'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Badge, I } from '../_kit'
import { NavHeading, NavLink } from '../_shell'
import { AiComposer } from '../components/AiComposer'
import { CuCard, CuFrame, CuRail } from '../components/clickup'

const CHATS: [string, string[]][] = [
  ['Yesterday', ['Summarise launch risks', 'Rewrite pricing FAQ']],
  ['Older', ['Draft webinar outline', 'Compare Q3 and Q4 spend', 'Partner email in German']],
]

export function ClickupAiFlyout() {
  const [chat, setChat] = useState('Summarise launch risks')
  return (
    <CuFrame className="flex-row">
      <span className="hidden @md:contents">
        <CuRail active="AI" onSelect={() => {}} />
      </span>
      <nav aria-label="AI" data-part="Sidebar" className="flex w-60 shrink-0 flex-col gap-2 overflow-hidden p-2">
        <div className="flex flex-col gap-px">
          <NavLink icon="message" label="Ask" strong data-part="New chat button" onSelect={() => setChat('')} />
          <NavLink icon="bot" label="Create agent" />
          <a href="#" onClick={(e) => e.preventDefault()} className="flex h-7 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 no-underline hover:bg-muted hover:text-ink">
            <I name="layers" size={16} className="text-ink-3" />
            <span className="flex-1">Artifacts</span>
            <Badge tone="accent">New</Badge>
          </a>
          <NavLink icon="zap" label="Skills" />
          <a href="#" onClick={(e) => e.preventDefault()} className="flex h-7 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 no-underline hover:bg-muted hover:text-ink">
            <I name="cycle" size={16} className="text-ink-3" />
            <span className="flex-1">Workflows</span>
            <Badge tone="outline">Beta</Badge>
          </a>
          <NavLink icon="clock" label="Scheduled" count={2} />
        </div>
        <div className="flex flex-col gap-px">
          <NavHeading>Manage</NavHeading>
          <NavLink icon="users" label="All agents" count={12} />
          <NavLink icon="book" label="Memory" />
          <NavLink icon="settings" label="AI settings" />
        </div>
        <div data-part="Chat list" className="flex min-h-0 flex-1 flex-col gap-px overflow-y-auto">
          {CHATS.map(([day, list]) => (
            <div key={day} data-part="Time groups" className="flex flex-col gap-px">
              <NavHeading>{day}</NavHeading>
              {list.map((c) => (
                <div key={c} className="group relative">
                  <NavLink label={c} active={chat === c} onSelect={setChat} className="pe-8" />
                  <Menu>
                    <MenuTrigger
                      data-part="Row menu"
                      aria-label={`Options for ${c}`}
                      className="absolute end-0.5 top-0.5 grid size-6 place-items-center rounded-(--radius-sm) text-ink-3 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 hover:bg-(--cu-fill) data-open:opacity-100"
                    >
                      <I name="more" size={14} />
                    </MenuTrigger>
                    <MenuContent align="end" className="min-w-36">
                      <MenuItem className="text-sm">Rename</MenuItem>
                      <MenuItem className="text-sm">Pin</MenuItem>
                      <MenuItem className="text-sm">Delete</MenuItem>
                    </MenuContent>
                  </Menu>
                </div>
              ))}
            </div>
          ))}
        </div>
        <Meter value={640} max={1000} aria-label="AI credits" className="flex flex-col gap-1 border-t border-line px-1 pt-2">
          <span className="flex justify-between text-xs text-ink-2">
            <span>AI credits</span>
            <span className="tabular-nums">640 of 1,000 left</span>
          </span>
          <MeterTrack className="h-1.5 overflow-hidden rounded-full bg-muted">
            <MeterIndicator className="h-full rounded-full bg-accent" />
          </MeterTrack>
        </Meter>
      </nav>
      <div className="flex min-w-0 flex-1 py-1.5 pe-1.5">
        <CuCard className="justify-end">
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-4 text-sm">
            {chat ? (
              <>
                <p className="self-end rounded-(--radius) bg-muted px-3 py-2">{chat}</p>
                <p className="text-ink-2">Three risks stand out: EMEA date slipped to Jan 14, pricing copy is still in review, and the partner deck has no owner. I can turn each into a task.</p>
              </>
            ) : (
              <p className="m-auto text-ink-3">New chat</p>
            )}
          </div>
          <AiComposer size="panel" placeholder="Ask a follow-up" className="shrink-0 p-2" />
        </CuCard>
      </div>
    </CuFrame>
  )
}

/**
 * Pattern as seen in ClickUp: ⌘K opens one field that searches, runs / commands or asks AI. Source tabs for connected
 * apps and type chips sit above results that show location and age. Tab (or Ask AI) turns the query into a prompt.
 */
import { useState } from 'react'
import { Btn, I } from '../_kit'
import type { IconName } from '../_kit'
import { CommandPalette } from '../components/CommandPalette'
import type { PaletteItem } from '../components/CommandPalette'
import { useDialog } from '../components/Dialog'
import { CuFrame, CuSpacePage, CuTopBar } from '../components/clickup'

export const CU_SOURCES: { value: string; label: string; icon: IconName }[] = [
  { value: 'workspace', label: 'Workspace', icon: 'grid' },
  { value: 'mail', label: 'Mail', icon: 'mail' },
  { value: 'drive', label: 'Drive', icon: 'cloud' },
  { value: 'files', label: 'Files', icon: 'files' },
]
export const CU_TYPES = ['Tasks', 'Docs', 'Agents', 'Channels', 'Messages']

export const CU_RESULTS: PaletteItem[] = [
  { value: 'r1', label: 'Draft Q1 launch brief', icon: 'checkCircle', type: 'Tasks', source: 'workspace', location: 'Marketing › Q1 launch', age: '2h', group: 'Recent' },
  { value: 'r2', label: 'Launch messaging doc', icon: 'doc', type: 'Docs', source: 'workspace', location: 'Marketing', age: '1d', group: 'Recent' },
  { value: 'r3', label: '#launch-planning', icon: 'hash', type: 'Channels', source: 'workspace', location: 'Channels', age: '3d', group: 'Recent' },
  { value: 'r4', label: 'Weekly status writer', icon: 'bot', type: 'Agents', source: 'workspace', location: 'Agents', age: '5d', group: 'Recent' },
  { value: 'r5', label: 'Re: launch date for EMEA', icon: 'mail', type: 'Messages', source: 'mail', location: 'Inbox', age: '1d', group: 'Connected apps' },
  { value: 'r6', label: 'Q1 launch budget.xlsx', icon: 'file', type: 'Docs', source: 'drive', location: 'Shared › Finance', age: '4d', group: 'Connected apps' },
  { value: 'r7', label: 'Press kit v3.zip', icon: 'files', type: 'Docs', source: 'files', location: 'Brand', age: '2w', group: 'Connected apps' },
]

export function ClickupSearchAi({ state }: { state?: string }) {
  const search = useDialog(state !== 'Closed')
  const [asked, setAsked] = useState<string | null>(null)
  return (
    <CuFrame>
      <CommandPalette
        state={search}
        items={CU_RESULTS}
        sources={CU_SOURCES}
        types={CU_TYPES}
        onAsk={(q) => setAsked(q || 'What changed in Q1 launch this week?')}
        footer={
          asked ? (
            <span role="status" className="flex items-center gap-1.5 text-ink-2">
              <I name="sparkle" size={14} /> Asking AI: “{asked}”
            </span>
          ) : undefined
        }
        page={
          <>
            <CuTopBar onSearch={() => search.setOpen(true)} />
            <div className="flex min-h-0 flex-1 px-1.5 pb-1.5">
              <CuSpacePage className="flex-1" />
            </div>
            {!search.open && (
              <Btn size="sm" className="absolute end-3 bottom-3" icon="search" onClick={() => search.setOpen(true)}>
                Open search
              </Btn>
            )}
          </>
        }
      />
    </CuFrame>
  )
}

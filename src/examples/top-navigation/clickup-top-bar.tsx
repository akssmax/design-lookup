/** Pattern as seen in ClickUp: workspace menu left, one centred search (⌘K) with an AI Mode pill, icon actions right. */
import { useEffect, useRef, useState } from 'react'
import { CommandPalette } from '../components/CommandPalette'
import { useDialog } from '../components/Dialog'
import { CuFrame, CuSpacePage, CuTopBar } from '../components/clickup'
import { CU_RESULTS, CU_SOURCES, CU_TYPES } from '../command-palette/clickup-search-ai'

export function ClickupTopBar() {
  const search = useDialog(false)
  const [ai, setAi] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = root.current
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        search.setOpen(true)
      }
    }
    el?.addEventListener('keydown', onKey)
    return () => el?.removeEventListener('keydown', onKey)
  }, [search])
  return (
    <CuFrame ref={root}>
      <CommandPalette
        state={search}
        items={CU_RESULTS}
        sources={CU_SOURCES}
        types={CU_TYPES}
        page={
          <>
            <CuTopBar onSearch={() => search.setOpen(true)} aiMode={ai} onAiMode={setAi} />
            <div className="flex min-h-0 flex-1 gap-1.5 px-1.5 pb-1.5">
              <CuSpacePage className="flex-1" />
              {ai && (
                <aside aria-label="AI" className="hidden w-64 shrink-0 flex-col gap-2 rounded-(--radius) border border-line bg-surface p-3 text-sm shadow-(--cu-e1) @lg:flex">
                  <p className="font-semibold">AI Mode</p>
                  <p className="text-ink-2">Ask about Q1 launch, or switch AI Mode off to close this panel.</p>
                </aside>
              )}
            </div>
          </>
        }
      />
    </CuFrame>
  )
}

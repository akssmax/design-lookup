import { useLayoutEffect, useRef, useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Popover, PopoverContent, PopoverTitle } from '@ui-sdk/react/popover'
import { I, prevent } from '../_kit'
import type { IconName } from '../_kit'
import { CuCard, CuFrame, CuRail, RAIL } from '../components/clickup'
import type { RailItem } from '../components/clickup'

type App = { id: string; label: string; icon: IconName }

const APPS: App[] = [
  { id: 'spaces', label: 'Spaces', icon: 'layers' },
  { id: 'chat', label: 'Chat', icon: 'chat' },
  { id: 'sheets', label: 'Sheets', icon: 'table' },
  { id: 'clips', label: 'Clips', icon: 'video' },
  { id: 'goals', label: 'Goals', icon: 'target' },
  { id: 'timesheets', label: 'Timesheets', icon: 'clock' },
  { id: 'apps', label: 'Apps', icon: 'puzzle' },
]

/* a short rail so the whole thing fits the component frame */
const pick = (labels: string[]) => RAIL.filter((r) => labels.includes(r.label))

export function ClickupMoreMenu() {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(true)
  const [pinned, setPinned] = useState<App | null>(null)
  const [bottom, setBottom] = useState(8)
  const root = useRef<HTMLDivElement>(null)

  const more = pick(['More'])
  const items: RailItem[] = [...pick(['Home', 'Docs', 'Dashboards']), ...(pinned ? [{ label: pinned.label, icon: pinned.icon }] : []), ...more]

  // line the popover's bottom up with the rail's More item
  useLayoutEffect(() => {
    const el = root.current
    const link = [...(el?.querySelectorAll('nav a') ?? [])].find((a) => a.textContent?.trim() === 'More')
    if (!el || !link) return
    const r = el.getBoundingClientRect()
    const m = link.getBoundingClientRect()
    setBottom(Math.max(8, r.bottom - m.bottom))
  }, [pinned])

  return (
    <div ref={root} className="h-96 w-full max-w-md">
      <CuFrame className="flex-row">
        <CuRail
          active={open ? 'More' : active}
          items={items}
          bottom={[]}
          onSelect={(l) => {
            if (l === 'More') setOpen(true)
            else {
              setActive(l)
              setOpen(false)
            }
          }}
        />
        <div className="flex min-w-0 flex-1 p-1.5">
          <CuCard className="p-4">
            <p className="text-base font-semibold">{active}</p>
            <p className="mt-1 text-xs text-ink-3">{pinned ? `${pinned.label} is pinned to the rail.` : 'Open More to pin an app to the rail.'}</p>
          </CuCard>
        </div>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverContent
            inline
            aria-label="More apps"
            style={{ bottom }}
            // design-lint-ignore narrows to the frame beside the 56px rail
            className="absolute start-16 top-auto z-30 ms-1 flex w-[min(16rem,calc(100%-4rem))] max-w-none flex-col gap-2 rounded-(--radius) border border-line bg-surface p-2 shadow-(--shadow-pop)"
          >
            <PopoverTitle className="px-1 pt-1 text-xs font-semibold text-ink-3">More apps</PopoverTitle>
            <div data-part="App tile grid" className="grid grid-cols-3 gap-1">
              {APPS.filter((a) => a.id !== pinned?.id).map((a) => (
                <Button
                  key={a.id}
                  data-part="App tile"
                  onClick={() => {
                    setPinned(a)
                    setActive(a.label)
                    setOpen(false)
                  }}
                  className="flex h-16 flex-col items-center justify-center gap-1.5 rounded-(--radius-sm) border border-transparent bg-transparent text-xs font-medium text-ink hover:bg-(--cu-fill)"
                >
                  <span aria-hidden="true" className="grid size-8 place-items-center rounded-(--radius-sm) bg-muted text-ink-2">
                    <I name={a.icon} />
                  </span>
                  {a.label}
                </Button>
              ))}
            </div>
            <a
              data-part="Customize navigation"
              href="#"
              onClick={prevent}
              className="flex items-center gap-1.5 border-t border-line px-1 pt-2 text-xs font-medium text-ink-2 no-underline hover:text-ink"
            >
              <I name="sliders" size={14} />
              Customize navigation
            </a>
          </PopoverContent>
        </Popover>
      </CuFrame>
    </div>
  )
}

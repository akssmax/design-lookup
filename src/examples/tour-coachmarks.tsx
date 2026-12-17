import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle } from '@ui-sdk/react/popover'
import { Menu, MenuContent, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Badge, Btn, I, IconBtn, Kbd, cx } from './_kit'
import { IssueRows, NavHeading, NavLink, OrgMark } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Target = 'search' | 'filter' | 'share' | 'new'
type Step = { target: Target; title: string; body: string }
type Els = Partial<Record<Target, HTMLElement | null>>

/** Raised above the scrim with an accent ring. */
const HI = 'relative z-40 rounded-(--radius-sm) bg-surface ring-2 ring-accent ring-offset-2 ring-offset-(--surface)'

/** Element registry for anchors, kept in a ref so ref callbacks never re-render. */
function useTargets() {
  const els = useRef<Els>({})
  const reg = (k: Target) => (el: HTMLElement | null) => {
    els.current[k] = el
  }
  return { els, reg }
}

function Beacon({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Button aria-label={label} onClick={onPress} className="absolute -end-1.5 -top-1.5 z-10 grid size-5 place-items-center rounded-full border-0 bg-transparent p-0">
      <span aria-hidden="true" className="absolute inline-flex size-4 animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
      <span aria-hidden="true" className="relative size-2.5 rounded-full bg-accent ring-2 ring-(--surface)" />
    </Button>
  )
}

function Pin({ n }: { n: number }) {
  return (
    <span aria-label={`Step ${n} placed here`} className="absolute -end-2 -top-2 z-10 grid size-5 place-items-center rounded-full bg-accent text-xs font-semibold text-(--accent-ink) ring-2 ring-(--surface)">
      {n}
    </span>
  )
}

/** A fake project tracker whose header controls are tour targets. */
function AppShell({
  hi,
  reg,
  scrim,
  deco,
  banner,
  onTarget,
}: {
  hi: Target | null
  reg: (k: Target) => (el: HTMLElement | null) => void
  scrim?: boolean
  deco?: Partial<Record<Target, ReactNode>>
  banner?: ReactNode
  onTarget?: (k: Target) => void
}) {
  const t = (k: Target, children: ReactNode) => (
    <span ref={reg(k)} data-part={hi === k ? 'Highlighted target' : undefined} className={cx('relative inline-flex', hi === k && HI)}>
      {children}
      {deco?.[k]}
    </span>
  )
  const tap = (k: Target) => () => onTarget?.(k)
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <nav aria-label="Main" className="hidden w-48 shrink-0 flex-col gap-0.5 border-e border-line bg-paper p-2 @lg:flex">
        <div className="flex h-9 items-center gap-2 px-2">
          <OrgMark name="Northwind" />
          <span className="truncate text-sm font-semibold">Northwind</span>
        </div>
        <NavLink icon="inbox" label="Inbox" count={3} />
        <NavLink icon="list" label="My issues" />
        <NavHeading>Product</NavHeading>
        <NavLink icon="layers" label="Issues" active />
        <NavLink icon="board" label="Board" />
        <NavLink icon="chart" label="Reports" />
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-1.5 border-b border-line px-3">
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Issues</h2>
          {t(
            'search',
            <Btn size="sm" variant="outline" icon="search" aria-label="Search" onClick={tap('search')} className="text-ink-2">
              <span className="hidden @md:inline">Search</span>
              <Kbd className="@max-lg:hidden">⌘K</Kbd>
            </Btn>,
          )}
          {t(
            'filter',
            <Btn size="sm" variant="outline" icon="filter" aria-label="Filter" onClick={tap('filter')}>
              <span className="hidden @md:inline">Filter</span>
            </Btn>,
          )}
          {t(
            'share',
            <Btn size="sm" variant="ghost" icon="users" aria-label="Share" onClick={tap('share')}>
              <span className="hidden @md:inline">Share</span>
            </Btn>,
          )}
          {t(
            'new',
            <Btn size="sm" variant="primary" icon="plus" onClick={tap('new')}>
              New<span className="hidden @sm:inline"> issue</span>
            </Btn>,
          )}
        </header>
        {banner}
        <div className="min-h-0 flex-1 overflow-auto">
          <IssueRows count={9} />
        </div>
      </div>
      {scrim && hi && <div data-part="Scrim" aria-hidden="true" className="absolute inset-0 z-30 bg-(--scrim)" />}
    </div>
  )
}

/** The step card: a Popover anchored to the current target. Focus starts on the main button. */
function StepCard({
  anchor,
  title,
  body,
  count,
  onNext,
  nextLabel = 'Next',
  onBack,
  onClose,
  extra,
  media,
  finalFocus,
  focusOnOpen,
}: {
  anchor: HTMLElement | null | undefined
  title: string
  body: string
  count?: string
  onNext: () => void
  nextLabel?: string
  onBack?: () => void
  onClose: () => void
  extra?: ReactNode
  media?: ReactNode
  finalFocus?: () => HTMLElement | null
  /** move focus to Next when a person opened the card (ui-sdk leaves focus alone on a controlled open) */
  focusOnOpen?: boolean
}) {
  const nav = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!focusOnOpen || !anchor) return
    const id = requestAnimationFrame(() => nav.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus())
    return () => cancelAnimationFrame(id)
  }, [focusOnOpen, anchor])
  return (
    <Popover
      open={!!anchor}
      onOpenChange={(open, d) => {
        if (!open && d.reason !== 'focus-out' && d.reason !== 'window-blur') onClose()
      }}
    >
      <PopoverContent
        anchor={anchor}
        side="bottom"
        align="end"
        sideOffset={12}
        collisionPadding={12}
        // A card already open on page load must not take focus (it would scroll the page); opened by a person, it does.
        initialFocus={focusOnOpen === false ? 'none' : '[data-autofocus]'}
        finalFocus={finalFocus}
        data-part="Step card"
        className="w-72 max-w-[calc(100vw-2rem)] gap-2.5 p-4 shadow-(--shadow-pop)" // design-lint-ignore keeps the card inside narrow viewports
      >
        {media}
        <div className="flex items-start gap-2">
          <PopoverTitle className="min-w-0 flex-1 text-sm font-semibold">{title}</PopoverTitle>
          <PopoverClose aria-label="Dismiss tour" data-part="Dismiss" className="-me-1.5 -mt-1 grid size-7 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-3 hover:bg-muted hover:text-ink">
            <I name="x" size={14} />
          </PopoverClose>
        </div>
        <PopoverDescription className="text-sm text-ink-2">{body}</PopoverDescription>
        <div ref={nav} data-part="Next and Back" className="mt-1 flex items-center gap-1.5">
          {count && (
            <span data-part="Step count" className="me-auto text-xs tabular-nums text-ink-3">
              {count}
            </span>
          )}
          {!count && <span className="me-auto" />}
          {extra}
          {onBack && (
            <Btn size="sm" variant="ghost" onClick={onBack}>
              Back
            </Btn>
          )}
          <Btn size="sm" variant="primary" data-autofocus="" onClick={onNext}>
            {nextLabel}
          </Btn>
        </div>
      </PopoverContent>
    </Popover>
  )
}

/** Step index or null; steps through a list and reports when it ends. */
function useTour(n: number, startOpen = false) {
  const [i, setI] = useState<number | null>(startOpen ? 0 : null)
  const [seen, setSeen] = useState(false)
  return {
    i,
    seen,
    start: () => setI(0),
    next: () => setI((x) => (x === null || x + 1 >= n ? (setSeen(true), null) : x + 1)),
    back: () => setI((x) => (x ? x - 1 : x)),
    end: () => {
      setI(null)
      setSeen(true)
    },
    reset: () => {
      setI(null)
      setSeen(false)
    },
  }
}

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Single spotlight. A beacon on Filter opens one message about saved views; the rest of the page dims. */
export function SingleSpotlight() {
  const { els, reg } = useTargets()
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)
  const again = useRef<HTMLElement | null>(null)
  return (
    <div className="relative h-full">
      <AppShell
        hi={open ? 'filter' : null}
        reg={reg}
        scrim
        deco={{ filter: !open && !done && <Beacon label="New: saved views. Show tip" onPress={() => setOpen(true)} /> }}
        banner={
          done && (
            <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line bg-paper px-3 text-xs text-ink-3">
              <I name="checkCircle" size={14} /> Tip dismissed.
              <Btn
                size="sm"
                variant="ghost"
                ref={(el: HTMLButtonElement | null) => {
                  again.current = el
                }}
                onClick={() => {
                  setDone(false)
                  setOpen(true)
                }}
              >
                Show tip again
              </Btn>
            </div>
          )
        }
      />
      {open && (
        <StepCard
          anchor={els.current.filter}
          title="Save a filter as a view"
          body="Set up a filter once, then save it to the sidebar so your team sees the same list."
          nextLabel="Got it"
          onNext={() => {
            setOpen(false)
            setDone(true)
          }}
          onClose={() => {
            setOpen(false)
            setDone(true)
          }}
        />
      )}
    </div>
  )
}

const BASICS: Step[] = [
  { target: 'search', title: 'Find anything', body: 'Search issues, projects and people from anywhere with ⌘K.' },
  { target: 'filter', title: 'Narrow the list', body: 'Filter by assignee, label or status. Filters stay until you clear them.' },
  { target: 'new', title: 'Create your first issue', body: 'Press New issue, or C on your keyboard, to capture work in seconds.' },
]

/** Variation: Short guided tour. Three chained steps with a count, Back from step two, and a dimmed page. */
export function ShortGuidedTour() {
  const { els, reg } = useTargets()
  const tour = useTour(BASICS.length)
  const startRef = useRef<HTMLElement | null>(null)
  const step = tour.i !== null ? BASICS[tour.i] : null
  return (
    <div className="relative h-full">
      <AppShell
        hi={step?.target ?? null}
        reg={reg}
        scrim
        banner={
          <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line bg-accent-soft px-3 py-2">
            <I name="sparkle" size={16} />
            <span className="min-w-0 flex-1 text-sm">{tour.seen ? 'Tour finished. You can replay it any time.' : 'New to Northwind? Take a 3-step tour of this page.'}</span>
            <Btn
              size="sm"
              variant={tour.seen ? 'outline' : 'solid'}
              ref={(el: HTMLButtonElement | null) => {
                startRef.current = el
              }}
              onClick={tour.start}
            >
              {tour.seen ? 'Replay tour' : 'Start tour'}
            </Btn>
          </div>
        }
      />
      {step && tour.i !== null && (
        <StepCard
          anchor={els.current[step.target]}
          title={step.title}
          body={step.body}
          count={`${tour.i + 1} of ${BASICS.length}`}
          onBack={tour.i > 0 ? tour.back : undefined}
          onNext={tour.next}
          nextLabel={tour.i === BASICS.length - 1 ? 'Done' : 'Next'}
          onClose={tour.end}
          finalFocus={() => startRef.current}
        />
      )}
    </div>
  )
}

const AUDIENCES = ['New admins', 'Everyone in Sales', 'Users who never filtered']

/** Variation: Authored walkthrough. An admin's guide builder: steps pinned on the page, an audience, and Preview. */
export function AuthoredWalkthrough() {
  const { els, reg } = useTargets()
  const steps: Step[] = [
    { target: 'filter', title: 'Your team’s new views', body: 'We moved saved filters here. Pick “Q1 renewals” to see your accounts.' },
    { target: 'share', title: 'Share with your manager', body: 'Send a read-only link instead of exporting a spreadsheet.' },
    { target: 'new', title: 'Log a renewal risk', body: 'Use the Renewal risk template so finance sees it the same day.' },
  ]
  const tour = useTour(steps.length)
  const [audience, setAudience] = useState(AUDIENCES[1])
  const [snoozed, setSnoozed] = useState(false)
  const previewRef = useRef<HTMLElement | null>(null)
  const step = tour.i !== null ? steps[tour.i] : null
  const pins = tour.i === null ? Object.fromEntries(steps.map((s, n) => [s.target, <Pin key={s.target} n={n + 1} />])) : undefined
  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-line bg-paper px-3 py-2">
        <Badge tone="outline" icon="edit">
          Draft
        </Badge>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold">Q1 renewals walkthrough</span>
        <Menu>
          <MenuTrigger className="inline-flex h-7 w-max items-center gap-1.5 rounded-(--radius-sm) border border-line-strong bg-surface px-2 text-xs hover:bg-muted">
            <I name="users" size={14} />
            <span className="hidden @sm:inline">Audience:</span> {audience}
            <I name="chevronDown" size={12} />
          </MenuTrigger>
          <MenuContent className="min-w-56">
            <MenuRadioGroup value={audience} onValueChange={(v) => v && setAudience(v as string)}>
              {AUDIENCES.map((a) => (
                <MenuRadioItem key={a} value={a} closeOnSelect className="gap-2">
                  <span className="flex-1">{a}</span>
                  <MenuItemIndicator />
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
        <span className="hidden text-xs text-ink-3 @md:inline">Page: /issues · 3 steps</span>
        <Btn
          size="sm"
          variant="primary"
          icon="play"
          ref={(el: HTMLButtonElement | null) => {
            previewRef.current = el
          }}
          onClick={() => {
            setSnoozed(false)
            tour.start()
          }}
        >
          Preview
        </Btn>
      </div>
      <div className="relative min-h-0 flex-1">
        <AppShell
          hi={step?.target ?? null}
          reg={reg}
          scrim
          deco={pins}
          banner={
            snoozed && (
              <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line px-3 text-xs text-ink-3">
                <I name="clock" size={14} /> Snoozed: this walkthrough comes back tomorrow at 9:00.
              </div>
            )
          }
        />
      </div>
      {step && tour.i !== null && (
        <StepCard
          anchor={els.current[step.target]}
          title={step.title}
          body={step.body}
          count={`${tour.i + 1} of ${steps.length}`}
          onBack={tour.i > 0 ? tour.back : undefined}
          onNext={tour.next}
          nextLabel={tour.i === steps.length - 1 ? 'Finish' : 'Next'}
          onClose={tour.end}
          finalFocus={() => previewRef.current}
          extra={
            tour.i === 0 && (
              <Btn
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSnoozed(true)
                  tour.end()
                }}
              >
                Later
              </Btn>
            )
          }
        />
      )}
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

function Media({ icon = 'image' as const, label }: { icon?: 'image' | 'play'; label: string }) {
  return (
    <div data-part="Media" role="img" aria-label={label} className="-mx-4 -mt-4 mb-1 grid h-28 place-items-center rounded-t-(--radius) border-b border-line bg-muted text-ink-3">
      <div className="flex items-center gap-2">
        <span className="h-10 w-16 rounded-(--radius-sm) border border-line-strong bg-surface" />
        <I name="arrowRight" size={16} />
        <span className="grid h-10 w-16 place-items-center rounded-(--radius-sm) border border-accent bg-accent-soft">
          <I name={icon} size={16} />
        </span>
      </div>
    </div>
  )
}

/** Pattern as seen in Spectrum: a pulsing indicator on the target opens a coach mark with an image, count and actions; no scrim. */
export function SpectrumCoachMark({ state }: { state?: string }) {
  const { els, reg } = useTargets()
  const root = useRef<HTMLDivElement>(null)
  const [byUser, setByUser] = useState(false)
  // Targets register during the first commit; render once more so an open card finds its anchor.
  const [, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const steps: Step[] = [
    { target: 'filter', title: 'Filters moved', body: 'All filters now live in one menu. Combine them to build a precise list.' },
    { target: 'share', title: 'Share a live list', body: 'People you invite see updates as they happen, without an export.' },
  ]
  const tour = useTour(steps.length, state !== 'Closed')
  useEffect(() => {
    if (state === 'Closed') tour.reset()
    else tour.start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])
  // The card unmounts when it closes, so return focus here: to Reset once finished.
  useEffect(() => {
    if (byUser && tour.seen) root.current?.querySelector<HTMLElement>('[data-tour-reset]')?.focus()
  }, [byUser, tour.seen])
  const step = tour.i !== null ? steps[tour.i] : null
  const waiting = tour.i === null && !tour.seen
  return (
    <div ref={root} className="relative h-full">
      <AppShell
        hi={step?.target ?? null}
        reg={reg}
        deco={waiting ? { filter: <Beacon label="Show coach mark: Filters moved" onPress={() => (setByUser(true), tour.start())} /> } : undefined}
        banner={
          tour.seen && (
            <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line bg-paper px-3 text-xs text-ink-3">
              Coach marks finished.
              <Btn size="sm" variant="ghost" data-tour-reset="" onClick={tour.reset}>
                Reset
              </Btn>
            </div>
          )
        }
      />
      {step && tour.i !== null && (
        <StepCard
          anchor={els.current[step.target]}
          media={<Media label="Illustration: separate filters merging into one menu" />}
          title={step.title}
          body={step.body}
          count={`${tour.i + 1} of ${steps.length}`}
          extra={
            tour.i < steps.length - 1 && (
              <Btn size="sm" variant="ghost" onClick={tour.end}>
                Skip tour
              </Btn>
            )
          }
          onNext={tour.next}
          nextLabel={tour.i === steps.length - 1 ? 'Ok' : 'Next'}
          onClose={tour.end}
          focusOnOpen={byUser}
        />
      )}
    </div>
  )
}

/** Pattern as seen in Intercom: a welcome post, then pointers you advance with Next or by clicking the highlighted element. */
export function IntercomProductTours() {
  const { els, reg } = useTargets()
  const steps: Step[] = [
    { target: 'search', title: 'Jump anywhere', body: 'Click Search, or press Next, to continue.' },
    { target: 'filter', title: 'Your saved filters', body: 'Click Filter to try it. Your filters are already set up.' },
    { target: 'new', title: 'Create an issue', body: 'Click New issue to finish the tour.' },
  ]
  const [post, setPost] = useState(true)
  const tour = useTour(steps.length)
  const step = tour.i !== null ? steps[tour.i] : null
  const dots = (n: number) => (
    <span data-part="Step count" className="flex gap-1" aria-label={`Step ${n + 1} of ${steps.length + 1}`}>
      {Array.from({ length: steps.length + 1 }, (_, k) => (
        <span key={k} className={cx('size-1.5 rounded-full', k === n ? 'bg-ink' : 'bg-line-strong')} />
      ))}
    </span>
  )
  return (
    <div className="relative h-full">
      <AppShell
        hi={step?.target ?? null}
        reg={reg}
        scrim
        onTarget={(k) => step?.target === k && tour.next()}
        banner={
          !post && tour.i === null && (
            <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line bg-paper px-3 text-xs text-ink-3">
              {tour.seen ? 'Tour complete.' : 'Tour snoozed for 1 day.'}
              <Btn size="sm" variant="ghost" icon="refresh" onClick={() => setPost(true)}>
                Restart tour
              </Btn>
            </div>
          )
        }
      />
      {post && (
        <>
          <div data-part="Scrim" aria-hidden="true" className="absolute inset-0 z-30 bg-(--scrim)" />
          <section
            role="dialog"
            aria-label="Welcome to Issues"
            data-part="Step card"
            className="absolute inset-x-0 top-1/2 z-40 mx-auto flex w-80 max-w-[calc(100%-2rem)] -translate-y-1/2 flex-col gap-2.5 overflow-hidden rounded-(--radius) border border-line bg-surface p-4 shadow-(--shadow-pop)" // design-lint-ignore card stays inside the frame
          >
            <Media icon="play" label="Short video of the Issues page" />
            <div className="flex items-start gap-2">
              <h3 className="flex-1 text-base font-semibold">Welcome to Issues</h3>
              <IconBtn size="sm" label="Dismiss tour" icon="x" data-part="Dismiss" onClick={() => setPost(false)} />
            </div>
            <p className="text-sm text-ink-2">A 30-second tour of where your work lives. You can stop at any step.</p>
            <div data-part="Next and Back" className="flex items-center gap-1.5">
              {dots(0)}
              <span className="flex-1" />
              <Btn size="sm" variant="ghost" onClick={() => setPost(false)}>
                Snooze
              </Btn>
              <Btn
                size="sm"
                variant="primary"
                onClick={() => {
                  setPost(false)
                  tour.start()
                }}
              >
                Start tour
              </Btn>
            </div>
          </section>
        </>
      )}
      {step && tour.i !== null && (
        <StepCard
          anchor={els.current[step.target]}
          title={step.title}
          body={step.body}
          count={`${tour.i + 2} of ${steps.length + 1}`}
          onBack={tour.back}
          onNext={tour.next}
          nextLabel={tour.i === steps.length - 1 ? 'Done' : 'Next'}
          onClose={tour.end}
        />
      )}
    </div>
  )
}

/** Pattern as seen in Salesforce: a floating prompt docked in the corner leads into a targeted prompt on the control. */
export function SalesforceInAppGuidance() {
  const { els, reg } = useTargets()
  const [docked, setDocked] = useState(true)
  const [targeted, setTargeted] = useState(false)
  return (
    <div className="relative h-full">
      <AppShell
        hi={targeted ? 'filter' : null}
        reg={reg}
        banner={
          !docked && !targeted && (
            <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line bg-paper px-3 text-xs text-ink-3">
              Prompt dismissed. It won’t show again this week.
              <Btn size="sm" variant="ghost" onClick={() => setDocked(true)}>
                Show again
              </Btn>
            </div>
          )
        }
      />
      {docked && (
        <section
          aria-label="New in Issues"
          data-part="Step card"
          className="absolute bottom-3 end-3 z-20 flex w-72 max-w-[calc(100%-1.5rem)] flex-col gap-2 rounded-(--radius) border border-line bg-surface p-4 shadow-(--shadow-pop)" // design-lint-ignore prompt width tracks the frame edge
        >
          <div className="flex items-start gap-2">
            <Badge tone="soft" icon="sparkle">
              New
            </Badge>
            <h3 className="min-w-0 flex-1 text-sm font-semibold">Filter by renewal date</h3>
            <IconBtn size="sm" label="Dismiss prompt" icon="x" data-part="Dismiss" className="-me-1.5 -mt-1" onClick={() => setDocked(false)} />
          </div>
          <p className="text-sm text-ink-2">Your admin added a Renewal date filter for the Sales team. See where it lives.</p>
          <div data-part="Next and Back" className="flex justify-end gap-1.5">
            <Btn size="sm" variant="ghost" onClick={() => setDocked(false)}>
              Remind me later
            </Btn>
            <Btn
              size="sm"
              variant="primary"
              onClick={() => {
                setDocked(false)
                setTargeted(true)
              }}
            >
              Show me
            </Btn>
          </div>
        </section>
      )}
      {targeted && (
        <StepCard
          anchor={els.current.filter}
          title="Renewal date"
          body="Open Filter and pick Renewal date to see accounts renewing this quarter."
          nextLabel="Got it"
          onNext={() => setTargeted(false)}
          onClose={() => setTargeted(false)}
        />
      )}
    </div>
  )
}

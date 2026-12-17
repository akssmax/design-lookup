import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from '#/components/ui/Button'
import { Gap, PlaygroundFrame, Range, Toggle, Viewport, type RangeSpec, type Verdict } from './kit'

function parseColor(c: string): [number, number, number] | null {
  const rgb = c.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/)
  if (rgb) return [Number(rgb[1]) / 255, Number(rgb[2]) / 255, Number(rgb[3]) / 255]
  const srgb = c.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/)
  if (srgb) return [Number(srgb[1]), Number(srgb[2]), Number(srgb[3])]
  return null
}
const lum = ([r, g, b]: [number, number, number]) => {
  const f = (x: number) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
function ratio(a: string, b: string): number | null {
  const x = parseColor(a)
  const y = parseColor(b)
  if (!x || !y) return null
  const [hi, lo] = [lum(x), lum(y)].sort((m, n) => n - m)
  return (hi + 0.05) / (lo + 0.05)
}

/* ---------- Responsive tables ---------- */

const INVOICES = [
  ['INV-2041', 'Northwind Traders', '12 Mar', 'Paid', '£4,280.00'],
  ['INV-2042', 'Contoso Pharmaceuticals', '14 Mar', 'Overdue', '£12,950.00'],
  ['INV-2043', 'Fabrikam', '18 Mar', 'Draft', '£760.00'],
]
const COLS = ['Invoice', 'Customer', 'Date', 'Status', 'Amount']

export function ResponsiveTablesPlayground() {
  const [width, setWidth] = useState(360)
  const [stack, setStack] = useState(true)
  const spec: RangeSpec = { key: 'w', label: 'Screen width', min: 240, max: 900, step: 10, unit: 'px', good: 360, bad: 360 }
  const stacked = stack && width < 640
  const colW = Math.round((width - 2) / 5)
  const verdict: Verdict = stacked
    ? { ok: true, say: `Below 640px each invoice becomes a card with its labels, so nothing is squeezed at ${width}px.` }
    : colW >= 90
      ? { ok: true, say: `Each of the 5 columns gets about ${colW}px, enough for its longest value.` }
      : { ok: false, say: `Each column gets only ${colW}px, so customer names wrap onto several lines and amounts squash. Stack rows into cards on small screens.` }
  return (
    <PlaygroundFrame
      title="Responsive tables"
      verdict={verdict}
      onFollow={() => setStack(true)}
      onBreak={() => setStack(false)}
      controls={
        <>
          <Range spec={spec} value={width} onChange={setWidth} />
          <Toggle label="Stack into cards below 640px" checked={stack} onChange={setStack} />
        </>
      }
      stage={
        <Viewport width={width}>
          {stacked ? (
            <div>
              {INVOICES.map((r) => (
                <dl key={r[0]} className="pg-stack-card" style={{ margin: 0 }}>
                  {COLS.map((c, i) => (
                    <Pair key={c} k={c} v={r[i]} />
                  ))}
                </dl>
              ))}
            </div>
          ) : (
            <div className="pg-grid-table" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
              {COLS.map((c) => (
                <span key={c} data-head="">
                  {c}
                </span>
              ))}
              {INVOICES.flatMap((r) => r.map((c, i) => <span key={r[0] + i}>{c}</span>))}
            </div>
          )}
        </Viewport>
      }
    />
  )
}

function Pair({ k, v }: { k: string; v: string }) {
  return (
    <>
      <dt>{k}</dt>
      <dd>{v}</dd>
    </>
  )
}

/* ---------- No horizontal scroll ---------- */

export function NoHorizontalScrollPlayground() {
  const [width, setWidth] = useState(320)
  const [collapse, setCollapse] = useState(true)
  const [overflow, setOverflow] = useState(0)
  const bar = useRef<HTMLDivElement>(null)
  const spec: RangeSpec = { key: 'w', label: 'Screen width', min: 280, max: 1024, step: 8, unit: 'px', good: 320, bad: 320 }
  const folded = collapse && width < 560
  useLayoutEffect(() => {
    const el = bar.current
    if (el) setOverflow(Math.max(0, el.scrollWidth - el.clientWidth))
  }, [width, folded])
  const verdict: Verdict =
    overflow > 0
      ? { ok: false, say: `The toolbar needs ${overflow}px more than the ${width}px screen, so the whole page scrolls sideways and the Edit button is off screen.` }
      : folded
        ? { ok: true, say: `At ${width}px the extra actions fold into "More", so Edit stays visible and nothing scrolls sideways.` }
        : { ok: true, say: `At ${width}px every action fits on one line.` }
  const actions = folded ? ['More ▾'] : ['Share', 'Export', 'Duplicate']
  return (
    <PlaygroundFrame
      title="No horizontal scroll"
      verdict={verdict}
      onFollow={() => setCollapse(true)}
      onBreak={() => setCollapse(false)}
      controls={
        <>
          <Range spec={spec} value={width} onChange={setWidth} />
          <Toggle label="Fold extra actions into More" checked={collapse} onChange={setCollapse} />
        </>
      }
      stage={
        <Viewport width={width}>
          <div ref={bar} className="pg-scroll" style={{ padding: 12 }}>
            <div className="pg-row" style={{ flexWrap: 'nowrap', width: 'max-content', minWidth: '100%' }}>
              <span style={{ fontWeight: 650, marginRight: 'auto', paddingRight: 12, whiteSpace: 'nowrap' }}>Q3 report</span>
              {actions.map((a) => (
                <span key={a} className="pg-btn">
                  {a}
                </span>
              ))}
              <span className="pg-btn" data-primary="">
                Edit
              </span>
            </div>
          </div>
          <div style={{ padding: '0 12px 12px' }}>
            <p className="pg-text" style={{ fontSize: 13 }}>
              Revenue grew 18% quarter on quarter, led by two enterprise renewals in Europe.
            </p>
          </div>
        </Viewport>
      }
    />
  )
}

/* ---------- Colour not only ---------- */

// Machado et al. (2009) deuteranopia matrix at full severity; blended with identity by the slider.
const DEUTAN = [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881]
const IDENTITY = [1, 0, 0, 0, 1, 0, 0, 0, 1]

const SERVICES: [string, boolean][] = [
  ['Payments API', true],
  ['Search', false],
  ['Webhooks', true],
  ['File uploads', false],
]

export function ColorNotOnlyPlayground() {
  const id = useId().replace(/:/g, '')
  const [sim, setSim] = useState(80)
  const [labels, setLabels] = useState(true)
  const spec: RangeSpec = { key: 'sim', label: 'Red-green colour blindness', min: 0, max: 100, step: 10, unit: '%', good: 80, bad: 80 }
  const t = sim / 100
  const m = IDENTITY.map((v, i) => v + (DEUTAN[i] - v) * t)
  const matrix = [m[0], m[1], m[2], 0, 0, m[3], m[4], m[5], 0, 0, m[6], m[7], m[8], 0, 0, 0, 0, 0, 1, 0].map((n) => n.toFixed(4)).join(' ')
  const verdict: Verdict = labels
    ? { ok: true, say: `Each status has a word and a shape as well as a colour, so it reads the same at ${sim}% simulation.` }
    : sim >= 60
      ? { ok: false, say: `At ${sim}% the red and green dots look alike: about 1 in 12 men can't tell which services are down.` }
      : { ok: false, say: `The dots look clear to you, but status depends on colour alone. Drag the simulation up to see what 1 in 12 men see.` }
  return (
    <PlaygroundFrame
      title="Colour is not the only signal"
      verdict={verdict}
      onFollow={() => setLabels(true)}
      onBreak={() => setLabels(false)}
      controls={
        <>
          <Range spec={spec} value={sim} onChange={setSim} />
          <Toggle label="Add words and icons" checked={labels} onChange={setLabels} />
        </>
      }
      stage={
        <div className="pg-card" style={{ maxWidth: '22rem', filter: `url(#${id})` }}>
          {/* design-lint-ignore an SVG colour filter simulates colour blindness; it is not an icon */}
          <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
            <filter id={id} colorInterpolationFilters="linearRGB">
              <feColorMatrix type="matrix" values={matrix} />
            </filter>
          </svg>
          <div style={{ fontWeight: 650, marginBottom: 8 }}>System status</div>
          {SERVICES.map(([name, up]) => (
            <div key={name} className="pg-status">
              <span>{name}</span>
              {/* design-lint-ignore demo colours: the rule is about telling red from green */}
              <span className="pg-status-badge" style={{ color: up ? 'hsl(142 60% 32%)' : 'hsl(0 70% 45%)' }}>
                {/* design-lint-ignore demo colours: the rule is about telling red from green */}
                <span className="pg-status-dot" style={{ background: up ? 'hsl(142 60% 40%)' : 'hsl(0 70% 50%)' }} />
                {labels ? (up ? '✓ Operational' : '✕ Down') : null}
              </span>
            </div>
          ))}
        </div>
      }
    />
  )
}

/* ---------- Focus visible ---------- */

export function FocusVisiblePlayground() {
  const [thick, setThick] = useState(2)
  const [strength, setStrength] = useState(100)
  const [measured, setMeasured] = useState<number | null>(null)
  const ring = useRef<HTMLSpanElement>(null)
  const card = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (ring.current && card.current) setMeasured(ratio(getComputedStyle(ring.current).outlineColor, getComputedStyle(card.current).backgroundColor))
  }, [strength])
  const specs: RangeSpec[] = [
    { key: 't', label: 'Focus ring thickness', min: 0, max: 4, unit: 'px', good: 2, bad: 1 },
    { key: 's', label: 'Focus ring strength', min: 10, max: 100, step: 10, unit: '%', good: 100, bad: 30 },
  ]
  const r = measured ?? 0
  const verdict: Verdict =
    thick === 0
      ? { ok: false, say: 'No ring at all: someone using the keyboard cannot see which control is active.' }
      : thick < 2
        ? { ok: false, say: `A ${thick}px ring is easy to miss. Use at least 2px.` }
        : r < 3
          ? { ok: false, say: `The ring is ${r.toFixed(1)}:1 against the card. It needs at least 3:1 to be seen.` }
          : { ok: true, say: `A ${thick}px ring at ${r.toFixed(1)}:1: anyone pressing Tab can see where they are.` }
  return (
    <PlaygroundFrame
      title="Focus visible"
      verdict={verdict}
      onFollow={() => {
        setThick(2)
        setStrength(100)
      }}
      onBreak={() => {
        setThick(1)
        setStrength(30)
      }}
      controls={
        <>
          <Range spec={specs[0]} value={thick} onChange={setThick} />
          <Range spec={specs[1]} value={strength} onChange={setStrength} />
        </>
      }
      stage={
        <div ref={card} className="pg-card" style={{ maxWidth: '20rem' }}>
          <div style={{ fontWeight: 650 }}>Sign in</div>
          <div style={{ height: 12 }} />
          <span className="pg-label">Email</span>
          <span className="pg-field">ada@analytical.co</span>
          <div className="pg-row" style={{ marginTop: 16, justifyContent: 'space-between' }}>
            <span className="pg-measure">Tab ⇥ focus is on Continue</span>
            <span
              ref={ring}
              className="pg-btn"
              data-primary=""
              style={{ outline: `${thick}px solid color-mix(in srgb, var(--accent) ${strength}%, var(--surface))`, outlineOffset: 2 }}
            >
              Continue
            </span>
          </div>
        </div>
      }
    />
  )
}

/* ---------- Undo over confirm ---------- */

const FILES = ['Q3 report.pdf', 'Board deck v4.key', 'Hiring plan.xlsx']

export function UndoPlayground() {
  const [seconds, setSeconds] = useState(8)
  const [files, setFiles] = useState(FILES)
  const [pending, setPending] = useState<{ name: string; until: number } | null>(null)
  const [now, setNow] = useState(0)
  const spec: RangeSpec = { key: 's', label: 'Undo stays on screen for', min: 1, max: 15, unit: 's', good: 8, bad: 2 }
  useEffect(() => {
    if (!pending) return
    const tick = setInterval(() => {
      const t = Date.now()
      setNow(t)
      if (t >= pending.until) setPending(null)
    }, 100)
    return () => clearInterval(tick)
  }, [pending])
  const remove = () => {
    const name = files[0]
    if (!name) return
    setFiles((f) => f.slice(1))
    const t = Date.now()
    setNow(t)
    setPending({ name, until: t + seconds * 1000 })
  }
  const undo = () => {
    if (!pending) return
    setFiles((f) => [pending.name, ...f])
    setPending(null)
  }
  const left = pending ? Math.max(0, (pending.until - now) / (seconds * 1000)) : 0
  const verdict: Verdict =
    seconds < 5
      ? { ok: false, say: `${seconds}s is gone before people finish reading the message and reach Undo. Delete a file to feel it.` }
      : { ok: true, say: `${seconds}s gives time to read and reach Undo, so delete needs no "Are you sure?" dialog. Delete a file to try it.` }
  return (
    <PlaygroundFrame
      live
      title="Undo instead of confirm"
      verdict={verdict}
      onFollow={() => setSeconds(8)}
      onBreak={() => setSeconds(2)}
      controls={<Range spec={spec} value={seconds} onChange={setSeconds} />}
      stage={
        <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: '22rem' }}>
          <div className="pg-card" style={{ padding: 12 }}>
            {files.length ? (
              files.map((f, i) => (
                <div key={f} className="pg-status">
                  <span>{f}</span>
                  {i === 0 ? (
                    <Button size="sm" variant="ghost" onClick={remove}>
                      Delete
                    </Button>
                  ) : null}
                </div>
              ))
            ) : (
              <div className="pg-row" style={{ justifyContent: 'space-between' }}>
                <span className="pg-muted">All files deleted.</span>
                <Button size="sm" variant="secondary" onClick={() => setFiles(FILES)}>
                  Restore files
                </Button>
              </div>
            )}
          </div>
          <div style={{ minHeight: 64 }} aria-live="polite">
            {pending ? (
              <div className="pg-toast">
                <div className="pg-row" style={{ justifyContent: 'space-between', flexWrap: 'nowrap' }}>
                  <span>“{pending.name}” deleted</span>
                  <Button size="sm" variant="secondary" onClick={undo}>
                    Undo
                  </Button>
                </div>
                <div className="pg-toast-bar" style={{ transform: `scaleX(${left})` }} />
              </div>
            ) : null}
          </div>
        </div>
      }
    />
  )
}

/* ---------- Serial position ---------- */

const RECALL = [0.9, 0.72, 0.52, 0.42, 0.38, 0.42, 0.5, 0.7, 0.85]
const NAV = ['Inbox', 'Projects', 'Reports', 'Calendar', 'Team', 'Files', 'Billing', 'Settings']

export function SerialPositionPlayground() {
  const [pos, setPos] = useState(1)
  const spec: RangeSpec = { key: 'p', label: 'Position of Home in the menu', min: 1, max: 9, good: 1, bad: 5 }
  const items = [...NAV.slice(0, pos - 1), 'Home', ...NAV.slice(pos - 1)]
  const pct = Math.round(RECALL[pos - 1] * 100)
  const verdict: Verdict =
    pos <= 2 || pos >= 8
      ? { ok: true, say: `At position ${pos}, Home sits where people remember best: about ${pct}% recall it.` }
      : { ok: false, say: `At position ${pos}, Home sits in the middle of the list, where recall drops to about ${pct}%. Put key items first or last.` }
  return (
    <PlaygroundFrame
      title="Serial position effect"
      verdict={verdict}
      onFollow={() => setPos(1)}
      onBreak={() => setPos(5)}
      controls={<Range spec={spec} value={pos} onChange={setPos} />}
      stage={
        <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 520 }}>
          <div className="pg-bars">
            {RECALL.map((r, i) => (
              <span key={i} data-on={i === pos - 1 ? '' : undefined} style={{ height: `${r * 100}%` }} />
            ))}
          </div>
          <div className="pg-nav9">
            {items.map((label) => (
              <span key={label} data-on={label === 'Home' ? '' : undefined}>
                {label}
              </span>
            ))}
          </div>
          <div className="pg-measure" style={{ textAlign: 'center' }}>
            How often people recall each position
          </div>
        </div>
      }
    />
  )
}

/* ---------- Selective attention ---------- */

export function SelectiveAttentionPlayground() {
  const [distance, setDistance] = useState(8)
  const spec: RangeSpec = { key: 'd', label: 'Error message distance from its field', min: 0, max: 240, step: 8, unit: 'px', good: 8, bad: 200 }
  const verdict: Verdict =
    distance <= 48
      ? { ok: true, say: `${distance}px below the field it describes: people see the error where they are already looking.` }
      : { ok: false, say: `${distance}px away, the message sits outside where people are looking. They see a red field but miss why.` }
  return (
    <PlaygroundFrame
      title="Selective attention"
      verdict={verdict}
      onFollow={() => setDistance(8)}
      onBreak={() => setDistance(200)}
      controls={<Range spec={spec} value={distance} onChange={setDistance} />}
      stage={
        <div className="pg-card" style={{ maxWidth: '20rem' }}>
          <div style={{ fontWeight: 650 }}>Payment</div>
          <div style={{ height: 12 }} />
          <span className="pg-label">Card number</span>
          <span className="pg-field" data-invalid="">
            4242 4242 4242 424
          </span>
          <Gap px={distance} hot={distance > 48} />
          <div className="pg-error">Card number is one digit short.</div>
          <div style={{ height: 16 }} />
          <span className="pg-btn" data-primary="">
            Pay £49.00
          </span>
        </div>
      }
    />
  )
}

/* ---------- Optimistic UI ---------- */

export function OptimisticPlayground() {
  const [latency, setLatency] = useState(1200)
  const [optimistic, setOptimistic] = useState(true)
  const [likes, setLikes] = useState(41)
  const [busy, setBusy] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const spec: RangeSpec = { key: 'l', label: 'Server response time', min: 0, max: 3000, step: 100, unit: ' ms', good: 1200, bad: 1200 }
  const like = () => {
    clearTimeout(timer.current)
    if (optimistic) {
      setLikes((n) => n + 1)
      return
    }
    setBusy(true)
    timer.current = setTimeout(() => {
      setLikes((n) => n + 1)
      setBusy(false)
    }, latency)
  }
  const verdict: Verdict = optimistic
    ? { ok: true, say: `The count changes the moment you press Like, whatever the ${latency} ms server time. If the request fails, roll back and say so.` }
    : latency <= 400
      ? { ok: true, say: `${latency} ms is under the 400 ms threshold, so waiting for the server still feels instant.` }
      : { ok: false, say: `Every Like waits ${latency} ms for the server. Press it and feel the lag, then turn on "Update first".` }
  return (
    <PlaygroundFrame
      live
      title="Optimistic UI"
      verdict={verdict}
      onFollow={() => setOptimistic(true)}
      onBreak={() => setOptimistic(false)}
      controls={
        <>
          <Range spec={spec} value={latency} onChange={setLatency} />
          <Toggle label="Update first, then confirm with the server" checked={optimistic} onChange={setOptimistic} />
        </>
      }
      stage={
        <div className="pg-card" style={{ maxWidth: '20rem' }}>
          <div className="pg-muted" style={{ fontSize: 13 }}>
            Grace Hopper · 2h
          </div>
          <p className="pg-text" style={{ marginTop: 4, color: 'var(--ink)' }}>
            Shipped the new billing page. Feedback welcome before Friday!
          </p>
          <div className="pg-row" style={{ marginTop: 12 }}>
            <Button size="sm" variant="secondary" onClick={like} disabled={busy}>
              {busy ? 'Liking…' : '♥ Like'}
            </Button>
            <span className="pg-measure" aria-live="polite">
              {likes} likes
            </span>
          </div>
        </div>
      }
    />
  )
}

export const MORE_PLAYGROUNDS: Record<string, () => ReactNode> = {
  'responsive-tables': ResponsiveTablesPlayground,
  'no-horizontal-scroll': NoHorizontalScrollPlayground,
  'color-not-only': ColorNotOnlyPlayground,
  'focus-visible': FocusVisiblePlayground,
  'undo-over-confirm': UndoPlayground,
  'serial-position': SerialPositionPlayground,
  'selective-attention': SelectiveAttentionPlayground,
  'optimistic-ui': OptimisticPlayground,
}

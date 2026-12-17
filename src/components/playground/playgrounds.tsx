import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Button } from '#/components/ui/Button'
import { Gap, PlaygroundFrame, Range, useRanges, type RangeSpec, type Verdict } from './kit'

interface Def<K extends string> {
  title: string
  specs: (RangeSpec & { key: K })[]
  verdict: (v: Record<K, number>) => Verdict
  stage: (v: Record<K, number>) => ReactNode
}

function define<K extends string>(def: Def<K>) {
  return function Playground() {
    const r = useRanges(def.specs)
    return (
      <PlaygroundFrame
        title={def.title}
        verdict={def.verdict(r.values)}
        stage={def.stage(r.values)}
        onFollow={r.follow}
        onBreak={r.breakIt}
        controls={def.specs.map((s) => (
          <Range key={s.key} spec={s} value={r.values[s.key]} onChange={(v) => r.set(s.key, v)} />
        ))}
      />
    )
  }
}

const SCALE = [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64]
const onScale = (n: number) => SCALE.includes(n)

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="pg-label">{label}</span>
      <span className="pg-field">{value}</span>
    </div>
  )
}

/** Two field groups whose inner and outer spacing the sliders control. */
function GroupedForm({ inside, between }: { inside: number; between: number }) {
  const close = between <= inside
  return (
    <div className="pg-card" style={{ maxWidth: '22rem' }}>
      <div className="pg-legend">Contact</div>
      <Gap px={inside} />
      <Field label="Full name" value="Ada Lovelace" />
      <Gap px={inside} />
      <Field label="Email" value="ada@analytical.co" />
      <Gap px={between} hot={close} />
      <div className="pg-legend">Shipping address</div>
      <Gap px={inside} />
      <Field label="Street" value="12 St James's Square" />
      <Gap px={inside} />
      <Field label="City" value="London" />
    </div>
  )
}

const proximity = define({
  title: 'Proximity',
  specs: [
    { key: 'inside', label: 'Space inside a group', min: 0, max: 40, step: 2, unit: 'px', good: 8, bad: 24 },
    { key: 'between', label: 'Space between groups', min: 0, max: 64, step: 2, unit: 'px', good: 32, bad: 20 },
  ],
  verdict: ({ inside, between }) =>
    between >= inside * 2 && between - inside >= 12
      ? { ok: true, say: `The ${between}px gap is clearly wider than the ${inside}px ones, so you see two groups before reading a word.` }
      : between <= inside
        ? { ok: false, say: 'The gap between groups is no wider than the gaps inside them, so the fields float as one list.' }
        : { ok: false, say: `${between}px vs ${inside}px is too close to tell apart. Make the gap between groups at least twice the gap inside.` },
  stage: (v) => <GroupedForm {...v} />,
})

const spacingScale = define({
  title: 'Spacing scale',
  specs: [
    { key: 'inside', label: 'Space inside a group', min: 0, max: 40, step: 1, unit: 'px', good: 8, bad: 11 },
    { key: 'between', label: 'Space between groups', min: 0, max: 64, step: 1, unit: 'px', good: 32, bad: 27 },
  ],
  verdict: ({ inside, between }) => {
    const off = [inside, between].filter((n) => !onScale(n))
    if (off.length) return { ok: false, say: `${off.map((n) => `${n}px`).join(' and ')} ${off.length > 1 ? 'are' : 'is'} off the scale (${SCALE.slice(1, 9).join(', ')}…). One-off values add up to a layout that never quite lines up.` }
    if (between <= inside) return { ok: false, say: 'Both values are on the scale, but the larger step should separate groups, not sit inside them.' }
    return { ok: true, say: `${inside}px and ${between}px are both steps on the scale, and the bigger step marks the bigger break.` }
  },
  stage: (v) => <GroupedForm {...v} />,
})

function ProductCard({ title, body, primaries }: { title: number; body: number; primaries: number }) {
  return (
    <div className="pg-card">
      <div className="pg-muted" style={{ fontSize: body * 0.8, marginBottom: 4 }}>
        Invoice INV-2041 · Due in 3 days
      </div>
      <div style={{ fontSize: title, fontWeight: title / body >= 1.2 ? 650 : 400, lineHeight: 1.2, letterSpacing: title > 24 ? '-0.02em' : 0 }}>
        Northwind Traders
      </div>
      <p className="pg-text" style={{ fontSize: body, marginTop: 8 }}>
        £4,280.00 for 12 seats on the Team plan, billed annually.
      </p>
      <div className="pg-row" style={{ marginTop: 16, justifyContent: 'flex-end' }}>
        {['Download PDF', 'Send reminder', 'Mark as paid'].map((label, i) => (
          <span key={label} className="pg-btn" data-primary={i >= 3 - primaries ? '' : undefined} data-ghost={i === 0 && primaries < 3 ? '' : undefined}>
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

const visualHierarchy = define({
  title: 'Visual hierarchy',
  specs: [
    { key: 'title', label: 'Title size', min: 12, max: 40, unit: 'px', good: 26, bad: 15 },
    { key: 'body', label: 'Body size', min: 12, max: 24, unit: 'px', good: 15, bad: 15 },
    { key: 'primaries', label: 'Filled buttons', min: 1, max: 3, good: 1, bad: 3 },
  ],
  verdict: ({ title, body, primaries }) => {
    const ratio = title / body
    if (primaries > 1) return { ok: false, say: `${primaries} filled buttons compete, so the eye has no single place to land.` }
    if (ratio < 1.25) return { ok: false, say: `The title is only ${ratio.toFixed(2)}× the body, so nothing says "start here".` }
    if (ratio > 2.6) return { ok: false, say: `At ${ratio.toFixed(1)}× the body the title shouts and the amount gets lost.` }
    return { ok: true, say: `Title at ${ratio.toFixed(2)}× the body and one filled button: you know what it is and what to do in a glance.` }
  },
  stage: (v) => <ProductCard {...v} />,
})

const onePrimary = define({
  title: 'One primary action',
  specs: [{ key: 'primaries', label: 'Filled buttons', min: 1, max: 3, good: 1, bad: 3 }],
  verdict: ({ primaries }) =>
    primaries === 1
      ? { ok: true, say: '"Mark as paid" is the one filled button, so the next step is obvious.' }
      : { ok: false, say: `${primaries} buttons look equally important, so people stop and compare instead of acting.` },
  stage: ({ primaries }) => <ProductCard title={24} body={15} primaries={primaries} />,
})

const typeScale = define({
  title: 'Type scale',
  specs: [
    { key: 'h1', label: 'Heading', min: 14, max: 48, unit: 'px', good: 30, bad: 19 },
    { key: 'h2', label: 'Subheading', min: 12, max: 32, unit: 'px', good: 20, bad: 17 },
    { key: 'body', label: 'Body', min: 12, max: 22, unit: 'px', good: 15, bad: 16 },
  ],
  verdict: ({ h1, h2, body }) => {
    const a = h1 / h2
    const b = h2 / body
    if (a < 1.15 || b < 1.15) return { ok: false, say: `Steps of ${a.toFixed(2)}× and ${b.toFixed(2)}× are too small to tell apart: three sizes read as one.` }
    if (a > 1.8 || b > 1.8) return { ok: false, say: `A ${Math.max(a, b).toFixed(1)}× jump breaks the rhythm: the scale stops feeling like one family.` }
    return { ok: true, say: `Each step is ${a.toFixed(2)}× and ${b.toFixed(2)}× the next: distinct, and clearly related.` }
  },
  stage: ({ h1, h2, body }) => (
    <div className="pg-card">
      <div style={{ fontSize: h1, fontWeight: 650, lineHeight: 1.15, letterSpacing: '-0.02em' }}>Quarterly report</div>
      <div style={{ fontSize: h2, fontWeight: 600, marginTop: 16, lineHeight: 1.25 }}>Revenue by region</div>
      <p className="pg-text" style={{ fontSize: body, marginTop: 8 }}>
        Europe grew 18% on the back of two enterprise renewals. North America held flat while the team rebuilt its pipeline.
      </p>
    </div>
  ),
})

const PARAGRAPH =
  'Good line length lets the eye travel back to the start of the next line without losing its place. Too short and reading turns into a staccato of hops; too long and every return sweep becomes a small search. Most comfortable body text lands somewhere between forty-five and seventy-five characters per line.'

const lineLength = define({
  title: 'Line length',
  specs: [{ key: 'ch', label: 'Characters per line', min: 20, max: 120, step: 5, unit: 'ch', good: 65, bad: 115 }],
  verdict: ({ ch }) =>
    ch < 45
      ? { ok: false, say: `${ch} characters per line: the eye hops back so often that reading feels choppy.` }
      : ch > 75
        ? { ok: false, say: `${ch} characters per line: each return sweep is long enough to land on the wrong line.` }
        : { ok: true, say: `${ch} characters per line sits in the 45–75 comfort band.` },
  stage: ({ ch }) => (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <p className="pg-text" style={{ maxWidth: `${ch}ch`, fontSize: 15, margin: '0 auto', color: 'var(--ink)' }}>
        {PARAGRAPH}
      </p>
    </div>
  ),
})

function parseColor(c: string): [number, number, number] | null {
  const rgb = c.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/)
  if (rgb) return [Number(rgb[1]) / 255, Number(rgb[2]) / 255, Number(rgb[3]) / 255]
  const srgb = c.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/)
  if (srgb) return [Number(srgb[1]), Number(srgb[2]), Number(srgb[3])]
  return null
}

function luminance([r, g, b]: [number, number, number]) {
  const lin = (x: number) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/** Reads the real rendered colours, so the ratio is right in light and dark themes. */
function useContrast(dep: unknown) {
  const text = useRef<HTMLParagraphElement>(null)
  const bg = useRef<HTMLDivElement>(null)
  const [ratio, setRatio] = useState<number | null>(null)
  useLayoutEffect(() => {
    if (!text.current || !bg.current) return
    const fg = parseColor(getComputedStyle(text.current).color)
    const back = parseColor(getComputedStyle(bg.current).backgroundColor)
    if (!fg || !back) return setRatio(null)
    const [hi, lo] = [luminance(fg), luminance(back)].sort((a, b) => b - a)
    setRatio((hi + 0.05) / (lo + 0.05))
  }, [dep])
  return { text, bg, ratio }
}

function ContrastPlayground() {
  const [strength, setStrength] = useState(80)
  const { text, bg, ratio } = useContrast(strength)
  const spec: RangeSpec = { key: 'strength', label: 'Text strength', min: 10, max: 100, step: 5, unit: '%', good: 80, bad: 30 }
  const r = ratio ?? 0
  const verdict: Verdict =
    ratio === null
      ? { ok: true, say: 'Measuring…' }
      : r >= 4.5
        ? { ok: true, say: `${r.toFixed(1)}:1 against the card. Body text needs at least 4.5:1, and this clears it.` }
        : r >= 3
          ? { ok: false, say: `${r.toFixed(1)}:1 is fine for large headings, but body text needs 4.5:1. People in sunlight or with low vision will struggle.` }
          : { ok: false, say: `${r.toFixed(1)}:1: this text is hard to read for almost everyone.` }
  return (
    <PlaygroundFrame
      title="Contrast ratio"
      verdict={verdict}
      onFollow={() => setStrength(80)}
      onBreak={() => setStrength(30)}
      controls={<Range spec={spec} value={strength} onChange={setStrength} />}
      stage={
        <div ref={bg} className="pg-card">
          <div style={{ fontSize: 18, fontWeight: 650 }}>Your trial ends on 12 March</div>
          <p ref={text} className="pg-text" style={{ fontSize: 15, marginTop: 6, color: `color-mix(in srgb, var(--ink) ${strength}%, var(--surface))` }}>
            Add a payment method to keep your projects and history. Nothing is charged until the trial ends.
          </p>
          <div className="pg-measure" style={{ marginTop: 12 }}>
            {ratio ? `${ratio.toFixed(2)} : 1` : ''}
          </div>
        </div>
      }
    />
  )
}

const ICONS = ['B', 'I', 'U', '⌘', '↺']

const targetSize = define({
  title: 'Target size',
  specs: [
    { key: 'size', label: 'Button size', min: 16, max: 56, step: 2, unit: 'px', good: 44, bad: 22 },
    { key: 'gap', label: 'Space between', min: 0, max: 16, step: 2, unit: 'px', good: 4, bad: 0 },
  ],
  verdict: ({ size, gap }) =>
    size >= 44
      ? { ok: true, say: `${size}px targets fit a fingertip (the dashed circle is 44px), so taps land where people aim.` }
      : size + gap >= 24 && size >= 24
        ? { ok: false, say: `${size}px passes the 24px minimum but is smaller than a fingertip: expect missed taps on touch screens.` }
        : { ok: false, say: `${size}px targets${gap ? '' : ' with no space between them'} are smaller than a fingertip, so a tap often hits the neighbour.` },
  stage: ({ size, gap }) => (
    <div style={{ position: 'relative', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div className="pg-row" style={{ gap, flexWrap: 'nowrap', padding: 6, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius)' }}>
        {ICONS.map((icon) => (
          <span key={icon} className="pg-target" data-small={size < 44 ? '' : undefined} style={{ width: size, height: size, fontSize: Math.max(10, size * 0.4), fontWeight: 600 }}>
            {icon}
          </span>
        ))}
      </div>
      <span className="pg-finger" style={{ left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }} />
    </div>
  ),
})

const fitts = define({
  title: "Fitts's law",
  specs: [
    { key: 'size', label: 'Target width', min: 16, max: 240, step: 8, unit: 'px', good: 160, bad: 24 },
    { key: 'distance', label: 'Distance from the cursor', min: 40, max: 600, step: 20, unit: 'px', good: 120, bad: 560 },
  ],
  verdict: ({ size, distance }) => {
    const ms = Math.round(100 + 150 * Math.log2(distance / size + 1))
    return ms <= 500
      ? { ok: true, say: `About ${ms} ms to reach: a big target close to where the pointer already is.` }
      : { ok: false, say: `About ${ms} ms to reach: small and far away, so people slow down and still overshoot.` }
  },
  stage: ({ size, distance }) => {
    const scale = Math.min(1, 360 / (distance + size))
    return (
      <div style={{ width: '100%', maxWidth: 420, display: 'flex', alignItems: 'center', gap: distance * scale }}>
        <span className="pg-measure" aria-hidden="true" style={{ fontSize: 22, color: 'var(--ink)' }}>
          ↖
        </span>
        <span className="pg-btn" data-primary="" style={{ width: Math.max(16, size * scale), padding: 0, overflow: 'hidden' }}>
          {size * scale > 60 ? 'Save' : ''}
        </span>
      </div>
    )
  },
})

const COMMANDS = ['New project', 'Duplicate', 'Rename', 'Move to…', 'Share', 'Copy link', 'Export as PDF', 'Export as CSV', 'Print', 'Archive', 'Version history', 'Show in sidebar', 'Add to favourites', 'Change owner', 'Lock editing', 'Translate', 'Word count', 'Page setup', 'Notifications', 'Delete']

function Menu({ n, grouped }: { n: number; grouped: boolean }) {
  const items = COMMANDS.slice(0, n)
  const groups = grouped ? [items.slice(0, Math.ceil(n / 3)), items.slice(Math.ceil(n / 3), Math.ceil((2 * n) / 3)), items.slice(Math.ceil((2 * n) / 3))].filter((g) => g.length) : [items]
  const names = ['Edit', 'Share & export', 'More']
  return (
    <div className="pg-menu">
      {groups.map((g, gi) => (
        <div key={names[gi]}>
          {grouped ? <div className="pg-menu-head">{names[gi]}</div> : null}
          {g.map((label) => (
            <div key={label} className="pg-menu-item">
              <span className="pg-dot" />
              {label}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

const hicks = define({
  title: "Hick's law",
  specs: [{ key: 'n', label: 'Choices in the menu', min: 2, max: 20, good: 6, bad: 18 }],
  verdict: ({ n }) => {
    const ms = Math.round(200 + 150 * Math.log2(n + 1))
    return n <= 7
      ? { ok: true, say: `${n} choices, about ${ms} ms to decide. Each extra option still costs time, so keep only what this moment needs.` }
      : { ok: false, say: `${n} choices, about ${ms} ms to decide, and people often give up and search. Cut, group, or move the rare ones behind "More".` }
  },
  stage: ({ n }) => <Menu n={n} grouped={false} />,
})

function ChunkingPlayground() {
  const [n, setN] = useState(15)
  const [grouped, setGrouped] = useState(true)
  const spec: RangeSpec = { key: 'n', label: 'Choices in the menu', min: 4, max: 20, good: 15, bad: 15 }
  const verdict: Verdict =
    grouped || n <= 7
      ? { ok: true, say: grouped ? `The same ${n} items under three headings: people scan the headings, then a handful of items.` : `${n} items is few enough to scan as one list.` }
      : { ok: false, say: `${n} items in one flat run, so people read them one by one. Group them under a few headings.` }
  return (
    <PlaygroundFrame
      title="Chunking"
      verdict={verdict}
      onFollow={() => setGrouped(true)}
      onBreak={() => setGrouped(false)}
      controls={
        <>
          <Range spec={spec} value={n} onChange={setN} />
          <label className="pg-range-row">
            Group under headings
            <Switch checked={grouped} onCheckedChange={setGrouped}>
              <SwitchThumb />
            </Switch>
          </label>
        </>
      }
      stage={<Menu n={n} grouped={grouped} />}
    />
  )
}

const ROWS = [
  ['Acme Robotics', 'Active', '£12,400'],
  ['Globex', 'Trial', '£0'],
  ['Initech', 'Active', '£3,150'],
  ['Umbrella', 'Overdue', '£8,920'],
  ['Hooli', 'Active', '£22,000'],
  ['Stark Industries', 'Churned', '£0'],
  ['Wayne Enterprises', 'Active', '£41,800'],
  ['Soylent', 'Trial', '£0'],
  ['Cyberdyne', 'Active', '£6,700'],
  ['Tyrell Corp', 'Active', '£15,250'],
]

const density = define({
  title: 'Information density',
  specs: [{ key: 'row', label: 'Row height', min: 20, max: 72, step: 2, unit: 'px', good: 40, bad: 68 }],
  verdict: ({ row }) => {
    const visible = Math.floor(260 / row)
    return row < 28
      ? { ok: false, say: `${row}px rows fit ${visible} accounts but are too tight to read or click accurately.` }
      : row > 52
        ? { ok: false, say: `${row}px rows show only ${visible} accounts at once: people scroll to compare what should sit side by side.` }
        : { ok: true, say: `${row}px rows show ${visible} accounts at once and stay easy to scan and click.` }
  },
  stage: ({ row }) => (
    <div className="pg-table" style={{ height: 260 + row }}>
      {[['Account', 'Status', 'MRR'], ...ROWS].map((r) => (
        <div key={r[0]} className="pg-tr" style={{ height: row }}>
          {r.map((c) => (
            <span key={c} style={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  ),
})

const inputFont = define({
  title: 'Input font size',
  specs: [{ key: 'size', label: 'Input text size', min: 11, max: 20, unit: 'px', good: 16, bad: 13 }],
  verdict: ({ size }) =>
    size >= 16
      ? { ok: true, say: `${size}px: phones keep the page still when someone taps into the field.` }
      : { ok: false, say: `${size}px: iOS Safari zooms the whole page when the field gets focus, then leaves people zoomed in.` },
  stage: ({ size }) => (
    <div className="pg-card" style={{ maxWidth: '20rem', transform: size < 16 ? 'scale(1.12)' : undefined, transition: 'transform .2s' }}>
      <span className="pg-label">Email</span>
      <span className="pg-field" style={{ fontSize: size, color: 'var(--ink)' }}>
        ada@analytical.co
      </span>
      <div className="pg-measure" style={{ marginTop: 8 }}>
        {size < 16 ? 'Page zoomed on focus' : 'No zoom on focus'}
      </div>
    </div>
  ),
})

const alignment = define({
  title: 'Alignment grid',
  specs: [{ key: 'offset', label: 'Button offset from the left edge', min: 0, max: 24, unit: 'px', good: 0, bad: 7 }],
  verdict: ({ offset }) =>
    offset === 0
      ? { ok: true, say: 'Label, field and button share one left edge, so the eye runs straight down the form.' }
      : { ok: false, say: `The button sits ${offset}px off the shared edge. Small misalignments look like mistakes, not choices.` },
  stage: ({ offset }) => (
    <div className="pg-card" style={{ maxWidth: '20rem', backgroundImage: 'linear-gradient(var(--accent),var(--accent))', backgroundSize: '1px 100%', backgroundRepeat: 'no-repeat', backgroundPosition: '1.25rem 0' }}>
      <div style={{ fontSize: 18, fontWeight: 650 }}>Sign in</div>
      <div style={{ height: 16 }} />
      <Field label="Email" value="ada@analytical.co" />
      <div style={{ height: 16 }} />
      <span className="pg-btn" data-primary="" style={{ marginLeft: offset }}>
        Continue
      </span>
    </div>
  ),
})

const vonRestorff = define({
  title: 'Von Restorff effect',
  specs: [
    { key: 'pop', label: 'How much the recommended plan stands out', min: 0, max: 100, step: 10, unit: '%', good: 80, bad: 0 },
    { key: 'others', label: 'How many plans also stand out', min: 0, max: 2, good: 0, bad: 2 },
  ],
  verdict: ({ pop, others }) =>
    pop < 40
      ? { ok: false, say: 'Nothing stands out, so people compare every plan line by line.' }
      : others > 0
        ? { ok: false, say: `${others + 1} plans are highlighted, and when everything is special nothing is.` }
        : { ok: true, say: 'One plan is different, so it is noticed and remembered first.' },
  stage: ({ pop, others }) => (
    <div className="pg-row" style={{ flexWrap: 'nowrap', alignItems: 'stretch', width: '100%', maxWidth: 440 }}>
      {['Starter', 'Team', 'Business'].map((plan, i) => {
        const hi = i === 1 || (others > 0 && i === 0) || (others > 1 && i === 2)
        const strength = hi ? pop : 0
        return (
          <div
            key={plan}
            className="pg-card"
            style={{ padding: 14, borderColor: `color-mix(in srgb, var(--accent) ${strength}%, var(--line))`, background: `color-mix(in srgb, var(--accent-soft) ${strength}%, var(--surface))` }}
          >
            <div style={{ fontWeight: 650 }}>{plan}</div>
            <div className="pg-muted" style={{ fontSize: 13 }}>
              {['£8', '£16', '£32'][i]} / seat
            </div>
          </div>
        )
      })}
    </div>
  ),
})

function DohertyPlayground() {
  const [latency, setLatency] = useState(200)
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const spec: RangeSpec = { key: 'latency', label: 'Response time', min: 50, max: 3000, step: 50, unit: ' ms', good: 200, bad: 2400 }
  const run = () => {
    clearTimeout(timer.current)
    setState('busy')
    timer.current = setTimeout(() => setState('done'), latency)
  }
  const verdict: Verdict =
    latency <= 400
      ? { ok: true, say: `${latency} ms feels instant, so people stay in their flow. Press Save to feel it.` }
      : latency <= 1000
        ? { ok: false, say: `${latency} ms is long enough to notice. Show progress, or update the screen optimistically.` }
        : { ok: false, say: `${latency} ms: people wonder if it worked and click again. Press Save to feel the wait.` }
  return <DohertyFrame latency={latency} setLatency={setLatency} state={state} run={run} spec={spec} verdict={verdict} />
}

/** The Save button that runs the wait lives with the controls: the stage is a picture, hidden from assistive tech. */
function DohertyFrame({ latency, setLatency, state, run, spec, verdict }: { latency: number; setLatency: (v: number) => void; state: 'idle' | 'busy' | 'done'; run: () => void; spec: RangeSpec; verdict: Verdict }) {
  return (
    <PlaygroundFrame
      title="Doherty threshold"
      verdict={verdict}
      onFollow={() => setLatency(200)}
      onBreak={() => setLatency(2400)}
      controls={
        <>
          <Range spec={spec} value={latency} onChange={setLatency} />
          <TryIt state={state} onPress={run} />
        </>
      }
      stage={
        <div className="pg-card" style={{ maxWidth: '20rem' }}>
          <div style={{ fontWeight: 650 }}>Profile</div>
          <div style={{ height: 12 }} />
          <Field label="Display name" value="Ada Lovelace" />
          <div className="pg-row" style={{ marginTop: 16, justifyContent: 'space-between' }}>
            <span className="pg-measure">{state === 'busy' ? 'Saving…' : state === 'done' ? 'Saved ✓' : ' '}</span>
            <span className="pg-btn" data-primary="" style={{ opacity: state === 'busy' ? 0.6 : 1 }}>
              {state === 'busy' ? 'Saving…' : 'Save'}
            </span>
          </div>
        </div>
      }
    />
  )
}

function TryIt({ state, onPress }: { state: 'idle' | 'busy' | 'done'; onPress: () => void }) {
  return (
    <Button variant="secondary" size="sm" onClick={onPress} disabled={state === 'busy'}>
      Press Save
    </Button>
  )
}

export const PLAYGROUNDS: Record<string, () => ReactNode> = {
  proximity,
  'spacing-scale': spacingScale,
  'visual-hierarchy': visualHierarchy,
  'one-primary-action': onePrimary,
  'focal-point': visualHierarchy,
  'type-scale': typeScale,
  'line-length': lineLength,
  'contrast-ratio': ContrastPlayground,
  'target-size': targetSize,
  'fitts-law': fitts,
  'hicks-law': hicks,
  'choice-overload': hicks,
  'millers-law': ChunkingPlayground,
  chunking: ChunkingPlayground,
  'information-density': density,
  'input-font-size': inputFont,
  'alignment-grid': alignment,
  'von-restorff': vonRestorff,
  'doherty-threshold': DohertyPlayground,
}

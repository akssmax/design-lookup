import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Textarea } from '@ui-sdk/react/textarea'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@ui-sdk/react/toolbar'
import { Menu, MenuCheckboxItem, MenuContent, MenuItem, MenuItemIndicator, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Ava, Badge, Btn, I, IconBtn, Kbd, cx } from './_kit'
import { useExampleTable } from './components/useExampleTable'
import type { Row } from './data-table/rows'

/* ── Editor surface: a ui-sdk Textarea under a mirror that draws ghost text ── */

type Seg = { text: string; kind?: 'ghost' | 'del' | 'ins'; part?: string; node?: ReactNode }
type Line = { num: number | null; segs: Seg[] }

/** Split segments into visual lines. Newlines inside ghost or inserted text make unnumbered lines. */
function toLines(segs: Seg[]): Line[] {
  const lines: Line[] = [{ num: 1, segs: [] }]
  let n = 1
  for (const s of segs) {
    const parts = s.text.split('\n')
    parts.forEach((p, i) => {
      if (i > 0) lines.push({ num: !s.kind || s.kind === 'del' ? ++n : null, segs: [] })
      const last = i === parts.length - 1
      if (p || (last && s.node)) lines[lines.length - 1].segs.push({ ...s, text: p, node: last ? s.node : undefined })
    })
  }
  return lines
}

const SEG_CLASS = {
  ghost: 'text-ink-3',
  del: 'text-ink-3 line-through decoration-ink-2',
  ins: 'rounded-(--radius-sm) bg-accent-soft text-ink',
}

type SurfaceProps = {
  ed: { ref: React.RefObject<HTMLTextAreaElement | null>; value: string; onValueChange: (v: string) => void; onSelect: () => void }
  segs: Seg[]
  onKeyDown: (e: KeyboardEvent<HTMLTextAreaElement>) => void
  label: string
  code?: boolean
  marker?: number | null
  announce?: string
}

function Surface({ ed, segs, onKeyDown, label, code = true, marker, announce }: SurfaceProps) {
  const font = code ? 'font-mono text-xs leading-5' : 'text-sm leading-6'
  const pad = code ? 'py-2 pe-4' : 'px-4 py-3'
  return (
    <div className="grid min-h-full">
      <div aria-hidden="true" className={cx('pointer-events-none z-10 col-start-1 row-start-1', font, pad)}>
        {toLines(segs).map((l, i) => (
          <div key={i} className="relative flex">
            {code && (
              <span className="w-7 shrink-0 select-none pe-2 text-end text-ink-3">
                {marker != null && l.num === marker ? (
                  <span data-part="Next edit marker" className="inline-grid h-5 place-items-center text-ink">
                    <I name="arrowRight" size={13} />
                  </span>
                ) : (
                  l.num
                )}
              </span>
            )}
            <span className={cx('min-w-0 flex-1 whitespace-pre-wrap break-words', code && 'ps-3')}>
              {l.segs.map((s, j) =>
                s.kind ? (
                  <span key={j} data-part={s.part} className={SEG_CLASS[s.kind]}>
                    {s.text}
                    {s.node}
                  </span>
                ) : (
                  <span key={j}>
                    {s.text}
                    {s.node}
                  </span>
                ),
              )}
              {'​'}
            </span>
          </div>
        ))}
      </div>
      <Textarea
        ref={ed.ref}
        aria-label={label}
        value={ed.value}
        onValueChange={ed.onValueChange}
        onSelect={ed.onSelect}
        onKeyDown={onKeyDown}
        spellCheck={!code}
        style={{ caretColor: 'var(--ink)' }}
        className={cx(
          'col-start-1 row-start-1 h-full min-h-0 resize-none overflow-hidden whitespace-pre-wrap break-words rounded-none border-0 bg-transparent text-transparent shadow-none outline-none selection:bg-accent-soft focus-visible:outline-none',
          font,
          code ? 'py-2 ps-10 pe-4' : pad,
        )}
      />
      <span className="sr-only" aria-live="polite">
        {announce}
      </span>
    </div>
  )
}

/* ── Ghost-text engine ─────────────────────────────────────────────────── */

type Rule = { anchor: string; alts: string[] }

function findGhost(value: string, caret: number, rules: Rule[]) {
  const before = value.slice(0, caret)
  for (const r of rules) {
    const i = before.lastIndexOf(r.anchor)
    if (i < 0) continue
    const typed = before.slice(i + r.anchor.length)
    const alts = r.alts.filter((a) => a.length > typed.length && a.startsWith(typed))
    if (alts.length) return { typed, alts }
  }
  return null
}

const lineCol = (value: string, caret: number) => {
  const lines = value.slice(0, caret).split('\n')
  return { line: lines.length, col: lines[lines.length - 1].length + 1 }
}

function useCaretSync() {
  const ref = useRef<HTMLTextAreaElement>(null)
  const pending = useRef<number | null>(null)
  useLayoutEffect(() => {
    if (pending.current != null && ref.current) {
      ref.current.setSelectionRange(pending.current, pending.current)
      pending.current = null
    }
  })
  return { ref, pending }
}

function useGhost(initial: string, rules: Rule[], start = initial.length) {
  const { ref, pending } = useCaretSync()
  const [value, setValue] = useState(initial)
  const [caret, setCaret] = useState(start)
  const [chosen, setChosen] = useState<string | null>(null)
  const [hidden, setHidden] = useState(false)
  const [on, setOn] = useState(true)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const match = on && !hidden ? findGhost(value, caret, rules) : null
  const index = match ? Math.max(0, match.alts.indexOf(chosen ?? '')) : 0
  const pick = match ? match.alts[index] : ''
  const ghost = match ? pick.slice(match.typed.length) : ''

  const think = () => {
    setHidden(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setHidden(false), 400)
  }
  const onValueChange = (v: string) => {
    const c = ref.current?.selectionStart ?? v.length
    const typed = v.slice(caret, c)
    const continues = ghost && c > caret && ghost.startsWith(typed) && v.slice(c) === value.slice(caret)
    if (continues) setChosen(pick)
    else {
      setChosen(null)
      think()
    }
    setValue(v)
    setCaret(c)
  }
  const onSelect = () => {
    const c = ref.current?.selectionStart ?? caret
    if (c !== caret) {
      setCaret(c)
      setChosen(null)
    }
  }
  const insert = (text: string, keep = false) => {
    const c = caret + text.length
    setValue(value.slice(0, caret) + text + value.slice(caret))
    setCaret(c)
    setChosen(keep ? pick : null)
    pending.current = c
  }
  const load = (v: string, c: number) => {
    setValue(v)
    setCaret(c)
    setChosen(null)
    setHidden(false)
    pending.current = c
    ref.current?.focus()
  }
  const accept = () => insert(ghost)
  const acceptWord = () => insert(ghost.match(/^\s*[^\s]+/)?.[0] ?? ghost, true)
  const cycle = (d: number) => match && setChosen(match.alts[(index + d + match.alts.length) % match.alts.length])
  const dismiss = () => setHidden(true)
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!ghost) return
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault()
      accept()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      dismiss()
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'ArrowRight') {
      e.preventDefault()
      acceptWord()
    } else if (e.altKey && (e.code === 'BracketRight' || e.code === 'BracketLeft')) {
      e.preventDefault()
      cycle(e.code === 'BracketRight' ? 1 : -1)
    }
  }
  const segs = (ghostNode?: ReactNode): Seg[] => [
    { text: value.slice(0, caret) },
    ...(ghost ? [{ text: ghost, kind: 'ghost' as const, part: 'Ghost text', node: ghostNode }] : []),
    { text: value.slice(caret) },
  ]
  return {
    ref, value, caret, ghost, on, setOn, accept, acceptWord, cycle, dismiss, onKeyDown, onValueChange, onSelect, segs, load,
    count: match?.alts.length ?? 0,
    index,
    announce: ghost ? `Suggestion: ${ghost.trim().split('\n')[0]}. Press Tab to accept, Escape to dismiss.` : '',
  }
}

/* ── Next-edit engine: a rename that ripples through the file ─────────── */

function useNextEdit(initial: string, from: string, to: string, start: number) {
  const { ref, pending } = useCaretSync()
  const [value, setValue] = useState(initial)
  const [caret, setCaret] = useState(start)
  const [on, setOn] = useState(true)
  const [dismissed, setDismissed] = useState(false)
  const re = new RegExp(`\\b${from}\\b`, 'g')
  const line = (i: number) => value.slice(0, i).split('\n').length
  const hits = [...value.matchAll(re)].map((m) => m.index ?? 0)
  const total = [...initial.matchAll(re)].length
  const lines = [...new Set(hits.map(line))]
  const here = line(caret)
  const target = on && !dismissed ? (lines.find((l) => l >= here) ?? lines[0] ?? null) : null
  const at = hits.filter((h) => line(h) === target)
  const arrived = target != null && here === target

  const move = (c: number) => {
    setCaret(c)
    pending.current = c
  }
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape' && target != null) {
      e.preventDefault()
      setDismissed(true)
    }
    if (e.key !== 'Tab' || e.shiftKey || target == null) return
    e.preventDefault()
    if (!arrived) return move(at[0])
    let v = value
    for (const h of [...at].reverse()) v = v.slice(0, h) + to + v.slice(h + from.length)
    setValue(v)
    move(at[at.length - 1] + (to.length - from.length) * at.length + from.length)
  }
  const onValueChange = (v: string) => {
    setValue(v)
    setCaret(ref.current?.selectionStart ?? v.length)
    setDismissed(false)
  }
  const onSelect = () => setCaret(ref.current?.selectionStart ?? caret)
  const segs = (node?: ReactNode): Seg[] => {
    if (target == null) return [{ text: value }]
    const out: Seg[] = []
    let p = 0
    for (const h of at) {
      out.push({ text: value.slice(p, h) }, { text: from, kind: 'del' }, { text: to, kind: 'ins' })
      p = h + from.length
    }
    const eol = value.indexOf('\n', p)
    const end = eol < 0 ? value.length : eol
    out.push({ text: value.slice(p, end), node }, { text: value.slice(end) })
    return out
  }
  const lineText = target ? value.split('\n')[target - 1] : ''
  return {
    ref, value, caret, on, setOn, onKeyDown, onValueChange, onSelect, segs, target, arrived, lineText,
    done: total - hits.length,
    total,
    announce: target ? (arrived ? `Suggested edit on line ${target}. Press Tab to accept.` : `Next edit on line ${target}. Press Tab to jump.`) : '',
  }
}

/* ── Shared editor chrome ─────────────────────────────────────────────── */

function TabStrip({ files, active, onPick }: { files: string[]; active: string; onPick?: (f: string) => void }) {
  return (
    <div className="flex h-9 shrink-0 items-end gap-px overflow-hidden border-b border-line bg-paper px-2">
      {files.map((f) => (
        <a
          key={f}
          href="#"
          aria-current={f === active ? 'page' : undefined}
          data-active={f === active ? '' : undefined}
          onClick={(e) => {
            e.preventDefault()
            onPick?.(f)
          }}
          className="flex h-8 min-w-0 items-center gap-1.5 rounded-t-(--radius-sm) border border-b-0 border-transparent px-3 font-mono text-xs text-ink-3 no-underline hover:text-ink data-active:border-line data-active:bg-surface data-active:text-ink"
        >
          <I name="code" size={13} />
          <span className="truncate">{f}</span>
        </a>
      ))}
    </div>
  )
}

function Explorer({ files, active }: { files: [string, number?][]; active: string }) {
  return (
    <aside aria-label="Files" className="hidden w-48 shrink-0 flex-col gap-px border-e border-line bg-paper p-2 @xl:flex">
      <div className="flex h-7 items-center px-2 text-xs font-medium text-ink-3">billing-service</div>
      {files.map(([f, depth = 1]) => (
        <a
          key={f}
          href="#"
          onClick={(e) => e.preventDefault()}
          data-active={f === active ? '' : undefined}
          aria-current={f === active ? 'page' : undefined}
          className="flex h-6 min-w-0 items-center gap-1.5 rounded-(--radius-sm) pe-2 font-mono text-xs text-ink-2 no-underline hover:bg-muted data-active:bg-muted data-active:text-ink"
          style={{ paddingInlineStart: `${depth * 12}px` }}
        >
          <I name={f.includes('.') ? 'file' : 'folder'} size={13} className="text-ink-3" />
          <span className="truncate">{f}</span>
        </a>
      ))}
    </aside>
  )
}

function StatusBar({ children }: { children: ReactNode }) {
  return <div className="flex h-7 shrink-0 items-center gap-3 border-t border-line bg-paper px-3 text-xs text-ink-2">{children}</div>
}

function OnOffSwitch({ on, setOn, label }: { on: boolean; setOn: (v: boolean) => void; label: string }) {
  return (
    <label data-part="On/off control" className="flex items-center gap-2 text-xs text-ink-2">
      <Switch checked={on} onCheckedChange={setOn}>
        <SwitchThumb />
      </Switch>
      {label}
    </label>
  )
}

/** Status-bar item that opens a menu to switch suggestions off or snooze them. */
function SuggestionStatusMenu({ on, setOn, label, extra }: { on: boolean; setOn: (v: boolean) => void; label: string; extra?: string }) {
  return (
    <Menu>
      <MenuTrigger data-part="On/off control" className="flex h-6 items-center gap-1.5 rounded-(--radius-sm) px-1.5 text-xs text-ink-2 hover:bg-muted hover:text-ink">
        <I name="sparkle" size={13} className={on ? 'text-ink' : 'text-ink-3'} />
        {on ? label : `${label} off`}
      </MenuTrigger>
      <MenuContent side="top" align="end" className="min-w-56">
        <MenuCheckboxItem value="inline" checked={on} onCheckedChange={setOn}>
          <MenuItemIndicator keepMounted className="w-4">
            <I name="check" size={14} />
          </MenuItemIndicator>
          {label}
        </MenuCheckboxItem>
        {extra && (
          <MenuCheckboxItem value="extra" defaultChecked>
            <MenuItemIndicator keepMounted className="w-4">
              <I name="check" size={14} />
            </MenuItemIndicator>
            {extra}
          </MenuCheckboxItem>
        )}
        <MenuSeparator />
        <MenuItem onSelect={() => setOn(false)}>Snooze for 5 minutes</MenuItem>
      </MenuContent>
    </Menu>
  )
}

const hintKbd = (text = 'Tab') => (
  <Kbd data-part="Accept hint" className="ms-1.5 h-4 min-w-0 px-1 align-middle text-xs leading-none">
    {text}
  </Kbd>
)

const TB_BTN = 'h-7 min-w-0 gap-1.5 border-transparent bg-transparent px-2 text-xs font-medium text-ink-2 hover:bg-muted hover:text-ink data-disabled:opacity-40'

/* ── Variation: Code ghost text ───────────────────────────────────────── */

const SQL = `-- Open receivables more than 30 days past due, by region
SELECT
  c.region,
  COUNT(i.id) AS overdue_invoices,
  SUM(i.amount_due) AS overdue_amount
FROM invoices i
JOIN customers c ON c.id = i.customer_id
WHERE i.status = 'open'
  AND i.due_date < `

const SQL_RULES: Rule[] = [
  {
    anchor: 'i.due_date < ',
    alts: [
      "CURRENT_DATE - INTERVAL '30 days'\nGROUP BY c.region\nORDER BY overdue_amount DESC;",
      "DATE '2026-11-17'\nGROUP BY c.region;",
      "now() - interval '30 days'\nGROUP BY 1\nORDER BY 3 DESC\nLIMIT 10;",
    ],
  },
  { anchor: 'ORDER BY ', alts: ['overdue_amount DESC;', 'c.region;'] },
  { anchor: 'LIMIT ', alts: ['20;'] },
  { anchor: 'HAVING ', alts: ['SUM(i.amount_due) > 10000'] },
]

const RESULTS: Row[] = [
  { id: 'EMEA', region: 'EMEA', overdue_invoices: 42, overdue_amount: '€1,284,310' },
  { id: 'North America', region: 'North America', overdue_invoices: 37, overdue_amount: '€1,102,940' },
  { id: 'APAC', region: 'APAC', overdue_invoices: 19, overdue_amount: '€486,205' },
  { id: 'LATAM', region: 'LATAM', overdue_invoices: 8, overdue_amount: '€141,760' },
]
const RESULT_COLS = [
  { key: 'region', cls: 'text-start' },
  { key: 'overdue_invoices', cls: 'text-end tabular-nums' },
  { key: 'overdue_amount', cls: 'text-end tabular-nums', mono: true },
]

function ResultsTable() {
  const t = useExampleTable(RESULTS, { columns: RESULT_COLS })
  return (
    <table className="w-full text-xs">
      <thead>
        <tr className="h-6 border-t border-line text-ink-3">
          {RESULT_COLS.map((c) => (
            <th key={c.key} scope="col" className={cx('px-3 align-middle font-mono font-normal', c.cls)}>
              {c.key}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {t.paged.map((r) => (
          <tr key={r.id} className="h-6 border-t border-line">
            {RESULT_COLS.map((c) => (
              <td key={c.key} className={cx('px-3 align-middle', c.cls, c.mono && 'font-mono', c.key === 'overdue_invoices' && 'text-ink-2')}>
                {r[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function CodeGhostText() {
  const ed = useGhost(SQL, SQL_RULES)
  const { line, col } = lineCol(ed.value, ed.caret)
  const [ran, setRan] = useState('Last run 2 min ago')
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <aside aria-label="Schema" className="hidden w-48 shrink-0 flex-col gap-1 overflow-auto border-e border-line bg-paper p-3 @lg:flex">
        <div className="text-xs font-medium text-ink-3">finance_dw</div>
        {[
          ['invoices', ['id', 'customer_id', 'amount_due', 'due_date', 'status']],
          ['customers', ['id', 'name', 'region', 'segment']],
        ].map(([t, cols]) => (
          <div key={t as string} className="flex flex-col gap-0.5">
            <div className="flex h-6 items-center gap-1.5 text-sm font-medium">
              <I name="table" size={13} className="text-ink-3" />
              {t}
            </div>
            {(cols as string[]).map((c) => (
              <div key={c} className="ps-5 font-mono text-xs leading-5 text-ink-2">
                {c}
              </div>
            ))}
          </div>
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
          <I name="doc" size={15} className="text-ink-3" />
          <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Overdue receivables by region</h2>
          <Badge tone="outline" className="@max-sm:hidden">Draft</Badge>
          <Btn variant="primary" size="sm" icon="play" onClick={() => setRan('Ran just now · 0.41 s')}>
            Run
          </Btn>
        </header>
        <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line px-2">
          <Toolbar aria-label="Suggestion" data-part="Suggestion toolbar" className="min-w-0 flex-nowrap gap-0.5 overflow-hidden border-0 bg-transparent p-0">
            <ToolbarButton aria-label="Previous suggestion" disabled={ed.count < 2} onClick={() => ed.cycle(-1)} className={TB_BTN}>
              <I name="chevronLeft" size={14} />
            </ToolbarButton>
            <span className="w-10 text-center text-xs tabular-nums text-ink-3">{ed.ghost ? `${ed.index + 1} / ${ed.count}` : '–'}</span>
            <ToolbarButton aria-label="Next suggestion" disabled={ed.count < 2} onClick={() => ed.cycle(1)} className={TB_BTN}>
              <I name="chevronRight" size={14} />
            </ToolbarButton>
            <ToolbarSeparator className="mx-1 h-4 w-px bg-line" />
            <ToolbarButton disabled={!ed.ghost} onClick={ed.accept} className={TB_BTN}>
              Accept <Kbd className="@max-md:hidden">Tab</Kbd>
            </ToolbarButton>
            <ToolbarButton disabled={!ed.ghost} onClick={ed.acceptWord} className={TB_BTN}>
              Accept word <Kbd className="@max-md:hidden">Ctrl →</Kbd>
            </ToolbarButton>
            <ToolbarButton disabled={!ed.ghost} onClick={ed.dismiss} className={cx(TB_BTN, 'hidden @sm:inline-flex')}>
              Dismiss <Kbd className="@max-md:hidden">Esc</Kbd>
            </ToolbarButton>
          </Toolbar>
          <div className="flex-1" />
          <span className="hidden @lg:inline">
            <OnOffSwitch on={ed.on} setOn={ed.setOn} label="Suggestions" />
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <Surface ed={ed} segs={ed.segs(hintKbd())} onKeyDown={ed.onKeyDown} label="SQL query" announce={ed.announce} />
        </div>
        <div className="hidden shrink-0 border-t border-line @sm:block">
          <div className="flex h-7 items-center justify-between px-3 text-xs text-ink-3">
            <span className="font-medium text-ink-2">Results</span>
            <span>{ran}</span>
          </div>
          <ResultsTable />
        </div>
        <StatusBar>
          <span>PostgreSQL 16</span>
          <span className="flex-1" />
          <span className="tabular-nums">Ln {line}, Col {col}</span>
          <span className="@lg:hidden">
            <OnOffSwitch on={ed.on} setOn={ed.setOn} label="Suggestions" />
          </span>
        </StatusBar>
      </div>
    </div>
  )
}

/* ── Variant: GitHub Copilot ghost text ───────────────────────────────── */

const AGING = `import type { Invoice } from './types'

const DAY_MS = 86_400_000

// Sum open invoice amounts into aging buckets by days past due:
// current, 1–30, 31–60, 61–90 and over 90
export function agingBuckets(invoices: Invoice[], asOf = new Date()) {`

const AGING_RULES: Rule[] = [
  {
    anchor: 'asOf = new Date()) {',
    alts: [
      `
  const buckets = { current: 0, d30: 0, d60: 0, d90: 0, over90: 0 }
  for (const inv of invoices) {
    if (inv.status !== 'open') continue
    const days = Math.floor((asOf.getTime() - inv.dueDate.getTime()) / DAY_MS)
    const key = days <= 0 ? 'current' : days <= 30 ? 'd30' : days <= 60 ? 'd60' : days <= 90 ? 'd90' : 'over90'
    buckets[key] += inv.amountDue
  }
  return buckets
}`,
      `
  const limits = [0, 30, 60, 90, Infinity] as const
  const totals = limits.map(() => 0)
  for (const inv of invoices.filter((i) => i.status === 'open')) {
    const days = (asOf.getTime() - inv.dueDate.getTime()) / DAY_MS
    totals[limits.findIndex((l) => days <= l)] += inv.amountDue
  }
  return totals
}`,
      `
  return invoices
    .filter((i) => i.status === 'open')
    .reduce((acc, i) => {
      const days = Math.ceil((+asOf - +i.dueDate) / DAY_MS)
      acc[bucketFor(days)] += i.amountDue
      return acc
    }, emptyBuckets())
}`,
    ],
  },
]

export function GithubCopilotGhostText() {
  const ed = useGhost(AGING, AGING_RULES)
  const { line, col } = lineCol(ed.value, ed.caret)
  const toolbar = (
    <Toolbar
      aria-label="Suggestion"
      data-part="Suggestion toolbar"
      className="pointer-events-auto absolute start-10 top-full z-20 mt-1 flex-nowrap gap-0.5 rounded-(--radius-sm) border-line bg-surface p-0.5 font-sans shadow-(--shadow-pop)"
    >
      <ToolbarButton aria-label="Previous suggestion (Alt+[)" onClick={() => ed.cycle(-1)} className={TB_BTN}>
        <I name="chevronLeft" size={14} />
      </ToolbarButton>
      <span className="px-1 text-xs tabular-nums text-ink-2">
        {ed.index + 1}/{ed.count}
      </span>
      <ToolbarButton aria-label="Next suggestion (Alt+])" onClick={() => ed.cycle(1)} className={TB_BTN}>
        <I name="chevronRight" size={14} />
      </ToolbarButton>
      <ToolbarSeparator className="mx-0.5 h-4 w-px bg-line" />
      <ToolbarButton onClick={ed.accept} className={TB_BTN}>
        Accept <Kbd data-part="Accept hint">Tab</Kbd>
      </ToolbarButton>
      <ToolbarButton onClick={ed.acceptWord} className={cx(TB_BTN, 'hidden @md:inline-flex')}>
        Accept word <Kbd>Ctrl →</Kbd>
      </ToolbarButton>
    </Toolbar>
  )
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <Explorer active="aging.ts" files={[['src', 0.5], ['billing'], ['aging.ts', 2], ['invoices.ts', 2], ['types.ts', 2], ['tax'], ['rates.ts', 2], ['index.ts']]} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TabStrip files={['aging.ts', 'invoices.ts']} active="aging.ts" />
        <div className="min-h-0 flex-1 overflow-auto">
          <Surface ed={ed} segs={ed.segs(ed.ghost ? toolbar : undefined)} onKeyDown={ed.onKeyDown} label="aging.ts" announce={ed.announce} />
        </div>
        <StatusBar>
          <span className="flex items-center gap-1">
            <I name="git" size={13} /> main
          </span>
          <span className="hidden @sm:inline">TypeScript</span>
          <span className="flex-1" />
          <span className="tabular-nums">Ln {line}, Col {col}</span>
          <SuggestionStatusMenu on={ed.on} setOn={ed.setOn} label="Completions" extra="Next edit suggestions" />
        </StatusBar>
      </div>
    </div>
  )
}

/* ── Variation: Prose ghost text ──────────────────────────────────────── */

const REPLY = `Hi Hana,

Thanks for the quick turnaround on the redlines. I've attached the revised order form with the 12% multi-year discount we discussed, and `

const REPLY_RULES: Rule[] = [
  { anchor: 'we discussed, and ', alts: ['the updated payment terms of net 45.'] },
  { anchor: 'Could you ', alts: ['confirm the PO number before Friday?'] },
  { anchor: 'Happy to ', alts: ['set up a call with your finance team this week.'] },
  { anchor: 'Let me know ', alts: ['if anything else needs a second look.'] },
  { anchor: 'Looking forward', alts: [' to getting this signed before year end.'] },
  { anchor: 'Best', alts: [' regards,\nMaya'] },
]

export function ProseGhostText() {
  const ed = useGhost(REPLY, REPLY_RULES)
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <aside aria-label="Deal" className="hidden w-56 shrink-0 flex-col gap-3 overflow-auto border-e border-line bg-paper p-4 @lg:flex">
        <div>
          <div className="text-xs text-ink-3">Deal</div>
          <div className="text-sm font-semibold">Kestrel Logistics — platform renewal</div>
        </div>
        <dl className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs">
          {[
            ['Amount', '$184,000'],
            ['Stage', 'Negotiation'],
            ['Close date', 'Dec 30, 2026'],
            ['Term', '3 years'],
            ['Owner', 'Maya Chen'],
          ].map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-ink-3">{k}</dt>
              <dd className="truncate font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto rounded-(--radius-sm) bg-muted p-2.5 text-xs text-ink-2">Suggestions learn from your sent mail and stay private to you.</div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex shrink-0 items-start gap-2.5 border-b border-line px-4 py-3">
          <Ava name="Hana Sato" size="md" />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="truncate text-sm font-semibold">Hana Sato</span>
              <span className="shrink-0 text-xs text-ink-3">Dec 16, 4:12 PM</span>
            </div>
            <p className="line-clamp-2 text-xs text-ink-2">Legal has signed off on the MSA changes. Could you send the final order form so I can route it to finance for approval before the holidays?</p>
          </div>
        </div>
        <div className="flex h-9 shrink-0 items-center gap-2 border-b border-line px-4 text-sm">
          <span className="text-ink-3">To</span>
          <Badge tone="neutral">Hana Sato</Badge>
          <span className="truncate text-xs text-ink-3">Re: Order form for 2027–2029 renewal</span>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <Surface ed={ed} code={false} segs={ed.segs(hintKbd())} onKeyDown={ed.onKeyDown} label="Reply" announce={ed.announce} />
        </div>
        <div className="flex h-12 shrink-0 items-center gap-2 border-t border-line px-3">
          <Btn variant="primary" icon="send">
            Send
          </Btn>
          <IconBtn label="Attach file" icon="paperclip" />
          <div className="flex-1" />
          <OnOffSwitch on={ed.on} setOn={ed.setOn} label="Writing suggestions" />
        </div>
      </div>
    </div>
  )
}

/* ── Variant: Gmail Smart Compose ─────────────────────────────────────── */

const PO_MAIL = `Hi Kofi,

Thanks for confirming the shipment of the 240 USB-C docks on PO 4410-2286. Could you `

const poRules = (personal: boolean): Rule[] => [
  { anchor: 'on PO 4410-2286. Could you ', alts: [personal ? 'send the tracking numbers by Friday?' : 'let me know the expected delivery date?'] },
  { anchor: 'Thanks ', alts: [personal ? 'again for the quick turnaround.' : 'in advance.'] },
  { anchor: 'Let me know ', alts: ['if anything changes on your side.'] },
  { anchor: 'Best', alts: [personal ? ' regards,\nMaya' : ' regards,'] },
]

const INBOX: [string, string, string][] = [
  ['Kofi Mensah', 'PO 4410-2286 shipped — 240 USB-C docks', '10:42'],
  ['Accounts payable', 'Invoice INV-88213 approved for payment', '09:15'],
  ['Lena Novak', 'Q1 hardware budget: final numbers', 'Dec 16'],
  ['Halvorsen Industrial', 'Revised quote for rack enclosures', 'Dec 16'],
  ['Tomás Ortega', 'Vendor review: shortlisted three suppliers', 'Dec 15'],
  ['Procurement desk', 'Reminder: year-end POs close Dec 22', 'Dec 15'],
  ['Aiko Tanaka', 'Spend dashboard refreshed', 'Dec 14'],
  ['Sam Okafor', 'Laptop refresh: 38 requests pending', 'Dec 14'],
]

export function GmailSmartCompose() {
  const [personal, setPersonal] = useState(true)
  const ed = useGhost(PO_MAIL, poRules(personal))
  return (
    <div className="relative h-full min-h-0 overflow-hidden bg-surface">
      <ul aria-label="Inbox" className="divide-y divide-line">
        {INBOX.map(([from, subject, when]) => (
          <li key={subject} className="flex h-9 items-center gap-3 px-4 text-sm">
            <span className="w-36 shrink-0 truncate font-medium">{from}</span>
            <span className="min-w-0 flex-1 truncate text-ink-2">{subject}</span>
            <span className="text-xs text-ink-3">{when}</span>
          </li>
        ))}
      </ul>
      <section
        aria-label="New message"
        className="absolute inset-x-0 bottom-0 top-6 flex flex-col overflow-hidden rounded-t-(--radius) border border-line-strong bg-surface shadow-(--shadow-pop) @md:start-auto @md:end-6 @md:w-md"
      >
        <div className="flex h-9 shrink-0 items-center gap-1 bg-muted ps-3 pe-1">
          <h3 className="flex-1 text-sm font-medium">Re: PO 4410-2286 shipped</h3>
          <IconBtn size="sm" label="Minimise" icon="minus" />
          <IconBtn size="sm" label="Close" icon="x" />
        </div>
        <div className="flex h-8 shrink-0 items-center gap-2 border-b border-line px-3 text-sm">
          <span className="text-ink-3">To</span>
          <span className="truncate">Kofi Mensah</span>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <Surface ed={ed} code={false} segs={ed.segs(hintKbd('tab'))} onKeyDown={ed.onKeyDown} label="Message body" announce={ed.announce} />
        </div>
        <div className="flex h-12 shrink-0 items-center gap-1 border-t border-line px-3">
          <Btn variant="primary">Send</Btn>
          <IconBtn label="Attach file" icon="paperclip" />
          <div className="flex-1" />
          <Popover>
            <PopoverTrigger data-part="On/off control" aria-label="Writing settings" className="grid size-8 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted hover:text-ink">
              <I name="settings" size={16} />
            </PopoverTrigger>
            <PopoverContent side="top" align="end" className="w-72 gap-3 p-4">
              <PopoverTitle className="text-sm font-semibold">Writing settings</PopoverTitle>
              <SettingRow title="Writing suggestions" desc="Show short predictions as you type." checked={ed.on} onChange={ed.setOn} />
              <SettingRow title="Personalization" desc="Tune predictions to how you write. Your mail stays private." checked={personal} onChange={setPersonal} disabled={!ed.on} />
            </PopoverContent>
          </Popover>
        </div>
      </section>
    </div>
  )
}

function SettingRow({ title, desc, checked, onChange, disabled }: { title: string; desc: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <label className="flex items-start gap-3">
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium">{title}</span>
        <span className="block text-xs text-ink-3">{desc}</span>
      </span>
      <Switch checked={checked} onCheckedChange={onChange} disabled={disabled} className="mt-0.5">
        <SwitchThumb />
      </Switch>
    </label>
  )
}

/* ── Variation: Next edit suggestion ──────────────────────────────────── */

const PRICING = `import { round2 } from './money'

export function applyDiscount(subtotal: number, discountRate: number) {
  if (rate < 0 || rate > 0.4) {
    throw new RangeError('Discount must be between 0% and 40%')
  }
  const discount = round2(subtotal * rate)
  const total = round2(subtotal - discount)
  return { subtotal, rate, discount, total }
}

export function applyVolumeDiscount(subtotal: number, units: number) {
  const tier = units >= 500 ? 0.12 : units >= 100 ? 0.06 : 0
  return applyDiscount(subtotal, tier)
}`

export function NextEditSuggestion() {
  const ed = useNextEdit(PRICING, 'rate', 'discountRate', PRICING.indexOf('discountRate') + 12)
  const { line, col } = lineCol(ed.value, ed.caret)
  const hint = ed.target ? (
    <span data-part="Accept hint" className="ms-2 inline-flex items-center gap-1 rounded-(--radius-sm) bg-muted px-1.5 font-sans text-xs text-ink-2">
      <Kbd className="h-4">Tab</Kbd> {ed.arrived ? 'accept' : 'jump'}
    </span>
  ) : undefined
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <Explorer active="pricing.ts" files={[['src', 0.5], ['pricing.ts'], ['money.ts'], ['quotes.ts'], ['tax.ts']]} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TabStrip files={['pricing.ts', 'quotes.ts']} active="pricing.ts" />
        <div className="min-h-0 flex-1 overflow-auto">
          <Surface ed={ed} segs={ed.segs(hint)} marker={ed.target} onKeyDown={ed.onKeyDown} label="pricing.ts" announce={ed.announce} />
        </div>
        <StatusBar>
          <span className="truncate">
            {ed.target ? `Next edit · line ${ed.target}` : ed.done === ed.total ? `All ${ed.total} references renamed` : 'No suggested edits'}
          </span>
          <span className="hidden tabular-nums @sm:inline">
            {ed.done}/{ed.total} updated
          </span>
          <span className="flex-1" />
          <span className="hidden tabular-nums @md:inline">Ln {line}, Col {col}</span>
          <OnOffSwitch on={ed.on} setOn={ed.setOn} label="Next edits" />
        </StatusBar>
      </div>
    </div>
  )
}

/* ── Variant: VS Code next edit suggestions ───────────────────────────── */

const ORDERS = `export interface OrderLine { sku: string; quantity: number; unitPrice: number }

export function lineTotal(line: OrderLine) {
  return line.qty * line.unitPrice
}

export function orderWeight(lines: OrderLine[], kgBySku: Map<string, number>) {
  return lines.reduce((kg, l) => kg + l.qty * (kgBySku.get(l.sku) ?? 0), 0)
}

export function backorderedUnits(lines: OrderLine[], stock: Map<string, number>) {
  return lines.reduce((n, l) => n + Math.max(0, l.qty - (stock.get(l.sku) ?? 0)), 0)
}`

export function VscodeNextEditSuggestions() {
  const ed = useNextEdit(ORDERS, 'qty', 'quantity', ORDERS.indexOf('quantity') + 8)
  const after = ed.lineText.replace(/\bqty\b/g, 'quantity')
  const peek = ed.target ? (
    <span className="pointer-events-auto absolute inset-x-10 top-full z-20 mt-1 block overflow-hidden rounded-(--radius-sm) border border-line-strong bg-surface shadow-(--shadow-pop)">
      <span data-part="Accept hint" className="flex h-6 items-center gap-1.5 border-b border-line bg-paper px-2 font-sans text-xs text-ink-2">
        <I name="sparkle" size={12} />
        <span className="flex-1">Suggested edit</span>
        <Kbd className="h-4">Tab</Kbd> {ed.arrived ? 'to accept' : 'to go'}
        <Kbd className="h-4">Esc</Kbd> to dismiss
      </span>
      <span className="block whitespace-pre-wrap break-words px-2 py-1">
        <span className="block text-ink-3 line-through decoration-ink-3">− {ed.lineText.trim()}</span>
        <span className="block bg-accent-soft text-ink">+ {after.trim()}</span>
      </span>
    </span>
  ) : undefined
  const segs = ed.target ? [{ text: ed.value.split('\n').slice(0, ed.target).join('\n'), node: peek }, { text: '\n' + ed.value.split('\n').slice(ed.target).join('\n') }] : [{ text: ed.value }]
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <Explorer active="order-lines.ts" files={[['src', 0.5], ['orders'], ['order-lines.ts', 2], ['fulfil.ts', 2], ['stock'], ['levels.ts', 2]]} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TabStrip files={['order-lines.ts', 'fulfil.ts']} active="order-lines.ts" />
        <div className="min-h-0 flex-1 overflow-auto pb-16">
          <Surface ed={ed} segs={segs} marker={ed.target} onKeyDown={ed.onKeyDown} label="order-lines.ts" announce={ed.announce} />
        </div>
        <StatusBar>
          <span className="flex items-center gap-1">
            <I name="git" size={13} /> rename-quantity
          </span>
          <span className="flex-1" />
          <span className="hidden tabular-nums @sm:inline">
            {ed.done}/{ed.total} renamed
          </span>
          <SuggestionStatusMenu on={ed.on} setOn={ed.setOn} label="Next edits" extra="Inline completions" />
        </StatusBar>
      </div>
    </div>
  )
}

/* ── Variant: Grok Build (formerly Cursor) Tab ──────────────────────────────────────────────── */

const SERVICE = `import { db } from './db'
import { round2, sum } from './money'
import { taxRate } from './tax'

type CreateInvoiceInput = {
  customerId: string
  lines: { sku: string; quantity: number; unitPrice: number }[]
  currency: 'EUR' | 'USD' | 'GBP'
  country: string
}

export async function createInvoice(input: CreateInvoiceInput) {
  const subtotal = round2(sum(input.lines.map((l) => l.quantity * l.unitPrice)))

}`

const CONTROLLER = `import { Router } from 'express'
import { createInvoice } from './invoice.service'

export const invoices = Router()

invoices.post('/', async (req, res) => {
  const { customerId, lines, currency } = req.body
  const invoice = await createInvoice({ customerId, lines, currency })
  res.status(201).json(invoice)
})`

const CURSOR_RULES: Rule[] = [
  {
    anchor: 'l.unitPrice)))\n  ',
    alts: ['const tax = round2(subtotal * taxRate(input.country))\n  return db.invoice.create({\n    data: { ...input, subtotal, tax, total: round2(subtotal + tax) },\n  })'],
  },
  { anchor: 'lines, currency', alts: [', country'] },
]

const FILES = { service: 'invoice.service.ts', controller: 'invoice.controller.ts' } as const

export function CursorTab() {
  const ed = useGhost(SERVICE, CURSOR_RULES, SERVICE.indexOf('l.unitPrice)))\n  ') + 17)
  const [file, setFile] = useState<keyof typeof FILES>('service')
  const [other, setOther] = useState(CONTROLLER)
  const service = file === 'service' ? ed.value : other
  const controller = file === 'controller' ? ed.value : other
  const targets = ['lines, currency } =', 'lines, currency })']
  const next = service.includes('taxRate(input.country)') ? targets.find((t) => controller.includes(t)) : undefined
  const jump = ed.on && !ed.ghost && next ? { line: controller.slice(0, controller.indexOf(next)).split('\n').length, at: controller.indexOf(next) + 15 } : null
  const go = () => {
    if (!jump) return
    if (file === 'service') {
      setOther(ed.value)
      setFile('controller')
      ed.load(controller, jump.at)
    } else ed.load(ed.value, jump.at)
  }
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab' && !e.shiftKey && !ed.ghost && jump) {
      e.preventDefault()
      go()
    } else ed.onKeyDown(e)
  }
  const switchTo = (f: string) => {
    const k = f === FILES.service ? 'service' : 'controller'
    if (k === file) return
    setOther(ed.value)
    setFile(k)
    ed.load(other, 0)
  }
  const done = controller.includes('currency, country })')
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <Explorer active={FILES[file]} files={[['src', 0.5], ['invoices'], [FILES.controller, 2], [FILES.service, 2], ['tax.ts', 2], ['money.ts']]} />
      <div className="relative flex min-w-0 flex-1 flex-col">
        <TabStrip files={[FILES.service, FILES.controller]} active={FILES[file]} onPick={switchTo} />
        <div className="min-h-0 flex-1 overflow-auto pb-12">
          <Surface ed={ed} segs={ed.segs(hintKbd())} onKeyDown={onKeyDown} label={FILES[file]} announce={jump ? `Next suggestion in ${FILES.controller}, line ${jump.line}. Press Tab to jump.` : ed.announce} />
        </div>
        {jump && (
          <div className="pointer-events-none absolute inset-x-0 bottom-10 z-20 flex justify-center px-3">
            <Btn data-part="Next edit marker" size="sm" onClick={go} className="pointer-events-auto max-w-full shadow-(--shadow-pop)">
              <Kbd data-part="Accept hint" className="h-4">Tab</Kbd>
              <span className="truncate">
                {file === 'service' ? `Jump to ${FILES.controller}:${jump.line}` : `Jump to line ${jump.line}`}
              </span>
              <I name="arrowDown" size={13} />
            </Btn>
          </div>
        )}
        <StatusBar>
          <span className="truncate">{done ? 'All suggested edits applied' : ed.ghost ? 'Tab to accept · Esc to reject' : 'Watching your edits'}</span>
          <span className="flex-1" />
          <SuggestionStatusMenu on={ed.on} setOn={ed.setOn} label="Tab" extra="Suggest in Markdown files" />
        </StatusBar>
      </div>
    </div>
  )
}

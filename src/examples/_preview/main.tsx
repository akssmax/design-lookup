import './preview.css'
import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { liveExamples, LiveExampleView } from '../index'

const params = new URLSearchParams(location.search)

function Preview() {
  const [theme, setTheme] = useState(params.get('theme') ?? 'light')
  const [width, setWidth] = useState(Number(params.get('w') ?? 760))
  const only = params.get('p')
  const one = params.get('k')
  const entries = Object.values(liveExamples).filter((e) => (one ? e.key === one : !only || e.pattern === only))
  document.documentElement.dataset.theme = theme
  const patterns = [...new Set(Object.values(liveExamples).map((e) => e.pattern))].sort()
  return (
    <div className="page py-6">
      <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
        <strong>{entries.length} examples</strong>
        <a className="link" href="?">all</a>
        {patterns.map((p) => (
          <a key={p} className="link" href={`?p=${p}&theme=${theme}&w=${width}`}>{p}</a>
        ))}
        <button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme}</button>
        <label>width <input type="range" min={320} max={1200} value={width} onChange={(e) => setWidth(+e.target.value)} /> {width}</label>
      </div>
      <div className="grid gap-8">
        {entries.map((e) => (
          <section key={e.key} style={{ width }}>
            <p className="mb-2 font-mono text-xs text-ink-2">{e.key} · {e.frame} — {e.caption}</p>
            <LiveExampleView exampleKey={e.key} state={params.get('s') ?? undefined} fallback={<p>loading…</p>} />
          </section>
        ))}
      </div>
    </div>
  )
}

/** ?sheet=0&n=12&w=800: a bare contact sheet, n examples at a time in 3 columns, for reviewing by eye. &only=3,41 picks by number. */
function Sheet() {
  document.documentElement.dataset.theme = params.get('theme') ?? 'light'
  const n = Number(params.get('n') ?? 12)
  const at = Number(params.get('sheet')) * n
  const only = params.get('only')?.split(',').map(Number)
  const width = Number(params.get('w') ?? 800)
  const entries = Object.values(liveExamples).sort((a, b) => a.pattern.localeCompare(b.pattern) || a.key.localeCompare(b.key)).map((e, i) => ({ ...e, i })).filter((e) => (only ? only.includes(e.i) : e.i >= at && e.i < at + n))
  return (
    <div className="flex flex-wrap content-start gap-3 p-3">
      {entries.map((e) => (
        <section key={e.key} style={{ width }}>
          <p className="truncate font-mono text-xl text-ink">{e.i} {e.key}</p>
          <LiveExampleView exampleKey={e.key} state={params.get('s') ?? undefined} fallback={<p>loading…</p>} />
        </section>
      ))}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode>{params.has('sheet') ? <Sheet /> : <Preview />}</StrictMode>)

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

createRoot(document.getElementById('root')!).render(<StrictMode><Preview /></StrictMode>)

import type { ReactNode } from 'react'
import { SearchInput } from './Input'
import { SectionNav, type SectionNavItem } from './SectionNav'

/** Shared layout for index pages: short header, side section nav, one in-page filter, then the sections. */
export function IndexLayout({
  title,
  lede,
  filter,
  nav,
  resultLabel,
  children,
}: {
  title: string
  lede?: ReactNode
  filter?: { value: string; onChange: (v: string) => void; placeholder: string; label: string }
  nav: { label: string; items: SectionNavItem[] }
  resultLabel?: string
  children: ReactNode
}) {
  return (
    <main className="page pb-8">
      <header className="index-head">
        <div className="index-head-row">
          <h1 className="index-title">{title}</h1>
        </div>
        {lede ? <p className="lede m-0">{lede}</p> : null}
      </header>
      <div className="index-grid">
        <aside className="index-aside">
          <SectionNav label={nav.label} items={nav.items} />
        </aside>
        <div className="index-main">
          {filter ? (
            <div className="index-tools">
              <label htmlFor="index-filter" className="sr-only">
                {filter.label}
              </label>
              <SearchInput
                id="index-filter"
                placeholder={filter.placeholder}
                value={filter.value}
                onValueChange={(v: string) => filter.onChange(v)}
                className="index-filter"
              />
              {/* The placeholder and the side nav already give the totals; a count line appears only while filtering. */}
              {resultLabel && filter.value.trim() ? (
                <p className="index-count" aria-live="polite">
                  {resultLabel}
                </p>
              ) : null}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </main>
  )
}

export function IndexSection({ id, title, count, hint, children }: { id: string; title: string; count?: number; hint?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="index-section">
      <div className="index-section-head">
        <h2 id={`${id}-h`} className="h-section m-0">
          {title}
        </h2>
        {count != null ? <span className="index-section-count">{count}</span> : null}
        {hint ? <span className="index-section-hint">{hint}</span> : null}
      </div>
      {children}
    </section>
  )
}

/** Lower-case token match over a haystack; every word must appear. */
export function matchesQuery(q: string, ...fields: (string | undefined)[]) {
  const query = q.trim().toLowerCase()
  if (!query) return true
  const hay = fields.join(' ').toLowerCase()
  return query.split(/\s+/).every((t) => hay.includes(t))
}

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { scrollToSection, useScrollSpy } from './useScrollSpy'

export interface SectionNavItem {
  id: string
  label: string
  count?: number
}

/**
 * Sticky section navigation with scroll-spy. On wide screens it is a side list; below 1024px it is a
 * sticky "Jump to" select under the header. Use it for index pages (categories) and, as PageToc, for detail pages.
 */
export function SectionNav({
  items,
  label,
  numbered,
  className,
}: {
  items: SectionNavItem[]
  label: string
  numbered?: boolean
  className?: string
}) {
  const active = useScrollSpy(items.map((i) => i.id))
  if (!items.length) return null
  const activeItem = items.find((i) => i.id === active) ?? items[0]

  return (
    <>
      <nav aria-label={label} className={['section-nav', className].filter(Boolean).join(' ')}>
        <p className="section-nav-title">{label}</p>
        <ol className={numbered ? 'is-numbered' : undefined}>
          {items.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={item.id === activeItem.id ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.id)
                }}
              >
                {numbered ? <span className="section-nav-num">{i + 1}</span> : null}
                <span className="section-nav-label">{item.label}</span>
                {item.count != null ? <span className="section-nav-count">{item.count}</span> : null}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="section-jump">
        <Select value={activeItem.id} onValueChange={(v) => typeof v === 'string' && scrollToSection(v)}>
          <SelectTrigger aria-label={`${label}: jump to section`} className="section-jump-trigger">
            <span className="section-jump-prefix">{label}</span>
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="section-jump-list">
            {items.map((item, i) => (
              <SelectItem key={item.id} value={item.id} label={item.label}>
                {numbered ? `${i + 1}. ` : ''}
                {item.label}
                {item.count != null ? <span className="section-nav-count">{item.count}</span> : null}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </>
  )
}

/** On-page table of contents for detail pages: numbered SectionNav. */
export function PageToc({ items, label = 'On this page' }: { items: SectionNavItem[]; label?: string }) {
  return <SectionNav items={items} label={label} numbered />
}

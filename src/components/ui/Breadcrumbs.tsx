import { AppLink } from './AppLink'

export interface Crumb {
  label: string
  href?: string
}

/** "Rules / Gestalt / Proximity". The last crumb is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={`${c.label}-${i}`}>
              {last || !c.href ? (
                <span aria-current={last ? 'page' : undefined}>{c.label}</span>
              ) : (
                <AppLink href={c.href}>{c.label}</AppLink>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

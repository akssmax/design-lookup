import { useEffect, useState } from 'react'
import { useRouter } from '@tanstack/react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, ArrowLeft02Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { AppLink } from '#/components/ui/AppLink'

export interface NavLink {
  label: string
  href: string
}

/** The previous history entry, when it was a search on this site (the Navigation API knows it; SPA routing leaves document.referrer stale). */
function useCameFromSearch() {
  const [from, setFrom] = useState(false)
  useEffect(() => {
    const nav = (window as unknown as { navigation?: { currentEntry?: { index: number }; entries(): { url: string | null }[] } }).navigation
    const i = nav?.currentEntry?.index ?? 0
    const prev = i > 0 ? nav?.entries()[i - 1]?.url : null
    if (!prev) return
    const u = new URL(prev)
    setFrom(u.origin === location.origin && u.pathname === '/' && u.searchParams.has('q'))
  }, [])
  return from
}

const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))

/** Row 1 of every detail page: back to where you came from, and your place in the list with prev / next ([ and ]). */
export function DetailNav({ back, index, total, prev, next }: { back: NavLink; index: number; total: number; prev?: NavLink; next?: NavLink }) {
  const router = useRouter()
  const fromSearch = useCameFromSearch()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return
      const to = e.key === '[' ? prev : e.key === ']' ? next : undefined
      if (!to) return
      e.preventDefault()
      router.history.push(to.href)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next, router])

  return (
    <nav className="dl-nav" aria-label="Page">
      <AppLink
        href={back.href}
        className="btn dl-nav-back"
        data-variant="ghost"
        data-size="sm"
        onClick={(e) => {
          if (!fromSearch || e.metaKey || e.ctrlKey || e.shiftKey) return
          e.preventDefault()
          router.history.back()
        }}
      >
        <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={1.5} aria-hidden />
        {fromSearch ? 'Results' : back.label}
      </AppLink>
      {total > 1 && (
        <div className="dl-nav-pos">
          <span className="dl-meta" aria-live="polite">
            {index + 1} of {total}
          </span>
          <NavStep link={prev} dir="prev" />
          <NavStep link={next} dir="next" />
        </div>
      )}
    </nav>
  )
}

function NavStep({ link, dir }: { link?: NavLink; dir: 'prev' | 'next' }) {
  const icon = dir === 'prev' ? ArrowLeft01Icon : ArrowRight01Icon
  const what = dir === 'prev' ? 'Previous' : 'Next'
  if (!link)
    return (
      <span className="btn" data-variant="ghost" data-size="sm" data-icon="" data-disabled="" aria-hidden>
        <HugeiconsIcon icon={icon} size={16} strokeWidth={1.5} />
      </span>
    )
  return (
    <AppLink
      href={link.href}
      rel={dir}
      className="btn"
      data-variant="ghost"
      data-size="sm"
      data-icon=""
      aria-label={`${what}: ${link.label}`}
      title={`${what}: ${link.label} (${dir === 'prev' ? '[' : ']'})`}
      aria-keyshortcuts={dir === 'prev' ? '[' : ']'}
    >
      <HugeiconsIcon icon={icon} size={16} strokeWidth={1.5} aria-hidden />
    </AppLink>
  )
}

import { useEffect, useRef } from 'react'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { CATEGORY_LABELS, type Pattern } from '#/lib/types'
import { patterns as allPatterns, patternsBySlug, rulesBySlug } from '#/data/slim'
import type { SlimRule } from '#/lib/slim'
import { getPatternPage } from '#/lib/server-fns'
import { Related } from '#/components/ui/Related'
import { SourceTag as BaseSourceTag } from '#/components/ui/SourceTag'
import { ModeSwitch } from '#/components/detail/Preview'
import { DetailNav } from '#/components/detail/DetailNav'
import { usePreviewMode, type PreviewMode } from '#/components/detail/preview-mode'
import type { Width } from '#/components/detail/widths'
import { Explorer, explorerGroups, findVariant } from '#/components/detail/Explorer'
import { CopyButton, Details, DetailStyles, MarkList, NotFoundPanel } from '#/components/detail/ui'

export const Route = createFileRoute('/patterns/$slug')({
  validateSearch: (search: Record<string, unknown>): { part?: string; v?: string; ex?: string; mode?: PreviewMode; fullscreen?: 1; compare?: string; width?: Width; state?: string } => ({
    state: typeof search.state === 'string' ? search.state : undefined,
    width: search.width === 'desktop' || search.width === 'tablet' || search.width === 'phone' ? search.width : undefined,
    compare: typeof search.compare === 'string' && search.compare.includes(',') ? search.compare : undefined,
    mode: search.mode === 'ui' || search.mode === 'wireframe' || search.mode === 'parts' ? search.mode : undefined,
    fullscreen: search.fullscreen === 1 || search.fullscreen === '1' ? 1 : undefined,
    part: typeof search.part === 'string' ? search.part : undefined,
    v: typeof search.v === 'string' ? search.v : undefined,
    ex: typeof search.ex === 'string' ? search.ex : undefined,
  }),
  loader: async ({ params }) => {
    const page = await getPatternPage({ data: params.slug })
    if (!page) throw notFound()
    return { ...page, slug: page.pattern.slug, name: page.pattern.name, description: page.pattern.description }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — UI pattern · Design Lookup` },
          { name: 'description', content: `${loaderData.description} Layout options from design systems and real products, with the rules behind them.` },
          { property: 'og:title', content: `${loaderData.name} — Design Lookup` },
          { property: 'og:description', content: loaderData.description },
        ]
      : [{ title: 'Pattern not found · Design Lookup' }],
    links: loaderData ? [{ rel: 'alternate', type: 'text/markdown', href: `/api/patterns/${loaderData.slug}.md` }] : [],
  }),
  component: PatternPage,
  notFoundComponent: () => {
    const { slug } = Route.useParams()
    return <NotFoundPanel kind="pattern" slug={slug} backTo="/" backLabel="Search all patterns" />
  },
})

function neighbours(pattern: Pattern) {
  const list = allPatterns.filter((p) => p.category === pattern.category)
  const i = list.findIndex((p) => p.slug === pattern.slug)
  const link = (p?: { slug: string; name: string }) => (p ? { label: p.name, href: `/patterns/${p.slug}` } : undefined)
  return { index: i, total: list.length, prev: link(list[i - 1]), next: link(list[i + 1]) }
}

function PatternPage() {
  const { pattern, spec, specs } = Route.useLoaderData()
  const { v, ex, fullscreen, compare, width, state, mode: urlMode } = Route.useSearch()
  // the preview mode lives in the URL too, so a shared link opens in the same mode
  const [mode, setMode] = usePreviewMode()
  const synced = useRef(false)
  const adopting = useRef<PreviewMode | undefined>(undefined)
  useEffect(() => {
    if (!synced.current) {
      synced.current = true
      // during hydration `mode` is the server default, not the stored one, so always write the URL's mode
      if (urlMode) {
        adopting.current = urlMode
        return setMode(urlMode)
      }
    }
    if (adopting.current && mode !== adopting.current) return
    adopting.current = undefined
    // keep an explicit mode once the URL has one; leave the default out of plain links
    const want = mode === 'ui' && !urlMode ? undefined : mode
    if (want !== urlMode) navigate({ search: (s) => ({ ...s, mode: want }), replace: true, resetScroll: false })
  }, [mode])
  const navigate = Route.useNavigate()
  // an old example id (an alias) opens its replacement; rewrite the link to the canonical id
  useEffect(() => {
    const hit = ex ? findVariant(explorerGroups(pattern), ex) : undefined
    if (hit && hit.variant.id !== ex) navigate({ search: (s) => ({ ...s, v: hit.group.id, ex: hit.variant.id }), replace: true, resetScroll: false })
  }, [ex, pattern, navigate])
  const place = neighbours(pattern)
  const rules = pattern.rules.map((s) => rulesBySlug[s]).filter((r): r is SlimRule => !!r)
  const related = [...pattern.composedOf, ...pattern.related]
    .filter((s, i, all) => all.indexOf(s) === i && patternsBySlug[s])
    .map((s) => ({ type: 'pattern' as const, label: patternsBySlug[s].name, href: `/patterns/${s}` }))
  const names = pattern.names ?? []
  const aka = [...new Set([...names.map((n) => n.name), ...pattern.aliases])].filter((n) => n.toLowerCase() !== pattern.name.toLowerCase()).slice(0, 2)

  return (
    <main className="page dl-page dl-pattern">
      <DetailStyles />

      <DetailNav back={{ label: CATEGORY_LABELS[pattern.category], href: `/patterns#${pattern.category}` }} {...place} />

      <header className="dl-head">
        <h1 className="dl-title">{pattern.name}</h1>
        <p className="dl-oneline">
          {pattern.description}
          {aka.length > 0 && <span className="dl-aka"> · aka {aka.join(', ')}</span>}
        </p>
      </header>

      <section className="dl-block" aria-label="Examples">
        <Explorer
          pattern={pattern}
          specs={specs}
          v={v}
          ex={ex}
          fullscreen={!!fullscreen}
          compare={compare?.split(',')}
          width={width}
          state={state}
          onState={(st) => navigate({ search: (s) => ({ ...s, state: st }), replace: true, resetScroll: false })}
          onWidth={(w) => navigate({ search: (s) => ({ ...s, width: w }), replace: true, resetScroll: false })}
          onCompare={(ids) => navigate({ search: (s) => ({ ...s, compare: ids?.join(',') }), resetScroll: false })}
          onSelect={(nv, nex) =>
            navigate({ search: (s) => ({ ...s, v: nv, ex: nex, compare: nv === s.v ? s.compare : undefined }), resetScroll: false, replace: !!fullscreen })
          }
          onFullscreen={(open) => navigate({ search: (s) => ({ ...s, fullscreen: open ? 1 : undefined }), resetScroll: false })}
          toolbarEnd={
            <>
              <ModeSwitch />
              <CopyButton variant="primary" getText={() => spec} toastTitle="Pattern spec copied" toastDescription="Every variant, rule and build note, as Markdown">
                Copy spec
              </CopyButton>
            </>
          }
        />
      </section>

      <section className="dl-block dl-grid-3" aria-label="When to use it">
        <MarkList kind="do" label="Use when" items={pattern.useWhen} />
        <MarkList kind="dont" label="Avoid when" items={pattern.avoidWhen} />
        <div className="dl-marks">
          <h3 className="dl-h4">Rules behind it</h3>
          <div className="dl-row">
            {rules.slice(0, 3).map((r) => (
              <Link key={r.slug} to="/rules/$slug" params={{ slug: r.slug }} className="chip">
                {r.title}
              </Link>
            ))}
            {rules.length > 3 && <span className="dl-meta">+{rules.length - 3} more</span>}
          </div>
        </div>
      </section>

      <section className="dl-block" aria-label="More">
        <Details label="What it is">
          <p className="dl-prose dl-small">{pattern.beginner.what}</p>
          {names.length > 0 && (
            <div className="dl-names" aria-label="Also called">
              <span className="dl-meta">Also called</span>
              {names.map((n) =>
                n.url ? (
                  <a key={`${n.source}-${n.name}`} className="dl-name" href={n.url} target="_blank" rel="noreferrer">
                    {n.name} <BaseSourceTag id={n.source} />
                  </a>
                ) : (
                  <span key={`${n.source}-${n.name}`} className="dl-name">
                    {n.name} <BaseSourceTag id={n.source} />
                  </span>
                ),
              )}
            </div>
          )}
          {pattern.beginner.analogy && <p className="dl-prose dl-small">{pattern.beginner.analogy}</p>}
          {pattern.beginner.parts.length > 0 && (
            <ul className="dl-list dl-small">
              {pattern.beginner.parts.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}</strong>: {p.what}
                </li>
              ))}
            </ul>
          )}
        </Details>
        <Details label="Accessibility">
          <MarkList kind="a11y" items={pattern.a11y} max={12} />
        </Details>
      </section>

      <section className="dl-block dl-build" aria-labelledby="build-title">
        <h2 id="build-title" className="dl-h4">
          Build it
        </h2>
        <div className="dl-row">
          {pattern.uiSdk.map((n) => (
            <code key={n} className="dl-sdk">
              {n}
            </code>
          ))}
        </div>
        {related.length > 0 && <Related items={related} />}
      </section>
    </main>
  )
}

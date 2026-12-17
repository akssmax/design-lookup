import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { sourcesById } from '#/data/sources'
import { getSourceItems } from '#/lib/server-fns'
import { CATEGORY_LABELS } from '#/lib/types'
import { Icon } from '#/components/ui/Icon'
import { Breadcrumbs } from '#/components/ui/Breadcrumbs'
import { VariantCard } from '#/components/ui/VariantCard'

export const Route = createFileRoute('/sources/$id')({
  loader: async ({ params }) => {
    const source = sourcesById[params.id]
    if (!source) throw notFound()
    return { source, items: await getSourceItems({ data: source.id }) }
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.source.name ?? 'Source'} · Design Lookup` }] }),
  component: SourcePage,
})

function SourcePage() {
  const { source, items } = Route.useLoaderData()
  const byPattern = new Map<string, typeof items>()
  for (const it of items) byPattern.set(it.pattern.slug, [...(byPattern.get(it.pattern.slug) ?? []), it])

  return (
    <main className="page pb-8">
      <div className="pt-4">
        <Breadcrumbs
          items={[
            { label: 'Sources', href: '/sources' },
            { label: source.kind === 'system' ? 'Design systems' : 'Products', href: `/sources#${source.kind === 'system' ? 'systems' : 'products'}` },
            { label: source.name },
          ]}
        />
      </div>
      <header className="pt-4">
        <div className="flex items-center gap-3">
          <span className="size-3.5 flex-none rounded-full" style={{ background: source.color }} aria-hidden="true" />
          <span className="text-sm text-ink-3">
            {source.kind === 'system' ? 'Design system' : 'Product'} by {source.org}
          </span>
        </div>
        <h1 className="display m-0 mt-2">{source.name}</h1>
        <p className="lede mt-3">{source.blurb}</p>
        <a href={source.url} target="_blank" rel="noreferrer" className="link mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm">
          {source.url.replace(/^https?:\/\//, '')} <Icon name="external" />
        </a>
      </header>

      <p className="mt-8 mb-0 text-sm text-ink-3">
        {items.length} {items.length === 1 ? 'layout' : 'layouts'} across {byPattern.size}{' '}
        {byPattern.size === 1 ? 'pattern' : 'patterns'}
      </p>

      {items.length === 0 ? (
        <div className="card mt-4 p-6">
          <p className="m-0 font-semibold">No layouts from {source.name} yet.</p>
          <p className="m-0 mt-1 text-ink-2">
            <Link to="/" className="link">
              Search patterns
            </Link>{' '}
            to compare other sources.
          </p>
        </div>
      ) : (
        [...byPattern.values()].map((group) => {
          const pattern = group[0].pattern
          return (
            <section key={pattern.slug} className="result-row" aria-label={pattern.name}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="m-0 text-xl font-semibold title-tight">
                  <Link to="/patterns/$slug" params={{ slug: pattern.slug }} className="row-title">
                    {pattern.name}
                  </Link>
                </h2>
                <span className="text-sm text-ink-3">{CATEGORY_LABELS[pattern.category]}</span>
              </div>
              <div className="strip mt-4" role="list">
                {group.map(({ variant }) => (
                  <div role="listitem" key={variant.id}>
                    <VariantCard pattern={pattern} variant={variant} />
                  </div>
                ))}
              </div>
            </section>
          )
        })
      )}
    </main>
  )
}

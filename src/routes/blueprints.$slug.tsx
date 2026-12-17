import { createFileRoute, notFound } from '@tanstack/react-router'
import { blueprints, getBlueprint } from '#/data'
import { blueprintToMarkdown } from '#/lib/agent-spec'
import { Brief, Bullets, CopyButton, Details, DetailStyles, NotFoundPanel, PatternChip, RuleChip, detailOf, headline } from '#/components/detail/ui'
import { ScreenExplorer } from '#/components/detail/ScreenExplorer'
import { DetailNav } from '#/components/detail/DetailNav'

export const Route = createFileRoute('/blueprints/$slug')({
  validateSearch: (search: Record<string, unknown>): { s?: string } => ({ s: typeof search.s === 'string' ? search.s : undefined }),
  loader: ({ params }) => {
    const b = getBlueprint(params.slug)
    if (!b) throw notFound()
    return { slug: b.slug, name: b.name, description: b.description }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — product blueprint · Design Lookup` },
          { name: 'description', content: `${loaderData.description} Entities, navigation, screens and flows, as wireframes.` },
          { property: 'og:title', content: `${loaderData.name} — Design Lookup` },
          { property: 'og:description', content: loaderData.description },
        ]
      : [{ title: 'Blueprint not found · Design Lookup' }],
  }),
  component: BlueprintPage,
  notFoundComponent: () => {
    const { slug } = Route.useParams()
    return <NotFoundPanel kind="blueprint" slug={slug} backTo="/blueprints" backLabel="Browse all blueprints" />
  },
})

function BlueprintPage() {
  const { slug } = Route.useLoaderData()
  const { s } = Route.useSearch()
  const navigate = Route.useNavigate()
  const bp = getBlueprint(slug)!
  const like = bp.examples.length ? ` · like ${bp.examples.slice(0, 3).join(', ')}` : ''
  const i = blueprints.findIndex((b) => b.slug === bp.slug)
  const link = (b?: (typeof blueprints)[number]) => (b ? { label: b.name, href: `/blueprints/${b.slug}` } : undefined)
  const place = { index: i, total: blueprints.length, prev: link(blueprints[i - 1]), next: link(blueprints[i + 1]) }

  return (
    <main className="page dl-page dl-blueprint">
      <DetailStyles />

      <DetailNav back={{ label: 'Blueprints', href: '/blueprints' }} {...place} />

      <header className="dl-head dl-head-actions">
        <div className="dl-head-main">
          <h1 className="dl-title">{bp.name}</h1>
          <p className="dl-oneline">
            {headline(bp.description)}
            {like && <span className="dl-aka">{like}</span>}
          </p>
        </div>
        <div className="dl-top-actions">
          <CopyButton
            variant="primary"
            getText={() => blueprintToMarkdown(bp)}
            toastTitle="Blueprint copied"
            toastDescription={`${bp.screens.length} screens and ${bp.flows.length} flows, as a build plan in Markdown`}
          >
            Copy blueprint
          </CopyButton>
        </div>
      </header>

      <section className="dl-block" aria-label="Screens">
        <ScreenExplorer screens={bp.screens} domain={bp.domain} s={s} onSelect={(id) => navigate({ search: (x) => ({ ...x, s: id }), resetScroll: false })} />
      </section>

      <section className="dl-block dl-grid-3" aria-label="How it is organised">
        <div className="dl-marks">
          <h3 className="dl-h4">Core objects</h3>
          <Bullets items={bp.entities.slice(0, 3)} full={false} empty="Not written yet." />
        </div>
        <div className="dl-marks">
          <h3 className="dl-h4">Roles</h3>
          <Bullets items={bp.roles.slice(0, 3)} full={false} empty="Not written yet." />
        </div>
        <div className="dl-marks">
          <h3 className="dl-h4">Rules that matter most</h3>
          <div className="dl-row">
            {bp.rules.slice(0, 4).map((r) => (
              <RuleChip key={r} slug={r} />
            ))}
            {bp.rules.length > 4 && <span className="dl-meta">+{bp.rules.length - 4} more</span>}
          </div>
        </div>
      </section>

      <section className="dl-block" aria-label="More">
        <Details label="How it is organised">
          {detailOf(bp.description) && <p className="dl-prose dl-small">{detailOf(bp.description)}</p>}
          <p className="dl-prose dl-small">
            <Brief text={bp.navigationModel} />
          </p>
          {(
            <div className="dl-grid-2">
              <div>
                <h3 className="dl-h4">Core objects</h3>
                <Bullets items={bp.entities} empty="" />
              </div>
              <div>
                <h3 className="dl-h4">Roles</h3>
                <Bullets items={bp.roles} empty="" />
              </div>
            </div>
          )}
        </Details>
        {bp.flows.map((f) => (
          <Details key={f.name} label={`Flow: ${f.name} (${f.steps.length} steps)`}>
            <ol className="dl-steps dl-small">
              {f.steps.map((st) => (
                <li key={st}>
                  <Brief text={st} />
                </li>
              ))}
            </ol>
            {f.patterns.length > 0 && (
              <div className="dl-row">
                {f.patterns.map((p) => (
                  <PatternChip key={p} slug={p} />
                ))}
              </div>
            )}
          </Details>
        ))}
      </section>
    </main>
  )
}

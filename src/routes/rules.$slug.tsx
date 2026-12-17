import { useMemo } from 'react'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { RULE_CATEGORY_LABELS, type DesignRule, type Pattern } from '#/lib/types'
import { getPattern, getRule, rules } from '#/data'
import { ruleToMarkdown } from '#/lib/agent-spec'
import { Wireframe, diffNodes } from '#/components/wireframe/Wireframe'
import { CopyButton, Details, DetailStyles, MarkList, NotFoundPanel } from '#/components/detail/ui'
import { DetailNav } from '#/components/detail/DetailNav'
import { Thumb, thumbExampleKey } from '#/components/ui/Thumb'
import { RulePlayground, hasPlayground } from '#/components/playground/RulePlayground'

export const Route = createFileRoute('/rules/$slug')({
  loader: ({ params }) => {
    const r = getRule(params.slug)
    if (!r) throw notFound()
    return { slug: r.slug, title: r.title, principle: r.principle }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — design rule · Design Lookup` },
          { name: 'description', content: loaderData.principle },
          { property: 'og:title', content: `${loaderData.title} — Design Lookup` },
          { property: 'og:description', content: loaderData.principle },
        ]
      : [{ title: 'Rule not found · Design Lookup' }],
    links: loaderData ? [{ rel: 'alternate', type: 'text/markdown', href: `/api/rules/${loaderData.slug}.md` }] : [],
  }),
  component: RulePage,
  notFoundComponent: () => {
    const { slug } = Route.useParams()
    return <NotFoundPanel kind="rule" slug={slug} backTo="/rules" backLabel="Browse all rules" />
  },
})

function neighbours(rule: DesignRule) {
  const list = rules.filter((r) => r.category === rule.category)
  const i = list.findIndex((r) => r.slug === rule.slug)
  const link = (r?: DesignRule) => (r ? { label: r.title, href: `/rules/${r.slug}` } : undefined)
  return { index: i, total: list.length, prev: link(list[i - 1]), next: link(list[i + 1]) }
}

const PATTERNS_SHOWN = 3

function RulePage() {
  const { slug } = Route.useLoaderData()
  const rule = getRule(slug)!
  const category = RULE_CATEGORY_LABELS[rule.category]
  const place = neighbours(rule)
  const used = rule.appliesTo.map(getPattern).filter((p): p is Pattern => !!p)

  return (
    <main className="page dl-page dl-rule-page">
      <DetailStyles />

      <DetailNav back={{ label: category, href: `/rules#${rule.category}` }} {...place} />

      <header className="dl-head dl-head-actions">
        <div className="dl-head-main">
          <h1 className="dl-title">{rule.title}</h1>
          <p className="dl-oneline">{rule.principle}</p>
        </div>
        <div className="dl-top-actions">
          <CopyButton variant="primary" getText={() => ruleToMarkdown(rule)} toastTitle="Rule copied" toastDescription="Principle and checks, as Markdown for an agent">
            Copy rule
          </CopyButton>
        </div>
      </header>

      {hasPlayground(rule.slug) ? (
        <section className="dl-block" aria-label="Try it">
          <RulePlayground slug={rule.slug} />
        </section>
      ) : (
        rule.example && (
          <section className="dl-block" aria-label="See the difference">
            <ExamplePair example={rule.example} />
            <p className="dl-meta dl-pair-caption">{rule.example.caption}</p>
          </section>
        )
      )}

      <section className="dl-block dl-grid-3" aria-label="Apply it">
        <MarkList kind="do" label="How to apply" items={rule.howToApply} />
        <MarkList kind="dont" label="Pitfalls" items={rule.pitfalls} />
        <MarkList kind="do" label="Check for" items={rule.checks} />
      </section>

      {used.length > 0 && (
        <section className="dl-block" aria-labelledby="used-title">
          <h2 id="used-title" className="dl-h4">
            Used in
          </h2>
          <div className="dl-used">
            {used.slice(0, PATTERNS_SHOWN).map((p) => {
              const v = p.variants[0]
              return (
                <Link key={p.slug} to="/patterns/$slug" params={{ slug: p.slug }} search={{ ex: v.id }} className="card dl-used-card">
                  <Thumb variant={v} exampleKey={thumbExampleKey(p, v)} className="glossary-thumb" />
                  <span className="dl-used-name">{p.name}</span>
                </Link>
              )
            })}
          </div>
          {used.length > PATTERNS_SHOWN && (
            <div className="dl-row">
              {used.slice(PATTERNS_SHOWN).map((p) => (
                <Link key={p.slug} to="/patterns/$slug" params={{ slug: p.slug }} className="chip">
                  {p.name}
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="dl-block" aria-label="More">
        <Details label="Why it works">
          <p className="dl-prose dl-small">{rule.rationale}</p>
        </Details>
        {rule.references.length > 0 && (
          <Details label="Further reading">
            <ul className="dl-list dl-small">
              {rule.references.map((r) => (
                <li key={r.url}>
                  <a className="link" href={r.url} target="_blank" rel="noreferrer">
                    {r.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Details>
        )}
      </section>

    </main>
  )
}

/** Good and bad side by side at component size, with the part that differs outlined. */
function ExamplePair({ example }: { example: NonNullable<DesignRule['example']> }) {
  const [good, bad] = useMemo(() => diffNodes(example.good, example.bad), [example])
  return (
    <div className="dl-pair">
      <figure className="dl-pair-fig">
        <figcaption className="dl-pair-label">✓ Follows</figcaption>
        <div className="dl-pair-frame">
          <Wireframe node={example.good} frame="component" size="lg" highlightNodes={good} label={`Follows the rule: ${example.caption}`} />
        </div>
      </figure>
      <figure className="dl-pair-fig">
        <figcaption className="dl-pair-label">✗ Breaks</figcaption>
        <div className="dl-pair-frame">
          <Wireframe node={example.bad} frame="component" size="lg" highlightNodes={bad} label={`Breaks the rule: ${example.caption}`} />
        </div>
      </figure>
    </div>
  )
}

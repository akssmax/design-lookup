import type { Blueprint, DesignRule, Pattern, PatternVariant, WireNode } from './types'
import { buildSlimIndex, slimPattern, slimVariant } from './slim'
import { setData, type Dataset } from '#/data/live'
import { blueprintToMarkdown, patternToMarkdown, ruleToMarkdown, variantToMarkdown } from './agent-spec'

/*
 * Build time only (run by the `data-assets` Vite plugin): every JSON file the Worker reads under /data/, keyed by
 * name without the extension. Page files have the shapes the server functions return, so those just pass them on.
 */

export type RuleExample = NonNullable<DesignRule['example']>

export function dataFiles(
  all: { patterns: Pattern[]; rules: DesignRule[]; blueprints: Blueprint[] },
  /** whether a card for this variant shows its wireframe: it has no live example */
  needsWire: (p: Pattern, v: PatternVariant) => boolean,
): Record<string, unknown> {
  const { patterns, rules, blueprints } = all
  const wire = patterns.flatMap((p) => p.variants.filter((v) => needsWire(p, v)).map((v) => `${p.slug}/${v.id}`))
  const full: Dataset = { patterns, rules, blueprints, wire }
  // agent-spec reads names and rules through #/data/live
  setData(full)

  const card = (p: Pattern, v: PatternVariant) => slimVariant(v, needsWire(p, v))
  const files: Record<string, unknown> = {
    all: full,
    search: {
      ...full,
      patterns: patterns.map((p) => ({ ...p, variants: p.variants.map((v) => (needsWire(p, v) ? v : { ...v, layout: undefined })) })),
      blueprints: blueprints.map((b) => ({ ...b, screens: b.screens.map((s) => ({ ...s, layout: undefined })) })),
    },
    slim: buildSlimIndex(patterns, rules, blueprints),
  }

  for (const p of patterns) {
    files[`patterns/${p.slug}`] = {
      pattern: p,
      spec: patternToMarkdown(p),
      specs: Object.fromEntries(p.variants.map((v) => [v.id, variantToMarkdown(p, v)])) as Record<string, string>,
    }
  }
  const bySlug = Object.fromEntries(patterns.map((p) => [p.slug, p]))
  for (const r of rules) {
    const used = r.appliesTo
      .map((s) => bySlug[s])
      .filter((p): p is Pattern => !!p)
      .map((p) => ({ ...slimPattern(p, []), variants: [card(p, p.variants[0])] }))
    files[`rules/${r.slug}`] = { rule: r, spec: ruleToMarkdown(r), used }
  }
  for (const b of blueprints) files[`blueprints/${b.slug}`] = { bp: b, spec: blueprintToMarkdown(b) }

  const bySource: Record<string, unknown[]> = {}
  for (const p of patterns) for (const v of p.variants) (bySource[v.source] ??= []).push({ pattern: slimPattern(p, []), variant: card(p, v) })
  for (const [id, items] of Object.entries(bySource)) files[`sources/${id}`] = items

  // each category's cover: the pattern with the most layouts
  const covers: Record<string, string> = {}
  const coverThumbs: Record<string, WireNode> = {}
  for (const p of patterns) {
    const cur = covers[p.category] ? bySlug[covers[p.category]] : undefined
    if (!cur || p.variants.length > cur.variants.length) covers[p.category] = p.slug
  }
  for (const slug of Object.values(covers)) {
    const p = bySlug[slug]
    if (needsWire(p, p.variants[0])) coverThumbs[slug] = p.variants[0].layout
  }
  files.covers = { covers, thumbs: coverThumbs }

  files['blueprints-index'] = blueprints.map((b) => ({
    slug: b.slug,
    name: b.name,
    domain: b.domain,
    description: b.description,
    examples: b.examples,
    entities: b.entities,
    screens: b.screens.map((s, i) => ({ name: s.name, ...(i === 0 ? { layout: s.layout } : {}) })),
  }))
  files['rule-cards'] = rules.map((r) => ({ slug: r.slug, title: r.title, category: r.category, principle: r.principle, checks: r.checks, hasExample: !!r.example }))
  files['thumb-layouts'] = {
    patterns: Object.fromEntries(patterns.flatMap((p) => (p.variants[0]?.layout ? [[p.slug, p.variants[0].layout]] : []))) as Record<string, WireNode>,
    rules: Object.fromEntries(rules.flatMap((r) => (r.example ? [[r.slug, r.example]] : []))) as Record<string, RuleExample>,
  }
  return files
}

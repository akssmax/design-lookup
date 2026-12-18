import type { Blueprint, Category, DesignRule, Pattern, PatternLevel, PatternVariant, SourceKind, WireNode } from '#/lib/types'
import { CATEGORY_LABELS, RULE_CATEGORY_LABELS } from '#/lib/types'
import { blueprints, getBlueprint, getPattern, getRule, patterns, rules, sources, sourcesById } from '#/data/live'
import { patternToMarkdown, ruleToMarkdown } from '#/lib/agent-spec'
import { searchBlueprints, searchPatterns, searchRules } from '#/lib/search'

/* Shared by the JSON API, llms.txt and the MCP server. Files starting with "-" are not routes. */

export const CORS_HEADERS: Record<string, string> = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'content-type, accept, authorization, mcp-session-id, mcp-protocol-version, last-event-id',
  'access-control-expose-headers': 'mcp-session-id, mcp-protocol-version',
  'access-control-max-age': '86400',
}

const CACHE = 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'

export function json(data: unknown, init: { status?: number; cache?: boolean } = {}): Response {
  return new Response(JSON.stringify(data, null, 2), {
    status: init.status ?? 200,
    headers: {
      ...CORS_HEADERS,
      'content-type': 'application/json; charset=utf-8',
      'cache-control': init.cache === false || (init.status ?? 200) >= 400 ? 'no-store' : CACHE,
    },
  })
}

export function text(body: string, type: 'markdown' | 'plain' = 'markdown', status = 200): Response {
  return new Response(body, {
    status,
    headers: {
      ...CORS_HEADERS,
      'content-type': `text/${type}; charset=utf-8`,
      'cache-control': status >= 400 ? 'no-store' : CACHE,
    },
  })
}

export function preflight(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS })
}

export function notFound(kind: string, slug: string, asMarkdown: boolean): Response {
  const message = `No ${kind} with slug "${slug}". See /api/${kind}s for the list.`
  return asMarkdown ? text(`# Not found\n\n${message}\n`, 'markdown', 404) : json({ error: 'not_found', message }, { status: 404 })
}

/** "/api/patterns/filters.md" arrives as slug "filters.md" */
export function splitSlug(raw: string): { slug: string; md: boolean } {
  const decoded = decodeURIComponent(raw)
  return decoded.endsWith('.md') ? { slug: decoded.slice(0, -3), md: true } : { slug: decoded, md: false }
}

export function origin(request: Request): string {
  return new URL(request.url).origin
}

export function links(base: string, kind: 'patterns' | 'rules' | 'blueprints', slug: string) {
  const page = kind === 'patterns' ? `/patterns/${slug}` : kind === 'rules' ? `/rules/${slug}` : `/blueprints/${slug}`
  return { page: base + page, json: `${base}/api/${kind}/${slug}`, markdown: `${base}/api/${kind}/${slug}.md` }
}

export function variantBrief(v: PatternVariant) {
  const s = sourcesById[v.source]
  return {
    id: v.id,
    source: v.source,
    sourceName: s?.name ?? v.source,
    sourceKind: s?.kind,
    variation: v.variation,
    name: v.name,
    summary: v.summary,
    frame: v.frame,
    sourceUrl: v.sourceUrl,
  }
}

export function patternSummary(p: Pattern, base: string) {
  return {
    slug: p.slug,
    name: p.name,
    category: p.category,
    level: p.level,
    description: p.description,
    aliases: p.aliases,
    domains: p.domains,
    variations: p.variations.map((v) => v.name),
    sources: [...new Set(p.variants.map((v) => v.source))],
    names: p.names ?? [],
    variantCount: p.variants.length,
    links: links(base, 'patterns', p.slug),
  }
}

export function ruleSummary(r: DesignRule, base: string) {
  return { slug: r.slug, title: r.title, category: r.category, principle: r.principle, appliesTo: r.appliesTo, links: links(base, 'rules', r.slug) }
}

export function blueprintSummary(b: Blueprint, base: string) {
  return {
    slug: b.slug,
    name: b.name,
    domain: b.domain,
    description: b.description,
    examples: b.examples,
    screens: b.screens.map((s) => s.name),
    links: links(base, 'blueprints', b.slug),
  }
}

export const LEVELS: PatternLevel[] = ['component', 'pattern', 'screen', 'flow', 'architecture']

export interface SearchParams {
  q: string
  category?: Category
  source?: string
  kind?: SourceKind
  level?: PatternLevel
  limit?: number
}

export function readSearchParams(url: URL): SearchParams | { error: string } {
  const p = url.searchParams
  const category = p.get('category') || undefined
  const kind = p.get('kind') || undefined
  const level = p.get('level') || undefined
  const source = p.get('source') || undefined
  const limitRaw = p.get('limit')
  if (category && !(category in CATEGORY_LABELS)) return { error: `Unknown category "${category}". One of: ${Object.keys(CATEGORY_LABELS).join(', ')}` }
  if (kind && kind !== 'system' && kind !== 'product') return { error: 'kind must be "system" or "product"' }
  if (level && !LEVELS.includes(level as PatternLevel)) return { error: `level must be one of: ${LEVELS.join(', ')}` }
  if (source && !sourcesById[source]) return { error: `Unknown source "${source}". See /api/sources.` }
  const limit = limitRaw ? Math.max(1, Math.min(100, Number(limitRaw) || 20)) : 20
  return { q: p.get('q') ?? '', category: category as Category | undefined, kind: kind as SourceKind | undefined, level: level as PatternLevel | undefined, source, limit }
}

export function runSearch(params: SearchParams, base: string) {
  const hits = searchPatterns(params.q, { category: params.category, source: params.source, sourceKind: params.kind, limit: 200 })
    .filter((h) => !params.level || h.pattern.level === params.level)
    .slice(0, params.limit)
  return {
    query: params.q,
    filters: { category: params.category ?? null, source: params.source ?? null, kind: params.kind ?? null, level: params.level ?? null },
    patterns: hits.map((h) => ({ ...patternSummary(h.pattern, base), score: h.score, ...(h.matchedName ? { matchedName: h.matchedName } : {}), variants: h.variants.map(variantBrief) })),
    rules: searchRules(params.q, Math.min(params.limit ?? 20, 10)).map((h) => ({ ...ruleSummary(h.rule, base), score: h.score })),
    blueprints: searchBlueprints(params.q, 5).map((h) => ({ ...blueprintSummary(h.blueprint, base), score: h.score })),
  }
}

export function sourcesPayload() {
  return sources.map((s) => {
    const count = patterns.reduce((n, p) => n + p.variants.filter((v) => v.source === s.id).length, 0)
    return { ...s, variantCount: count, patterns: patterns.filter((p) => p.variants.some((v) => v.source === s.id)).map((p) => p.slug) }
  })
}

/* ---------- Markdown ---------- */

function list(items: string[]): string {
  return items.map((i) => `- ${i}`).join('\n')
}

/** Compact, readable outline of a wireframe for agents that read Markdown instead of JSON. */
export function wireOutline(node: WireNode, depth = 0): string {
  const pad = '  '.repeat(depth)
  const note = 'note' in node && node.note ? ` — ${node.note}` : ''
  switch (node.t) {
    case 'stack':
    case 'row':
    case 'grid':
    case 'overlay': {
      const extra = node.t === 'grid' ? ` cols=${node.cols}` : node.t === 'overlay' && node.place ? ` place=${node.place}` : 'frame' in node && node.frame && node.frame !== 'none' ? ` frame=${node.frame}` : ''
      return [`${pad}- ${node.t}${extra}${note}`, ...node.children.map((c) => wireOutline(c, depth + 1))].join('\n')
    }
    case 'text':
      return `${pad}- text${node.size ? ` ${node.size}` : ''}${node.label ? `: "${node.label}"` : ''}`
    case 'button':
      return `${pad}- button${node.variant ? ` (${node.variant})` : ''}${node.label ? `: "${node.label}"` : ''}`
    case 'input':
      return `${pad}- input${node.label ? `: "${node.label}"` : ''}${node.placeholder ? ` placeholder="${node.placeholder}"` : ''}`
    case 'tabs':
      return `${pad}- tabs: ${node.items.map((i, n) => (n === (node.active ?? 0) ? `[${i}]` : i)).join(' | ')}`
    case 'table':
      return `${pad}- table ${node.cols}×${node.rows}${node.header ? `: ${node.header.join(' | ')}` : ''}${node.select ? ' (selectable)' : ''}`
    case 'list':
      return `${pad}- list ×${node.rows}${node.leading && node.leading !== 'none' ? ` leading=${node.leading}` : ''}${node.trailing && node.trailing !== 'none' ? ` trailing=${node.trailing}` : ''}`
    case 'chip':
    case 'badge':
      return `${pad}- ${node.t}${node.label ? `: "${node.label}"` : ''}`
    case 'checkbox':
    case 'radio':
    case 'switch':
      return `${pad}- ${node.t}${node.label ? `: "${node.label}"` : ''}${node.on ? ' (on)' : ''}`
    default:
      return `${pad}- ${node.t}`
  }
}

export function blueprintMarkdown(b: Blueprint): string {
  const out: string[] = [
    `# Blueprint: ${b.name}`,
    '',
    b.description,
    '',
    `Domain: ${b.domain}. Resembles: ${b.examples.join(', ')}.`,
    '',
    '## Entities',
    list(b.entities),
    '',
    '## Navigation model',
    b.navigationModel,
    '',
    '## Roles',
    list(b.roles),
    '',
    '## Screens',
  ]
  for (const s of b.screens) {
    out.push('', `### ${s.name}`, '', s.purpose, '', `Patterns: ${s.patterns.map((p) => `\`${p}\``).join(', ')}`)
    if (s.states.length) out.push('', `States: ${s.states.join(', ')}`)
    if (s.notes.length) out.push('', 'Notes:', list(s.notes))
    out.push('', 'Wireframe:', '', '```', wireOutline(s.layout), '```')
  }
  if (b.flows.length) {
    out.push('', '## Flows')
    for (const f of b.flows) out.push('', `### ${f.name}`, '', f.steps.map((st, i) => `${i + 1}. ${st}`).join('\n'), '', `Patterns: ${f.patterns.join(', ')}`)
  }
  if (b.rules.length) out.push('', '## Rules to follow', list(b.rules.map((r) => `\`${r}\`${getRule(r) ? ` — ${getRule(r)!.principle}` : ''}`)))
  return out.join('\n') + '\n'
}

/**
 * Semantic style roles shared by the specs and the example code (the same names as the CSS variables in the code).
 * Agents map them to their own design system: no values, hex codes, font names or brand token names here.
 */

export function patternMarkdown(p: Pattern): string {
  return patternToMarkdown(p)
}

export function ruleMarkdown(r: DesignRule): string {
  return ruleToMarkdown(r)
}

/* ---------- llms.txt ---------- */

export function llmsIndex(base: string): string {
  const byCat = new Map<string, Pattern[]>()
  for (const p of patterns) byCat.set(p.category, [...(byCat.get(p.category) ?? []), p])
  const out: string[] = [
    '# Design Lookup',
    '',
    '> A free, open library of UI patterns, the design rules behind them, and whole-app blueprints. Every pattern is compared across design systems and real products as structured wireframe data (JSON), not screenshots.',
    '',
    'Use it to decide how to lay out a screen, compare how different systems solve the same problem, and check a UI against concrete rules. Every page has a Markdown twin at `.md` and a JSON twin under `/api`.',
    '',
    '## How to use this as an agent',
    '',
    `- Search: \`GET ${base}/api/search?q=filters\` (optional \`category\`, \`source\`, \`kind=system|product\`, \`level=component|pattern|screen|flow|architecture\`, \`limit\`). Returns patterns with matching variants, rules and blueprints.`,
    `- Read a pattern: \`GET ${base}/api/patterns/{slug}.md\` (Markdown) or \`${base}/api/patterns/{slug}\` (JSON with wireframes as a \`WireNode\` tree).`,
    `- Everything here is structure and layout. Each spec lists its style roles (surface, ink, accent, line, radius…): map them to your own design system's tokens.`,
    `- Get a live example as unstyled React + ui-sdk structure: add \`?code=<example-id>\` (one) or \`?code=1\` (all) to either. It comes with structure.css, which reads only role variables. Add \`&skin=1\` for the source system's look as a labelled reference. The ids are listed under "Live examples".`,
    `- Rules: \`${base}/api/rules/{slug}.md\`. Each rule has \`checks\`: assertions you can verify against a UI you built.`,
    `- Blueprints: \`${base}/api/blueprints/{slug}.md\`: a whole product type broken into entities → navigation → screens → patterns.`,
    `- Sources: \`${base}/api/sources\` lists design systems and products; pass an id as \`source\`.`,
    `- MCP: \`claude mcp add --transport http design-lookup ${base}/mcp\` (tools: search_patterns, get_pattern, compare_pattern, get_rule, get_blueprint, list_sources, check_ui_against_rules).`,
    `- Everything in one file: ${base}/llms-full.txt`,
    '',
    'Suggested workflow: search → read the pattern .md → pick a variation that suits the context → build it with the listed ui-sdk components → verify against the linked rules\' checks.',
    '',
  ]
  for (const [cat, ps] of byCat) {
    out.push(`## Patterns: ${CATEGORY_LABELS[cat as Category] ?? cat}`, '')
    for (const p of ps) out.push(`- [${p.name}](${base}/api/patterns/${p.slug}.md): ${p.description}`)
    out.push('')
  }
  const rulesByCat = new Map<string, DesignRule[]>()
  for (const r of rules) rulesByCat.set(r.category, [...(rulesByCat.get(r.category) ?? []), r])
  for (const [cat, rs] of rulesByCat) {
    out.push(`## Rules: ${RULE_CATEGORY_LABELS[cat as keyof typeof RULE_CATEGORY_LABELS] ?? cat}`, '')
    for (const r of rs) out.push(`- [${r.title}](${base}/api/rules/${r.slug}.md): ${r.principle}`)
    out.push('')
  }
  if (blueprints.length) {
    out.push('## Blueprints', '')
    for (const b of blueprints) out.push(`- [${b.name}](${base}/api/blueprints/${b.slug}.md): ${b.description}`)
    out.push('')
  }
  out.push('## Optional', '', `- [Sources](${base}/api/sources): design systems and products the variants come from`, `- [Full text](${base}/llms-full.txt): every pattern, rule and blueprint in one file`, '')
  return out.join('\n')
}

export function llmsFull(base: string): string {
  const parts = [
    '# Design Lookup — full library',
    '',
    `> Every pattern, rule and blueprint as Markdown. Index: ${base}/llms.txt. JSON: ${base}/api.`,
    '',
    ...patterns.map(patternMarkdown),
    ...rules.map(ruleMarkdown),
    ...blueprints.map(blueprintMarkdown),
  ]
  return parts.join('\n\n---\n\n')
}

/* ---------- index pages as Markdown (/api/patterns.md and friends) ---------- */

function grouped<T>(items: T[], key: (x: T) => string): [string, T[]][] {
  const m = new Map<string, T[]>()
  for (const x of items) m.set(key(x), [...(m.get(key(x)) ?? []), x])
  return [...m]
}

export function patternsIndexMarkdown(base: string): string {
  const out = ['# Patterns', '', `${patterns.length} UI patterns, each compared across design systems and products. JSON: ${base}/api/patterns`, '']
  for (const [cat, ps] of grouped(patterns, (p) => p.category)) {
    out.push(`## ${CATEGORY_LABELS[cat as Category] ?? cat}`, '')
    for (const p of ps) {
      const also = (p.names ?? []).map((n) => `${n.name} (${sourcesById[n.source]?.name ?? n.source})`)
      out.push(`- [${p.name}](${base}/api/patterns/${p.slug}.md) — ${p.description}${also.length ? ` Also called: ${also.join(', ')}.` : ''}`)
    }
    out.push('')
  }
  return out.join('\n')
}

export function rulesIndexMarkdown(base: string): string {
  const out = ['# Design rules', '', `${rules.length} rules, each with checks an agent can verify. JSON: ${base}/api/rules`, '']
  for (const [cat, rs] of grouped(rules, (r) => r.category)) {
    out.push(`## ${RULE_CATEGORY_LABELS[cat as keyof typeof RULE_CATEGORY_LABELS] ?? cat}`, '')
    for (const r of rs) out.push(`- [${r.title}](${base}/api/rules/${r.slug}.md) — ${r.principle}`)
    out.push('')
  }
  return out.join('\n')
}

export function blueprintsIndexMarkdown(base: string): string {
  const out = ['# App blueprints', '', `Whole product types broken into entities, navigation, screens and patterns. JSON: ${base}/api/blueprints`, '']
  for (const b of blueprints) out.push(`- [${b.name}](${base}/api/blueprints/${b.slug}.md) — ${b.description} Screens: ${b.screens.map((s) => s.name).join(', ')}.`)
  return out.join('\n') + '\n'
}

export function sourcesIndexMarkdown(base: string): string {
  const list = sourcesPayload()
  const out = ['# Sources', '', `Design systems and products the variants come from. Pass an id as \`source\` to ${base}/api/search. JSON: ${base}/api/sources`, '']
  for (const [kind, ss] of grouped(list, (s) => s.kind)) {
    out.push(`## ${kind === 'system' ? 'Design systems' : 'Products'}`, '')
    for (const s of ss) out.push(`- \`${s.id}\` **${s.name}** (${s.org}) — ${s.blurb} ${s.variantCount} variant${s.variantCount === 1 ? '' : 's'}. ${s.url}`)
    out.push('')
  }
  return out.join('\n')
}

export { getBlueprint, getPattern, getRule, patterns, rules, blueprints }

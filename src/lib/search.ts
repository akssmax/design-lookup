import type { Blueprint, DesignRule, Pattern, PatternVariant, RuleHit, SearchHit, SearchOptions, SearchResults, Source } from '#/lib/types'
import { blueprints, patterns, rules, sources, sourcesById } from '#/data'

/*
 * Pure, dependency-free search that runs on the server (API, MCP) and in the browser (hero search).
 * Each document is split into weighted fields; every query token takes its best match over all fields.
 * A match is exact (1), prefix (0.8), or within a small edit distance (0.6).
 */

const STOP = new Set(['a', 'an', 'the', 'of', 'for', 'and', 'or', 'to', 'in', 'on', 'with', 'my', 'ui', 'ux', 'pattern', 'patterns', 'component', 'how', 'do', 'i', 'is', 'like', 'style', 'design'])

/** Words people type that the content uses other words for. Expansions score at SYNONYM_FACTOR. */
const SYNONYMS: Record<string, string[]> = {
  sidebar: ['side', 'navigation', 'nav'],
  sidenav: ['side', 'navigation'],
  nav: ['navigation'],
  navbar: ['top', 'navigation'],
  menu: ['navigation', 'popover'],
  modal: ['dialog'],
  popup: ['popover', 'dialog'],
  dropdown: ['popover', 'menu', 'select'],
  snackbar: ['toast'],
  notification: ['toast', 'inbox'],
  alert: ['toast', 'confirm'],
  grid: ['table'],
  spreadsheet: ['table'],
  datagrid: ['table'],
  board: ['kanban'],
  trello: ['kanban'],
  batch: ['bulk'],
  mass: ['bulk'],
  multiselect: ['bulk', 'select'],
  edit: ['inline', 'editing'],
  spinner: ['skeleton', 'loading', 'progress'],
  loader: ['skeleton', 'loading'],
  wizard: ['stepper'],
  steps: ['stepper'],
  login: ['sign', 'sso'],
  signin: ['login', 'sso'],
  signup: ['onboarding', 'login'],
  cmdk: ['command', 'palette'],
  launcher: ['command', 'palette'],
  omnibar: ['command', 'palette', 'search'],
  facets: ['filters'],
  refine: ['filters'],
  chat: ['assistant', 'ai', 'comments'],
  copilot: ['ai', 'assistant'],
  gantt: ['timeline'],
  roadmap: ['timeline', 'gantt'],
  breadcrumb: ['breadcrumbs'],
  drawer: ['sheet', 'panel'],
  sheet: ['drawer'],
  upload: ['file'],
  import: ['csv', 'upload'],
  rbac: ['permissions'],
  roles: ['permissions'],
  pricing: ['plans'],
  cart: ['checkout'],
  feed: ['activity'],
  mentions: ['comments'],
  blank: ['empty'],
  zero: ['empty'],
  '404': ['error'],
  hotkeys: ['keyboard', 'shortcuts'],
  shortcut: ['keyboard', 'shortcuts'],
  settings: ['preferences'],
  preferences: ['settings'],
}
const SYNONYM_FACTOR = 0.7
const CROSS_FLOOR = 0.2

export function normalize(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

function stem(token: string): string {
  if (token.length > 4 && token.endsWith('ies')) return token.slice(0, -3) + 'y'
  if (token.length > 4 && /(ches|shes|sses|xes)$/.test(token)) return token.slice(0, -2)
  if (token.length > 3 && token.endsWith('s') && !token.endsWith('ss') && !token.endsWith('us')) return token.slice(0, -1)
  return token
}

export function tokenize(text: string): string[] {
  return normalize(text)
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(stem)
}

/** Damerau–Levenshtein with an early exit once the distance exceeds `max`. */
function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1
  const rows = a.length + 1
  const cols = b.length + 1
  const d: number[][] = Array.from({ length: rows }, (_, i) => {
    const row = new Array<number>(cols).fill(0)
    row[0] = i
    return row
  })
  for (let j = 0; j < cols; j++) d[0][j] = j
  for (let i = 1; i < rows; i++) {
    let rowMin = Infinity
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      let v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, d[i - 2][j - 2] + 1)
      d[i][j] = v
      if (v < rowMin) rowMin = v
    }
    if (rowMin > max) return max + 1
  }
  return d[a.length][b.length]
}

function typoBudget(len: number): number {
  if (len < 4) return 0
  if (len < 8) return 1
  return 2
}

/** How well one query token matches one document token: 0..1. */
function tokenMatch(qt: QueryToken, t: string): number {
  const q = qt.token
  if (q === t) return 1
  if (qt.exactOnly) return 0
  if (q.length >= 2 && t.startsWith(q)) return 0.8 - Math.min(0.3, (t.length - q.length) * 0.03)
  if (!qt.fuzzy) return 0
  if (q.length >= 5 && q.startsWith(t) && t.length >= 4) return 0.6
  const budget = typoBudget(Math.min(q.length, t.length))
  if (budget > 0 && editDistance(q, t, budget) <= budget) return 0.6
  return 0
}

interface Field {
  weight: number
  tokens: string[]
  /** normalized full text, used for phrase matches */
  text: string
}

interface Doc<T> {
  item: T
  fields: Field[]
  phrases: string[]
}

function field(weight: number, parts: (string | undefined)[]): Field {
  const text = normalize(parts.filter(Boolean).join(' · '))
  return { weight, tokens: [...new Set(tokenize(text))], text }
}

const W = {
  name: 10,
  slug: 9,
  alias: 8,
  part: 5,
  source: 4.5,
  variation: 4,
  category: 3,
  description: 3,
  beginner: 2,
  domain: 2,
  detail: 1,
}

function patternDoc(p: Pattern): Doc<Pattern> {
  const variantSources = [...new Set(p.variants.map((v) => v.source))]
  return {
    item: p,
    fields: [
      field(W.name, [p.name]),
      field(W.slug, [p.slug]),
      field(W.alias, [...p.aliases, ...systemNames(p)]),
      field(W.part, [...p.beginner.parts.map((x) => x.name), ...p.variants.flatMap((v) => v.anatomy)]),
      field(W.source, variantSources.flatMap((id) => [id, sourcesById[id]?.name, sourcesById[id]?.org])),
      field(W.variation, [...p.variations.map((v) => v.name), ...p.variants.flatMap((v) => [v.variation, v.name])]),
      field(W.category, [p.category, p.level]),
      field(W.description, [p.description]),
      field(W.beginner, [p.beginner.what, p.beginner.analogy, ...p.composedOf, ...p.uiSdk]),
      field(W.domain, p.domains),
      field(W.detail, [...p.variants.map((v) => v.summary), ...p.useWhen, ...p.beginner.parts.map((x) => x.what)]),
    ],
    phrases: [p.name, p.slug.replace(/-/g, ' '), ...p.aliases, ...systemNames(p)].map(normalize),
  }
}

/** What design systems call the pattern ("NavList", "UI shell left panel"), plus camelCase split so "nav list" finds "NavList". */
function systemNames(p: Pattern): string[] {
  return (p.names ?? []).flatMap((n) => {
    const split = n.name.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    return split === n.name ? [n.name] : [n.name, split]
  })
}

const squash = (text: string) => normalize(text).replace(/[^a-z0-9]+/g, '')

/** The design-system name the query matched, when the pattern's own name and aliases didn't, e.g. "navlist" → NavList · Primer. */
export function matchedName(p: Pattern, query: string): { source: string; sourceName: string; name: string } | undefined {
  const q = squash(query)
  if (q.length < 3 || !p.names?.length) return undefined
  // Only the pattern's own name hides the label: an alias like "snackbar" still deserves "Snackbar · Material 3".
  if (squash(p.name).includes(q)) return undefined
  // Prefer a name that holds the whole query ("ActionMenu" for "action menu") over one the query merely contains ("Menu").
  const hit = p.names.find((n) => squash(n.name).includes(q)) ?? p.names.find((n) => squash(n.name).length >= 4 && q.includes(squash(n.name)))
  return hit ? { source: hit.source, sourceName: sourcesById[hit.source]?.name ?? hit.source, name: hit.name } : undefined
}

/** A search hit plus the design-system name it matched, when there is one. */
export type NamedSearchHit = SearchHit & { matchedName?: ReturnType<typeof matchedName> }

function ruleDoc(r: DesignRule): Doc<DesignRule> {
  return {
    item: r,
    fields: [
      field(W.name, [r.title]),
      field(W.slug, [r.slug]),
      field(W.category, [r.category]),
      field(W.description, [r.principle]),
      field(W.beginner, r.appliesTo),
      field(W.detail, [r.rationale, ...r.howToApply, ...r.checks, ...r.pitfalls]),
    ],
    phrases: [r.title, r.slug.replace(/-/g, ' ')].map(normalize),
  }
}

function blueprintDoc(b: Blueprint): Doc<Blueprint> {
  return {
    item: b,
    fields: [
      field(W.name, [b.name]),
      field(W.slug, [b.slug]),
      field(W.alias, b.examples),
      field(W.part, b.screens.map((s) => s.name)),
      field(W.category, [b.domain]),
      field(W.description, [b.description]),
      field(W.detail, [...b.entities, b.navigationModel, ...b.flows.map((f) => f.name)]),
    ],
    phrases: [b.name, b.slug.replace(/-/g, ' '), ...b.examples].map(normalize),
  }
}

/** Lazily built indexes, rebuilt if the data arrays are swapped (HMR). */
const cache = new WeakMap<object, Doc<unknown>[]>()
function index<T extends object>(items: T[], build: (x: T) => Doc<T>): Doc<T>[] {
  let docs = cache.get(items) as Doc<T>[] | undefined
  if (!docs) {
    docs = items.map(build)
    cache.set(items, docs as Doc<unknown>[])
  }
  return docs
}

interface QueryToken {
  token: string
  factor: number
  /** index of the word the user typed, so synonyms don't add up beyond the original */
  group: number
  /** synonyms match whole words only: "sidebar" → "side" must not reach "sideways" */
  exactOnly: boolean
  /** typo matching, only for words the library has no exact or prefix match for: "hick" must not reach "pick" */
  fuzzy: boolean
}

interface ParsedQuery {
  text: string
  groups: number
  tokens: QueryToken[]
  /** sources named in the query, e.g. "carbon", "linear" */
  sources: Source[]
}

/** Retired source names that still find their successor, e.g. Polaris examples now live under Shopify admin. */
export const SOURCE_ALIASES: Record<string, string> = { polaris: 'shopify' }

function matchSource(token: string): Source | undefined {
  const alias = SOURCE_ALIASES[token]
  if (alias && sourcesById[alias]) return sourcesById[alias]
  for (const s of sources) {
    const names = [s.id, ...tokenize(s.name)]
    if (names.some((n) => n === token || (token.length >= 6 && editDistance(token, n, 1) <= 1))) return s
  }
  return undefined
}

let vocabulary: { key: object; words: string[]; seen: Map<string, boolean> } | undefined

/** Whether any pattern, rule or blueprint has this word, or a word starting with it. */
function inVocabulary(token: string): boolean {
  if (!vocabulary || vocabulary.key !== patterns) {
    const words = new Set<string>()
    const docs = [...index(patterns, patternDoc), ...index(rules, ruleDoc), ...index(blueprints, blueprintDoc)] as Doc<unknown>[]
    for (const d of docs) for (const f of d.fields) for (const t of f.tokens) words.add(t)
    vocabulary = { key: patterns, words: [...words], seen: new Map() }
  }
  let hit = vocabulary.seen.get(token)
  if (hit === undefined) {
    hit = vocabulary.words.some((w) => w.startsWith(token))
    vocabulary.seen.set(token, hit)
  }
  return hit
}

function parse(query: string): ParsedQuery {
  const raw = tokenize(query).filter((t) => !STOP.has(t))
  const tokens: QueryToken[] = []
  const found: Source[] = []
  raw.forEach((token, group) => {
    tokens.push({ token, factor: 1, group, exactOnly: false, fuzzy: !inVocabulary(token) })
    const src = matchSource(token)
    if (src && !found.includes(src)) found.push(src)
    for (const syn of SYNONYMS[token] ?? []) tokens.push({ token: stem(syn), factor: SYNONYM_FACTOR, group, exactOnly: true, fuzzy: false })
  })
  return { text: normalize(query).trim().replace(/\s+/g, ' '), groups: raw.length, tokens, sources: found }
}

interface Scored {
  score: number
  /** how many typed words matched something */
  covered: number
}

function scoreDoc<T>(doc: Doc<T>, q: ParsedQuery, skipGroups: Set<number> = new Set()): Scored {
  const best = new Map<number, number>()
  for (const qt of q.tokens) {
    if (skipGroups.has(qt.group)) continue
    let top = 0
    for (const f of doc.fields) {
      for (const t of f.tokens) {
        const m = tokenMatch(qt, t)
        if (m > 0) {
          const s = m * f.weight * qt.factor
          if (s > top) top = s
          if (m === 1) break
        }
      }
    }
    if (top > (best.get(qt.group) ?? 0)) best.set(qt.group, top)
  }
  let score = 0
  for (const v of best.values()) score += v
  const covered = best.size
  const wanted = q.groups - skipGroups.size
  if (wanted > 1 && covered === wanted) score *= 1.5
  else if (wanted > 1) score *= 0.6 + (0.4 * covered) / wanted
  if (q.text.length >= 3) {
    if (doc.phrases.some((p) => p === q.text)) score += 25
    else if (doc.phrases.some((p) => p.includes(q.text))) score += 10
  }
  return { score, covered }
}

function variantMatchesFilters(v: PatternVariant, opts: SearchOptions): boolean {
  if (opts.source && v.source !== opts.source) return false
  if (opts.sourceKind && sourcesById[v.source]?.kind !== opts.sourceKind) return false
  return true
}

export function searchPatterns(query: string, opts: SearchOptions = {}): NamedSearchHit[] {
  const q = parse(query)
  const named = new Set(q.sources.map((s) => s.id))
  const sourceGroups = new Set(q.tokens.filter((t) => t.factor === 1 && matchSource(t.token)).map((t) => t.group))
  const onlySources = q.groups > 0 && sourceGroups.size === q.groups
  const hits: NamedSearchHit[] = []

  for (const doc of index(patterns, patternDoc)) {
    const p = doc.item
    if (opts.category && p.category !== opts.category) continue
    let variants = p.variants.filter((v) => variantMatchesFilters(v, opts))
    if (variants.length === 0) continue

    let score = 1
    if (q.groups > 0) {
      const fromSource = named.size > 0 ? variants.filter((v) => named.has(v.source)) : []
      if (onlySources) {
        if (fromSource.length === 0) continue
        variants = fromSource
        score = 5 + fromSource.length
      } else {
        // Score the rest of the query on its own, so "linear sidebar" finds sidebars first and Linear's take ranks above others.
        const scored = scoreDoc(doc, q, sourceGroups)
        if (scored.covered === 0) {
          const full = scoreDoc(doc, q)
          if (full.covered === 0) continue
          score = full.score
        } else {
          score = scored.score
        }
        if (fromSource.length > 0) {
          score *= 1.25
          variants = [...fromSource, ...variants.filter((v) => !named.has(v.source))]
        }
      }
    }
    const nameHit = matchedName(p, query)
    hits.push({ pattern: p, score: Math.round(score * 100) / 100, variants, ...(nameHit ? { matchedName: nameHit } : {}) })
  }

  hits.sort((a, b) => b.score - a.score || a.pattern.name.localeCompare(b.pattern.name))
  return trimWeak(hits, q).slice(0, opts.limit ?? 50)
}

/** Drop the long tail of incidental matches when there is a strong result. */
function trimWeak<T extends { score: number }>(hits: T[], q: ParsedQuery): T[] {
  if (q.groups === 0) return hits
  // 1.2 sits just above a lone match in long-form detail text or a weak synonym, which reads as noise.
  const floor = Math.max(1.2, (hits[0]?.score ?? 0) * 0.12)
  return hits.filter((h) => h.score >= floor)
}

export function searchRules(query: string, limit = 20): RuleHit[] {
  const q = parse(query)
  const docs = index(rules, ruleDoc)
  if (q.groups === 0) return rules.slice(0, limit).map((rule) => ({ rule, score: 1 }))
  const hits: RuleHit[] = []
  for (const doc of docs) {
    const s = scoreDoc(doc, q)
    if (s.covered > 0) hits.push({ rule: doc.item, score: Math.round(s.score * 100) / 100 })
  }
  hits.sort((a, b) => b.score - a.score || a.rule.title.localeCompare(b.rule.title))
  return trimWeak(hits, q).slice(0, limit)
}

export function searchBlueprints(query: string, limit = 10): { blueprint: Blueprint; score: number }[] {
  const q = parse(query)
  if (q.groups === 0) return blueprints.slice(0, limit).map((blueprint) => ({ blueprint, score: 1 }))
  const hits: { blueprint: Blueprint; score: number }[] = []
  for (const doc of index(blueprints, blueprintDoc)) {
    const s = scoreDoc(doc, q)
    if (s.covered > 0) hits.push({ blueprint: doc.item, score: Math.round(s.score * 100) / 100 })
  }
  hits.sort((a, b) => b.score - a.score)
  return trimWeak(hits, q).slice(0, limit)
}

/** Sources named in a query, e.g. "carbon filters" → [Carbon]. */
export function sourcesInQuery(query: string): Source[] {
  return parse(query).sources
}

export function searchAll(query: string, opts: SearchOptions = {}): Omit<SearchResults, 'patterns'> & { patterns: NamedSearchHit[] } {
  const found = { patterns: searchPatterns(query, opts), rules: searchRules(query, opts.limit ?? 20) }
  if (parse(query).groups === 0) return found
  // One floor across both lists, so a strong rule hit hides incidental patterns and the other way round.
  const top = Math.max(found.patterns[0]?.score ?? 0, found.rules[0]?.score ?? 0)
  const floor = top * CROSS_FLOOR
  return { patterns: found.patterns.filter((h) => h.score >= floor), rules: found.rules.filter((h) => h.score >= floor) }
}

import { matchedName, searchAll, searchBlueprints, searchPatterns } from '../src/lib/search'
import { patterns } from '../src/data'

const queries = ['hick', 'sidebar', 'pick', 'filters', 'filtr', 'kanban', 'kanbn board', 'bulk edit table', 'clickup sidebar', 'carbon', 'linear', 'carbon filters', 'faceted search', 'empty state', 'cmdk', 'hierarchy', 'saved views', 'enterprise crm', '']

let failures = 0
for (const q of queries) {
  const t0 = performance.now()
  const r = searchAll(q, { limit: 5 })
  const ms = (performance.now() - t0).toFixed(2)
  const p = r.patterns.map((h) => `${h.pattern.slug}(${h.score}; ${h.variants.map((v) => v.source).join('/')})`).join(', ')
  const rl = r.rules.slice(0, 3).map((h) => h.rule.slug).join(', ')
  console.log(`${JSON.stringify(q).padEnd(20)} ${ms}ms\n  patterns: ${p || '—'}\n  rules:    ${rl || '—'}`)
}

function expectTop(q: string, slug: string) {
  const top = searchPatterns(q, { limit: 3 }).map((h) => h.pattern.slug)
  const ok = top.includes(slug)
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'} "${q}" → top 3 includes ${slug} (${top.join(', ') || 'none'})`)
}

function expectSourceOnly(q: string, source: string) {
  const hits = searchPatterns(q)
  const ok = hits.length > 0 && hits.every((h) => h.variants.every((v) => v.source === source))
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'} "${q}" → only ${source} variants (${hits.length} patterns)`)
}

console.log('\n--- assertions (only for slugs present in data) ---')
const has = (slug: string) => patterns.some((p) => p.slug === slug)
const cases: [string, string][] = [
  ['filters', 'filters'], ['filtr', 'filters'], ['faceted search', 'filters'],
  ['kanban', 'kanban-board'], ['kanbn', 'kanban-board'], ['bulk edit table', 'bulk-actions'],
  ['bulk edit table', 'data-table'], ['clickup sidebar', 'side-navigation'], ['cmdk', 'command-palette'],
  ['empty state', 'empty-state'], ['saved views', 'saved-views'], ['sidebar', 'side-navigation'], ['kanban board', 'kanban-board'],
]
for (const [q, slug] of cases) if (has(slug)) expectTop(q, slug)
function expectClean(q: string, check: (r: ReturnType<typeof searchAll>) => string | null) {
  const problem = check(searchAll(q))
  if (problem) failures++
  console.log(`${problem ? 'FAIL' : 'PASS'} "${q}" ${problem ?? 'has no typo or synonym noise'}`)
}
// QA R5-1: a word the library contains must not typo-match other words, and synonyms must not prefix-match.
expectClean('hick', (r) => (r.rules[0]?.rule.slug !== 'hicks-law' ? `top rule is ${r.rules[0]?.rule.slug}` : r.patterns.length ? `returns patterns ${r.patterns.map((h) => h.pattern.slug).join(', ')}` : null))
expectClean('sidebar', (r) => {
  const noise = r.rules.map((h) => h.rule.slug).filter((s) => ['no-horizontal-scroll', 'target-size', 'input-font-size'].includes(s))
  return noise.length ? `returns rules ${noise.join(', ')}` : null
})
expectClean('pick', (r) => (r.rules.some((h) => h.rule.slug === 'hicks-law') ? 'returns hicks-law' : null))
// Design-system names (Pattern.names) are searchable and reported back on the hit.
for (const [q, slug] of [['navlist', 'side-navigation'], ['NavList', 'side-navigation'], ['ui shell left panel', 'side-navigation']] as const) {
  if (!has(slug)) continue
  const hit = searchPatterns(q, { limit: 3 }).find((h) => h.pattern.slug === slug)
  const ok = Boolean(hit?.matchedName)
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'} "${q}" → ${slug} with matched name ${hit?.matchedName ? `${hit.matchedName.name} · ${hit.matchedName.sourceName}` : 'none'}`)
}
// QA R4-11: an alias match keeps the design-system label, and the name holding the whole query wins.
for (const [q, name] of [['snackbar', 'Snackbar'], ['action menu', 'ActionMenu']] as const) {
  const owner = patterns.find((p) => p.names?.some((n) => n.name === name))
  if (!owner) continue
  const got = matchedName(owner, q)?.name
  if (got !== name) failures++
  console.log(`${got === name ? 'PASS' : 'FAIL'} matchedName(${owner.slug}, "${q}") → ${got ?? 'none'} (want ${name})`)
}
for (const s of ['carbon', 'linear']) if (searchPatterns(s).length) expectSourceOnly(s, s)
console.log('blueprints "jira":', searchBlueprints('jira').map((b) => b.blueprint.slug).join(', ') || '—')

const t0 = performance.now()
for (let i = 0; i < 200; i++) searchAll(queries[i % queries.length])
console.log(`\n200 queries in ${(performance.now() - t0).toFixed(1)}ms`)
process.exit(failures ? 1 : 0)

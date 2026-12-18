import { codeExamples, codeMarkdown, liveExamplesMarkdown, patternCode, type PatternCode } from './-code'
import { variantExampleKey } from '#/examples/registry'
import type { DesignRule, Pattern, PatternVariant } from '#/lib/types'
import { CATEGORY_LABELS } from '#/lib/types'
import { sourcesById } from '#/data/live'
import { searchPatterns } from '#/lib/search'
import {
  LEVELS,
  blueprintMarkdown,
  blueprints,
  blueprintSummary,
  getBlueprint,
  getPattern,
  getRule,
  patternMarkdown,
  ruleMarkdown,
  rules,
  runSearch,
  sourcesPayload,
  wireOutline,
} from './-shared'

/* A stateless MCP server (Streamable HTTP, JSON responses only). */

export const SUPPORTED_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05']
export const SERVER_INFO = { name: 'design-lookup', title: 'Design Lookup', version: '0.1.0' }

export const INSTRUCTIONS =
  'Design Lookup is a library of UI patterns compared across design systems and real products, design rules with verifiable checks, and whole-app blueprints. ' +
  'Typical flow: search_patterns → get_pattern (or compare_pattern for a side-by-side) → build → check_ui_against_rules. ' +
  'Use get_blueprint to plan a whole product (CRM, issue tracker, ERP…) before building screens. ' +
  'Everything returned is structure and layout: rebuild the look with your own design system by mapping the listed style roles (surface, ink, accent, line, radius…) to your tokens. ' +
  'Patterns with live examples can return unstyled React + ui-sdk structure: pass include_code: true (and example: "<id>" to keep it small) to get_pattern or compare_pattern; add skin: true only to see the source system\'s look for reference.'

type Json = Record<string, unknown>

interface ToolResult {
  content: { type: 'text'; text: string }[]
  structuredContent?: Json
  isError?: boolean
}

interface Tool {
  name: string
  title: string
  description: string
  inputSchema: Json
  annotations: Json
  run: (args: Json, base: string) => ToolResult | Promise<ToolResult>
}

const formatProp = { type: 'string', enum: ['markdown', 'json'], default: 'markdown', description: 'markdown is compact and readable; json includes wireframes as WireNode trees.' }
const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }

class ToolError extends Error {}

function str(args: Json, key: string, required = true): string | undefined {
  const v = args[key]
  if (v === undefined || v === null || v === '') {
    if (required) throw new ToolError(`Missing required argument "${key}".`)
    return undefined
  }
  if (typeof v !== 'string') throw new ToolError(`"${key}" must be a string.`)
  return v
}

function strList(args: Json, key: string): string[] | undefined {
  const v = args[key]
  if (v === undefined || v === null) return undefined
  if (typeof v === 'string') return v.split(',').map((s) => s.trim()).filter(Boolean)
  if (Array.isArray(v) && v.every((x) => typeof x === 'string')) return v as string[]
  throw new ToolError(`"${key}" must be an array of strings.`)
}

function ok(text: string, structured?: Json): ToolResult {
  return { content: [{ type: 'text', text }], ...(structured ? { structuredContent: structured } : {}) }
}

function suggest(kind: 'pattern' | 'rule' | 'blueprint', slug: string): never {
  const hint =
    kind === 'pattern'
      ? searchPatterns(slug.replace(/-/g, ' '), { limit: 5 }).map((h) => h.pattern.slug)
      : kind === 'rule'
        ? rules.filter((r) => r.slug.includes(slug) || slug.includes(r.slug)).map((r) => r.slug).slice(0, 5)
        : []
  throw new ToolError(`No ${kind} "${slug}".${hint.length ? ` Did you mean: ${hint.join(', ')}?` : ''} Use search_patterns to find slugs.`)
}

function variantSection(v: PatternVariant): string {
  const s = sourcesById[v.source]
  return [
    `### ${s?.name ?? v.source} — ${v.name}`,
    '',
    `Variation: ${v.variation} · Source kind: ${s?.kind ?? 'unknown'} · Frame: ${v.frame}`,
    '',
    v.summary,
    '',
    `Anatomy: ${v.anatomy.join(' → ')}`,
    v.do.length ? `\nDo:\n${v.do.map((d) => `- ${d}`).join('\n')}` : '',
    v.dont.length ? `\nDon't:\n${v.dont.map((d) => `- ${d}`).join('\n')}` : '',
    '',
    'Wireframe:',
    '```',
    wireOutline(v.layout),
    '```',
    `Reference: ${v.sourceUrl}`,
  ].join('\n')
}

/** Rules that apply to almost any interface; included in every check when they exist. */
const BASELINE_RULES = ['focus-visible', 'target-size', 'contrast-ratio', 'color-not-only', 'visual-hierarchy', 'one-primary-action', 'microcopy-clarity', 'generic-ai-ui-tells']

/** Cheap static hints from a UI description or HTML: which extra rules matter, and anything obviously off. */
function inspectUi(ui: string): { extraRules: string[]; observations: string[] } {
  const lower = ui.toLowerCase()
  const extra = new Set<string>()
  const observations: string[] = []
  const has = (re: RegExp) => re.test(lower)

  if (has(/<table|\btable\b|data grid|datagrid/)) extra.add('responsive-tables').add('information-density').add('no-horizontal-scroll')
  if (has(/<input|<textarea|<select|\bform\b|\bfield/)) extra.add('input-font-size').add('error-prevention').add('defaults-matter')
  if (has(/delete|remove|destroy|archive|cancel subscription/)) extra.add('undo-over-confirm').add('error-prevention')
  if (has(/empty|no results|nothing here|no items/)) extra.add('empty-state-design').add('designed-empty-first-run')
  if (has(/loading|spinner|skeleton/)) extra.add('skeletons-over-spinners').add('doherty-threshold')
  if (has(/modal|dialog|drawer|popover/)) extra.add('progressive-disclosure')
  if (has(/keyboard|shortcut|⌘|ctrl\+|cmd\+/)) extra.add('keyboard-first')
  if (has(/menu|nav|sidebar|tabs/)) extra.add('jakobs-law').add('hicks-law').add('consistency')
  if (has(/cancel|unsubscribe|trial|upgrade|pricing/)) extra.add('confirmshaming').add('roach-motel').add('forced-continuity')
  if (has(/lorem ipsum|john doe|foo|bar baz/)) {
    extra.add('realistic-sample-content')
    observations.push('Placeholder content found (lorem ipsum / John Doe / foo). Use realistic sample content.')
  }

  if (lower.includes('<')) {
    const imgs = ui.match(/<img\b[^>]*>/gi) ?? []
    const noAlt = imgs.filter((t) => !/\balt\s*=/.test(t)).length
    if (noAlt) observations.push(`${noAlt} <img> without an alt attribute.`)
    const inputs = ui.match(/<input\b[^>]*>/gi) ?? []
    const unnamed = inputs.filter((t) => !/type\s*=\s*["']?(hidden|submit|button)/i.test(t) && !/\b(aria-label|aria-labelledby|id)\s*=/.test(t)).length
    if (unnamed) observations.push(`${unnamed} <input> with no id or aria-label, so it likely has no accessible name.`)
    if (/outline\s*:\s*(none|0)/.test(lower)) observations.push('`outline: none` found: make sure a visible focus style replaces it.')
    const smallInputs = /(<input|<textarea|<select)[^>]*font-size\s*:\s*(1[0-5]|[0-9])px/.test(lower)
    if (smallInputs) observations.push('An input with font-size under 16px: mobile Safari will zoom on focus.')
    const fixedWide = ui.match(/(?:min-)?width\s*:\s*(\d{3,4})px/gi)?.filter((m) => Number(m.replace(/\D/g, '')) > 400) ?? []
    if (fixedWide.length) observations.push(`Fixed widths over 400px (${fixedWide.slice(0, 3).join(', ')}): check there is no sideways scroll on a 400px viewport.`)
    const primaries = (ui.match(/class\s*=\s*["'][^"']*\b(btn-primary|primary)\b/gi) ?? []).length
    if (primaries > 1) observations.push(`${primaries} elements styled as primary: most views should have one primary action.`)
    const clickDivs = (ui.match(/<div\b[^>]*onclick/gi) ?? []).length
    if (clickDivs) observations.push(`${clickDivs} <div onclick>: use a button so it is focusable and announced.`)
  }
  return { extraRules: [...extra], observations }
}

const codeProps = {
  include_code: { type: 'boolean', description: 'Also return the live examples as unstyled structure: ui-sdk components, JSX and data-parts, plus a small stylesheet that reads role variables you map to your own tokens. Off by default.' },
  skin: { type: 'boolean', description: 'With include_code: also send the source system\'s skin CSS as a labelled reference look. Off by default; never needed to build.' },
  example: { type: 'string', description: 'With include_code: only this live example, by id (e.g. "vscode-activity-bar"). Ids are listed under "Live examples".' },
}

async function codeFor(p: Pattern, args: Json): Promise<PatternCode | undefined> {
  if (args.include_code !== true && !str(args, 'example', false)) return undefined
  const code = await patternCode(p, str(args, 'example', false), { skin: args.skin === true })
  if (!code) {
    const ids = (await codeExamples(p)).map((e) => e.id).join(', ')
    throw new ToolError(`No live example code for "${p.slug}"${str(args, 'example', false) ? ` with id "${str(args, 'example', false)}"` : ''}. Live examples: ${ids || 'none yet'}.`)
  }
  return code
}

async function codeSuffix(p: Pattern, code: PatternCode | undefined): Promise<string> {
  if (code) return '\n\n' + codeMarkdown(code)
  return liveExamplesMarkdown(await codeExamples(p), 'Call again with include_code: true and example: "<id>" for one example as unstyled React + ui-sdk structure (sizes below), or without example for all of them. Add skin: true only for the source system\'s look as a reference.')
}

const tools: Tool[] = [
  {
    name: 'search_patterns',
    title: 'Search UI patterns',
    description:
      'Search UI patterns, design rules and app blueprints. Typo tolerant; understands pattern names, synonyms ("sidebar", "modal"), parts and source names ("carbon filters", "linear"). Returns slugs to pass to get_pattern / compare_pattern / get_rule.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'What you are looking for, e.g. "bulk edit table", "kanban", "empty state".' },
        category: { type: 'string', enum: Object.keys(CATEGORY_LABELS) },
        source: { type: 'string', description: 'Only variants from this source id (see list_sources).' },
        kind: { type: 'string', enum: ['system', 'product'], description: 'Only design systems or only real products.' },
        level: { type: 'string', enum: LEVELS },
        limit: { type: 'number', minimum: 1, maximum: 50, default: 10 },
      },
      required: ['query'],
    },
    annotations: { title: 'Search UI patterns', ...readOnly },
    run: (args, base) => {
      const query = str(args, 'query', false) ?? ''
      const category = str(args, 'category', false)
      const source = str(args, 'source', false)
      const kind = str(args, 'kind', false)
      const level = str(args, 'level', false)
      if (category && !(category in CATEGORY_LABELS)) throw new ToolError(`Unknown category "${category}".`)
      if (source && !sourcesById[source]) throw new ToolError(`Unknown source "${source}". Call list_sources.`)
      if (kind && kind !== 'system' && kind !== 'product') throw new ToolError('kind must be "system" or "product".')
      if (level && !LEVELS.includes(level as (typeof LEVELS)[number])) throw new ToolError(`level must be one of ${LEVELS.join(', ')}.`)
      const limit = typeof args.limit === 'number' ? Math.max(1, Math.min(50, args.limit)) : 10
      const result = runSearch({ q: query, category: category as never, source, kind: kind as never, level: level as never, limit }, base)
      const lines: string[] = [`# Results for "${query}"`, '']
      if (!result.patterns.length) lines.push('No patterns matched. Try a broader word or a synonym.')
      for (const p of result.patterns) {
        const called = 'matchedName' in p && p.matchedName ? ` Called "${p.matchedName.name}" in ${p.matchedName.sourceName}.` : ''
        lines.push(`- **${p.name}** (\`${p.slug}\`, ${p.category}, ${p.level}) — ${p.description}${called}`)
        lines.push(`  Variants: ${p.variants.map((v) => `${v.sourceName}: ${v.name} [${v.variation}]`).join('; ') || 'none'}`)
      }
      if (result.rules.length) lines.push('', '## Related rules', ...result.rules.map((r) => `- **${r.title}** (\`${r.slug}\`) — ${r.principle}`))
      if (result.blueprints.length) lines.push('', '## Blueprints', ...result.blueprints.map((b) => `- **${b.name}** (\`${b.slug}\`) — ${b.description}`))
      return ok(lines.join('\n'), result as unknown as Json)
    },
  },
  {
    name: 'get_pattern',
    title: 'Get a pattern',
    description: 'Full pattern: plain-language explanation, parts, variations, every variant from design systems and products (anatomy, do/don\'t, wireframe), when to use it, a11y notes, ui-sdk building blocks and the rules behind it.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'Pattern slug, e.g. "filters".' }, format: formatProp, ...codeProps }, required: ['slug'] },
    annotations: { title: 'Get a pattern', ...readOnly },
    run: async (args) => {
      const slug = str(args, 'slug')!
      const p = getPattern(slug) ?? suggest('pattern', slug)
      const code = await codeFor(p, args)
      if (str(args, 'format', false) === 'json') {
        const data = { ...p, liveExamples: await codeExamples(p), ...(code ? { code } : {}) }
        return ok(JSON.stringify(data), data as unknown as Json)
      }
      if (code && str(args, 'example', false)) return ok(`# ${p.name}: ${code.examples[0].title}\n\nThe full spec comes from get_pattern without example.\n\n${codeMarkdown(code)}`)
      return ok(patternMarkdown(p) + (await codeSuffix(p, code)))
    },
  },
  {
    name: 'compare_pattern',
    title: 'Compare one pattern across sources',
    description: 'Side-by-side comparison of how chosen design systems and products implement one pattern: variation, summary, anatomy, do/don\'t and a wireframe outline for each. Omit sources to compare all of them.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Pattern slug, e.g. "data-table".' },
        sources: { type: 'array', items: { type: 'string' }, description: 'Source ids, e.g. ["shopify","carbon","linear"]. See list_sources.' },
        variation: { type: 'string', description: 'Only variants of this variation archetype, e.g. "Side panel".' },
        ...codeProps,
      },
      required: ['slug'],
    },
    annotations: { title: 'Compare one pattern across sources', ...readOnly },
    run: async (args) => {
      const slug = str(args, 'slug')!
      const p = getPattern(slug) ?? suggest('pattern', slug)
      const wanted = strList(args, 'sources')
      const variation = str(args, 'variation', false)?.toLowerCase()
      const unknown = wanted?.filter((s) => !sourcesById[s]) ?? []
      let variants = p.variants
      if (wanted?.length) variants = variants.filter((v) => wanted.includes(v.source))
      if (variation) variants = variants.filter((v) => v.variation.toLowerCase().includes(variation))
      const available = [...new Set(p.variants.map((v) => v.source))]
      const missing = wanted?.filter((s) => sourcesById[s] && !available.includes(s)) ?? []
      const lines = [`# ${p.name}: compared across ${variants.length} variant${variants.length === 1 ? '' : 's'}`, '', p.description, '']
      if (unknown.length) lines.push(`Unknown source ids ignored: ${unknown.join(', ')}.`, '')
      if (missing.length) lines.push(`No ${p.name} variant yet from: ${missing.join(', ')}. Available: ${available.join(', ')}.`, '')
      lines.push('| Source | Kind | Variant | Variation | Summary |', '|---|---|---|---|---|')
      for (const v of variants) {
        const s = sourcesById[v.source]
        lines.push(`| ${s?.name ?? v.source} | ${s?.kind ?? ''} | ${v.name} | ${v.variation} | ${v.summary.replace(/\|/g, '/')} |`)
      }
      lines.push('', '## Variations', ...p.variations.map((v) => `- **${v.name}**: ${v.what} Best for: ${v.bestFor}.`))
      for (const v of variants) lines.push('', variantSection(v))
      // Code for the compared variants only, unless the agent named an example.
      let code = await codeFor(p, args)
      if (code && !str(args, 'example', false)) {
        const keys = new Set(variants.map((v) => variantExampleKey(p, v)).filter(Boolean))
        const examples = code.examples.filter((e) => keys.has(e.key))
        code = examples.length ? { ...code, examples } : code
      }
      return ok(lines.join('\n') + (await codeSuffix(p, code)), { slug: p.slug, name: p.name, variations: p.variations, variants, missingSources: missing, availableSources: available, ...(code ? { code } : {}) } as unknown as Json)
    },
  },
  {
    name: 'get_rule',
    title: 'Get a design rule',
    description: 'A design rule: principle, why it works, how to apply it, pitfalls, agent-checkable `checks`, and the patterns it applies to.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'Rule slug, e.g. "hicks-law".' }, format: formatProp }, required: ['slug'] },
    annotations: { title: 'Get a design rule', ...readOnly },
    run: (args) => {
      const slug = str(args, 'slug')!
      const r = getRule(slug) ?? suggest('rule', slug)
      if (str(args, 'format', false) === 'json') return ok(JSON.stringify(r), r as unknown as Json)
      return ok(ruleMarkdown(r))
    },
  },
  {
    name: 'get_blueprint',
    title: 'Get an app blueprint',
    description: 'A whole product type (work management, issue tracker, CRM, ERP procurement, analytics, helpdesk) broken down into entities, navigation model, roles, screens (each with a wireframe and its patterns) and flows. Use it to plan a complex app before building.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'Blueprint slug, e.g. "issue-tracker". Call with an unknown slug to list them.' }, format: formatProp }, required: ['slug'] },
    annotations: { title: 'Get an app blueprint', ...readOnly },
    run: (args, base) => {
      const slug = str(args, 'slug')!
      const b = getBlueprint(slug)
      if (!b) {
        const all = blueprints.map((x) => blueprintSummary(x, base))
        throw new ToolError(`No blueprint "${slug}". Available: ${all.map((x) => x.slug).join(', ') || 'none yet'}.`)
      }
      if (str(args, 'format', false) === 'json') return ok(JSON.stringify(b), b as unknown as Json)
      return ok(blueprintMarkdown(b))
    },
  },
  {
    name: 'list_sources',
    title: 'List sources',
    description: 'Design systems and real products the variants come from, with ids to pass as `source` / `sources`, and how many variants each has.',
    inputSchema: { type: 'object', properties: { kind: { type: 'string', enum: ['system', 'product'] } } },
    annotations: { title: 'List sources', ...readOnly },
    run: (args) => {
      const kind = str(args, 'kind', false)
      const list = sourcesPayload().filter((s) => !kind || s.kind === kind)
      const text = list.map((s) => `- \`${s.id}\` **${s.name}** (${s.kind}, ${s.org}) — ${s.blurb} ${s.variantCount} variant${s.variantCount === 1 ? '' : 's'}.`).join('\n')
      return ok(text || 'No sources.', { sources: list } as unknown as Json)
    },
  },
  {
    name: 'check_ui_against_rules',
    title: 'Check a UI against design rules',
    description:
      'Give a description or HTML of a UI you built, and optionally the pattern it implements. Returns a checklist of concrete assertions (from the relevant design rules) for you to verify one by one, plus any problems spotted statically in the HTML. It does not render the UI: you verify each item.',
    inputSchema: {
      type: 'object',
      properties: {
        ui: { type: 'string', description: 'A description of the UI, or its HTML / JSX.' },
        pattern: { type: 'string', description: 'Slug of the pattern this UI implements, e.g. "data-table".' },
        rules: { type: 'array', items: { type: 'string' }, description: 'Extra rule slugs to include.' },
      },
      required: ['ui'],
    },
    annotations: { title: 'Check a UI against design rules', ...readOnly },
    run: (args) => {
      const ui = str(args, 'ui')!
      const patternSlug = str(args, 'pattern', false)
      const pattern = patternSlug ? (getPattern(patternSlug) ?? suggest('pattern', patternSlug)) : undefined
      const { extraRules, observations } = inspectUi(ui)
      const wanted = [...(pattern?.rules ?? []), ...(strList(args, 'rules') ?? []), ...extraRules, ...BASELINE_RULES]
      const chosen: DesignRule[] = []
      for (const slug of wanted) {
        const r = getRule(slug)
        if (r && !chosen.includes(r)) chosen.push(r)
      }
      const lines = [`# UI check${pattern ? `: ${pattern.name}` : ''}`, '', 'Verify each item against the UI. Mark it done only when you have confirmed it in the code or the rendered page.', '']
      if (observations.length) lines.push('## Spotted in the markup', ...observations.map((o) => `- ⚠ ${o}`), '')
      if (pattern) {
        lines.push(`## ${pattern.name} essentials`)
        for (const a of pattern.a11y) lines.push(`- [ ] ${a} _(a11y)_`)
        const anatomy = [...new Set(pattern.beginner.parts.map((p) => p.name))]
        if (anatomy.length) lines.push(`- [ ] Has the expected parts: ${anatomy.join(', ')} _(anatomy)_`)
        lines.push('')
      }
      const checklist: { rule: string; title: string; check: string }[] = []
      for (const r of chosen) {
        if (!r.checks.length) continue
        lines.push(`## ${r.title} (\`${r.slug}\`)`, `_${r.principle}_`)
        for (const c of r.checks) {
          lines.push(`- [ ] ${c}`)
          checklist.push({ rule: r.slug, title: r.title, check: c })
        }
        lines.push('')
      }
      if (!checklist.length) lines.push('No rule checks are available yet for this UI. Use get_rule for the general principles.')
      return ok(lines.join('\n'), { pattern: pattern?.slug ?? null, observations, checklist } as unknown as Json)
    },
  },
]

/* ---------- JSON-RPC ---------- */

interface RpcRequest {
  jsonrpc: '2.0'
  id?: string | number | null
  method: string
  params?: Json
}

type RpcResponse = { jsonrpc: '2.0'; id: string | number | null } & ({ result: unknown } | { error: { code: number; message: string; data?: unknown } })

const rpcError = (id: RpcRequest['id'], code: number, message: string): RpcResponse => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } })

export async function handleRpc(msg: unknown, base: string): Promise<RpcResponse | null> {
  if (!msg || typeof msg !== 'object' || (msg as RpcRequest).jsonrpc !== '2.0' || typeof (msg as RpcRequest).method !== 'string') {
    return rpcError((msg as RpcRequest | null)?.id ?? null, -32600, 'Invalid Request')
  }
  const req = msg as RpcRequest
  const isNotification = req.id === undefined
  if (isNotification) return null

  const id = req.id ?? null
  const params = req.params ?? {}
  switch (req.method) {
    case 'initialize': {
      const asked = typeof params.protocolVersion === 'string' ? params.protocolVersion : SUPPORTED_VERSIONS[0]
      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: SUPPORTED_VERSIONS.includes(asked) ? asked : SUPPORTED_VERSIONS[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER_INFO,
          instructions: INSTRUCTIONS,
        },
      }
    }
    case 'ping':
      return { jsonrpc: '2.0', id, result: {} }
    case 'tools/list':
      return { jsonrpc: '2.0', id, result: { tools: tools.map(({ run: _run, ...t }) => t) } }
    case 'tools/call': {
      const name = params.name
      const tool = tools.find((t) => t.name === name)
      if (!tool) return rpcError(id, -32602, `Unknown tool: ${String(name)}`)
      const args = (params.arguments && typeof params.arguments === 'object' ? params.arguments : {}) as Json
      try {
        return { jsonrpc: '2.0', id, result: await tool.run(args, base) }
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e)
        if (e instanceof ToolError) return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: message }], isError: true } }
        return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: `Internal error: ${message}` }], isError: true } }
      }
    }
    default:
      return rpcError(id, -32601, `Method not found: ${req.method}`)
  }
}

export const toolNames = tools.map((t) => t.name)

import type { Pattern } from '#/lib/types'
import { examplesForPattern } from '#/examples/registry'
import { STYLE_ROLES } from '#/lib/agent-spec'
import SOURCE_PATHS from 'virtual:example-sources'

// Lazy: each file's text loads only when an agent asks for code. In dev it comes from the files; in a build the text
// is a static asset (/example-src/<group>.json, emitted by vite.config.ts) read through the ASSETS binding, so the
// sources stay out of the Worker bundle and its size limit.
const devSources = import.meta.env.DEV
  ? import.meta.glob<string>(['/src/examples/**/*.{ts,tsx,css}', '!/src/examples/**/*.meta.ts', '!/src/examples/_preview/**'], {
      query: '?raw',
      import: 'default',
    })
  : {}

// "data-table/rows.ts" and "data-table.tsx" share the group "data-table"; keep in step with vite.config.ts
const groupOf = (path: string) => path.slice('/src/examples/'.length).split('/')[0].replace(/\.(tsx?|css)$/, '')
// one fetch per group, kept for the isolate's life: the Worker's subrequest limit is per request
const groups = new Map<string, Promise<Record<string, string>>>()

async function fromAssets(path: string): Promise<string> {
  const group = groupOf(path)
  let files = groups.get(group)
  if (!files) {
    files = (async () => {
      const { env } = await import('cloudflare:workers')
      const assets = (env as unknown as { ASSETS: { fetch: (url: string) => Promise<Response> } }).ASSETS
      const res = await assets.fetch(`https://assets.local/example-src/${group}.json`)
      if (!res.ok) throw new Error(`example sources missing: ${group}`)
      return (await res.json()) as Record<string, string>
    })()
    groups.set(group, files)
    files.catch(() => groups.delete(group))
  }
  const text = (await files)[path]
  if (text === undefined) throw new Error(`example source missing: ${path}`)
  return text
}

const sources: Record<string, () => Promise<string>> = Object.fromEntries(SOURCE_PATHS.map((p) => [p, devSources[p] ?? (() => fromAssets(p))]))

const DEPENDENCIES = ['react@19', 'react-dom@19', '@ui-sdk/react', '@ui-sdk/core', '@hugeicons/react', '@hugeicons/core-free-icons', 'tailwindcss@4']
const NOTE =
  'Structure and layout only: the ui-sdk components, JSX and data-parts, styled through role variables (var(--surface), var(--accent), …) in structure.css. ' +
  'Map the roles to your own tokens in its :root block. Usage is the exact example source; shared files keep only what this code uses. ' +
  'Demo screens beside the pattern (*Pane) are left out: render your own page there. Layout classes are Tailwind v4.'
const SKIN_NOTE =
  ' A reference look is included as well (skin CSS from the source system): use it to compare, not as your tokens. Skins use light-dark(), so set color-scheme on the page.'
const FILLER = /(^|\/)panes$/
const NEUTRAL_SKINS = new Set(['default', 'wire'])
const BASE_CSS = 'skins/_base.css'
const STRUCTURE_CSS = 'structure.css'

const LITERAL_COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(|\b(?:black|white)\b/
const TONE_KEYWORD: Record<string, string> = { success: 'green', warning: 'darkorange', critical: 'red', info: 'royalblue', discovery: 'purple', neutral: 'gray' }

// Working stand-ins built from CSS system colours, so the structure renders before the agent maps its own tokens.
const ROLE_DEFAULTS: Record<string, string> = {
  paper: 'color-mix(in srgb, CanvasText 4%, Canvas)',
  surface: 'Canvas',
  muted: 'color-mix(in srgb, CanvasText 8%, Canvas)',
  ink: 'CanvasText',
  'ink-2': 'color-mix(in srgb, CanvasText 75%, Canvas)',
  'ink-3': 'GrayText',
  line: 'color-mix(in srgb, CanvasText 12%, Canvas)',
  'line-strong': 'color-mix(in srgb, CanvasText 28%, Canvas)',
  accent: 'LinkText',
  'accent-soft': 'color-mix(in srgb, LinkText 14%, Canvas)',
  'accent-ink': 'Canvas',
  'radius-sm': '6px',
  radius: '10px',
  'font-sans': 'system-ui, sans-serif',
  'shadow-pop': '0 8px 24px color-mix(in srgb, CanvasText 18%, transparent)',
  scrim: 'color-mix(in srgb, CanvasText 40%, transparent)',
  focus: 'Highlight',
}

function placeholderFor(name: string): string {
  const tone = name.match(/^tone-(\w+)-(bg|ink|solid|on)$/)
  if (tone) {
    const kw = TONE_KEYWORD[tone[1]] ?? 'gray'
    return { bg: `color-mix(in srgb, ${kw} 14%, Canvas)`, ink: `color-mix(in srgb, ${kw} 70%, CanvasText)`, solid: kw, on: 'Canvas' }[tone[2] as 'bg']
  }
  return /shadow/.test(name) ? 'color-mix(in srgb, CanvasText 15%, transparent)' : 'color-mix(in srgb, CanvasText 6%, Canvas)'
}

interface CssBlock {
  prelude: string
  body: string
  nested?: CssBlock[]
}

/** Top-level blocks of a stylesheet; at-rules with blocks (@media, @layer, @supports) are parsed one level down. */
function cssBlocks(css: string): CssBlock[] {
  const out: CssBlock[] = []
  let i = 0
  while (i < css.length) {
    const open = css.indexOf('{', i)
    if (open < 0) break
    const prelude = css.slice(i, open).trim()
    let depth = 1
    let j = open + 1
    while (j < css.length && depth) {
      if (css[j] === '{') depth++
      else if (css[j] === '}') depth--
      j++
    }
    const body = css.slice(open + 1, j - 1)
    out.push(/^@(media|layer|supports|container)\b/.test(prelude) ? { prelude, body, nested: cssBlocks(body) } : { prelude, body })
    i = j
  }
  return out
}

/** A selector is kept when every data-attribute and class it names is in the code. */
function selectorUsed(selector: string, code: string): boolean {
  const attrs = [...selector.matchAll(/\[(data-[\w-]+)/g)].map((m) => m[1])
  const classes = [...selector.matchAll(/\.([A-Za-z_][\w-]*)/g)].map((m) => m[1])
  // data-skin marks every example root, so rules on it always apply.
  return [...attrs, ...classes].filter((t) => t !== 'data-skin').every((t) => code.includes(t))
}

function pruneBlocks(blocks: CssBlock[], code: string): CssBlock[] {
  const out: CssBlock[] = []
  for (const b of blocks) {
    if (b.nested) {
      const kept = pruneBlocks(b.nested, code)
      if (kept.length) out.push({ ...b, nested: kept })
      continue
    }
    if (b.prelude.startsWith('@')) {
      out.push(b)
      continue
    }
    const selectors = b.prelude.split(/,(?![^(]*\))/).map((x) => x.trim()).filter((x) => selectorUsed(x, code))
    if (selectors.length) out.push({ prelude: selectors.join(',\n'), body: b.body })
  }
  return out
}

const declLines = (blocks: CssBlock[]): string[] => blocks.flatMap((b) => (b.nested ? declLines(b.nested) : b.body.split(/;|\n/)))
// Both var(--x) and Tailwind's shorthand bg-(--x) read a custom property.
const varRefs = (text: string) => [...text.matchAll(/(?:var\(|\()(--[\w-]+)/g)].map((m) => m[1].slice(2))

/** Custom properties some kept rule or the code reads, followed through the values that set them. */
function usedProps(blocks: CssBlock[], code: string): Set<string> {
  const decls = new Map<string, string>()
  const uses: string[] = [...varRefs(code)]
  for (const line of declLines(blocks)) {
    const m = line.match(/^\s*--([\w-]+)\s*:(.*)$/)
    if (m) decls.set(m[1], (decls.get(m[1]) ?? '') + m[2])
    else uses.push(...varRefs(line))
  }
  const used = new Set<string>()
  const queue = [...uses]
  while (queue.length) {
    const n = queue.pop()!
    if (used.has(n)) continue
    used.add(n)
    queue.push(...varRefs(decls.get(n) ?? ''))
  }
  return used
}

function printBlocks(blocks: CssBlock[], used: Set<string>): string {
  return blocks
    .map((b) => {
      if (b.nested) return `${b.prelude} {\n${printBlocks(b.nested, used)}\n}`
      const body = b.body
        .split('\n')
        .filter((l) => {
          const m = l.match(/^\s*--([\w-]+)\s*:/)
          return !m || used.has(m[1])
        })
        .join('\n')
      return body.trim() ? `${b.prelude} {${body.includes('\n') ? body.replace(/\s+$/, '') + '\n' : body}}` : ''
    })
    .filter(Boolean)
    .join('\n\n')
}

/** _base.css without any literal colour: every value comes from a role variable, with system-colour stand-ins to replace. */
function structureCss(base: string, code: string): string {
  const removed: string[] = []
  const flat = uncomment(base, 'css')
    .split('\n')
    .filter((line) => {
      const m = line.match(/^\s*--([\w-]+)\s*:(.*);\s*$/)
      if (!m || !LITERAL_COLOUR.test(m[2])) return true
      if (!removed.includes(m[1])) removed.push(m[1])
      return false
    })
    .join('\n')
  const blocks = pruneBlocks(cssBlocks(flat), code)
  const used = usedProps(blocks, code)
  const body = printBlocks(blocks, used)
  const listed = STYLE_ROLES.flatMap((g) => g.roles.map(([n]) => n)).filter((n) => n in ROLE_DEFAULTS)
  const roleNames = [...listed, ...Object.keys(ROLE_DEFAULTS).filter((n) => !listed.includes(n))].filter((n) => used.has(n) || listed.includes(n))
  const lines = [
    '/*',
    ' * Style roles. Map these to your own tokens: replace each value, or define the same names in your theme.',
    ' * :where() keeps this block at zero specificity, so your own values win. The stand-ins are CSS system colours.',
    ' */',
    ':where(:root) {',
    '  color-scheme: light dark;',
    ...roleNames.map((n) => `  --${n}: ${ROLE_DEFAULTS[n]};`),
    ...(removed.some((n) => used.has(n)) ? ['', '  /* Status and detail roles this layout reads */', ...removed.filter((n) => used.has(n)).map((n) => `  --${n}: ${placeholderFor(n)};`)] : []),
    '}',
    '',
    '/* Structure: sizes, states and parts. Every colour reads a role above. */',
    body.trim(),
  ]
  return lines.join('\n') + '\n'
}

/** "@carbon/themes@11.88.0" from a skin's Source line, else the skin's own one-line description. */
function referenceOf(css: string): string {
  const pkg = css.match(/unpkg\.com\/((?:@[\w.-]+\/)?[\w.-]+@\d[\w.-]*)/)?.[1] ?? css.match(/Source:\s*((?:@[\w.-]+\/)?[\w.-]+@\d[\w.-]*)/)?.[1]
  if (pkg) return pkg
  const header = css.match(/\/\*(?!\s*design-lint)([\s\S]*?)\*\//)?.[1] ?? ''
  return header.replace(/\s+/g, ' ').trim().split(/(?<=\.)\s/)[0]?.replace(/^Pattern as seen in /, '').replace(/\.$/, '') || 'the source system'
}

export interface CodeFile {
  path: string
  role: 'usage' | 'component' | 'helpers' | 'data' | 'styles' | 'skin'
  lang: 'ts' | 'tsx' | 'css'
  content: string
  /** For a skin: where its values come from. */
  reference?: string
}

export interface ExampleCode {
  key: string
  title: string
  export: string
  skin?: string
  usage: CodeFile
  /** Paths in `shared` this example needs. */
  needs: string[]
}

export interface PatternCode {
  pattern: string
  dependencies: string[]
  note: string
  shared: CodeFile[]
  examples: ExampleCode[]
}

interface CodeHint {
  files?: string[]
  skin?: string
  omit?: boolean
}
// `code` is Role 7's optional override on ExampleDef; read loosely so this works before and after the field exists.
type MetaDef = { id: string; component: string; title: string; code?: CodeHint }
const metas = import.meta.glob<{ default: { slug: string; load: () => Promise<unknown>; examples: MetaDef[] } }>('/src/examples/*.meta.ts', { eager: true })
const defs = new Map<string, MetaDef>()
const loaders = new Map<string, () => Promise<unknown>>()
for (const m of Object.values(metas))
  for (const e of m.default.examples) {
    defs.set(`${m.default.slug}/${e.id}`, e)
    loaders.set(`${m.default.slug}/${e.id}`, m.default.load)
  }

/**
 * The file an example lives in, e.g. "list-view/clickup-list.tsx". On the server each meta `load()` is a stub that
 * returns `{ __source: './list-view/clickup-list' }` (vite.config.ts, clientOnlyExamples), so this needs no example code.
 */
async function entryOf(key: string): Promise<string | undefined> {
  const m = (await loaders.get(key)?.()) as { __source?: string } | undefined
  return m?.__source ? withExt(m.__source.replace(/^\.\//, '')) : undefined
}

async function read(path: string): Promise<string | undefined> {
  const load = sources[`/src/examples/${path}`]
  return load ? load() : undefined
}

const resolve = (from: string, spec: string) => {
  const parts = from.split('/').slice(0, -1)
  for (const seg of spec.split('/')) {
    if (seg === '..') parts.pop()
    else if (seg !== '.') parts.push(seg)
  }
  return parts.join('/')
}

const withExt = (dep: string) => (/\.(css|tsx?)$/.test(dep) ? dep : `/src/examples/${dep}.tsx` in sources ? `${dep}.tsx` : `${dep}.ts`)

const DECL = /^(?:export\s+)?(?:declare\s+)?(?:const|let|function|type|interface|enum)\s+([A-Za-z_$][\w$]*)/
// Prettier may print either quote style, so imports match both.
const IMPORT = /^import\s+(type\s+)?(?:\{([^}]*)\}\s+from\s+)?['"]([^'"]+)['"].*$/gm

/** Top-level declarations, each with the comment lines just above it. Imports are handled separately. */
function declarations(src: string): Map<string, string> {
  const lines = src.split('\n')
  const starts: { name: string; at: number }[] = []
  lines.forEach((l, i) => {
    const m = l.match(DECL)
    if (m) starts.push({ name: m[1], at: i })
  })
  const out = new Map<string, string>()
  starts.forEach((s, n) => {
    let from = s.at
    while (from > 0 && /^\s*(\/\/|\/\*|\*)/.test(lines[from - 1])) from--
    let to = n + 1 < starts.length ? starts[n + 1].at : lines.length
    while (to > s.at + 1 && /^\s*(\/\/|\/\*|\*|$|import\b)/.test(lines[to - 1])) to--
    // An import block sitting between declarations belongs to the imports, not to the declaration above it.
    const chunk = lines.slice(from, to)
    const cut = chunk.findIndex((l, i) => i > 0 && /^import\b/.test(l))
    out.set(s.name, (cut > 0 ? chunk.slice(0, cut) : chunk).join('\n').trimEnd())
  })
  return out
}

// Names inside comments are prose, not references: a doc comment listing every variant must not pull them all in.
const stripComments = (text: string) => text.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:'"`])\/\/.*$/gm, '$1')
const words = (text: string) => new Set(stripComments(text).match(/[A-Za-z_$][\w$]*/g) ?? [])

interface Shaken {
  text: string
  /** local module → names it must provide */
  needs: Map<string, Set<string>>
  css: string[]
}

/** Keeps `roots` and every top-level declaration they reach, plus the imports those use. */
async function shake(path: string, src: string, roots: Set<string>): Promise<Shaken> {
  const decls = declarations(src)
  const keep = new Set<string>()
  const queue = [...roots].filter((r) => decls.has(r))
  queue.forEach((r) => keep.add(r))
  while (queue.length)
    for (const w of words(decls.get(queue.pop()!)!))
      if (decls.has(w) && !keep.has(w)) {
        keep.add(w)
        queue.push(w)
      }
  const body = [...decls].filter(([name]) => keep.has(name)).map(([, text]) => text)
  const used = words(body.join('\n'))
  const imports: string[] = []
  const inlined: string[] = []
  const needs = new Map<string, Set<string>>()
  const css: string[] = []
  for (const m of src.matchAll(IMPORT)) {
    const [, isType, list, spec] = m
    if (list === undefined) {
      if (spec.startsWith('.') && spec.endsWith('.css')) css.push(resolve(path, spec))
      continue
    }
    const names = list
      .split(',')
      .map((n) => n.trim())
      .filter((n) => n && used.has(n.split(/\s+as\s+/).pop()!))
    if (!names.length) continue
    if (!spec.startsWith('.')) {
      imports.push(`import ${isType ?? ''}{ ${names.join(', ')} } from '${spec}'`)
      continue
    }
    const dep = resolve(path, spec)
    if (FILLER.test(dep)) {
      // Small helpers from a demo file (icons, avatars) travel inline; whole demo screens (*Pane) do not.
      const fillerDecls = declarations((await read(withExt(dep))) ?? '')
      const screens = names.filter((n) => /Pane$/.test(n) || !fillerDecls.has(n))
      for (const h of names.filter((n) => !screens.includes(n))) inlined.push(fillerDecls.get(h)!.replace(/^export\s+/m, ''))
      if (screens.length) imports.push(`// Demo screen, not included; render your own page instead: ${screens.join(', ')}`)
      continue
    }
    const file = withExt(dep)
    if (!(`/src/examples/${file}` in sources)) continue
    imports.push(`import ${isType ?? ''}{ ${names.join(', ')} } from '${spec}'`)
    const set = needs.get(file) ?? new Set<string>()
    names.forEach((n) => set.add(n.split(/\s+as\s+/)[0]))
    needs.set(file, set)
  }
  return { text: [imports.join('\n'), ...inlined, ...body].filter(Boolean).join('\n\n').trim() + '\n', needs, css }
}

/** Follows `needs` across local modules until nothing new is asked for; returns each module trimmed to what is used. */
async function closure(start: Map<string, Set<string>>, css: Set<string>): Promise<Map<string, string>> {
  const asked = new Map<string, Set<string>>()
  const out = new Map<string, string>()
  const queue: [string, Set<string>][] = [...start]
  while (queue.length) {
    const [file, names] = queue.shift()!
    const have = asked.get(file) ?? new Set<string>()
    const grew = [...names].some((n) => !have.has(n))
    if (!grew && asked.has(file)) continue
    names.forEach((n) => have.add(n))
    asked.set(file, have)
    const src = await read(file)
    if (!src) continue
    const s = await shake(file, src, have)
    out.set(file, s.text)
    s.css.filter((c) => c.endsWith(BASE_CSS)).forEach((c) => css.add(c))
    queue.push(...s.needs)
  }
  return out
}

// Shared files travel without comments to stay small; the example's own usage keeps its notes.
const uncomment = (text: string, lang: CodeFile['lang']) =>
  (lang === 'css' ? text.replace(/\/\*[\s\S]*?\*\//g, '') : text.replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, '').replace(/^\s*\/\/.*$/gm, ''))
    .replace(/\n{3,}/g, '\n\n')
    .trim() + '\n'

const roleOf = (path: string): CodeFile['role'] =>
  path.endsWith('.css') ? 'skin' : path.includes('components/') ? 'component' : path.endsWith('.ts') ? 'data' : 'helpers'
const langOf = (path: string): CodeFile['lang'] => (path.endsWith('.css') ? 'css' : path.endsWith('.ts') ? 'ts' : 'tsx')

interface Built {
  example: ExampleCode
  needs: Map<string, Set<string>>
  css: Set<string>
  extra: string[]
}

/** Follows `export { Name } from './file'` re-exports (a barrel such as data-table.tsx) to the file that defines `name`. */
async function definedIn(entry: string, name: string, depth = 0): Promise<{ entry: string; src: string } | undefined> {
  const src = await read(entry)
  if (!src) return undefined
  const esc = name.replace(/[$]/g, '\\$&')
  const re = new RegExp(`^export\\s*\\{[^}]*\\b(?:(\\w+)\\s+as\\s+)?${esc}\\b[^}]*\\}\\s*from\\s*['"]([^'"]+)['"]`, 'm')
  const m = depth < 4 ? src.match(re) : null
  return m ? definedIn(withExt(resolve(entry, m[2])), m[1] ?? name, depth + 1) : { entry, src }
}

async function buildExample(entry: string, src: string, key: string, withSkin: boolean): Promise<Built | undefined> {
  const def = defs.get(key)
  if (!def || def.code?.omit) return undefined
  const s = await shake(entry, src, new Set([def.component]))
  if (!s.text.includes(def.component)) return undefined
  const found = def.code?.skin ?? s.text.match(/\b(?:data-)?skin="([a-z-]+)"/)?.[1]
  const skin = found && !NEUTRAL_SKINS.has(found) ? found : undefined
  const css = new Set([BASE_CSS, ...(skin && withSkin ? [`skins/${skin}.css`] : [])])
  return {
    example: {
      key,
      title: def.title,
      export: def.component,
      skin: found,
      usage: { path: `${entry}#${def.component}`, role: 'usage', lang: 'tsx', content: s.text },
      needs: [],
    },
    needs: s.needs,
    css,
    extra: def.code?.files ?? [],
  }
}

/**
 * The icon map in _kit.tsx keeps only the icons this code names. Every icon name in the examples is a string literal
 * (name="search", icon: 'doc'), never computed, so a literal scan is exact. The icon import is then cut to match.
 */
function pruneIconMap(kit: string, otherCode: string): string {
  const start = kit.search(/^const P = \{$/m)
  if (start < 0) return kit
  const end = kit.indexOf('\n}', start)
  const block = kit.slice(start, end)
  const literals = new Set([...(otherCode + kit.slice(0, start) + kit.slice(end)).matchAll(/['"]([A-Za-z][\w-]*)['"]/g)].map((m) => m[1]))
  const kept = block
    .split('\n')
    .filter((line) => {
      const key = line.match(/^\s+['"]?([\w-]+)['"]?\s*:/)?.[1]
      return !key || literals.has(key)
    })
    .join('\n')
  const pruned = kit.slice(0, start) + kept + kit.slice(end)
  const body = pruned.replace(/^import[\s\S]*?from\s+['"][^'"]+['"].*$/gm, '')
  return pruned.replace(/^import\s+(type\s+)?\{([^}]*)\}\s+from\s+['"](@hugeicons\/core-free-icons)['"].*$/m, (_all, isType: string | undefined, list: string, spec: string) => {
    const names = list
      .split(',')
      .map((n) => n.trim())
      .filter((n) => n && new RegExp(`\\b${n}\\b`).test(body))
    return names.length ? `import ${isType ?? ''}{ ${names.join(', ')} } from '${spec}'` : ''
  })
}

async function files(needs: Map<string, Set<string>>, css: Set<string>, extra: string[], withSkin: boolean, usage: string): Promise<CodeFile[]> {
  const modules = await closure(needs, css)
  const kit = [...modules.keys()].find((k) => k === '_kit.tsx')
  if (kit) modules.set(kit, pruneIconMap(modules.get(kit)!, [usage, ...[...modules].filter(([k]) => k !== kit).map(([, v]) => v)].join('\n')))
  const codeText = [usage, ...modules.values()].join('\n')
  const out: CodeFile[] = [...modules].map(([path, content]) => ({ path, role: roleOf(path), lang: langOf(path), content: uncomment(content, langOf(path)) }))
  for (const p of [...extra.filter((p) => !modules.has(p)), ...[...css].sort((a, b) => (a === BASE_CSS ? -1 : b === BASE_CSS ? 1 : a.localeCompare(b)))]) {
    const content = await read(p)
    if (!content) continue
    if (p === BASE_CSS && !withSkin) out.push({ path: STRUCTURE_CSS, role: 'styles', lang: 'css', content: structureCss(content, codeText) })
    else if (p === BASE_CSS) out.push({ path: p, role: 'styles', lang: 'css', content: uncomment(content, 'css') })
    else if (p.endsWith('.css')) out.push({ path: p, role: 'skin', lang: 'css', content: uncomment(content, 'css'), reference: referenceOf(content) })
    else out.push({ path: p, role: roleOf(p), lang: langOf(p), content: uncomment(content, langOf(p)) })
  }
  return out
}

/** Exact source for the live examples of one pattern; `exampleId` narrows it to one. Undefined when there is none. */
export async function patternCode(pattern: Pattern, exampleId?: string, opts: { skin?: boolean } = {}): Promise<PatternCode | undefined> {
  const withSkin = opts.skin === true
  const all = examplesForPattern(pattern.slug)
  const chosen = exampleId ? all.filter((e) => e.id === exampleId || e.key === exampleId) : all
  if (!chosen.length) return undefined
  // each example is built from its own file: the pattern's root file or a subfolder one such as list-view/clickup-list.tsx
  const built = (
    await Promise.all(
      chosen.map(async (e) => {
        const def = defs.get(e.key)
        const found = def && (await definedIn((await entryOf(e.key)) ?? `${pattern.slug}.tsx`, def.component))
        return found ? buildExample(found.entry, found.src, e.key, withSkin) : undefined
      }),
    )
  ).filter((b): b is Built => !!b)
  if (!built.length) return undefined
  const needs = new Map<string, Set<string>>()
  const css = new Set<string>()
  const extra: string[] = []
  for (const b of built) {
    for (const [f, names] of b.needs) names.forEach((n) => (needs.get(f) ?? needs.set(f, new Set()).get(f)!).add(n))
    b.css.forEach((c) => css.add(c))
    b.extra.forEach((x) => extra.includes(x) || extra.push(x))
  }
  const shared = await files(needs, css, extra, withSkin, built.map((b) => b.example.usage.content).join('\n'))
  for (const b of built) {
    if (built.length === 1) b.example.needs = shared.map((f) => f.path)
    else {
      const own = new Set(b.css)
      const mods = await closure(b.needs, own)
      b.example.needs = [...mods.keys(), ...b.extra, ...[...own].map((c) => (c === BASE_CSS && !withSkin ? STRUCTURE_CSS : c))]
    }
  }
  return { pattern: pattern.slug, dependencies: DEPENDENCIES, note: NOTE + (withSkin ? SKIN_NOTE : ''), shared, examples: built.map((b) => b.example) }
}

const sizes = new Map<string, number>()

/** Bytes of the code an agent gets for one example (usage + trimmed shared files). Cached per Worker instance. */
async function exampleSize(pattern: Pattern, id: string): Promise<number | undefined> {
  const key = `${pattern.slug}/${id}`
  // In dev, example files change under a running server, so sizes are measured fresh each time.
  if (!sizes.has(key) || import.meta.env.DEV) {
    const code = await patternCode(pattern, id)
    if (code) sizes.set(key, codeBytes(code))
  }
  return sizes.get(key)
}

export const codeBytes = (code: PatternCode) => code.examples.reduce((n, e) => n + e.usage.content.length, 0) + code.shared.reduce((n, f) => n + f.content.length, 0)

export const kb = (bytes: number) => `${Math.max(1, Math.round(bytes / 1024))} KB`

/** Example ids of a pattern with the size of each one's code, for the small default responses. */
export async function codeExamples(pattern: Pattern): Promise<{ id: string; key: string; title: string; bytes?: number }[]> {
  return Promise.all(examplesForPattern(pattern.slug).map(async (e) => ({ id: e.id, key: e.key, title: e.title, bytes: await exampleSize(pattern, e.id) })))
}

export function codeMarkdown(code: PatternCode): string {
  const out = ['## Code', '', code.note, '', `Install: \`npm i ${code.dependencies.join(' ')}\``, '']
  for (const e of code.examples)
    out.push(`### ${e.title} (\`${e.key}\`)`, '', `Needs: ${e.needs.map((s) => `\`${s}\``).join(', ')}`, '', '```tsx', e.usage.content.trimEnd(), '```', '')
  out.push('### Shared files', '')
  for (const f of code.shared)
    out.push(`#### \`${f.path}\` (${f.reference ? `reference look, from ${f.reference}` : f.role})`, '', '```' + f.lang, f.content.trimEnd(), '```', '')
  return out.join('\n')
}

export function liveExamplesMarkdown(examples: { id: string; title: string; bytes?: number }[], how: string): string {
  if (!examples.length) return ''
  return ['', '', '## Live examples', '', how, '', ...examples.map((e) => `- \`${e.id}\`: ${e.title}${e.bytes ? ` (${kb(e.bytes)} of code)` : ''}`)].join('\n')
}

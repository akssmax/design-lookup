/**
 * Design-consistency linter. No dependencies: run with `npm run lint:design`.
 *
 * Checks the mechanical half of our UI rules: colours, tokens, scales and
 * controls. Judgement calls (one primary action, fewer steps) live in the
 * `ui-simplicity` skill instead.
 *
 * Silence one line with a trailing or preceding comment:
 *   // design-lint-ignore            (same line or line above)
 *   /* design-lint-ignore *\/        (in CSS)
 * Always say why next to it.
 */
import { globSync, readFileSync } from 'node:fs'

// ── Config: edit these when the system changes ─────────────────────────────

/** Files whose classes and colours are linted. */
const CODE_GLOBS = ['src/components/**/*.{ts,tsx}', 'src/routes/**/*.tsx', 'src/examples/**/*.tsx']
const CSS_GLOBS = ['src/styles.css', 'src/examples/**/*.css']
/** CSS whose `--var:` declarations count as defined tokens (example skins define their own). */
const SKIN_GLOBS = ['src/examples/skins/*.css']
/** Where token values are defined. Hex colours are allowed only in `--token:` lines here. */
const TOKEN_FILE = 'src/styles.css'
/** Inline <svg> is warned here (use Hugeicons via ui/Icon); wireframe renderers draw SVG on purpose. */
const SVG_LINT_PREFIXES = ['src/components/', 'src/routes/']
const SVG_ALLOWED_PREFIXES = ['src/components/wireframe/']
/** Shared controls live here, so raw <button> etc. are allowed inside. */
const CONTROLS_DIR = 'src/components/ui/'
/** Content files checked for length only (the `data-length` rule). */
const DATA_GLOBS = ['src/data/patterns/*.ts', 'src/data/rules/*.ts']
/** Word caps for short data strings: the full text belongs in specs and Markdown, the UI shows one line. */
const WORD_CAPS = { variation: 14, part: 12, doDont: 12, principle: 16 }
/**
 * Example skins: scoped overrides that copy design systems' published open-source token values
 * (shadcn, Carbon, Fluent, Primer, Atlassian, Material), so each example looks like its system.
 * They are third-party values by design, so `no-raw-color` and `no-palette-color` skip them. Every other rule still applies.
 */
const COLOR_EXEMPT_PREFIXES = ['src/examples/skins/']
/** Data, not UI: brand colours of external sources are content. */
const IGNORE_FILES = ['src/routeTree.gen.ts', 'src/data/sources.ts']
/** Dev-only harness with its own Vite config, never shipped. */
const IGNORE_DIRS = ['src/examples/_preview/']

/** Spacing steps (Tailwind units, 1 = 4px). Off-scale values are warned. */
const SPACING = new Set(['0', 'px', '0.5', '1', '1.5', '2', '2.5', '3', '4', '5', '6', '8', '10', '12', '16', '20', '24'])
/** Font sizes allowed in the UI. */
const FONT_SIZES = new Set(['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl'])
/** Motion window from docs/visual-quality.md §7 (ms). */
const MAX_MOTION_MS = 220
/** Selectors where monospace is right: code, keys, ids. Monospace anywhere else reads as metadata noise (visual-quality §4). */
const MONO_OK = /\b(code|kbd|pre|samp|mono)\b/
/** Custom properties set by libraries at runtime (ui-sdk positioning, sizing, indicators), not by us. */
const EXTERNAL_VAR_PREFIXES = [
  '--ui-', '--tw-', '--anchor-', '--available-', '--transform-origin',
  '--accordion-panel-', '--collapsible-panel-', '--segmented-control-indicator-', '--tree-level',
]

// ── Rules ──────────────────────────────────────────────────────────────────

type Severity = 'error' | 'warn'
interface Finding { file: string; line: number; rule: string; severity: Severity; message: string }

const findings: Finding[] = []
const COLOR_RULES = new Set(['no-raw-color', 'no-palette-color'])
const report = (file: string, line: number, severity: Severity, rule: string, message: string) => {
  if (COLOR_RULES.has(rule) && COLOR_EXEMPT_PREFIXES.some((p) => file.startsWith(p))) return
  findings.push({ file, line, rule, severity, message })
}

const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/g
const PALETTE = /\b(?:bg|text|border|ring|outline|fill|stroke|divide|from|via|to|shadow|decoration|accent|caret)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g
const BLACK_WHITE = /\b(?:bg|text|border|ring|fill|stroke)-(?:black|white)\b/g
const ARBITRARY = /(?<![\w-])(?:[a-z]+:)*!?-?[a-z][a-z0-9-]*-\[([^\]\s]+)\]/g
const SPACING_UTIL = /(?<![\w-])-?(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y|inset|top|bottom|left|right)-(\d+(?:\.\d+)?)(?![\w.-])/g
const FONT_UTIL = /(?<![\w-])text-(\d?xs|sm|base|lg|\d?xl)(?![\w-])/g
const RAW_CONTROL = /<(button|input|select|textarea|dialog)\b/g
const VAR_USE = /var\((--[\w-]+)/g

const isIgnored = (lines: string[], i: number) =>
  lines[i].includes('design-lint-ignore') || (i > 0 && lines[i - 1].includes('design-lint-ignore'))

/** Every custom property declared in the token file, example skins, or CSS-in-TS strings (e.g. wireframe --px). */
function declaredTokens(files: string[]): Set<string> {
  const names = new Set<string>()
  for (const f of [TOKEN_FILE, ...files])
    for (const m of readFileSync(f, 'utf8').matchAll(/['"]?(--[\w-]+)['"]?\s*:/g)) names.add(m[1])
  return names
}

function lintCode(file: string, tokens: Set<string>) {
  const lines = readFileSync(file, 'utf8').split('\n')
  lines.forEach((text, i) => {
    if (isIgnored(lines, i)) return
    const ln = i + 1
    const trimmed = text.trim()
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('import ')) return

    for (const m of text.matchAll(RAW_COLOR))
      report(file, ln, 'error', 'no-raw-color', `Raw colour "${m[0]}". Use a colour token (bg-surface, text-ink-2, border-line…) or add one in ${TOKEN_FILE}.`)
    for (const m of text.matchAll(PALETTE))
      report(file, ln, 'error', 'no-palette-color', `"${m[0]}" is Tailwind's default palette, not ours. Use a role token (ink, ink-2, ink-3, line, surface, accent…).`)
    for (const m of text.matchAll(BLACK_WHITE))
      report(file, ln, 'warn', 'no-palette-color', `"${m[0]}" won't adapt to dark mode. Use ink / paper / surface.`)

    for (const m of text.matchAll(ARBITRARY)) {
      const v = m[1]
      const varName = /^var\((--[\w-]+)\)$/.exec(v)?.[1]
      if (varName && tokens.has(varName)) continue // arbitrary value that points at a real token is fine
      if (varName) continue // undefined vars are reported by no-undefined-token below
      report(file, ln, 'warn', 'no-arbitrary-value', `Arbitrary value "${m[0]}". Use a scale step or token; if it is truly one-off, add design-lint-ignore with a reason.`)
    }

    for (const m of text.matchAll(SPACING_UTIL))
      if (!SPACING.has(m[1]))
        report(file, ln, 'warn', 'spacing-scale', `"${m[0]}" is off the spacing scale (${[...SPACING].join(', ')}). Snap to the nearest step.`)
    lintMotion(file, ln, text)
    if (/(?<![\w-])font-mono(?![\w-])/.test(text) && !/<(code|kbd|pre|samp)\b/.test(text))
      report(file, ln, 'warn', 'no-mono-meta', 'font-mono outside code. Metadata uses the sans face, smaller and muted, with tabular-nums for numbers.')
    for (const m of text.matchAll(FONT_UTIL))
      if (!FONT_SIZES.has(m[1]))
        report(file, ln, 'warn', 'type-scale', `"${m[0]}" is outside the type scale (${[...FONT_SIZES].join(', ')}).`)

    if (!file.startsWith(CONTROLS_DIR))
      for (const m of text.matchAll(RAW_CONTROL))
        report(file, ln, 'warn', 'use-shared-control', `Raw <${m[1]}>. Use the shared component from ${CONTROLS_DIR} so focus, states and sizing match.`)

    if (/<svg\b/.test(text) && SVG_LINT_PREFIXES.some((p) => file.startsWith(p)) && !SVG_ALLOWED_PREFIXES.some((p) => file.startsWith(p)))
      report(file, ln, 'warn', 'no-inline-svg', 'Inline <svg>. Use <Icon> (Hugeicons) from src/components/ui/Icon.tsx; for a logo, add design-lint-ignore with a reason.')

    checkVars(file, ln, text, tokens)
  })
}

function lintCss(file: string, tokens: Set<string>) {
  const lines = readFileSync(file, 'utf8').split('\n')
  lines.forEach((text, i) => {
    if (isIgnored(lines, i)) return
    const ln = i + 1
    const isTokenDecl = /^\s*--[\w-]+\s*:/.test(text)
    if (!isTokenDecl && !/^\s*(\/\*|\*)/.test(text))
      for (const m of text.matchAll(RAW_COLOR))
        report(file, ln, 'error', 'no-raw-color', `Raw colour "${m[0]}" outside a token. Define it as --name: value in :root and use var(--name).`)
    lintMotion(file, ln, text)
    if (/font(?:-family)?\s*:[^;]*(--font-mono|monospace)/.test(text) && !isTokenDecl && !MONO_OK.test(selectorAt(lines, i)))
      report(file, ln, 'warn', 'no-mono-meta', `Monospace in "${selectorAt(lines, i).slice(0, 60)}". Keep monospace for code and keys; metadata uses the sans face.`)
    checkVars(file, ln, text, tokens)
  })
}

function selectorAt(lines: string[], i: number) {
  let j = i
  while (j > 0 && !lines[j].includes('{')) j--
  let k = j
  while (k > 0 && lines[k - 1].trim().endsWith(',')) k--
  return lines.slice(k, j + 1).map((l) => l.trim()).join(' ')
}

/** visual-quality §7: no `transition: all`, nothing grows from scale(0), durations stay within MAX_MOTION_MS. */
function lintMotion(file: string, ln: number, text: string) {
  if (/(?<![\w-])transition-all(?![\w-])|transition(?:-property)?\s*:\s*all\b/.test(text))
    report(file, ln, 'warn', 'motion', 'Transition on "all". Name the properties: transform and opacity.')
  if (/scale\(\s*0\s*\)|(?<![\w-])scale-0(?![\w-])/.test(text))
    report(file, ln, 'warn', 'motion', 'Animating from scale(0). Start near 0.95 with opacity instead.')
  for (const m of text.matchAll(/(?<![\w-])duration-(\d+)(?![\w-])|(?:transition|animation)[^;]*?\b(\d+)ms/g)) {
    const ms = Number(m[1] ?? m[2])
    if (ms > MAX_MOTION_MS) report(file, ln, 'warn', 'motion', `${ms}ms is slow. Keep motion within 150–${MAX_MOTION_MS}ms, ease-out.`)
  }
}

function checkVars(file: string, ln: number, text: string, tokens: Set<string>) {
  for (const m of text.matchAll(VAR_USE)) {
    const name = m[1]
    if (tokens.has(name) || EXTERNAL_VAR_PREFIXES.some((p) => name.startsWith(p))) continue
    report(file, ln, 'error', 'no-undefined-token', `var(${name}) is not defined in ${TOKEN_FILE}. It renders as nothing.`)
  }
}

const STRING = /'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`/y

function readString(src: string, at: number): { value: string; end: number } | null {
  STRING.lastIndex = at
  const m = STRING.exec(src)
  return m ? { value: m[0].slice(1, -1), end: STRING.lastIndex } : null
}

function lintData(file: string) {
  const src = readFileSync(file, 'utf8')
  const lineAt = (i: number) => src.slice(0, i).split('\n').length
  const lines = src.split('\n')
  const check = (value: string, at: number, cap: number, label: string) => {
    const words = value.trim().split(/\s+/).filter(Boolean).length
    const ln = lineAt(at)
    if (words > cap && !isIgnored(lines, ln - 1))
      report(file, ln, 'warn', 'data-length', `${label} is ${words} words (cap ${cap}). Keep one glanceable line; put the rest in the spec.`)
  }

  for (const m of src.matchAll(/\bprinciple:\s*/g)) {
    const s = readString(src, m.index + m[0].length)
    if (s) check(s.value, m.index, WORD_CAPS.principle, 'Rule principle')
  }
  for (const m of src.matchAll(/\{\s*name:\s*/g)) {
    const name = readString(src, m.index + m[0].length)
    if (!name) continue
    const what = /^\s*,\s*what:\s*/.exec(src.slice(name.end))
    if (!what) continue
    const s = readString(src, name.end + what[0].length)
    if (!s) continue
    const rest = src.slice(s.end, src.indexOf('}', s.end))
    const isVariation = /\bbestFor\s*:/.test(rest)
    check(s.value, name.end, isVariation ? WORD_CAPS.variation : WORD_CAPS.part, isVariation ? `Variation "${name.value}"` : `Part "${name.value}"`)
  }
  for (const m of src.matchAll(/\b(do|dont):\s*\[/g)) {
    let i = m.index + m[0].length
    while (i < src.length && src[i] !== ']') {
      const s = /['"`]/.test(src[i]) ? readString(src, i) : null
      if (s) {
        check(s.value, i, WORD_CAPS.doDont, m[1] === 'do' ? 'Do item' : "Don't item")
        i = s.end
      } else i++
    }
  }
}

// ── Run ────────────────────────────────────────────────────────────────────

const expand = (globs: string[]) => [...new Set(globs.flatMap((g) => globSync(g)))].filter((f) => !IGNORE_FILES.includes(f) && !IGNORE_DIRS.some((d) => f.startsWith(d))).sort()
const codeFiles = expand(CODE_GLOBS)
const tokens = declaredTokens([...codeFiles, ...expand(SKIN_GLOBS)])

for (const f of codeFiles) lintCode(f, tokens)
for (const f of expand(CSS_GLOBS)) lintCss(f, tokens)
for (const f of expand(DATA_GLOBS)) lintData(f)

const errors = findings.filter((f) => f.severity === 'error')
const warns = findings.filter((f) => f.severity === 'warn')
const onlyErrors = process.argv.includes('--quiet')

for (const f of onlyErrors ? errors : findings)
  console.log(`${f.file}:${f.line}  ${f.severity === 'error' ? 'error' : 'warn '}  ${f.rule.padEnd(20)} ${f.message}`)

const byRule = Object.entries(findings.reduce<Record<string, number>>((a, f) => ((a[f.rule] = (a[f.rule] ?? 0) + 1), a), {}))
console.log(`\n${errors.length} error(s), ${warns.length} warning(s)${byRule.length ? '  ·  ' + byRule.map(([r, n]) => `${r}: ${n}`).join(', ') : ''}`)
process.exit(errors.length ? 1 : 0)

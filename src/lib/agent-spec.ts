import type { Blueprint, DesignRule, Pattern, PatternVariant, WireNode } from '#/lib/types'
import { CATEGORY_LABELS, RULE_CATEGORY_LABELS } from '#/lib/types'
import { getPattern, getRule, sourcesById } from '#/data/live'

const SITE = ''
const bullets = (items: string[]) => items.map((i) => `- ${i}`).join('\n')
const quote = (s?: string) => (s ? ` "${s}"` : '')
/** Marks the emphasised part of a label (e.g. a search match) as **bold**. */
function emphasise(label?: string, match?: string) {
  if (!label || !match) return label
  const at = label.toLowerCase().indexOf(match.toLowerCase())
  return at < 0 ? label : `${label.slice(0, at)}**${label.slice(at, at + match.length)}**${label.slice(at + match.length)}`
}

function section(title: string, body: string | false | undefined, level = 2): string {
  if (!body || !body.trim()) return ''
  return `${'#'.repeat(level)} ${title}\n\n${body.trim()}\n\n`
}

function attrs(parts: (string | false | undefined | 0)[]): string {
  const kept = parts.filter(Boolean) as string[]
  return kept.length ? ` (${kept.join(', ')})` : ''
}

/** One line per node, indented by depth: readable by people and easy for an agent to map to components. */
export function layoutToOutline(node: WireNode, depth = 0): string {
  const pad = '  '.repeat(depth)
  const note = 'note' in node && node.note ? `  — ${node.note}` : ''
  const line = (s: string) => `${pad}${s}${note}`
  switch (node.t) {
    case 'stack':
    case 'row':
      return [
        line(
          `${node.t === 'stack' ? 'column' : 'row'}${attrs([
            node.frame && node.frame !== 'none' && node.frame,
            node.tone && node.tone !== 'default' && `${node.tone} tone`,
            node.w && `width ${node.w}`,
            node.h && `height ${node.h}`,
            node.grow && 'fills space',
            node.gap !== undefined && `gap ${node.gap}`,
            node.pad !== undefined && `padding ${node.pad}`,
            node.align && `align ${node.align}`,
            node.justify && `justify ${node.justify}`,
            node.wrap && 'wraps',
          ])}`,
        ),
        ...node.children.map((c) => layoutToOutline(c, depth + 1)),
      ].join('\n')
    case 'grid':
      return [
        line(`grid${attrs([`columns ${node.cols}`, node.gap !== undefined && `gap ${node.gap}`, node.grow && 'fills space'])}`),
        ...node.children.map((c) => layoutToOutline(c, depth + 1)),
      ].join('\n')
    case 'overlay':
      return [line(`overlay with scrim${attrs([`placed ${node.place ?? 'center'}`])}`), ...node.children.map((c) => layoutToOutline(c, depth + 1))].join('\n')
    case 'text':
      return line(`text${quote(emphasise(node.label, node.match))}${attrs([node.size ?? 'sm', node.lines && node.lines > 1 && `${node.lines} lines`, node.tone && node.tone !== 'default' && node.tone])}`)
    case 'button':
      return line(`button${quote(node.label)}${attrs([node.variant ?? 'secondary'])}`)
    case 'input':
      return line(
        `${node.multiline ? 'textarea' : 'input'}${quote(node.label)}${attrs([node.placeholder && `placeholder "${node.placeholder}"`, node.icon && `${node.icon} icon`, node.grow && 'fills space', node.w && `width ${node.w}`])}`,
      )
    case 'image':
      return line(`image${attrs([node.ratio && `ratio ${node.ratio}`, node.h && `height ${node.h}`])}`)
    case 'avatar':
      return line(`avatar${attrs([node.size])}`)
    case 'icon':
      return line('icon')
    case 'chip':
      return line(`chip${quote(node.label)}${attrs([node.active && 'active', node.removable && 'removable'])}`)
    case 'badge':
      return line(`badge${quote(node.label)}${attrs([node.tone && node.tone !== 'default' && node.tone])}`)
    case 'checkbox':
    case 'radio':
    case 'switch':
      return line(`${node.t}${quote(node.label)}${attrs([node.on && 'on'])}`)
    case 'tabs':
      return line(`tabs${attrs([node.style ?? 'underline'])}: ${node.items.map((t, i) => (i === (node.active ?? 0) ? `[${t}]` : t)).join(' | ')}`)
    case 'divider':
      return line(node.vertical ? 'vertical divider' : 'divider')
    case 'spacer':
      return line(`spacer${attrs([node.grow && 'fills space', node.h])}`)
    case 'progress':
      return line(`progress${attrs([node.value !== undefined && `${node.value}%`])}`)
    case 'table':
      return line(
        `table${attrs([`${node.cols} columns`, `${node.rows} rows`, node.select && 'row checkboxes'])}${node.header?.length ? `: ${node.header.join(' | ')}` : ''}`,
      )
    case 'list':
      return line(
        `list${attrs([`${node.rows} rows`, node.leading && node.leading !== 'none' && `leading ${node.leading}`, node.trailing && node.trailing !== 'none' && `trailing ${node.trailing}`, node.lines === 2 && 'two lines'])}`,
      )
  }
}

interface CompNode {
  name: string
  children: CompNode[]
}

const leaf = (name: string): CompNode => ({ name, children: [] })
const named = (base: string, note?: string) => (note ? `${base} (${note})` : base)

/** Maps a WireNode to the component parts an agent would nest, the way shadcn's docs show a composition tree. */
function toComposition(n: WireNode): CompNode | null {
  switch (n.t) {
    case 'stack':
    case 'row': {
      const base = n.frame === 'card' ? 'Card' : n.frame === 'panel' ? 'Panel' : n.frame === 'bar' ? 'Toolbar' : n.t === 'row' ? 'Row' : 'Stack'
      return { name: named(base, n.note), children: n.children.map(toComposition).filter((c): c is CompNode => !!c) }
    }
    case 'grid':
      return { name: named(`Grid (${n.cols} columns)`, n.note), children: n.children.map(toComposition).filter((c): c is CompNode => !!c) }
    case 'overlay': {
      const place = n.place ?? 'center'
      const kind = place === 'center' ? 'Dialog' : place === 'top' ? 'Popover' : 'Drawer'
      const content = { name: `${kind}Content`, children: [leaf(`${kind}Title`), ...n.children.map(toComposition).filter((c): c is CompNode => !!c)] }
      return { name: named(place === 'center' || place === 'top' ? kind : `${kind} (from ${place})`, n.note), children: [content] }
    }
    case 'text':
      return leaf(`${n.size === 'lg' || n.size === 'xl' ? 'Heading' : 'Text'}${quote(emphasise(n.label, n.match))}`)
    case 'button':
      return leaf(`Button${quote(n.label)}${n.variant && n.variant !== 'secondary' ? ` [${n.variant}]` : ''}`)
    case 'input': {
      const control = n.multiline ? 'Textarea' : n.icon === 'calendar' ? 'DatePicker' : n.icon === 'chevron' ? 'Select' : n.icon === 'search' ? 'Input [search]' : 'Input'
      return { name: 'Field', children: [leaf(`Label${quote(n.label ?? n.placeholder)}`), leaf(control)] }
    }
    case 'image':
      return leaf('Image')
    case 'avatar':
      return { name: 'Avatar', children: [leaf('AvatarImage'), leaf('AvatarFallback')] }
    case 'icon':
      return leaf('Icon')
    case 'chip':
      return leaf(`${n.removable ? 'Chip [removable]' : 'Toggle [chip]'}${quote(n.label)}${n.active ? ' [pressed]' : ''}`)
    case 'badge':
      return leaf(`Badge${quote(n.label)}`)
    case 'checkbox':
      return leaf(`Checkbox${quote(n.label)}`)
    case 'radio':
      return leaf(`Radio${quote(n.label)}`)
    case 'switch':
      return leaf(`Switch${quote(n.label)}`)
    case 'tabs':
      return { name: 'Tabs', children: [{ name: 'TabsList', children: n.items.map((t) => leaf(`TabsTab "${t}"`)) }, leaf('TabsPanel')] }
    case 'divider':
      return leaf('Separator')
    case 'spacer':
      return null
    case 'progress':
      return leaf('Progress')
    case 'table': {
      const cell = n.select ? ['Checkbox', 'TableCell'] : ['TableCell']
      return {
        name: 'Table',
        children: [
          { name: 'TableHeader', children: [leaf(`TableHead × ${n.cols}${n.header?.length ? `: ${n.header.join(', ')}` : ''}`)] },
          { name: `TableBody (${n.rows} rows)`, children: [{ name: 'TableRow', children: cell.map((c) => leaf(c === 'TableCell' ? `TableCell × ${n.cols}` : c)) }] },
        ],
      }
    }
    case 'list': {
      const parts = [
        n.leading && n.leading !== 'none' && (n.leading === 'avatar' ? 'Avatar' : n.leading === 'icon' ? 'Icon' : 'Checkbox'),
        n.lines === 2 ? 'ItemTitle' : 'ItemText',
        n.lines === 2 && 'ItemDescription',
        n.trailing && n.trailing !== 'none' && (n.trailing === 'chevron' ? 'Chevron' : n.trailing === 'badge' ? 'Badge' : 'Button'),
      ].filter(Boolean) as string[]
      return { name: `List (${n.rows} items)`, children: [{ name: 'ListItem', children: parts.map(leaf) }] }
    }
  }
}

/** Merges runs of identical leaves ("Checkbox × 3") so the tree stays short. */
function collapse(nodes: CompNode[]): CompNode[] {
  const out: { node: CompNode; count: number }[] = []
  for (const c of nodes) {
    const node = { name: c.name, children: collapse(c.children) }
    const prev = out[out.length - 1]
    if (prev && !node.children.length && !prev.node.children.length && prev.node.name === node.name) prev.count++
    else out.push({ node, count: 1 })
  }
  return out.map(({ node, count }) => (count > 1 ? { ...node, name: `${node.name} × ${count}` } : node))
}

/** A box-drawing tree of the parts to nest, e.g. Card → Toolbar → Button. */
export function layoutToComposition(node: WireNode): string {
  const root = toComposition(node)
  if (!root) return ''
  const [top] = collapse([root])
  const lines = [top.name]
  const walk = (children: CompNode[], prefix: string) => {
    children.forEach((c, i) => {
      const last = i === children.length - 1
      lines.push(`${prefix}${last ? '└── ' : '├── '}${c.name}`)
      walk(c.children, `${prefix}${last ? '    ' : '│   '}`)
    })
  }
  walk(top.children, '')
  return lines.join('\n')
}

const sourceName = (id: string) => sourcesById[id]?.name ?? id
const uiSdkList = (names: string[]) => bullets(names.map((n) => `\`${n}\` → \`import … from "@ui-sdk/react/${n}"\``))

function rulesBlock(slugs: string[], level = 3): string {
  const out: string[] = []
  for (const slug of slugs) {
    const r = getRule(slug)
    if (!r) {
      out.push(`${'#'.repeat(level)} ${slug}\n\n(Rule not written yet.)\n`)
      continue
    }
    out.push(`${'#'.repeat(level)} ${r.title}\n\n${r.principle}\n\nChecks:\n${bullets(r.checks)}\n`)
  }
  return out.join('\n')
}

function variantBody(pattern: Pattern, v: PatternVariant, level: number): string {
  const h = '#'.repeat(level)
  const source = sourcesById[v.source]
  const variation = pattern.variations.find((x) => x.name === v.variation)
  return [
    `${h} ${v.name} — ${source?.name ?? v.source}\n`,
    `${v.summary}\n`,
    `- Variation: ${v.variation}${variation ? ` (${variation.what} Best for: ${variation.bestFor}.)` : ''}`,
    `- Source: ${source ? `${source.name} (${source.kind === 'system' ? 'design system' : 'product'})` : v.source}, ${v.sourceUrl}`,
    `- Viewport: ${v.frame}\n`,
    `**Anatomy** (in visual order)\n\n${v.anatomy.map((a, i) => `${i + 1}. ${a}`).join('\n')}\n`,
    `**Layout**\n\n\`\`\`text\n${layoutToOutline(v.layout)}\n\`\`\`\n`,
    v.do.length ? `**Do**\n\n${bullets(v.do)}\n` : '',
    v.dont.length ? `**Don't**\n\n${bullets(v.dont)}\n` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

export const STYLE_ROLES: { group: string; roles: [string, string][] }[] = [
  {
    group: 'Colour',
    roles: [
      ['paper', 'page and panel background'],
      ['surface', 'cards, inputs and the main content area'],
      ['muted', 'hover and selected fills'],
      ['ink', 'primary text'],
      ['ink-2', 'secondary text'],
      ['ink-3', 'quiet text and icons'],
      ['line', 'dividers'],
      ['line-strong', 'input and control borders'],
      ['accent', 'primary action, active marker, focus'],
      ['accent-soft', 'tinted selected background'],
      ['accent-ink', 'text on accent'],
    ],
  },
  { group: 'Radius', roles: [['radius-sm', 'rows, inputs, small controls'], ['radius', 'cards and panels']] },
  { group: 'Spacing', roles: [['steps 1–6', 'smallest to largest gap, one scale']] },
  { group: 'Type', roles: [['xs–xl', 'one size scale; body is sm or base']] },
]

/** Semantic style roles, names only: specs are structure, and the reader maps roles to their own tokens. */
export function styleRolesMarkdown(): string {
  return [
    '## Style roles',
    '',
    'The layout uses these semantic roles, never fixed values. Map these to your own tokens.',
    '',
    ...STYLE_ROLES.map((g) => `- **${g.group}:** ${g.roles.map(([name, use]) => `\`${name}\` (${use})`).join(', ')}`),
  ].join('\n')
}

/** Everything an agent needs to build one variant. */
export function variantToMarkdown(pattern: Pattern, variant: PatternVariant): string {
  let md = `# ${pattern.name}: ${variant.name} (${sourceName(variant.source)})\n\n`
  md += `> ${pattern.description} Build this as a ${variant.frame === 'component' ? 'component' : `${variant.frame} layout`}.\n\n`
  md += section('What it is', `${pattern.beginner.what}${pattern.beginner.analogy ? `\n\n${pattern.beginner.analogy}` : ''}`)
  md += `${variantBody(pattern, variant, 2)}\n`
  md += section(
    'Composition',
    `Nest these parts in this order. Names follow ui-sdk parts where one exists; the rest are plain layout.\n\n\`\`\`text\n${layoutToComposition(variant.layout)}\n\`\`\``,
  )
  md += section('Parts', bullets(pattern.beginner.parts.map((p) => `**${p.name}**: ${p.what}`)))
  md += section('Accessibility', bullets(pattern.a11y))
  md += section('Compose from ui-sdk', uiSdkList(pattern.uiSdk))
  md += section('Rules to verify', rulesBlock(pattern.rules))
  md += section('Layout JSON (WireNode)', `\`\`\`json\n${JSON.stringify(variant.layout)}\n\`\`\``)
  md += `${styleRolesMarkdown()}\n\n`
  md += `Page: ${SITE}/patterns/${pattern.slug}\n`
  return md
}

/** The whole pattern: plain explanation, variations, every variant, rules and build notes. */
export function patternToMarkdown(pattern: Pattern): string {
  let md = `# ${pattern.name}\n\n> ${pattern.description}\n\n`
  md += `Category: ${CATEGORY_LABELS[pattern.category]} · Level: ${pattern.level}${pattern.domains.length ? ` · Common in: ${pattern.domains.join(', ')}` : ''}\n`
  if (pattern.aliases.length) md += `Also called: ${pattern.aliases.join(', ')}\n`
  md += '\n'
  md += section('What it is', `${pattern.beginner.what}${pattern.beginner.analogy ? `\n\n${pattern.beginner.analogy}` : ''}`)
  md += section('Parts', bullets(pattern.beginner.parts.map((p) => `**${p.name}**: ${p.what}`)))
  md += section('Possible variations', bullets(pattern.variations.map((v) => `**${v.name}**: ${v.what} Best for: ${v.bestFor}.`)))
  const groups = [...pattern.variations.map((v) => v.name), ...pattern.variants.map((v) => v.variation)].filter((x, i, a) => a.indexOf(x) === i)
  const howOthers = groups
    .map((g) => {
      const vs = pattern.variants.filter((v) => v.variation === g)
      if (!vs.length) return ''
      return `### ${g}\n\n${vs.map((v) => variantBody(pattern, v, 4)).join('\n')}`
    })
    .filter(Boolean)
    .join('\n')
  md += section('How others did it', howOthers)
  md += section('Use when', bullets(pattern.useWhen))
  md += section('Avoid when', bullets(pattern.avoidWhen))
  md += section('Accessibility', bullets(pattern.a11y))
  md += section('Why it works (rules)', rulesBlock(pattern.rules))
  md += section(
    'Build it',
    [
      pattern.uiSdk.length && `ui-sdk components to compose:\n\n${uiSdkList(pattern.uiSdk)}`,
      pattern.composedOf.length && `Built from these smaller patterns: ${pattern.composedOf.join(', ')}`,
      pattern.related.length && `Related patterns: ${pattern.related.join(', ')}`,
    ]
      .filter(Boolean)
      .join('\n\n'),
  )
  md += `${styleRolesMarkdown()}\n\n`
  md += `Page: ${SITE}/patterns/${pattern.slug}\n`
  return md
}

/** Combined brief from the Collect tray */
export function briefToMarkdown(items: { pattern: Pattern; variant: PatternVariant }[]): string {
  if (!items.length) return '# Design brief\n\nNothing collected yet.\n'
  const head = `# Design brief\n\nBuild the following ${items.length === 1 ? 'pattern' : `${items.length} patterns`}. Each section is self-contained.\n\n${bullets(items.map((i) => `${i.pattern.name}: ${i.variant.name} (${sourceName(i.variant.source)})`))}\n\n---\n\n`
  return head + items.map((i) => variantToMarkdown(i.pattern, i.variant)).join('\n---\n\n')
}

export function ruleToMarkdown(rule: DesignRule): string {
  let md = `# ${rule.title}\n\n> ${rule.principle}\n\nCategory: ${RULE_CATEGORY_LABELS[rule.category]}\n\n`
  md += section('Why it works', rule.rationale)
  md += section('How to apply', bullets(rule.howToApply))
  md += section('Pitfalls', bullets(rule.pitfalls))
  md += section('Checks an agent can verify', rule.checks.map((c) => `- [ ] ${c}`).join('\n'))
  if (rule.example) {
    md += section(
      'Example',
      `${rule.example.caption}\n\nGood:\n\n\`\`\`text\n${layoutToOutline(rule.example.good)}\n\`\`\`\n\nBad:\n\n\`\`\`text\n${layoutToOutline(rule.example.bad)}\n\`\`\``,
    )
  }
  md += section('Applies to', bullets(rule.appliesTo.map((s) => `${getPattern(s)?.name ?? s} (${s})`)))
  md += section('References', bullets(rule.references.map((r) => `[${r.label}](${r.url})`)))
  md += `Page: ${SITE}/rules/${rule.slug}\n`
  return md
}

/** A build plan for a whole product type: model, navigation, every screen with its wireframe, flows and rules. */
export function blueprintToMarkdown(bp: Blueprint): string {
  let md = `# Blueprint: ${bp.name}\n\n> ${bp.description}\n\n`
  md += `Domain: ${bp.domain}${bp.examples.length ? ` · Resembles: ${bp.examples.join(', ')}` : ''}\n\n`
  md += section('Entities', bullets(bp.entities))
  md += section('Navigation model', bp.navigationModel)
  md += section('Roles and permissions', bullets(bp.roles))
  const screens = bp.screens
    .map((s, i) => {
      const pats = s.patterns.map((slug) => {
        const p = getPattern(slug)
        return p ? `**${p.name}** (\`${slug}\`): ${p.description}${p.uiSdk.length ? ` ui-sdk: ${p.uiSdk.join(', ')}.` : ''}` : `\`${slug}\``
      })
      return [
        `### ${i + 1}. ${s.name}\n`,
        `${s.purpose}\n`,
        `\`\`\`text\n${layoutToOutline(s.layout)}\n\`\`\`\n`,
        pats.length ? `Patterns, in visual order:\n\n${bullets(pats)}\n` : '',
        s.states.length ? `States to design: ${s.states.join(', ')}\n` : '',
        s.notes.length ? `Enterprise notes:\n\n${bullets(s.notes)}\n` : '',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n')
  md += section('Screens', screens)
  md += section(
    'Flows',
    bp.flows
      .map((f) => `### ${f.name}\n\n${f.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}${f.patterns.length ? `\n\nPatterns: ${f.patterns.join(', ')}` : ''}\n`)
      .join('\n'),
  )
  md += section('Rules to verify', rulesBlock(bp.rules))
  md += `Page: ${SITE}/blueprints/${bp.slug}\n`
  return md
}

/** The named `## ` sections of a spec, with its title line, for copying one part of a page. */
export function pickSections(md: string, titles: string[]): string {
  const [head, ...parts] = md.split(/^## /m)
  const title = head.split('\n')[0]
  const keep = parts.filter((p) => titles.some((t) => p.startsWith(`${t}\n`)))
  return `${title}\n\n${keep.map((p) => `## ${p}`).join('').trim()}\n`
}

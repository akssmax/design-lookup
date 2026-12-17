import type { WireNode } from '#/lib/types'

const STOP = new Set(['with', 'that', 'this', 'from', 'your', 'area', 'part', 'item', 'items', 'button', 'field', 'panel', 'group'])
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

/** Type predicates for part names that don't match any label or note, e.g. "Results table" → table. */
const KEYWORDS: [RegExp, (n: WireNode) => boolean][] = [
  [/active|selected|current/, (n) => (n.t === 'chip' && !!n.active) || (n.t === 'text' && n.tone === 'accent') || n.t === 'tabs'],
  [/section|group label|heading/, (n) => n.t === 'text' && (n.size === 'xs' || n.tone === 'muted') && !!n.label],
  [/\bsearch/, (n) => n.t === 'input' && (n.icon === 'search' || /search/i.test(n.placeholder ?? n.label ?? ''))],
  [/\btabs?\b|saved view|segmented/, (n) => n.t === 'tabs'],
  [/\btable|grid|spreadsheet|\brows?\b/, (n) => n.t === 'table'],
  [/\blist|feed|inbox|items|results|destinations|links/, (n) => n.t === 'list' || n.t === 'table'],
  [/\bpills?\b|chips?\b|tags?\b|tokens?\b|facet/, (n) => n.t === 'chip'],
  [/badge|status|count/, (n) => n.t === 'badge'],
  [/checkbox|check box|options/, (n) => n.t === 'checkbox'],
  [/\bradio/, (n) => n.t === 'radio'],
  [/switch|toggle/, (n) => n.t === 'switch'],
  [/avatar|people|assignee|member|user/, (n) => n.t === 'avatar'],
  [/panel|sidebar|side nav|rail|column/, (n) => (n.t === 'stack' || n.t === 'row') && n.frame === 'panel'],
  [/header|toolbar|top bar|bottom bar|app bar|footer|nav bar/, (n) => (n.t === 'stack' || n.t === 'row') && n.frame === 'bar'],
  [/modal|dialog|drawer|sheet|overlay|popover|menu|scrim/, (n) => n.t === 'overlay'],
  [/card/, (n) => (n.t === 'stack' || n.t === 'row') && n.frame === 'card'],
  [/primary|cta|submit|save|confirm/, (n) => n.t === 'button' && n.variant === 'primary'],
  [/button|action/, (n) => n.t === 'button'],
  [/input|field|text box|textarea|date|picker/, (n) => n.t === 'input'],
  [/progress|loading/, (n) => n.t === 'progress'],
  [/image|thumbnail|media|cover|illustration|chart|preview/, (n) => n.t === 'image'],
  [/divider|separator/, (n) => n.t === 'divider'],
  [/title|heading|headline/, (n) => n.t === 'text' && (n.size === 'lg' || n.size === 'xl')],
  [/icon/, (n) => n.t === 'icon' || (n.t === 'button' && n.variant === 'icon')],
]

function walk(node: WireNode, visit: (n: WireNode) => void) {
  visit(node)
  if ('children' in node) node.children.forEach((c) => walk(c, visit))
}

function texts(n: WireNode): string[] {
  const out: string[] = []
  if ('note' in n && n.note) out.push(n.note)
  if ('label' in n && n.label) out.push(n.label)
  if (n.t === 'input' && n.placeholder) out.push(n.placeholder)
  return out.map(norm).filter((s) => s.length >= 3)
}

const SURFACE = /\b(panel|drawer|sheet|dialog|modal|popover|menu|card)\b/
const SUB = /\b(header|title|body|content|footer|actions)\b/

/** The surface a part name like "Panel" or "Dialog footer" refers to: an overlay first, then a noted or framed panel. */
function surfaceOf(root: WireNode, all: WireNode[], word: string): WireNode | undefined {
  const overlay = all.find((n) => n.t === 'overlay')
  if (overlay && word !== 'card') return overlay
  const noted = all.find((n) => n !== root && 'note' in n && n.note && new RegExp(`\\b${word}`).test(n.note.toLowerCase()))
  if (noted) return noted
  const boxes = all.filter((n): n is WireNode & { t: 'stack' | 'row' } => (n.t === 'stack' || n.t === 'row') && n !== root)
  if (word === 'card') return boxes.find((n) => n.frame === 'card')
  return boxes.find((n) => !!n.w && (n.frame === 'panel' || n.frame === 'card')) ?? boxes.find((n) => n.frame === 'panel')
}

function scopedPart(root: WireNode, all: WireNode[], h: string): WireNode[] | undefined {
  const surface = h.match(SURFACE)?.[1]
  if (!surface) return undefined
  let scope = surfaceOf(root, all, surface)
  if (!scope) return undefined
  const sub = h.match(SUB)?.[1]
  if (!sub) return [scope]
  while ('children' in scope && scope.children.length === 1 && 'children' in scope.children[0]) scope = scope.children[0]
  if (!('children' in scope) || scope.children.length < 2) return [scope]
  const kids = scope.children.filter((c) => c.t !== 'spacer' && c.t !== 'divider')
  if (sub === 'header' || sub === 'title') return [kids[0]]
  if (sub === 'footer' || sub === 'actions') return [kids[kids.length - 1]]
  const grown = kids.find((c) => 'grow' in c && c.grow)
  if (grown) return [grown]
  // a body made of loose siblings between header and footer is outlined as one block
  return kids.length > 2 ? kids.slice(1, -1) : [kids[kids.length - 1]]
}

/**
 * Nodes to outline for a part name or note. Tries, in order: an exact note/label match,
 * a label that contains (or is contained in) the part name, then a type keyword.
 */
export function findHighlightTargets(root: WireNode, highlight: string | undefined): Set<WireNode> {
  const hits = new Set<WireNode>()
  if (!highlight) return hits
  const h = norm(highlight)
  if (!h) return hits
  const all: WireNode[] = []
  walk(root, (n) => all.push(n))

  for (const n of all) if (texts(n).includes(h)) hits.add(n)
  if (hits.size) return hits

  for (const n of all) if (texts(n).some((t) => h.includes(t) || t.includes(h))) hits.add(n)
  if (hits.size) return hits

  const scoped = scopedPart(root, all, h)
  if (scoped) return new Set(scoped)

  const words = h.split(' ').filter((w) => w.length >= 4 && !STOP.has(w))
  let best = 0
  for (const n of all) {
    const nt = texts(n).join(' ').split(' ')
    const score = words.filter((w) => nt.some((t) => t === w || t === `${w}s` || `${t}s` === w)).length
    if (score > best) {
      best = score
      hits.clear()
    }
    if (score && score === best) hits.add(n)
  }
  if (hits.size) return hits

  if (/footer|bottom/.test(h) && root.t === 'stack') {
    const last = root.children[root.children.length - 1]
    if (last && root.children.length > 1 && (last.t === 'row' || last.t === 'stack')) return new Set([last])
  }

  for (const [re, pred] of KEYWORDS) {
    if (!re.test(h)) continue
    for (const n of all) if (pred(n)) hits.add(n)
    if (hits.size) return hits
  }
  return hits
}

/** Parts that name a region (a dialog's body) rather than one control: every target belongs to them. */
export const isRegionPart = (part: string) => SURFACE.test(norm(part)) && /\b(body|content)\b/.test(norm(part))

const kids = (n: WireNode): WireNode[] => ('children' in n && Array.isArray(n.children) ? n.children : [])
const same = (a: WireNode, b: WireNode) => JSON.stringify(a) === JSON.stringify(b)

function collectNotes(n: WireNode, out: WireNode[] = []) {
  if ('note' in n && n.note) out.push(n)
  kids(n).forEach((c) => collectNotes(c, out))
  return out
}

function pathTo(root: WireNode, target: WireNode, path: number[] = []): number[] | undefined {
  if (root === target) return path
  const k = kids(root)
  for (let i = 0; i < k.length; i++) {
    const p = pathTo(k[i], target, [...path, i])
    if (p) return p
  }
  return undefined
}

function counterparts(from: WireNode, to: WireNode, nodes: WireNode[]): WireNode[] {
  return nodes
    .map((n) => pathTo(from, n)?.reduce<WireNode | undefined>((at, i) => (at ? kids(at)[i] : undefined), to))
    .filter((n): n is WireNode => !!n && n !== to)
}

/**
 * The nodes that make a good and a bad example differ, for outlining the one thing a rule is about.
 * Author notes win; otherwise the two trees are walked together down to the smallest differing nodes.
 */
export function diffNodes(good: WireNode, bad: WireNode): [WireNode[], WireNode[]] {
  const notes: [WireNode[], WireNode[]] = [collectNotes(good), collectNotes(bad)]
  if (notes[0].length || notes[1].length) {
    // a note on one side only marks the same spot in the other tree
    if (!notes[0].length) notes[0] = counterparts(bad, good, notes[1])
    if (!notes[1].length) notes[1] = counterparts(good, bad, notes[0])
    return notes
  }
  const a: WireNode[] = []
  const b: WireNode[] = []
  const walk = (x: WireNode, y: WireNode) => {
    if (same(x, y)) return
    const kx = kids(x)
    const ky = kids(y)
    const shell = (n: WireNode) => JSON.stringify({ ...n, children: undefined })
    if (x.t === y.t && kx.length && kx.length === ky.length && shell(x) === shell(y)) {
      kx.forEach((c, i) => walk(c, ky[i]))
      return
    }
    a.push(x)
    b.push(y)
  }
  walk(good, bad)
  // a whole-tree difference outlines everything, which says nothing: skip it
  if (a.length > 4 || a[0] === good) return [[], []]
  return [a, b]
}

import type { DesignRule, Tone, WireNode } from '#/lib/types'

/**
 * Builders for rule examples (good/bad wireframe pairs).
 *
 * House rules for every pair:
 * 1. Controlled comparison: build both sides from ONE function with `pair()`. Only the property the rule is
 *    about may change between `bad === false` and `bad === true`; everything else stays identical.
 * 2. Mark what differs with `mark(bad, note, node)`. The note is attached on the bad side only.
 * 3. The good side must pass every published rule: one primary action at most, a clear type ladder
 *    (title → body → meta), spacing from the Gap scale, one shared left edge, no empty or filler regions.
 * 4. Real, specific content (names, amounts, statuses) from the situation where the rule really bites.
 *    No grey filler bars: lists and tables render as bars, so use `item()` / `tableRows()` instead.
 */

export type Example = NonNullable<DesignRule['example']>

/** A controlled good/bad comparison built from one function. */
export const pair = (caption: string, build: (bad: boolean) => WireNode): Example => ({
  caption,
  good: build(false),
  bad: build(true),
})

const isBox = (n: WireNode): n is Extract<WireNode, { t: 'stack' | 'row' }> => n.t === 'stack' || n.t === 'row'

/** Tags the node that differs. Containers get the note directly; leaves are wrapped (on both sides). */
export const mark = (bad: boolean, note: string, node: WireNode): WireNode => {
  if (isBox(node) || node.t === 'grid' || node.t === 'overlay') return bad ? { ...node, note } : node
  return { t: 'stack', gap: 0, align: 'start', children: [node], ...(bad ? { note } : {}) }
}

// ── Text ladder ─────────────────────────────────────────────────────────────
export const display = (label: string): WireNode => ({ t: 'text', size: 'xl', label })
export const title = (label: string): WireNode => ({ t: 'text', size: 'lg', label })
export const heading = (label: string): WireNode => ({ t: 'text', size: 'md', label })
export const body = (label: string): WireNode => ({ t: 'text', size: 'sm', label })
export const meta = (label: string, tone: Tone = 'muted'): WireNode => ({ t: 'text', size: 'xs', tone, label })
export const txt = (label: string, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'sm', tone?: Tone): WireNode => ({ t: 'text', size, label, ...(tone ? { tone } : {}) })

// ── Controls ────────────────────────────────────────────────────────────────
export const primary = (label: string, w?: string): WireNode => ({ t: 'button', variant: 'primary', label, ...(w ? { w } : {}) })
export const secondary = (label: string): WireNode => ({ t: 'button', variant: 'secondary', label })
export const ghost = (label: string): WireNode => ({ t: 'button', variant: 'ghost', label })
export const link = (label: string): WireNode => ({ t: 'button', variant: 'link', label })
export const iconBtn = (): WireNode => ({ t: 'button', variant: 'icon' })
export const field = (label: string, placeholder?: string, icon?: 'search' | 'calendar' | 'chevron'): WireNode => ({
  t: 'input', label, ...(placeholder ? { placeholder } : {}), ...(icon ? { icon } : {}),
})
export const search = (placeholder: string): WireNode => ({ t: 'input', placeholder, icon: 'search', grow: true })
export const badge = (label: string, tone?: Tone): WireNode => ({ t: 'badge', label, ...(tone ? { tone } : {}) })
export const chip = (label: string, active = false): WireNode => ({ t: 'chip', label, ...(active ? { active } : {}) })
export const check = (label: string, on = false): WireNode => ({ t: 'checkbox', label, on })
export const toggle = (label: string, on = false): WireNode => ({ t: 'switch', label, on })
export const tabs = (items: string[], active = 0, style: 'underline' | 'pill' = 'underline'): WireNode => ({ t: 'tabs', items, active, style })

// ── Layout ──────────────────────────────────────────────────────────────────
type BoxOpts = Partial<Omit<Extract<WireNode, { t: 'stack' | 'row' }>, 't' | 'children'>>
export const stack = (children: WireNode[], o: BoxOpts = {}): WireNode => ({ t: 'stack', gap: 2, children, ...o })
export const row = (children: WireNode[], o: BoxOpts = {}): WireNode => ({ t: 'row', gap: 2, align: 'center', children, ...o })
export const between = (children: WireNode[], o: BoxOpts = {}): WireNode => row(children, { justify: 'between', ...o })
export const card = (children: WireNode[], o: BoxOpts = {}): WireNode => ({ t: 'stack', frame: 'card', pad: 3, gap: 2, children, ...o })
export const panel = (children: WireNode[], o: BoxOpts = {}): WireNode => ({ t: 'stack', frame: 'panel', pad: 2, gap: 2, children, ...o })
export const bar = (children: WireNode[], o: BoxOpts = {}): WireNode => ({ t: 'row', frame: 'bar', pad: 2, gap: 2, align: 'center', children, ...o })
export const grid = (cols: number | string, children: WireNode[], gap: 0 | 1 | 2 | 3 | 4 = 2): WireNode => ({ t: 'grid', cols, gap, children })
/** Right-aligned action row; pass ghost/secondary first and the single primary last. */
export const actions = (...buttons: WireNode[]): WireNode => row(buttons, { gap: 1, justify: 'end' })
/** A narrow phone-width screen. */
export const phone = (children: WireNode[], o: BoxOpts = {}): WireNode => card(children, { w: '240px', pad: 2, ...o })
export const spacer = (): WireNode => ({ t: 'spacer', grow: true })
export const divider = (): WireNode => ({ t: 'divider' })

// ── Content blocks ──────────────────────────────────────────────────────────
/** A list row with real content: leading avatar or icon, title, meta line and optional trailing node. */
export const item = (name: string, sub?: string, trailing?: WireNode, lead: 'avatar' | 'icon' | 'none' = 'avatar'): WireNode =>
  row(
    [
      ...(lead === 'avatar' ? [{ t: 'avatar', size: 'sm' } as WireNode] : lead === 'icon' ? [{ t: 'icon', size: 'sm' } as WireNode] : []),
      stack([body(name), ...(sub ? [meta(sub)] : [])], { gap: 0, grow: true }),
      ...(trailing ? [trailing] : []),
    ],
    { gap: 2 },
  )

/** A labelled table: header row in muted meta text, then body rows. Columns share a grid so edges align. */
export const tableRows = (header: string[], rows: (string | WireNode)[][], cols?: string): WireNode =>
  stack(
    [
      grid(cols ?? header.length, header.map((h) => meta(h)), 2),
      divider(),
      ...rows.map((r) => grid(cols ?? header.length, r.map((c) => (typeof c === 'string' ? body(c) : c)), 2)),
    ],
    { gap: 1 },
  )

/** A key/value line, e.g. "Due · Mar 3". */
export const kv = (k: string, v: string): WireNode => between([meta(k), body(v)])

import type { DesignRule } from '#/lib/types'
import { hierarchyRules } from './hierarchy'
import { gestaltRules } from './gestalt'
import { uxLawRules } from './ux-laws'
import { heuristicRules } from './heuristics'
import { layoutSpacingRules } from './layout-spacing'
import { typographyRules } from './typography'
import { colorContrastRules } from './color-contrast'
import { interactionRules } from './interaction'
import { accessibilityRules } from './accessibility'
import { contentRules } from './content'
import { ethicsRules } from './ethics'
import { craftRules } from './craft'

import { allPatterns } from '../patterns'

/** Owned by the Design Rules role: one import per rule-category file. */
const authored: DesignRule[] = [
  ...hierarchyRules,
  ...gestaltRules,
  ...uxLawRules,
  ...heuristicRules,
  ...layoutSpacingRules,
  ...typographyRules,
  ...colorContrastRules,
  ...interactionRules,
  ...accessibilityRules,
  ...contentRules,
  ...ethicsRules,
  ...craftRules,
]

/**
 * Rule ↔ pattern links have one source of truth: each pattern's `rules[]`. A rule's `appliesTo` is the list of
 * patterns that cite it, so every link shows on both pages. Authored `appliesTo` only sets the order (curated
 * links first). Rules that fewer than MIN_LINKS patterns cite keep a few authored links so their page isn't empty;
 * those are the only one-way links left, and only to patterns with room for a back-link (under PATTERN_RULE_CAP).
 */
const MIN_LINKS = 3
/** A pattern lists at most this many rules, so a fill link to a full pattern could never get its back-link. */
const PATTERN_RULE_CAP = 8
const patternSlugs = new Set(allPatterns.map((p) => p.slug))
const hasRoom = new Set(allPatterns.filter((p) => p.rules.length < PATTERN_RULE_CAP).map((p) => p.slug))
const citedBy = new Map<string, string[]>()
for (const p of allPatterns) for (const r of p.rules) citedBy.set(r, [...(citedBy.get(r) ?? []), p.slug])

export const allRules: DesignRule[] = authored.map((rule) => {
  const cited = citedBy.get(rule.slug) ?? []
  const curated = rule.appliesTo.filter((s) => patternSlugs.has(s))
  const linked = [...curated.filter((s) => cited.includes(s)), ...cited.filter((s) => !curated.includes(s))]
  const fill = curated.filter((s) => !linked.includes(s)).slice(0, Math.max(0, MIN_LINKS - linked.length)).filter((s) => hasRoom.has(s))
  return { ...rule, appliesTo: [...linked, ...fill] }
})

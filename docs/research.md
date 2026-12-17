# Competitor research (2026-12-17)

## Main finding
Mobbin, Refero and Nicelydone already run hosted **MCP servers** that serve screenshots to agents, behind paid plans. Nobody serves **structured, schematic pattern data compared across design systems and products**. That is our gap.

## Landscape
| Product | Content | Size | Price | Agent access | Cross-source compare |
|---|---|---|---|---|---|
| Mobbin | Screenshots/flows | 600k screens | $10–16/mo | MCP (Pro+), API (Team) | No |
| Refero | Screenshots + metadata | 145k screens, 12k flows | ~$15/mo | MCP + skill | No |
| Nicelydone | SaaS screenshots | 212k | Paid | MCP + OpenAPI | No |
| Page Flows | Screens + videos | 79k | $99/yr | None | No |
| ScreensDesign (formerly UI Sources) | iOS screens + revenue | 2.6k apps | Paid | Agent export | No |
| component.gallery | Links out to DS docs | 60 components / 95 DS | Free | None | Partial |
| patttterns | Curated pattern shots | 400+ | ? | None | No |
| ui-patterns.com | Written guidance | ~170 | Free / decks | None | No |
| checklist.design | Checklists | — | Freemium | Agent skill | No |
| 21st.dev / shadcn | Code components | 12k / registry | $0–6 | MCP | No |
| Design-system MCPs (Carbon, Primer, Atlassian, Ant, Spectrum) | One system each | 1 | Free | MCP | No |
| Stencil MCP | Markdown pattern specs | 37 | Free | MCP | No |

Material, Fluent, GOV.UK and Apple HIG have no official MCP or llms.txt.

## Opportunities
1. Compare one pattern across sources in a single structured response.
2. Serve task-level patterns, not single components.
3. Wireframes as JSON, which an agent can turn into any stack.
4. Map each pattern to the components a stack actually ships (ui-sdk first).
5. Free and open (`llms.txt`, `.md` pages, MCP), while the incumbents gate MCP behind a paywall.
6. Fill the gap for systems that have no agent access.
7. Shared human + agent sessions via ui-sdk's agent bridge and WebMCP (`document.modelContext`, origin trial).
8. Rules with checks, so an agent can "check my UI against pattern X" (v1.5).

## Risks
- **Legal**: no screenshots, logos or verbatim docs text. Use names only to describe a source and link to it. Don't scrape Mobbin or Refero.
- **Freshness**: store a source URL for every entry; re-check later.
- **Moat**: curation quality, the schema becoming a standard, distribution (MCP directories, registries, agent skills), and cross-source comparison.

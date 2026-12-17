# Design Lookup

A free, open library of UI patterns, the design rules behind them, and whole-app blueprints, built for people and coding agents alike.

Search a pattern ("filters", "empty state", "command palette") and compare how design systems (Material, Carbon, Atlassian, Fluent…) and real products (Linear, Stripe, Notion…) lay it out. Every layout is a **structured wireframe** (a small JSON layout DSL), so a person can browse it and an agent can read it and rebuild it in any stack. Every pattern links to **design rules** with concrete `checks` an agent can verify, and **blueprints** break whole product types (CRM, issue tracker, ERP…) into navigation → screens → patterns.

Other pattern libraries sell screenshots. Design Lookup gives away structured, cross-source pattern data through a JSON API, `llms.txt`, Markdown for every page, an MCP server, and in-browser WebMCP tools.

## Run it

```bash
npm install
```

```bash
npm run dev
```

The app runs at http://localhost:3000. Stack: TanStack Start (React 19) on Cloudflare Workers, Tailwind CSS v4, and [ui-sdk](https://ui-sdk.dev) for every interactive component. See `AGENTS.md` and `PLAN.md` for how the code is organised.

Check the search ranking with a few sample queries:

```bash
npx tsx scripts/search-check.ts
```

## Deploy

The app deploys to Cloudflare Workers with Wrangler (`wrangler.jsonc`). Log in once with `npx wrangler login`, then:

```bash
npm run deploy
```

That builds with Vite and runs `wrangler deploy`. Everything is static data bundled into the Worker: there are no bindings, secrets or databases to set up.

## Agent access

Every surface is free, needs no key, and sends `Access-Control-Allow-Origin: *`. Replace `https://design-lookup.example` with your deployment (or `http://localhost:3000` locally).

### MCP server

A stateless MCP server over Streamable HTTP at `/mcp`. Add it to Claude Code:

```bash
claude mcp add --transport http design-lookup https://design-lookup.example/mcp
```

Any MCP client that speaks Streamable HTTP works the same way: point it at `/mcp`.

| Tool | What it does |
|---|---|
| `search_patterns` | Typo-tolerant search over patterns, rules and blueprints. Filters: `category`, `source`, `kind` (system/product), `level`. |
| `get_pattern` | A whole pattern: plain explanation, parts, variations, every variant (anatomy, do/don't, wireframe), a11y, ui-sdk building blocks, rules. `format: markdown \| json`. |
| `compare_pattern` | One pattern across chosen sources side by side, e.g. `{ "slug": "filters", "sources": ["shopify", "carbon", "linear"] }`. |
| `get_rule` | A design rule with its rationale, how to apply it, and agent-checkable `checks`. |
| `get_blueprint` | A product type broken into entities, navigation model, roles, screens and flows. |
| `list_sources` | Design systems and products, with the ids to filter by. |
| `check_ui_against_rules` | Send a description or the HTML of a UI (plus the pattern slug, if you know it) and get back a checklist of the relevant rules' checks, plus problems spotted in the markup. |

A typical agent loop: `search_patterns` → `get_pattern` or `compare_pattern` → build → `check_ui_against_rules`.

### JSON and Markdown API

| Endpoint | Returns |
|---|---|
| `GET /api` | An index of the endpoints |
| `GET /api/search?q=&category=&source=&kind=&level=&limit=` | Patterns (with their matching variants), rules and blueprints, ranked |
| `GET /api/patterns` | Every pattern, summarised |
| `GET /api/patterns/:slug` | A full pattern as JSON, wireframes included as `WireNode` trees |
| `GET /api/patterns/:slug.md` | The same pattern as Markdown |
| `GET /api/rules`, `/api/rules/:slug`, `/api/rules/:slug.md` | Design rules |
| `GET /api/blueprints`, `/api/blueprints/:slug`, `/api/blueprints/:slug.md` | App blueprints |
| `GET /api/sources` | Design systems and products, with variant counts |

`kind` is `system` or `product`; `level` is `component`, `pattern`, `screen`, `flow` or `architecture`. Responses are cached for 5 minutes in browsers and an hour at the edge.

### llms.txt

- `/llms.txt`: an index of every pattern, rule and blueprint, linked to its `.md`, with a usage guide for agents.
- `/llms-full.txt`: the whole library as one Markdown file.

### In the browser (WebMCP)

The page registers tools with the browser's own agent through WebMCP (`document.modelContext`) where the browser supports it, and does nothing where it doesn't:

- `snapshot`, `query` and `act` from the ui-sdk agent bridge, so an agent can read and drive the page's components: type in the search field, toggle category and level filters, switch between systems and products, open the Collect tray.
- `search_design_lookup` searches the library directly and returns page paths.
- `open_design_lookup_page` opens a page, such as `/patterns/filters` or `/?q=kanban&kind=product`.

In the console, `window.designLookupAgent.snapshot()` shows what an agent sees.

## Content

Patterns, rules and blueprints are written in our own words, and wireframes are drawn from the layout DSL only. We don't copy design-system docs, screenshots, logos or brand artwork. Each variant links to the source's own page.

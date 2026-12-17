/**
 * Search results: every example renders the shared <SearchResults> with a system's skin and its own content.
 * Content is in search-results/data.ts; token sources are in skins/*.css.
 */
import { SearchResults } from './components/SearchResults'
import type { Hit, HitType, SortOpt } from './components/SearchResults'
import { CHANNELS_R, CODE, DOCS, DOC_ICON, FILES_R, GTYPES, GUIDANCE, LANGS, MSGS, OBJ, OBJ_ORDER, PAGES, REPOS_R, SPACES, fmtDate, longDate } from './search-results/data'
import { PEOPLE } from './_kit'
import './skins/notion.css'
import './skins/slack.css'
import './skins/salesforce.css'
import './skins/primer.css'
import './skins/govuk.css'

type P = { state?: string }

/* ── Help centre articles (ranked and faceted) ────────────────────────── */

const docHits: Hit[] = DOCS.map((d, i) => ({
  id: `doc${i}`,
  type: 'doc',
  title: d.title,
  location: d.path,
  snippet: d.snippet,
  meta: `${d.type} · Updated ${fmtDate(d.updated)} · ${d.views.toLocaleString('en-US')} views`,
  label: d.views >= 12000 ? 'Most viewed' : d.updated >= '2026-12-14' ? 'New' : undefined,
  icon: DOC_ICON[d.type],
  fields: { type: d.type, area: d.area },
  boost: d.views / 20000,
}))
const docSort: SortOpt[] = [
  { value: 'relevance', label: 'Most relevant' },
  { value: 'newest', label: 'Newest', by: (a, b) => DOCS[Number(b.id.slice(3))].updated.localeCompare(DOCS[Number(a.id.slice(3))].updated) },
  { value: 'views', label: 'Most viewed', by: (a, b) => DOCS[Number(b.id.slice(3))].views - DOCS[Number(a.id.slice(3))].views },
]

/** Ranked list: one relevance-ordered list of help articles with marked matches, snippets and labels. */
export function RankedList({ state }: P) {
  return <SearchResults skin="default" label="Search the help centre" query="refund" hits={docHits} pager="numbered" pageSize={5} state={state} emptyQuery="chargeback insurance" />
}

/** Faceted results page: type and area facets with counts beside the list, a sort and numbered pages. */
export function FacetedResultsPage({ state }: P) {
  return (
    <SearchResults
      skin="default"
      label="Search the help centre"
      query="refund"
      hits={docHits}
      facets={[
        { key: 'type', label: 'Content type', options: ['Guide', 'Tutorial', 'API reference', 'Policy', 'Changelog'] },
        { key: 'area', label: 'Product area', options: ['Payments', 'Billing', 'Developers', 'Accounts'] },
      ]}
      sort={docSort}
      pager="numbered"
      pageSize={4}
      state={state}
      emptyQuery="chargeback insurance"
    />
  )
}

/* ── Workspace: messages, files, channels, people (grouped and Slack) ─── */

const workTypes: HitType[] = [
  { key: 'msg', label: 'Messages', icon: 'message' },
  { key: 'file', label: 'Files', icon: 'file' },
  { key: 'channel', label: 'Channels', icon: 'hash' },
  { key: 'person', label: 'People', icon: 'user' },
]
const DAY: Record<string, string> = { today: 'Today', yesterday: 'Yesterday', week: 'This week', older: 'Older' }
const workHits: Hit[] = [
  ...MSGS.map((m, i) => ({ id: `m${i}`, type: 'msg', title: m.who, avatar: m.who, location: `#${m.ch} · ${m.when}`, snippet: m.text, fields: { from: m.who, in: `#${m.ch}`, date: DAY[m.day] } })),
  ...FILES_R.map((f, i) => ({ id: `f${i}`, type: 'file', title: f.name, icon: f.icon, meta: `Shared by ${f.owner} · ${f.when}`, fields: { from: f.owner } })),
  ...CHANNELS_R.map((c, i) => ({ id: `c${i}`, type: 'channel', title: `#${c.name}`, snippet: c.purpose, meta: `${c.members} members`, fields: { in: `#${c.name}` } })),
  ...PEOPLE.map((p, i) => ({ id: `p${i}`, type: 'person', title: p.name, avatar: p.name, snippet: p.role, meta: p.email })),
]

/** Grouped by type: tabs with live counts; All shows the top matches of each type with a See all link. */
export function GroupedByType({ state }: P) {
  return <SearchResults skin="default" label="Search Northwind" query="launch" hits={workHits} types={workTypes} all="All" groupMax={3} state={state} emptyQuery="offsite karaoke" />
}

/** Slack: a type list beside the results; From, In and Date chips narrow the messages. */
export function SlackSearchResults({ state }: P) {
  return (
    <SearchResults
      skin="slack"
      label="Search Northwind"
      query="launch"
      hits={workHits}
      types={workTypes}
      typeNav="side"
      chips={[
        { key: 'from', label: 'From', options: [...new Set(MSGS.map((m) => m.who))] },
        { key: 'in', label: 'In', options: CHANNELS_R.map((c) => `#${c.name}`) },
        { key: 'date', label: 'Date', options: ['Today', 'Yesterday', 'This week', 'Older'] },
      ]}
      sort={[
        { value: 'relevant', label: 'Most relevant' },
        { value: 'newest', label: 'Newest', by: (a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)) },
      ]}
      pager="numbered"
      pageSize={6}
      state={state}
      emptyQuery="offsite karaoke"
    />
  )
}

/* ── Salesforce: Top Results grouped by object ────────────────────────── */

const sfTypes: HitType[] = OBJ_ORDER.map((o) => ({ key: o, label: OBJ[o].label, icon: OBJ[o].icon, columns: OBJ[o].cols }))
const sfHits: Hit[] = OBJ_ORDER.flatMap((o) => OBJ[o].rows.map((r, i) => ({ id: `${o}${i}`, type: o, title: r[0], cells: r })))

/** Salesforce: a scope picker before the field; Top Results shows a table per object, most-used objects first. */
export function SalesforceTopResults({ state }: P) {
  return (
    <SearchResults
      skin="salesforce"
      label="Search Salesforce"
      query="harbor"
      hits={sfHits}
      types={sfTypes}
      all="Top results"
      scopes
      groupMax={3}
      state={state}
      emptyQuery="vandelay"
    />
  )
}

/* ── GitHub: code search ──────────────────────────────────────────────── */

const ghTypes: HitType[] = [
  { key: 'code', label: 'Code', icon: 'code' },
  { key: 'repo', label: 'Repositories', icon: 'book' },
  { key: 'issue', label: 'Issues', icon: 'circleDot' },
]
const ghHits: Hit[] = [
  ...CODE.map((c, i) => ({ id: `code${i}`, type: 'code', title: c.path, location: c.repo, code: c.lines, meta: `${c.lang} · indexed ${c.indexed} days ago`, fields: { language: c.lang } })),
  ...REPOS_R.map((r, i) => ({ id: `repo${i}`, type: 'repo', title: r, snippet: ['Storefront and checkout, debounce helpers included', 'Payments, webhooks and search API', 'Design tokens and the watch-and-rebuild scripts', 'Event pipelines and dedupe jobs'][i], meta: ['TypeScript', 'Go', 'TypeScript', 'Python'][i], fields: { language: ['TypeScript', 'Go', 'TypeScript', 'Python'][i] } })),
  { id: 'issue0', type: 'issue', title: 'Search box fires a request on every keystroke', location: `northwind/web ${'#'}1204`, snippet: 'Add a debounce of about 250 ms before querying.', meta: `Closed · fixed by ${'#'}1211`, fields: { language: 'TypeScript' } },
  { id: 'issue1', type: 'issue', title: 'Reindex runs several times after bulk import', location: `northwind/api ${'#'}877`, snippet: 'Debounce reindexing so bursts of writes cost one pass.', meta: 'Open · 3 comments', fields: { language: 'Go' } },
]

/** GitHub: result types and languages in a sidebar; picking a language writes language: into the query. */
export function GithubCodeSearchResults({ state }: P) {
  return (
    <SearchResults
      skin="primer"
      label="Search code"
      query="debounce"
      hits={ghHits}
      types={ghTypes}
      typeNav="side"
      facets={[{ key: 'language', label: 'Languages', options: LANGS, qualifier: true }]}
      sort={[
        { value: 'best', label: 'Best match' },
        { value: 'indexed', label: 'Recently indexed', by: (a, b) => (CODE[Number(a.id.slice(4))]?.indexed ?? 99) - (CODE[Number(b.id.slice(4))]?.indexed ?? 99) },
      ]}
      state={state}
      emptyQuery="leftpad"
    />
  )
}

/* ── GOV.UK: site search finder ───────────────────────────────────────── */

const govHits: Hit[] = GUIDANCE.map((g, i) => ({
  id: `g${i}`,
  type: 'doc',
  title: g.title,
  snippet: g.desc,
  meta: `${g.type} · Updated: ${longDate(g.updated)}`,
  fields: { type: g.type },
}))

/** GOV.UK: a labelled box with a Search button, filters in "Filter and sort", a document list and next/previous links. */
export function GovukSiteSearch({ state }: P) {
  return (
    <SearchResults
      skin="govuk"
      label="Search GOV.UK"
      query="self assessment"
      submit="Search"
      hits={govHits}
      facets={[{ key: 'type', label: 'Content type', options: GTYPES }]}
      facetPlace="expander"
      sort={[
        { value: 'relevance', label: 'Relevance' },
        { value: 'newest', label: 'Updated (newest)', by: (a, b) => GUIDANCE[Number(b.id.slice(1))].updated.localeCompare(GUIDANCE[Number(a.id.slice(1))].updated) },
        { value: 'oldest', label: 'Updated (oldest)', by: (a, b) => GUIDANCE[Number(a.id.slice(1))].updated.localeCompare(GUIDANCE[Number(b.id.slice(1))].updated) },
      ]}
      pager="prevnext"
      pageSize={4}
      listPart="Document list"
      subscribe="Get emails about this search"
      head={
        <div className="border-b border-(--line) px-5 pt-4 pb-3">
          <p className="text-sm text-(--ink-2)">Home</p>
          <h1 className="mt-1 text-3xl font-bold">Search</h1>
        </div>
      }
      state={state}
      emptyQuery="dog licence"
    />
  )
}

/* ── Notion: search window ────────────────────────────────────────────── */

const pageHits: Hit[] = PAGES.map((p, i) => ({
  id: `pg${i}`,
  type: 'page',
  title: p.title,
  icon: 'doc',
  location: `${p.space} / ${p.parent}`,
  snippet: p.excerpt,
  meta: `Edited ${p.when} by ${p.by}`,
  label: p.views >= 300 ? 'Most viewed' : p.when.includes('ago') || p.when === 'Yesterday' ? 'Recently edited' : undefined,
  fields: { space: p.space, by: p.by, date: p.when.includes('ago') || p.when === 'Yesterday' ? 'Past week' : 'Older' },
  boost: p.views / 400,
}))

/** Notion: ⌘P opens a search window over the page, with an Ask AI entry, filter chips and labelled results. */
export function NotionSearchWindow({ state }: P) {
  return (
    <SearchResults
      skin="notion"
      label="Search or ask a question"
      query="launch plan"
      hits={pageHits}
      window
      chips={[
        { key: 'space', label: 'In', options: SPACES },
        { key: 'by', label: 'Edited by', options: [...new Set(PAGES.map((p) => p.by))] },
        { key: 'date', label: 'Date', options: ['Past week', 'Older'] },
      ]}
      head={
        <>
          <span className="text-2xl font-bold">Holiday launch plan</span>
          <span className="text-sm text-(--ink-2)">Everything that ships before the storefront banner goes live on December 20.</span>
          <span className="text-sm text-(--ink-2)">Owners: Maya Chen (design), Priya Raman (checkout), Sam Okafor (support).</span>
        </>
      }
      state={state}
      emptyQuery="offsite karaoke"
    />
  )
}

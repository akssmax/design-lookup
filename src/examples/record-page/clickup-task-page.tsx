import { useState } from 'react'
import type { ReactNode } from 'react'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Textarea } from '@ui-sdk/react/textarea'
import { Input } from '@ui-sdk/react/input'
import { FileInput, FileInputDropzone, FileInputItem, FileInputList, FileInputTrigger, formatFileSize } from '@ui-sdk/react/file-input'
import { Ava, Btn, I, IconBtn, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import { CANDIDATES, Chip, CuRoot, EXP_C, Flag, LIST, StatusPill } from '../_clickup'
import type { StatusName } from '../_clickup'
import { Empty, PropertyList } from '../components/PropertyList'

const C = CANDIDATES[0]

function Stars({ n, label }: { n: number; label: string }) {
  return (
    <span role="img" aria-label={`${label}: ${n} of 5`} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <I key={i} name="star" size={14} className={i <= n ? 'cu-star' : 'text-line-strong'} />
      ))}
    </span>
  )
}

function Section({ title, part, meta, action, children }: { title: string; part?: string; meta?: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <section data-part={part} className="flex flex-col gap-2">
      <header className="flex items-center gap-2">
        <h3 className="text-sm font-semibold">{title}</h3>
        {meta && <span className="text-xs text-ink-3">{meta}</span>}
        <span className="ms-auto">{action}</span>
      </header>
      {children}
    </section>
  )
}

function Tick({ label, checked, onChange }: { label: string; checked: boolean; onChange: (c: boolean) => void }) {
  return (
    <label className="flex min-h-8 items-center gap-2 rounded-(--radius-sm) px-1 hover:bg-(--cu-hover)">
      <Checkbox checked={checked} onCheckedChange={(c) => onChange(c === true)} className="size-4">
        <CheckboxIndicator>
          <I name="check" size={12} strokeWidth={2} />
        </CheckboxIndicator>
      </Checkbox>
      <span className={cx('text-sm', checked && 'text-ink-3 line-through')}>{label}</span>
    </label>
  )
}

const LOOP = ['Recruiter screen', 'Technical interview', 'Design systems pairing', 'Team lunch']
/** who runs each step of the loop */
const LOOP_OWNER = ['Maya Chen', 'Jonas Weber', 'Lena Novak', 'Sam Okafor']
const SUBTASKS: { name: string; who: string; due: string; done: boolean }[] = [
  { name: 'Send take-home brief', who: 'Jonas Weber', due: 'Dec 12', done: true },
  { name: 'Collect interview scorecards', who: 'Maya Chen', due: 'Dec 19', done: false },
]

type Event = { who: string; what: ReactNode; time: string; comment?: string }
const FEED: [string, Event[]][] = [
  [
    'Dec 8',
    [
      { who: 'Jonas Weber', what: 'created this task from the careers form', time: '9:12 am' },
      { who: 'Jonas Weber', what: <>changed status from <Inline s="Applied" /> to <Inline s="Screening" /></>, time: '4:40 pm' },
    ],
  ],
  [
    'Dec 12',
    [
      { who: 'Maya Chen', what: 'commented', time: '11:05 am', comment: 'Portfolio is strong on accessibility work. Let’s add a design systems pairing to the loop.' },
      { who: 'Jonas Weber', what: <>changed status from <Inline s="Screening" /> to <Inline s="Interview" /></>, time: '2:18 pm' },
    ],
  ],
  [
    'Today',
    [{ who: 'Sam Okafor', what: 'attached interview-notes.pdf', time: '10:02 am' }],
  ],
]

function Inline({ s }: { s: StatusName }) {
  return <StatusPill name={s} className="h-5 px-1.5 align-middle" />
}

const RAIL: [string, IconName][] = [
  ['Activity', 'clock'],
  ['Comments', 'chat'],
  ['Links', 'link'],
  ['Docs', 'doc'],
  ['More', 'more'],
]

export function ClickupTaskPage() {
  const [subs, setSubs] = useState(SUBTASKS.map((s) => s.done))
  const [status, setStatus] = useState<StatusName>(C.status)
  return (
    <CuRoot className="flex flex-col">
      <header className="flex h-11 min-w-0 shrink-0 items-center gap-1 border-b border-line px-3">
        <nav data-part="Breadcrumb nav" aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1 text-xs text-ink-2">
          <a href="#" onClick={prevent} className="hidden shrink-0 hover:text-ink @xl:inline">
            Hiring
          </a>
          <I name="chevronRight" size={12} className="hidden shrink-0 text-ink-3 @xl:inline" />
          <a href="#" onClick={prevent} className="min-w-0 truncate hover:text-ink">
            {LIST}
          </a>
          <I name="chevronRight" size={12} className="shrink-0 text-ink-3" />
          <span aria-current="page" className="shrink-0 font-medium text-ink">
            {C.id}
          </span>
        </nav>
        <span className="hidden @xl:contents"><IconBtn label="Previous task" icon="chevronLeft" size="sm" /></span>
        <span className="hidden @xl:contents"><IconBtn label="Next task" icon="chevronRight" size="sm" /></span>
        <div className="ms-auto flex items-center gap-1">
          <span className="hidden @4xl:contents"><Btn variant="ghost" size="sm" icon="sparkle">
            Ask
          </Btn></span>
          <span className="hidden @4xl:contents"><Btn variant="ghost" size="sm" icon="zap">
            Automate
          </Btn></span>
          <Btn variant="outline" size="sm" icon="users" aria-label="Share">
            <span className="hidden @md:inline">Share</span>
          </Btn>
          <span className="hidden @2xl:contents"><IconBtn label="Notifications" icon="bell" size="sm" /></span>
          <IconBtn label="More actions" icon="more" size="sm" />
          <span className="hidden @2xl:contents"><IconBtn label="Add to favorites" icon="star" size="sm" /></span>
          <span className="hidden @2xl:contents"><IconBtn label="Switch to side panel" icon="sidebar" size="sm" /></span>
          <IconBtn label="Close task" icon="x" size="sm" />
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <main className="flex min-w-0 flex-1 flex-col gap-6 overflow-auto px-4 py-4 @3xl:px-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Btn variant="outline" size="sm" icon="person">
                Candidate
                <I name="chevronDown" size={12} />
              </Btn>
              <a href="#subtasks" onClick={prevent} className="flex items-center gap-1 text-xs text-ink-3 hover:text-ink">
                <I name="git" size={12} />2 subtasks
              </a>
            </div>
            <h1 className="text-2xl font-semibold">{C.name}</h1>
            <p className="flex flex-wrap items-center gap-1 text-sm text-ink-3">
              <I name="sparkle" size={14} className="text-accent" />
              Ask AI for an
              <a href="#" onClick={prevent} className="text-(--cu-link) hover:underline">
                interview plan
              </a>
              , a
              <a href="#" onClick={prevent} className="text-(--cu-link) hover:underline">
                summary
              </a>
              or an
              <a href="#" onClick={prevent} className="text-(--cu-link) hover:underline">
                offer letter
              </a>
            </p>
          </div>

          <div data-part="Property grid">
            <PropertyList
              items={[
                {
                  label: 'Status',
                  icon: 'circleHalf',
                  value: (
                    <>
                      <StatusPill name={status} />
                      <IconBtn label="Mark complete" icon="check" size="sm" onClick={() => setStatus('Hired')} className="size-6 border-line" />
                    </>
                  ),
                },
                {
                  label: 'Assignees',
                  icon: 'users',
                  value: (
                    <>
                      <Ava name={C.owner} size="xs" />
                      <Ava name="Maya Chen" size="xs" />
                    </>
                  ),
                },
                {
                  label: 'Dates',
                  icon: 'calendar',
                  value: (
                    <span className="flex items-center gap-1 text-xs">
                      Dec 8 <I name="arrowRight" size={12} className="text-ink-3" />
                      <span className="cu-late font-medium">
                        {C.due}
                        <span className="sr-only"> (overdue)</span>
                      </span>
                    </span>
                  ),
                },
                { label: 'Priority', icon: 'flag', value: <Flag level={C.priority} /> },
                {
                  label: 'Track time',
                  icon: 'clock',
                  value: (
                    <Btn variant="ghost" size="sm" icon="play" className="-ms-2">
                      Start
                    </Btn>
                  ),
                },
                {
                  label: 'Tags',
                  icon: 'tag',
                  value: (
                    <>
                      <Chip c="teal">referral</Chip>
                      <Chip c="blue">frontend</Chip>
                    </>
                  ),
                },
              ]}
            />
          </div>

          <Section title="Description">
            <p className="max-w-prose text-sm text-ink-2">
              Six years on design-system-heavy React apps, most recently leading accessibility work on a checkout. Referred by Lena. Wants a hybrid role, two days in the
              Lisbon office.
            </p>
          </Section>

          <Section title="Fields" part="Fields list">
            <PropertyList
              columns={1}
              items={[
                { label: 'Experience', icon: 'chartBar', value: <Chip c={EXP_C[C.exp]}>{C.exp}</Chip> },
                {
                  label: 'CV',
                  icon: 'link',
                  value: (
                    <a href="#" onClick={prevent} className="truncate text-xs text-(--cu-link) hover:underline">
                      {C.cv}
                    </a>
                  ),
                },
                { label: 'Skills rating', icon: 'star', value: <Stars n={C.scores[1]} label="Skills rating" /> },
                { label: 'Salary ask', icon: 'wallet', value: <span className="text-xs tabular-nums">{C.salary}</span> },
                { label: 'Location', icon: 'map', value: <span className="text-xs">Lisbon, Portugal</span> },
                { label: 'Offer sent', icon: 'checkCircle', value: <Empty>Not yet</Empty> },
              ]}
              hidden={[
                { label: 'Phone screen notes', icon: 'note' },
                { label: 'Sentiment', icon: 'smile' },
                { label: 'Notice period', icon: 'clock' },
                { label: 'Visa needed', icon: 'globe' },
              ]}
            />
          </Section>

          <Section title="Subtasks" part="Subtasks" meta={`${subs.filter(Boolean).length}/${subs.length}`} action={<Btn variant="ghost" size="sm" icon="plus">Add subtask</Btn>}>
            <div id="subtasks" className="rounded-(--radius) border border-line">
              {SUBTASKS.map((s, i) => (
                <div key={s.name} className="flex items-center gap-2 border-b border-line pe-3 ps-2 last:border-b-0">
                  <span className="min-w-0 flex-1">
                    <Tick label={s.name} checked={subs[i]} onChange={(c) => setSubs((v) => v.map((x, j) => (j === i ? c : x)))} />
                  </span>
                  <Ava name={s.who} size="xs" />
                  <span className="w-12 text-xs text-ink-2">{s.due}</span>
                </div>
              ))}
            </div>
          </Section>

          <Tabs defaultValue="related">
            <TabsList aria-label="Relationships" className="flex gap-4 border-b border-line">
              {['Related', 'Linked docs'].map((t) => (
                <TabsTab key={t} value={t === 'Related' ? 'related' : 'docs'} className="-mb-px h-8 border-0 border-b-2 border-transparent bg-transparent px-0 text-sm font-medium text-ink-2 data-selected:border-ink data-selected:text-ink">
                  {t}
                </TabsTab>
              ))}
            </TabsList>
            <TabsPanel value="related" className="flex items-center gap-2 py-3 text-sm text-ink-3">
              No tasks or docs related.
              <Btn variant="ghost" size="sm" icon="link">
                Relate
              </Btn>
            </TabsPanel>
            <TabsPanel value="docs" className="py-3 text-sm text-ink-3">
              Interview guide · Frontend
            </TabsPanel>
          </Tabs>

          <Checklist />


          <Attachments />
        </main>

        <ActivityColumn className="hidden w-80 border-s @4xl:flex" />

        <nav aria-label="Task panels" className="hidden w-12 shrink-0 flex-col items-center gap-1 border-s border-line py-2 @xl:flex">
          {RAIL.map(([l, icon], i) => (
            <a
              key={l}
              href="#"
              onClick={prevent}
              aria-label={l}
              aria-current={i === 0 ? 'true' : undefined}
              data-active={i === 0 ? '' : undefined}
              className="grid size-8 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted data-active:bg-accent-soft data-active:text-accent"
            >
              <I name={icon} size={16} />
            </a>
          ))}
        </nav>
      </div>
    </CuRoot>
  )
}

/* ── Sections that also stand alone as their own variants ─────────────── */

export function Checklist({ title = 'Interview loop' }: { title?: string }) {
  const [items, setItems] = useState<{ name: string; done: boolean; who?: string }[]>(LOOP.map((name, i) => ({ name, done: i < 2, who: LOOP_OWNER[i] })))
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const done = items.filter((x) => x.done).length
  return (
    <section className="flex flex-col gap-2">
      <header data-part="Checklist header" className="flex items-center gap-2">
        <I name="checklist" size={16} className="text-ink-3" />
        <h3 className="text-sm font-semibold">{title}</h3>
        <span data-part="Progress count" className="text-xs text-ink-3">
          {done}/{items.length}
        </span>
        <span className="ms-auto">
          <IconBtn label="Checklist options" icon="more" size="sm" />
        </span>
      </header>
      <div role="progressbar" aria-label={`${title} progress`} aria-valuenow={done} aria-valuemin={0} aria-valuemax={items.length} className="h-1 overflow-hidden rounded-full bg-muted">
        <div data-cu-c="green" className="cu-solid h-full w-full origin-left transition-transform motion-reduce:transition-none" style={{ transform: `scaleX(${items.length ? done / items.length : 0})` }} />
      </div>
      <div>
        {items.map((x, i) => (
          <div key={x.name} data-part="Checklist item" className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <Tick label={x.name} checked={x.done} onChange={(c) => setItems((v) => v.map((y, j) => (j === i ? { ...y, done: c } : y)))} />
            </div>
            {x.who && (
              <span data-part="Item assignee" className="shrink-0">
                <Ava name={x.who} size="xs" />
              </span>
            )}
          </div>
        ))}
      </div>
      {adding ? (
        <Input
          autoFocus
          data-part="Add item"
          aria-label="New checklist item"
          placeholder="Item name, press Enter to add"
          value={name}
          onChange={(e) => setName(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && name.trim()) {
              setItems((v) => [...v, { name: name.trim(), done: false }])
              setName('')
            }
            if (e.key === 'Escape') setAdding(false)
          }}
          onBlur={() => setAdding(false)}
          className="h-8 text-sm"
        />
      ) : (
        <span className="self-start">
          <Btn variant="ghost" size="sm" icon="plus" data-part="Add item" onClick={() => setAdding(true)} className="text-ink-3">
            Add item
          </Btn>
        </span>
      )}
    </section>
  )
}

const FILES = [
  [C.cv, 'PDF · 212 KB'],
  ['interview-notes.pdf', 'PDF · 48 KB'],
]

function Tile({ name, meta }: { name: string; meta: string }) {
  return (
    <a data-part="Attachment tile" href="#" onClick={prevent} className="flex min-w-0 items-center gap-2 rounded-(--radius) border border-line bg-surface p-2 hover:bg-(--cu-hover)">
      <span data-cu-c="red" className="cu-chip grid size-8 shrink-0 place-items-center rounded-(--radius-sm)">
        <I name="file" size={16} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-xs font-medium">{name}</span>
        <span className="block text-xs text-ink-3">{meta}</span>
      </span>
    </a>
  )
}

export function Attachments() {
  return (
    <FileInput multiple>
      <section className="flex flex-col gap-2">
        <header className="flex items-center gap-2">
          <h3 className="text-sm font-semibold">Attachments</h3>
          <span className="text-xs text-ink-3">{FILES.length}</span>
          <span className="ms-auto flex items-center gap-1">
            <IconBtn label="Download all" icon="download" size="sm" data-part="Download all" />
            <FileInputTrigger data-part="Attach file" className="inline-flex h-7 items-center gap-1.5 rounded-(--radius-sm) border-0 bg-transparent px-2 text-xs font-medium text-ink-2 hover:bg-muted hover:text-ink">
              <I name="paperclip" size={14} />
              Attach file
            </FileInputTrigger>
          </span>
        </header>
        <div className="grid grid-cols-1 gap-2 @xl:grid-cols-3">
          {FILES.map(([n, meta]) => (
            <Tile key={n} name={n} meta={meta} />
          ))}
          <FileInputDropzone data-part="Drop zone" className="grid min-h-12 place-items-center rounded-(--radius) border border-dashed border-line-strong p-2 text-center text-xs text-ink-3 data-dragging:border-accent data-dragging:bg-accent-soft">
            Drop files here to attach
          </FileInputDropzone>
        </div>
        <FileInputList aria-label="Just added" className="grid grid-cols-1 gap-2 empty:hidden @xl:grid-cols-3">
          <FileInputItem>{({ file }: { file: File }) => <Tile name={file.name} meta={formatFileSize(file.size)} />}</FileInputItem>
        </FileInputList>
      </section>
    </FileInput>
  )
}

export function ActivityColumn({ className }: { className?: string }) {
  const [draft, setDraft] = useState('')
  return (
    <aside data-part="Activity column" aria-label="Activity" className={cx('shrink-0 flex-col bg-(--cu-subtle)', className)}>
      <header data-part="Activity header" className="flex h-11 shrink-0 items-center gap-1 border-b border-line px-3">
        <h2 className="text-sm font-semibold">Activity</h2>
        <span className="ms-auto" />
        <IconBtn label="Search activity" icon="search" size="sm" />
        <Btn variant="ghost" size="sm" icon="bell" aria-label="3 followers">
          3
        </Btn>
        <IconBtn label="Filter activity" icon="filter" size="sm" />
      </header>
      <ol className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-3 py-3">
        <li className="text-xs text-ink-3">Created Dec 8, 2026</li>
        {FEED.map(([day, items]) => (
          <li key={day} data-part="Date group" className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-ink-3">{day}</p>
            <ul className="flex flex-col gap-2">
              {items.map((e, i) => (
                <li key={i} data-part={e.comment ? undefined : 'Change entry'} className={cx('text-xs text-ink-2', e.comment && 'rounded-(--radius) border border-line bg-surface p-2')}>
                  <p className="flex items-start gap-1.5">
                    {e.comment && <Ava name={e.who} size="xs" />}
                    <span className="min-w-0 flex-1">
                      <span className="font-medium text-ink">{e.who}</span> {e.what}
                    </span>
                    <time className="shrink-0 text-ink-3">{e.time}</time>
                  </p>
                  {e.comment && <p className="mt-1 text-sm text-ink">{e.comment}</p>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <Tabs defaultValue="comment" data-part="Comment composer" className="shrink-0 border-t border-line bg-surface p-2">
        <TabsList aria-label="Message type" className="mb-1 flex gap-3">
          {['Comment', 'Post', 'Email'].map((t) => (
            <TabsTab key={t} value={t.toLowerCase()} className="h-7 border-0 bg-transparent px-0 text-xs font-medium text-ink-3 data-selected:text-ink">
              {t}
            </TabsTab>
          ))}
        </TabsList>
        {['comment', 'post', 'email'].map((t) => (
          <TabsPanel key={t} value={t} className="flex items-end gap-1">
            <Textarea
              aria-label={t === 'email' ? 'Email the candidate' : `Write a ${t}`}
              placeholder={t === 'email' ? 'Email Rhea…' : 'Mention @someone, or type / for commands'}
              value={draft}
              onChange={(e) => setDraft(e.currentTarget.value)}
              rows={2}
              className="min-h-14 flex-1 resize-none text-sm"
            />
            <IconBtn label="Send" icon="send" disabled={!draft.trim()} onClick={() => setDraft('')} />
          </TabsPanel>
        ))}
      </Tabs>
    </aside>
  )
}

/* ── Stand-alone variants ─────────────────────────────────────────────── */

export function ClickupTaskActivity() {
  return (
    <div data-skin="clickup" className="@container flex h-96 w-full max-w-md overflow-hidden rounded-(--radius) border border-line text-sm text-ink">
      <ActivityColumn className="flex w-full" />
    </div>
  )
}

export function ClickupTaskAttachments() {
  return (
    <div data-skin="clickup" className="@container w-full max-w-2xl rounded-(--radius) border border-line bg-surface p-4 text-sm text-ink">
      <Attachments />
    </div>
  )
}

export function ClickupTaskChecklist() {
  return (
    <div data-skin="clickup" className="w-full max-w-md rounded-(--radius) border border-line bg-surface p-4 text-sm text-ink">
      <Checklist />
    </div>
  )
}

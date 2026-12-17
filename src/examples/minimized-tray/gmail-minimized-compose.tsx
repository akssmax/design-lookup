/**
 * Pattern as seen in Gmail: a draft docks bottom-right over the inbox. Other drafts shrink to title bars to its left;
 * clicking one restores it and minimizes the open one. Full screen, pop-out and close sit in the title bar.
 */
import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { Ava, Btn, I, IconBtn, Tip, cx, prevent } from '../_kit'
import '../skins/material.css'

type Draft = { id: string; to: string; subject: string; body: string }

const DRAFTS: Draft[] = [
  { id: 'a', to: '', subject: '', body: '' },
  { id: 'b', to: 'team@northwind.io', subject: 'Holiday hours for the warehouse', body: 'Hi all,\n\nThe warehouse closes at 14:00 on Dec 24 and reopens Jan 2.' },
  { id: 'c', to: 'tomas@northwind.io', subject: 'Re: Q1 pricing review', body: 'Thanks Tomás, Thursday works. I’ll bring the new tiers.' },
]

const MAIL = [
  { from: 'Maya Chen', subject: 'Launch brief, final draft', snip: 'Two small changes to the timeline section…', date: '10:42', unread: true },
  { from: 'Dev Patel', subject: 'Customer call notes', snip: 'They want the export by end of January.', date: '09:15', unread: true },
  { from: 'Priya Raman', subject: 'Checkout bug is fixed', snip: 'Shipped in this morning’s release.', date: 'Dec 16', unread: false },
  { from: 'Sam Okafor', subject: 'Support rota for the holidays', snip: 'Please add your name by Friday.', date: 'Dec 16', unread: false },
  { from: 'Tomás Ortega', subject: 'Q1 pricing review', snip: 'Can we meet Thursday to go through tiers?', date: 'Dec 15', unread: false },
  { from: 'Aiko Tanaka', subject: 'November numbers', snip: 'Dashboard is updated, revenue up 8%.', date: 'Dec 14', unread: false },
  { from: 'Jonas Weber', subject: 'Offsite agenda', snip: 'Draft agenda attached, comments welcome.', date: 'Dec 13', unread: false },
  { from: 'Lena Novak', subject: 'Webhook retries', snip: 'Rate limits are live for all endpoints.', date: 'Dec 12', unread: false },
]

const title = (d: Draft) => d.subject.trim() || 'New message'
const LINE = 'h-9 flex-1 rounded-none border-0 bg-transparent px-0 text-sm shadow-none focus-visible:outline-none'

export function GmailMinimizedCompose({ state }: { state?: string }) {
  return <Compose key={state} minimized={state === 'Minimized'} />
}

function Compose({ minimized }: { minimized: boolean }) {
  const [drafts, setDrafts] = useState(DRAFTS)
  const [open, setOpen] = useState<string | null>(minimized ? null : 'a')
  const [full, setFull] = useState(false)
  const [note, setNote] = useState('')
  const current = drafts.find((d) => d.id === open)
  const parked = drafts.filter((d) => d.id !== open)

  const edit = (patch: Partial<Draft>) => setDrafts((all) => all.map((d) => (d.id === open ? { ...d, ...patch } : d)))
  const drop = (d: Draft, msg: string) => {
    setDrafts((all) => all.filter((x) => x.id !== d.id))
    if (open === d.id) {
      setOpen(null)
      setFull(false)
    }
    setNote(msg)
  }
  const compose = () => {
    const id = String(Date.now())
    setDrafts((all) => [...all, { id, to: '', subject: '', body: '' }])
    setOpen(id)
  }

  const panel = current && (
    <section
      aria-label={title(current)}
      data-part="Docked panel"
      className={cx(
        'pointer-events-auto flex flex-col overflow-hidden border border-line bg-surface shadow-(--shadow-pop)',
        full ? 'absolute inset-4 z-30 rounded-(--radius-sm)' : 'h-80 w-md max-w-full rounded-t-(--radius-sm) border-b-0',
      )}
    >
      <header className="flex h-10 shrink-0 items-center gap-0.5 bg-muted ps-4 pe-1">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">{title(current)}</h2>
        <IconBtn size="sm" label="Minimize" icon="minus" onClick={() => (setOpen(null), setFull(false))} />
        <IconBtn size="sm" label={full ? 'Exit full screen' : 'Full screen'} icon="expand" aria-pressed={full} onClick={() => setFull((f) => !f)} />
        <IconBtn size="sm" label="Pop out" icon="monitor" onClick={() => drop(current, `“${title(current)}” opened in its own window.`)} />
        <IconBtn size="sm" label="Save and close" icon="x" onClick={() => drop(current, `“${title(current)}” saved to Drafts.`)} />
      </header>
      <Field className="flex flex-row items-center gap-2 border-b border-line px-4">
        <FieldLabel className="text-sm text-ink-2">To</FieldLabel>
        <Input value={current.to} onValueChange={(to) => edit({ to })} className={LINE} />
      </Field>
      <Field className="flex flex-row items-center border-b border-line px-4">
        <FieldLabel className="sr-only">Subject</FieldLabel>
        <Input value={current.subject} onValueChange={(subject) => edit({ subject })} placeholder="Subject" className={LINE} />
      </Field>
      <Field className="flex min-h-0 flex-1 px-4 py-2">
        <FieldLabel className="sr-only">Message</FieldLabel>
        <Textarea value={current.body} onValueChange={(body) => edit({ body })} className="h-full min-h-0 w-full resize-none rounded-none border-0 bg-transparent p-0 text-sm" />
      </Field>
      <footer className="flex shrink-0 items-center gap-1 px-3 pb-3">
        <Btn variant="primary" icon="send" className="rounded-full px-5" onClick={() => drop(current, 'Message sent.')}>
          Send
        </Btn>
        <IconBtn label="Attach files" icon="paperclip" />
        <IconBtn label="Insert link" icon="link" />
        <span className="flex-1" />
        <IconBtn label="Discard draft" icon="trash" onClick={() => drop(current, 'Draft discarded.')} />
      </footer>
    </section>
  )

  return (
    <div data-skin="material" className="relative flex h-full flex-col overflow-hidden bg-paper text-ink">
      <header className="flex h-14 shrink-0 items-center gap-2 px-3">
        <IconBtn label="Main menu" icon="menu" />
        <span className="hidden text-base font-semibold @md:inline">Mail</span>
        <label className="relative mx-auto flex w-full max-w-xl items-center">
          <span className="sr-only">Search mail</span>
          <I name="search" className="pointer-events-none absolute start-4 text-ink-2" />
          <Input placeholder="Search mail" className="h-10 w-full rounded-full border-0 bg-muted ps-12 text-sm" />
        </label>
        <Ava name="Dev Patel" size="md" />
      </header>
      <div className="flex min-h-0 flex-1">
        <nav aria-label="Folders" className="hidden w-56 shrink-0 flex-col gap-1 px-3 pb-3 @3xl:flex">
          <Button onClick={compose} className="mb-2 flex h-14 w-36 items-center justify-start gap-3 rounded-(--radius) border-0 bg-accent-soft px-4 text-sm font-semibold text-ink hover:brightness-95">
            <I name="edit" />
            Compose
          </Button>
          {[
            ['Inbox', 'inbox', '2'],
            ['Starred', 'star', ''],
            ['Sent', 'send', ''],
            ['Drafts', 'doc', String(drafts.length)],
          ].map(([label, icon, n]) => (
            <a
              key={label}
              href="#"
              onClick={prevent}
              aria-current={label === 'Inbox' ? 'page' : undefined}
              data-active={label === 'Inbox' ? '' : undefined}
              className="flex h-8 items-center gap-3 rounded-full px-4 text-sm text-ink-2 hover:bg-muted data-active:bg-accent-soft data-active:font-semibold data-active:text-ink"
            >
              <I name={icon as 'inbox'} />
              <span className="flex-1">{label}</span>
              {n && <span className="text-xs tabular-nums">{n}</span>}
            </a>
          ))}
        </nav>
        <main className="flex min-h-0 min-w-0 flex-1 flex-col rounded-t-(--radius) bg-surface @3xl:me-3">
          <p role="status" className="flex h-8 shrink-0 items-center px-4 text-xs text-ink-2">
            {note || 'Inbox · 2 unread'}
          </p>
          <ul aria-label="Inbox" className="min-h-0 flex-1 overflow-auto">
            {MAIL.map((m) => (
              <li key={m.subject} className={cx('flex h-9 items-center gap-3 border-b border-line px-4 text-sm', m.unread ? 'font-semibold text-ink' : 'text-ink-2')}>
                <span className="w-24 shrink-0 truncate @lg:w-36">{m.from}</span>
                <span className="min-w-0 flex-1 truncate">
                  {m.subject}
                  <span className="hidden font-normal text-ink-2 @xl:inline"> – {m.snip}</span>
                </span>
                <span className="shrink-0 text-xs tabular-nums">{m.date}</span>
              </li>
            ))}
          </ul>
        </main>
      </div>

      {full && <div aria-hidden="true" className="absolute inset-0 z-20 bg-(--scrim)" />}
      <div className="pointer-events-none absolute inset-x-2 bottom-0 z-20 flex flex-wrap items-end justify-end gap-2 @md:inset-x-4">
        <div role="toolbar" aria-label="Minimized drafts" data-part="Tray bar" className="flex flex-wrap items-end justify-end gap-2">
          {parked.map((d) => (
            <div
              key={d.id}
              data-part="Minimized item"
              className="pointer-events-auto flex h-10 w-52 max-w-full items-center rounded-t-(--radius-sm) border border-b-0 border-line bg-muted pe-1 shadow-(--shadow-pop)"
            >
              <Tip label={`Restore ${title(d)}`}>
                <Button
                  onClick={() => (setOpen(d.id), setFull(false))}
                  className="flex h-10 min-w-0 flex-1 justify-start rounded-none border-0 bg-transparent ps-4 pe-2 text-sm font-semibold text-ink hover:bg-transparent"
                >
                  <span className="truncate">{title(d)}</span>
                </Button>
              </Tip>
              <IconBtn size="sm" label={`Save and close ${title(d)}`} icon="x" onClick={() => drop(d, `“${title(d)}” saved to Drafts.`)} />
            </div>
          ))}
        </div>
        {!full && panel}
      </div>
      {full && panel}
    </div>
  )
}

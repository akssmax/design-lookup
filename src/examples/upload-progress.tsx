import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Loading03Icon } from '@hugeicons/core-free-icons'
import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress'
import { FileInput, FileInputDropzone, FileInputTrigger, formatFileSize } from '@ui-sdk/react/file-input'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { createColumnHelper, tableFeatures, useTable } from '@tanstack/react-table'
import { Badge, Btn, Card, I, IconBtn, btn, cx } from './_kit'
import type { IconName } from './_kit'

/* ── simulated uploads ────────────────────────────────────────────────── */

type Status = 'queued' | 'uploading' | 'done' | 'error'
type Up = { id: string; name: string; size: number; pct: number; status: Status; failAt?: number; error?: string }

let seq = 0
const fromFile = (f: File): Up => ({ id: `f${++seq}`, name: f.name, size: f.size || 120_000, pct: 0, status: 'uploading' })

/** A list of uploads that advance on a timer. Files can fail at `failAt`, be canceled or retried. */
function useUploads(initial: Up[], parallel = 3) {
  const [items, setItems] = useState(initial)
  const active = items.some((u) => u.status === 'uploading' || u.status === 'queued')
  useEffect(() => {
    if (!active) return
    const t = setInterval(() => {
      setItems((list) => {
        let running = list.filter((u) => u.status === 'uploading').length
        return list.map((u) => {
          if (u.status === 'queued' && running < parallel) {
            running++
            return { ...u, status: 'uploading' }
          }
          if (u.status !== 'uploading') return u
          const step = Math.max(3, Math.round(4_000_000 / Math.max(u.size, 200_000)))
          const pct = Math.min(100, u.pct + Math.min(step, 14))
          if (u.failAt !== undefined && pct >= u.failAt) return { ...u, pct: u.failAt, status: 'error', error: u.error ?? 'Network connection lost' }
          return { ...u, pct, status: pct >= 100 ? 'done' : 'uploading' }
        })
      })
    }, 350)
    return () => clearInterval(t)
  }, [active, parallel])
  return {
    items,
    add: (files: File[]) => setItems((l) => [...l, ...files.map(fromFile)]),
    remove: (id: string) => setItems((l) => l.filter((u) => u.id !== id)),
    retry: (id: string) => setItems((l) => l.map((u) => (u.id === id ? { ...u, pct: 0, status: 'uploading', failAt: undefined, error: undefined } : u))),
    reset: () => setItems(initial),
  }
}

const MB = 1_000_000
const STATUS_WORD: Record<Status, string> = { queued: 'Waiting', uploading: 'Uploading', done: 'Uploaded', error: 'Failed' }

function Bar({ u, className }: { u: Up; className?: string }) {
  return (
    <Progress value={u.pct} aria-label={`Uploading ${u.name}`} data-part="Progress bar" className={cx('block min-w-0', className)}>
      <ProgressTrack className="h-1 rounded-full bg-muted">
        <ProgressIndicator /* design-lint-ignore width animates, no named Tailwind transition for it */ className={cx('rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none', u.status === 'error' ? 'bg-accent' : 'bg-ink')} />
      </ProgressTrack>
    </Progress>
  )
}

function StatusIcon({ u, size = 16 }: { u: Up; size?: number }) {
  if (u.status === 'uploading' || u.status === 'queued')
    return (
      u.status === 'uploading' ? (
        <HugeiconsIcon icon={Loading03Icon} size={size} strokeWidth={1.5} aria-hidden="true" className="shrink-0 animate-spin text-ink-2 motion-reduce:animate-none" />
      ) : (
        <I name="clock" size={size} className="shrink-0 text-ink-3" />
      )
    )
  return <I name={u.status === 'done' ? 'checkCircle' : 'alert'} size={size} className={u.status === 'error' ? 'text-accent' : 'text-ink'} />
}

/** Cancel while running, Retry after a failure, Remove when done. */
function RowAction({ u, up, size = 'sm' }: { u: Up; up: ReturnType<typeof useUploads>; size?: 'sm' | 'md' }) {
  if (u.status === 'error')
    return (
      <span data-part="Cancel or retry" className="flex shrink-0 items-center">
        <IconBtn size={size} label={`Retry ${u.name}`} icon="refresh" onClick={() => up.retry(u.id)} />
        <IconBtn size={size} label={`Remove ${u.name}`} icon="x" onClick={() => up.remove(u.id)} />
      </span>
    )
  return (
    <span data-part="Cancel or retry" className="flex shrink-0">
      <IconBtn size={size} label={u.status === 'done' ? `Remove ${u.name}` : `Cancel upload of ${u.name}`} icon={u.status === 'done' ? 'trash' : 'x'} onClick={() => up.remove(u.id)} />
    </span>
  )
}

function statusText(u: Up) {
  if (u.status === 'error') return u.error ?? 'Failed'
  if (u.status === 'done') return formatFileSize(u.size)
  if (u.status === 'queued') return `Waiting · ${formatFileSize(u.size)}`
  return `${u.pct}% · ${formatFileSize((u.size * u.pct) / 100)} of ${formatFileSize(u.size)}`
}

/** Drop zone + Browse, backed by ui-sdk FileInput. Picked files join the simulated queue. */
function Drop({ onFiles, hint, accept, className, children }: { onFiles: (f: File[]) => void; hint: string; accept?: string; className?: string; children?: React.ReactNode }) {
  return (
    <FileInput multiple accept={accept} value={[]} onValueChange={(files) => files.length && onFiles(files)} className="max-w-none gap-0">
      <FileInputDropzone
        data-part="Drop zone"
        className={cx(
          'flex flex-col items-center gap-1 rounded-(--radius) border border-dashed border-line-strong bg-paper px-4 py-5 text-center text-sm text-ink-2 data-dragging:border-accent data-dragging:bg-accent-soft',
          className,
        )}
      >
        {children ?? (
          <>
            <I name="upload" size={20} className="text-ink-3" />
            <span>
              Drag files here or <FileInputTrigger className="inline h-auto min-w-0 border-0 bg-transparent p-0 font-semibold text-ink underline underline-offset-2">browse</FileInputTrigger>
            </span>
          </>
        )}
        <span className="text-xs text-ink-3">{hint}</span>
      </FileInputDropzone>
    </FileInput>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Inline file list. Attachments stack under the drop zone inside a support-ticket form. */
export function InlineFileList() {
  const up = useUploads([
    { id: 'a', name: 'checkout-error.png', size: 1.8 * MB, pct: 100, status: 'done' },
    { id: 'b', name: 'har-capture-dec-16.har', size: 14.2 * MB, pct: 22, status: 'uploading' },
    { id: 'c', name: 'screen-recording.mov', size: 48 * MB, pct: 38, status: 'error', error: 'Over the 25 MB limit' },
  ])
  return (
    <Card className="w-full max-w-md p-4">
      <div className="mb-1 text-sm font-semibold">Attachments</div>
      <p className="mb-3 text-xs text-ink-3">Add screenshots or logs to help us reproduce the issue.</p>
      <Drop onFiles={up.add} hint="PNG, JPG, HAR or PDF · up to 25 MB each" />
      <ul aria-label="Attached files" className="mt-3 flex flex-col gap-2">
        {up.items.map((u) => (
          <li key={u.id} data-part="File row" className={cx('rounded-(--radius-sm) border px-3 py-2', u.status === 'error' ? 'border-accent' : 'border-line')}>
            <div className="flex items-center gap-2.5">
              <I name="file" size={16} className="text-ink-3" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm">{u.name}</div>
                <div data-part="File status" className={cx('flex items-center gap-1 text-xs', u.status === 'error' ? 'font-semibold text-ink' : 'text-ink-3')}>
                  {u.status === 'error' && <I name="alert" size={12} className="text-accent" />}
                  {u.status === 'done' && <I name="check" size={12} />}
                  {u.status === 'error' ? `Failed: ${u.error}` : statusText(u)}
                </div>
              </div>
              <RowAction u={u} up={up} />
            </div>
            {u.status === 'uploading' && <Bar u={u} className="mt-2" />}
          </li>
        ))}
      </ul>
    </Card>
  )
}

const TONES = ['bg-muted', 'bg-accent-soft', 'bg-line-strong', 'bg-paper']

function Thumb({ u, i, square = true }: { u: Up; i: number; square?: boolean }) {
  return (
    <div className={cx('relative grid place-items-center overflow-hidden text-ink-3', TONES[i % TONES.length], square ? 'aspect-square' : 'h-full')}>
      <I name="image" size={28} className={cx(u.status !== 'done' && 'opacity-50')} />
    </div>
  )
}

/** Variation: Thumbnail grid. A media library where each photo is a tile with its own progress. */
export function ThumbnailGrid() {
  const names = ['harbor-dawn', 'market-stall', 'team-offsite', 'lobby-wide', 'cafe-window', 'night-bridge', 'roof-garden', 'studio-desk', 'street-mural', 'river-walk']
  const up = useUploads(
    names.map((n, i) => ({
      id: n,
      name: `${n}.jpg`,
      size: (2 + (i % 4)) * MB,
      pct: i < 3 ? 100 : i === 3 ? 60 : i === 6 ? 45 : 0,
      status: i < 3 ? 'done' : i === 6 ? 'error' : i < 6 ? 'uploading' : 'queued',
      failAt: undefined,
      error: i === 6 ? 'Upload failed' : undefined,
    })),
    3,
  )
  const done = up.items.filter((u) => u.status === 'done').length
  const left = up.items.length - done
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header data-part="Queue header" className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-4 py-2.5">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">Spring campaign photos</h2>
          <p className="text-xs text-ink-3">
            {left ? `Uploading ${done} of ${up.items.length} · keep working, uploads continue` : `${up.items.length} photos uploaded`}
          </p>
        </div>
        <FileInput multiple accept="image/*" value={[]} onValueChange={(f) => f.length && up.add(f)} className="w-auto max-w-none">
          <FileInputTrigger className={btn('primary', 'sm', 'w-max')}>
            <I name="upload" size={14} /> Add photos
          </FileInputTrigger>
        </FileInput>
      </header>
      <ul aria-label="Photos" className="grid min-h-0 flex-1 grid-cols-2 content-start gap-3 overflow-auto p-4 @sm:grid-cols-3 @md:grid-cols-4 @lg:grid-cols-5 @xl:grid-cols-6">
        {up.items.map((u, i) => (
          <li key={u.id} data-part="File row" className="group relative overflow-hidden rounded-(--radius) border border-line">
            <Thumb u={u} i={i} />
            {u.status !== 'done' && (
              <div className="absolute inset-0 flex flex-col justify-end gap-1.5 bg-(--scrim) p-2 text-paper">
                <span data-part="File status" className="flex items-center gap-1 text-xs font-semibold">
                  {u.status === 'error' && <I name="alert" size={12} />}
                  {u.status === 'error' ? 'Failed' : u.status === 'queued' ? 'Waiting' : `${u.pct}%`}
                </span>
                {u.status === 'uploading' && <Bar u={u} />}
              </div>
            )}
            <div className="absolute end-1 top-1 rounded-(--radius-sm) bg-surface opacity-90">
              <RowAction u={u} up={up} />
            </div>
            <div className="truncate border-t border-line px-2 py-1 text-xs text-ink-2">{u.name}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const FILES: [IconName, string, string, string][] = [
  ['folder', 'Brand assets', 'Maya Chen', 'Dec 14'],
  ['folder', 'Contracts 2026', 'Tomás Ortega', 'Dec 11'],
  ['doc', 'Q4 board deck.pdf', 'Jonas Weber', 'Dec 16'],
  ['table', 'Pricing model v7.xlsx', 'Aiko Tanaka', 'Dec 15'],
  ['image', 'Office floorplan.png', 'Sam Okafor', 'Dec 9'],
  ['doc', 'Security review notes.docx', 'Lena Novak', 'Dec 8'],
  ['file', 'Release checklist.md', 'Priya Raman', 'Dec 5'],
  ['folder', 'Customer interviews', 'Dev Patel', 'Nov 30'],
  ['doc', 'Hiring plan H1.pdf', 'Tomás Ortega', 'Nov 28'],
]

const TRAY_INIT: Up[] = [
  { id: 't1', name: 'Launch film master.mov', size: 820 * MB, pct: 18, status: 'uploading' },
  { id: 't2', name: 'B-roll harbor.mov', size: 410 * MB, pct: 52, status: 'uploading' },
  { id: 't3', name: 'Interview audio.wav', size: 96 * MB, pct: 100, status: 'done' },
  { id: 't4', name: 'Color grade LUT.cube', size: 2 * MB, pct: 64, status: 'error', error: 'Connection lost' },
  { id: 't5', name: 'Subtitles EN.srt', size: 0.2 * MB, pct: 0, status: 'queued' },
]

type FileRow = { icon: IconName; name: string; owner: string; modified: string }
const fileFeatures = tableFeatures({})
const fh = createColumnHelper<typeof fileFeatures, FileRow>()
const FILE_COLUMNS = fh.columns([
  fh.accessor('name', {
    header: 'Name',
    cell: (c) => (
      <span className="flex min-w-0 items-center gap-2">
        <I name={c.row.original.icon} size={16} className="text-ink-3" />
        <span className="truncate">{c.getValue()}</span>
      </span>
    ),
  }),
  fh.accessor('owner', { header: 'Owner', cell: (c) => c.getValue() }),
  fh.accessor('modified', { header: 'Modified', cell: (c) => c.getValue() }),
])
/** One class set per column, shared by header and body cells. */
const FILE_CELL: Record<string, string> = {
  name: 'px-4 text-start',
  owner: 'hidden px-2 text-start @md:table-cell',
  modified: 'hidden px-4 text-end @sm:table-cell',
}
const FILE_ROWS: FileRow[] = FILES.map(([icon, name, owner, modified]) => ({ icon, name, owner, modified }))

function FileTable() {
  const table = useTable({ features: fileFeatures, columns: FILE_COLUMNS, data: FILE_ROWS, getRowId: (r) => r.name })
  return (
    <div className="min-h-0 flex-1 overflow-auto">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-surface text-xs text-ink-3">
          {table.getHeaderGroups().map((g) => (
            <tr key={g.id} className="h-8 border-b border-line">
              {g.headers.map((h) => (
                <th key={h.id} scope="col" className={cx('align-middle font-medium', FILE_CELL[h.column.id])}>
                  <table.FlexRender header={h} />
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-line">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="h-9">
              {row.getAllCells().map((cell) => (
                <td
                  key={cell.id}
                  className={cx('align-middle', FILE_CELL[cell.column.id], cell.column.id === 'owner' && 'text-ink-2', cell.column.id === 'modified' && 'text-xs text-ink-3')}
                >
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Shared tray: corner panel by default, full-width bottom drawer when `docked`. */
function UploadTray({ docked }: { docked?: boolean }) {
  const up = useUploads(TRAY_INIT, 2)
  const [open, setOpen] = useState(true)
  const [shown, setShown] = useState(true)
  const running = up.items.filter((u) => u.status === 'uploading' || u.status === 'queued').length
  const failed = up.items.filter((u) => u.status === 'error').length
  const title = running ? `Uploading ${running} item${running > 1 ? 's' : ''}` : failed ? `${failed} upload failed` : 'All uploads complete'
  const left = up.items.filter((u) => u.status === 'uploading').reduce((a, u) => a + (u.size * (100 - u.pct)) / 100, 0)
  return (
    <div className="relative flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{docked ? 'Spring launch · Media' : 'Shared drive'}</h2>
        <FileInput multiple value={[]} onValueChange={(f) => {
          if (!f.length) return
          up.add(f)
          setShown(true)
          setOpen(true)
        }} className="w-auto max-w-none">
          <FileInputTrigger className={btn('primary', 'sm', 'w-max')}>
            <I name="upload" size={14} /> Upload
          </FileInputTrigger>
        </FileInput>
      </header>
      <FileTable />
      {docked && shown && <div className="h-40 shrink-0" aria-hidden="true" />}
      {shown && (
        <Collapsible
          open={open}
          onOpenChange={setOpen}
          className={cx(
            'absolute z-10 overflow-hidden border border-line bg-surface shadow-(--shadow-pop)',
            docked ? 'inset-x-0 bottom-0 rounded-none border-x-0 border-b-0' : 'bottom-3 end-3 w-80 max-w-[calc(100%-1.5rem)] rounded-(--radius)', // design-lint-ignore tray width tracks the frame edge
          )}
        >
          <div data-part="Queue header" className="flex h-11 items-center gap-1 ps-4 pe-1.5">
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold">{title}</div>
              {running > 0 && <div className="truncate text-xs text-ink-3">{formatFileSize(left)} left · about {Math.max(1, Math.round(left / (60 * MB)))} min</div>}
            </div>
            <CollapsibleTrigger aria-label={open ? 'Collapse uploads' : 'Expand uploads'} className="group grid size-8 min-h-0 place-items-center rounded-(--radius-sm) hover:bg-muted">
              <I name="chevronDown" size={16} className="transition-transform group-data-open:rotate-180" />
            </CollapsibleTrigger>
            {!running && <IconBtn label="Close uploads" icon="x" onClick={() => setShown(false)} />}
          </div>
          <CollapsiblePanel>
            <ul aria-label="Uploads" className={cx('overflow-auto border-t border-line', docked ? 'max-h-28 @lg:grid @lg:max-h-28 @lg:grid-cols-2' : 'max-h-52')}>
              {up.items.map((u) => (
                <li key={u.id} data-part="File row" className="flex h-12 items-center gap-2.5 border-b border-line ps-4 pe-1.5 last:border-b-0">
                  <StatusIcon u={u} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm">{u.name}</div>
                    {u.status === 'uploading' ? (
                      <Bar u={u} className="mt-1" />
                    ) : (
                      <div data-part="File status" className={cx('truncate text-xs', u.status === 'error' ? 'font-semibold text-ink' : 'text-ink-3')}>
                        {u.status === 'error' ? `Failed: ${u.error}` : STATUS_WORD[u.status]}
                      </div>
                    )}
                  </div>
                  {u.status === 'uploading' && <span data-part="File status" className="w-9 text-end text-xs tabular-nums text-ink-3">{u.pct}%</span>}
                  {docked && u.status !== 'done' ? (
                    <Btn size="sm" variant="ghost" data-part="Cancel or retry" onClick={() => (u.status === 'error' ? up.retry(u.id) : up.remove(u.id))}>
                      {u.status === 'error' ? 'Retry' : 'Cancel'}
                    </Btn>
                  ) : (
                    <RowAction u={u} up={up} />
                  )}
                </li>
              ))}
            </ul>
          </CollapsiblePanel>
        </Collapsible>
      )}
    </div>
  )
}

/** Variation: Floating upload tray. Uploads run in a corner panel while you keep browsing files. */
export function FloatingUploadTray() {
  return <UploadTray />
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in Carbon: heading, limits, drop zone, then rows that go from a spinner to a check, or show an error. */
export function CarbonFileUploader() {
  const up = useUploads([
    { id: 'a', name: 'site-survey-north.jpg', size: 3.1 * MB, pct: 100, status: 'done' },
    { id: 'b', name: 'site-survey-south.jpg', size: 4.4 * MB, pct: 20, status: 'uploading' },
    { id: 'c', name: 'drone-pass-01.png', size: 2.2 * MB, pct: 5, status: 'uploading' },
    { id: 'd', name: 'panorama-full.tiff', size: 640 * MB, pct: 0, status: 'error', error: 'File size exceeds the 500 MB limit. Choose a smaller file.' },
  ])
  return (
    <div className="h-full overflow-auto bg-surface p-5">
      <div className="mx-auto flex max-w-xl flex-col gap-3">
        <div>
          <h2 className="text-base font-semibold">Upload site photos</h2>
          <p className="text-sm text-ink-3">Max file size is 500 MB. Only .jpg, .png and .tiff files.</p>
        </div>
        <Drop onFiles={up.add} hint="" accept=".jpg,.jpeg,.png,.tiff,image/*" className="rounded-none py-6">
          <span className="text-sm">
            <FileInputTrigger className="inline h-auto min-w-0 border-0 bg-transparent p-0 font-semibold text-ink underline underline-offset-2">Drag and drop files here or click to upload</FileInputTrigger>
          </span>
        </Drop>
        <ul aria-label="Files" className="flex flex-col gap-2">
          {up.items.map((u) => (
            <li key={u.id} data-part="File row" className={cx('bg-muted px-3', u.status === 'error' ? 'border-s-2 border-accent py-2' : 'py-0')}>
              <div className="flex h-10 items-center gap-3">
                <span className="min-w-0 flex-1 truncate text-sm">{u.name}</span>
                <span data-part="File status" className="flex items-center gap-1 text-xs text-ink-3">
                  <StatusIcon u={u} />
                  <span className="sr-only">{STATUS_WORD[u.status]}</span>
                </span>
                {u.status !== 'uploading' && (
                  <span data-part="Cancel or retry">
                    <IconBtn size="sm" label={`Delete ${u.name}`} icon="x" onClick={() => up.remove(u.id)} />
                  </span>
                )}
              </div>
              {u.status === 'error' && (
                <p className="border-t border-line pt-2 text-xs">
                  <span className="font-semibold">File size exceeds limit.</span> <span className="text-ink-2">{u.error?.split('. ')[1]}</span>
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Pattern as seen in Ant Design: a picture-card wall whose add tile disappears at the maximum count. */
export function AntPictureWall() {
  const max = 6
  const up = useUploads([
    { id: 'p1', name: 'sneaker-side.jpg', size: 2 * MB, pct: 100, status: 'done' },
    { id: 'p2', name: 'sneaker-top.jpg', size: 2 * MB, pct: 100, status: 'done' },
    { id: 'p3', name: 'sneaker-sole.jpg', size: 6 * MB, pct: 30, status: 'uploading' },
    { id: 'p4', name: 'sneaker-box.jpg', size: 3 * MB, pct: 40, status: 'error', failAt: 40, error: 'Upload failed' },
  ])
  const full = up.items.length >= max
  return (
    <div className="h-full overflow-auto bg-surface p-5">
      <div className="mx-auto max-w-xl">
        <h2 className="text-sm font-semibold">Product photos</h2>
        <p data-part="Queue header" className="mb-3 text-xs text-ink-3">
          {up.items.length} of {max} · the first photo is the cover
        </p>
        <ul aria-label="Product photos" className="grid grid-cols-3 gap-3 @md:grid-cols-4">
          {up.items.map((u, i) => (
            <li key={u.id} data-part="File row" className={cx('relative aspect-square overflow-hidden rounded-(--radius) border p-1', u.status === 'error' ? 'border-accent' : 'border-line')}>
              {u.status === 'uploading' ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 px-2 text-xs text-ink-3">
                  <span data-part="File status">Uploading…</span>
                  <Bar u={u} className="w-full" />
                </div>
              ) : (
                <div className="relative h-full overflow-hidden rounded-(--radius-sm)">
                  <div className="absolute inset-0">
                    <Thumb u={u} i={i} square={false} />
                  </div>
                  {u.status === 'error' && (
                    <span data-part="File status" className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-surface py-0.5 text-xs font-semibold">
                      <I name="alert" size={12} className="text-accent" /> Failed
                    </span>
                  )}
                  {i === 0 && <Badge tone="strong" className="absolute start-1 top-1">Cover</Badge>}
                </div>
              )}
              <div className="absolute end-1 top-1 rounded-(--radius-sm) bg-surface">
                <RowAction u={u} up={up} />
              </div>
            </li>
          ))}
          {!full && (
            <li className="aspect-square">
              <FileInput multiple accept="image/*" maxFiles={max - up.items.length} value={[]} onValueChange={(f) => f.length && up.add(f)} className="h-full max-w-none">
                <FileInputDropzone data-part="Drop zone" className="flex h-full flex-col items-center justify-center gap-1 rounded-(--radius) border border-dashed border-line-strong bg-paper p-0 text-xs text-ink-2 data-dragging:border-accent">
                  <FileInputTrigger className="flex h-full w-full flex-col items-center justify-center gap-1 border-0 bg-transparent p-0 text-xs font-normal text-ink-2">
                    <I name="plus" size={18} />
                    Upload
                  </FileInputTrigger>
                </FileInputDropzone>
              </FileInput>
            </li>
          )}
        </ul>
        <p className="mt-3 text-xs text-ink-3">{full ? 'Maximum reached. Remove a photo to add another.' : 'JPG or PNG, square works best.'}</p>
      </div>
    </div>
  )
}

/** Pattern as seen in Dropbox Replay: a drawer docked to the window's bottom lists uploads with Cancel and Retry. */
export function DropboxReplayUploadDrawer() {
  return <UploadTray docked />
}

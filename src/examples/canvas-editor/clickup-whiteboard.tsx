import { useState } from 'react'
import type { MouseEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import type { IconSvgElement } from '@hugeicons/react'
import { Cursor01Icon, HandIcon, Task01Icon, PenTool01Icon, StickyNote01Icon, ShapesIcon, LineIcon, TextIcon, Image01Icon, MoreHorizontalIcon } from '@hugeicons/core-free-icons'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@ui-sdk/react/toolbar'
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { AvaStack, Btn, I, IconBtn, PEOPLE, Tip, cx } from '../_kit'
import { CuCard, CuFrame, CuRail } from '../components/clickup'

type Tool = 'select' | 'hand' | 'task' | 'pen' | 'sticky' | 'shape' | 'line' | 'text' | 'image'

const TOOLS: {
  id: Tool
  label: string
  icon: IconSvgElement
  key: string
  wide?: boolean
}[] = [
  { id: 'select', label: 'Select', icon: Cursor01Icon, key: 'V' },
  { id: 'hand', label: 'Hand', icon: HandIcon, key: 'H' },
  { id: 'task', label: 'Task', icon: Task01Icon, key: 'T' },
  { id: 'pen', label: 'Pen', icon: PenTool01Icon, key: 'P' },
  { id: 'sticky', label: 'Sticky note', icon: StickyNote01Icon, key: 'N' },
  { id: 'shape', label: 'Shape', icon: ShapesIcon, key: 'S', wide: true },
  { id: 'line', label: 'Connector', icon: LineIcon, key: 'L', wide: true },
  { id: 'text', label: 'Text', icon: TextIcon, key: 'X', wide: true },
  { id: 'image', label: 'Image', icon: Image01Icon, key: 'I', wide: true },
]

const ZOOMS = [10, 25, 33, 50, 75, 100]

type Note = { id: string; x: number; y: number; text: string }
const NOTES: Note[] = [
  { id: 'n1', x: 516, y: 40, text: 'Ask Lena about API rate limits' },
  { id: 'n2', x: 516, y: 208, text: 'Copy freeze Dec 21' },
]

/* Board coordinates are in a 640 × 320 box; nodes and connectors share them. */
const NODES = [
  {
    id: 'brief',
    x: 24,
    y: 136,
    w: 120,
    h: 48,
    label: 'Launch brief',
    kind: 'done',
  },
  {
    id: 'review',
    x: 224,
    y: 136,
    w: 128,
    h: 48,
    label: 'Design review',
    kind: 'planned',
  },
  {
    id: 'build',
    x: 216,
    y: 256,
    w: 144,
    h: 48,
    label: 'Build checkout fix',
    kind: 'task',
  },
  { id: 'ship', x: 432, y: 136, w: 56, h: 48, label: 'Ship', kind: 'planned' },
] as const

const EDGES = [
  { from: [144, 160], to: [224, 160], label: 'approved' },
  { from: [352, 160], to: [432, 160], label: 'signed off' },
  { from: [288, 184], to: [288, 256], label: 'needs changes', dashed: true },
] as const

type P = { state?: string }

// The preview passes a new `state` without remounting; the key resets the seeded state.
export function ClickupWhiteboard({ state = 'Select' }: P) {
  return <ClickupWhiteboardView key={state} state={state} />
}

function ClickupWhiteboardView({ state }: P) {
  const [tool, setTool] = useState<Tool>(state === 'Sticky' ? 'sticky' : 'select')
  const [zoom, setZoom] = useState(33)
  const [notes, setNotes] = useState(NOTES)
  const [rail, setRail] = useState('Whiteboards')
  const [selected, setSelected] = useState<string | null>(state === 'Sticky' ? null : 'review')
  const zi = ZOOMS.indexOf(zoom)
  const scale = zoom / 33

  const place = (e: MouseEvent<HTMLDivElement>) => {
    if (tool !== 'sticky') return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / (r.width / 640) - 56
    const y = (e.clientY - r.top) / (r.height / 320) - 28
    setNotes([...notes, { id: `n${notes.length + 1}`, x, y, text: 'New note' }])
    setTool('select')
  }

  return (
    <CuFrame className="@container flex-row">
      <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
      <div className="flex min-w-0 flex-1 p-1.5">
        <CuCard className="@container relative">
          <div
            data-part="Dot-grid canvas"
            aria-label="Whiteboard canvas"
            role="region"
            className={cx(
              // design-lint-ignore dot grid is a token-coloured radial gradient on a 16px tile
              'absolute inset-0 bg-[radial-gradient(var(--line-strong)_1.5px,transparent_1.5px)] bg-size-[16px_16px]',
              tool === 'hand' && 'cursor-grab',
              tool === 'sticky' && 'cursor-crosshair',
            )}
          >
            <div className="absolute inset-0 grid place-items-center">
              <div className="origin-center scale-50 @md:scale-75 @xl:scale-100">
                <div
                  onClick={place}
                  className="relative transition-transform duration-150 motion-reduce:transition-none"
                  style={{
                    width: 640,
                    height: 320,
                    transform: `scale(${scale})`,
                  }}
                >
                  {/* design-lint-ignore connectors are drawn lines between board nodes, not icons */}
                  <svg aria-hidden="true" viewBox="0 0 640 320" className="absolute inset-0 size-full text-ink-3">
                    <defs>
                      <marker id="cu-wb-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                        <path d="M0,0 L8,4 L0,8 z" fill="currentColor" />
                      </marker>
                    </defs>
                    {EDGES.map((e) => (
                      <g key={e.label} data-part="Connector">
                        {/* 12px transparent hit band so the part has a real box */}
                        <rect
                          x={Math.min(e.from[0], e.to[0]) - (e.from[0] === e.to[0] ? 6 : 0)}
                          y={Math.min(e.from[1], e.to[1]) - (e.from[1] === e.to[1] ? 6 : 0)}
                          width={Math.abs(e.to[0] - e.from[0]) || 12}
                          height={Math.abs(e.to[1] - e.from[1]) || 12}
                          fill="transparent"
                        />
                        <line
                          x1={e.from[0]}
                          y1={e.from[1]}
                          x2={e.to[0] - (e.from[0] === e.to[0] ? 0 : 2)}
                          y2={e.to[1] - (e.from[0] === e.to[0] ? 2 : 0)}
                          stroke="currentColor"
                          strokeWidth={1.5}
                          strokeDasharray={'dashed' in e ? '4 3' : undefined}
                          markerEnd="url(#cu-wb-arrow)"
                        />
                      </g>
                    ))}
                    <path d="M488 160 C 502 160, 502 76, 516 76" fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="2 3" />
                  </svg>
                  {EDGES.map((e) => (
                    <span
                      key={e.label}
                      className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-(--radius-sm) border border-line bg-surface px-1 text-xs text-ink-2"
                      style={{
                        left: (e.from[0] + e.to[0]) / 2,
                        top: (e.from[1] + e.to[1]) / 2,
                      }}
                    >
                      {e.label}
                    </span>
                  ))}
                  {NODES.map((n) => (
                    <div
                      key={n.id}
                      aria-label={`${n.label}${n.kind === 'done' ? ', done' : n.kind === 'task' ? ', task' : ', planned'}`}
                      onClick={(e) => {
                        if (tool !== 'select') return
                        e.stopPropagation()
                        setSelected(n.id)
                      }}
                      className={cx(
                        'absolute flex items-center justify-center gap-1 rounded-(--radius) border px-2 text-center text-xs font-medium',
                        n.kind === 'done' && 'border-ink bg-ink text-paper',
                        n.kind === 'planned' && 'border-line-strong bg-surface',
                        n.kind === 'task' && 'justify-start border-line-strong bg-surface',
                        selected === n.id && 'outline-2 outline-offset-2 outline-accent',
                      )}
                      style={{ left: n.x, top: n.y, width: n.w, height: n.h }}
                    >
                      {n.kind === 'done' && <I name="checkCircle" size={12} />}
                      {n.kind === 'task' && <I name="circleHalf" size={12} className="text-accent" />}
                      <span className="truncate">{n.label}</span>
                      {selected === n.id &&
                        ['-start-1 -top-1', '-end-1 -top-1', '-start-1 -bottom-1', '-end-1 -bottom-1'].map((p) => (
                          <span key={p} aria-hidden="true" className={cx('absolute size-2 rounded-sm border border-accent bg-surface', p)} />
                        ))}
                    </div>
                  ))}
                  {notes.map((n) => (
                    <div
                      key={n.id}
                      className="absolute flex items-start rounded-(--radius-sm) bg-accent-soft p-2 text-xs leading-snug shadow-(--shadow-pop)"
                      style={{ left: n.x, top: n.y, width: 112, minHeight: 72 }}
                    >
                      {n.text}
                    </div>
                  ))}
                  <div className="absolute start-0 top-0 flex w-36 flex-col gap-1 rounded-(--radius) border border-line bg-surface p-2 text-xs">
                    <span className="font-semibold">Legend</span>
                    <span className="flex items-center gap-1.5 text-ink-2">
                      <span aria-hidden="true" className="size-3 rounded-sm bg-ink" /> Done
                    </span>
                    <span className="flex items-center gap-1.5 text-ink-2">
                      <span aria-hidden="true" className="size-3 rounded-sm border border-line-strong" /> Planned
                    </span>
                    <span className="flex items-center gap-1.5 text-ink-2">
                      <span aria-hidden="true" className="size-3 rounded-sm bg-accent-soft" /> Note
                    </span>
                    <span className="flex items-center gap-1.5 text-ink-2">
                      <span aria-hidden="true" className="w-3 border-t border-dashed border-ink-3" /> Blocked
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute start-3 top-3 flex items-center gap-2 rounded-(--radius) border border-line bg-surface px-2 py-1 text-sm shadow-(--shadow-pop)">
            <I name="layers" size={14} className="text-ink-3" />
            <span className="font-medium">Launch plan</span>
            <span className="hidden text-xs text-ink-3 @md:inline">Northwind · edited 2m ago</span>
          </div>

          <div className="absolute end-3 top-3 flex items-center gap-2">
            <AvaStack data-part="Collaborator avatars" aria-label="4 people on this board" names={PEOPLE.slice(0, 5).map((p) => p.name)} max={3} />
            <Btn variant="primary" size="sm" icon="users" className="hidden @sm:inline-flex">
              Share
            </Btn>
          </div>

          {tool === 'sticky' && (
            <p role="status" className="absolute inset-x-0 top-16 mx-auto w-fit rounded-full bg-ink px-3 py-1 text-xs text-paper">
              Click the board to drop a sticky note
            </p>
          )}

          <div data-part="Zoom control" className="absolute bottom-3 start-3 flex items-center rounded-full border border-line bg-surface p-0.5 shadow-(--shadow-pop)">
            <IconBtn label="Zoom out" icon="minus" size="sm" className="rounded-full" disabled={zi <= 0} onClick={() => setZoom(ZOOMS[zi - 1])} />
            <span aria-live="polite" className="w-10 text-center text-xs font-medium tabular-nums">
              {zoom}%
            </span>
            <IconBtn label="Zoom in" icon="plus" size="sm" className="rounded-full" disabled={zi >= ZOOMS.length - 1} onClick={() => setZoom(ZOOMS[zi + 1])} />
          </div>

          <Toolbar
            data-part="Floating toolbar"
            aria-label="Whiteboard tools"
            className="absolute inset-x-0 bottom-16 mx-auto flex w-fit items-center gap-0.5 rounded-full border border-line bg-surface p-1 shadow-(--shadow-pop) @xl:bottom-3"
          >
            <ToggleGroup aria-label="Tool" value={[tool]} deselectable={false} onValueChange={([v]) => v && setTool(v as Tool)} className="flex items-center gap-0.5">
              {TOOLS.map((t) => (
                <Tip key={t.id} label={t.label} shortcut={t.key}>
                  <Toggle
                    value={t.id}
                    aria-label={t.label}
                    className={cx(
                      'size-8 items-center justify-center rounded-full text-ink-2 hover:bg-muted hover:text-ink data-pressed:bg-accent data-pressed:text-(--accent-ink)',
                      t.wide ? 'hidden @md:inline-flex' : 'inline-flex',
                    )}
                  >
                    <HugeiconsIcon icon={t.icon} size={16} strokeWidth={1.5} aria-hidden="true" />
                  </Toggle>
                </Tip>
              ))}
            </ToggleGroup>
            <ToolbarSeparator className="mx-0.5 h-5 w-px bg-line" />
            <Menu>
              <Tip label="More tools">
                <ToolbarButton
                  render={<MenuTrigger />}
                  aria-label="More tools"
                  className="inline-flex size-8 items-center justify-center rounded-full text-ink-2 hover:bg-muted hover:text-ink"
                >
                  <HugeiconsIcon icon={MoreHorizontalIcon} size={16} strokeWidth={1.5} aria-hidden="true" />
                </ToolbarButton>
              </Tip>
              <MenuContent side="top" className="min-w-40 text-sm">
                <MenuItem onSelect={() => setTool('shape')}>Shape</MenuItem>
                <MenuItem onSelect={() => setTool('line')}>Connector</MenuItem>
                <MenuItem onSelect={() => setTool('text')}>Text</MenuItem>
                <MenuItem onSelect={() => setTool('image')}>Image</MenuItem>
                <MenuItem>Mind map</MenuItem>
                <MenuItem>Embed</MenuItem>
              </MenuContent>
            </Menu>
          </Toolbar>
        </CuCard>
      </div>
    </CuFrame>
  )
}

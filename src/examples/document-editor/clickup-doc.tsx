import { useState } from 'react'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { AvaStack, Ava, Btn, I, IconBtn, cx, prevent } from '../_kit'
import { CuCard, CuFrame, CuRail, CuTopBar } from '../components/clickup'

const FONTS = [
  { value: 'system', label: 'Sans', cls: 'font-sans' },
  { value: 'serif', label: 'Serif', cls: 'font-serif' },
  { value: 'mono', label: 'Mono', cls: 'font-mono' }, // design-lint-ignore the Mono page style is a user-chosen body font, not metadata
] as const
const SIZES = {
  small: 'text-xs',
  default: 'text-sm',
  large: 'text-base',
} as const
const TITLE = {
  small: 'text-xl',
  default: 'text-2xl',
  large: 'text-3xl',
} as const

const HEADER = [
  ['cover', 'Cover'],
  ['title', 'Icon & title'],
  ['owners', 'Owners'],
  ['contributors', 'Contributors'],
  ['subtitle', 'Subtitle'],
  ['modified', 'Last modified'],
] as const
type HeaderKey = (typeof HEADER)[number][0]

const PAGES = [
  { name: 'Q1 launch plan', depth: 0, current: true },
  { name: 'Goals and scope', depth: 1 },
  { name: 'Timeline', depth: 1 },
  { name: 'Launch checklist', depth: 1 },
  { name: 'Pricing notes', depth: 0 },
  { name: 'Press kit', depth: 0 },
]

function Seg<T extends string>({ label, value, onChange, options, part }: { label: string; value: T; onChange: (v: T) => void; options: [T, string][]; part: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span id={`ps-${part}`} className="text-xs font-medium text-ink-2">
        {label}
      </span>
      <SegmentedControl aria-labelledby={`ps-${part}`} value={value} onValueChange={(v) => v && onChange(v as T)} className="w-full">
        <SegmentedControlIndicator />
        {options.map(([v, l]) => (
          <SegmentedControlItem key={v} value={v} className="h-7 flex-1 px-2 text-xs">
            {l}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  )
}

/** Doc editor with a Page styles panel whose choices restyle the page live. */
// The preview passes a new `state` without remounting; the key resets the seeded state.
export function ClickupDocEditor({ state = 'Page styles open' }: { state?: string }) {
  return <ClickupDocEditorView key={state} state={state} />
}

function ClickupDocEditorView({ state }: { state: string }) {
  const [open, setOpen] = useState(state !== 'Writing')
  const [font, setFont] = useState<(typeof FONTS)[number]['value']>('serif')
  const [size, setSize] = useState<keyof typeof SIZES>('default')
  const [width, setWidth] = useState<'default' | 'full'>('default')
  const [show, setShow] = useState<Record<HeaderKey, boolean>>({
    cover: true,
    title: true,
    owners: true,
    contributors: true,
    subtitle: false,
    modified: true,
  })
  const fontCls = FONTS.find((f) => f.value === font)!.cls

  const [rail, setRail] = useState('Docs')
  return (
    <CuFrame>
      <CuTopBar />
      <div className="flex min-h-0 flex-1">
        <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
        <div className="flex min-w-0 flex-1 p-1.5 pt-0">
          <CuCard className="@container relative">
            <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
              <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
                <ol className="flex min-w-0 items-center gap-1 text-xs text-ink-2">
                  <li className="hidden shrink-0 @md:block">
                    <a href="#" onClick={prevent} className="hover:text-ink">
                      Northwind
                    </a>
                  </li>
                  <li aria-hidden="true" className="hidden @md:block">
                    <I name="chevronRight" size={12} className="text-ink-3" />
                  </li>
                  <li className="shrink-0">
                    <a href="#" onClick={prevent} className="hover:text-ink">
                      Product
                    </a>
                  </li>
                  <li aria-hidden="true">
                    <I name="chevronRight" size={12} className="text-ink-3" />
                  </li>
                  <li className="min-w-0 truncate font-medium text-ink" aria-current="page">
                    Q1 launch plan
                  </li>
                </ol>
              </nav>
              <span className="@md:hidden">
                <IconBtn size="sm" label="Page styles" icon="sliders" aria-pressed={open} onClick={() => setOpen(!open)} className="aria-pressed:bg-accent-soft aria-pressed:text-ink" />
              </span>
              <Btn size="sm" variant="primary" icon="users">
                Share
              </Btn>
            </header>

            <div className="relative flex min-h-0 flex-1">
              <nav data-part="Pages tree" aria-label="Pages" className="hidden w-52 shrink-0 flex-col border-e border-line bg-(--cu-shell) p-2 @3xl:flex">
                <ul className="flex flex-col gap-0.5">
                  {PAGES.map((p) => (
                    <li key={p.name}>
                      <a
                        href="#"
                        onClick={prevent}
                        aria-current={p.current ? 'page' : undefined}
                        data-active={p.current ? '' : undefined}
                        className={cx(
                          'flex h-7 items-center gap-2 rounded-(--radius-sm) pe-2 text-xs text-ink-2 hover:bg-muted data-active:bg-accent-soft data-active:font-semibold data-active:text-ink',
                          p.depth ? 'ps-6' : 'ps-2',
                        )}
                      >
                        <I name="doc" size={14} />
                        <span className="truncate">{p.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <Btn size="sm" variant="ghost" icon="plus" className="mt-1 justify-start">
                  Add page
                </Btn>
              </nav>

              <main className={cx('min-w-0 flex-1 overflow-auto', fontCls)}>
                {show.cover && <div data-part="Cover image" aria-hidden="true" className="h-20 bg-accent-soft @md:h-24" />}
                <article className={cx('px-6 pt-6 pb-10 @md:px-10', width === 'default' && 'mx-auto max-w-2xl')}>
                  {show.title && (
                    <>
                      <span aria-hidden="true" className={cx('grid size-10 place-items-center rounded-(--radius) bg-muted text-ink-2', show.cover && '-mt-12 mb-2 border border-line bg-surface')}>
                        <I name="target" size={20} />
                      </span>
                      <h1 data-part="Doc title" className={cx('mt-2 font-semibold', TITLE[size])}>
                        Q1 launch plan
                      </h1>
                    </>
                  )}
                  {show.subtitle && <p className={cx('mt-1 text-ink-2', SIZES[size])}>What ships in January, who owns it and how we measure it.</p>}
                  {(show.owners || show.contributors || show.modified) && (
                    <div data-part="Doc meta" className="mt-3 flex flex-wrap items-center gap-3 font-sans text-xs text-ink-2">
                      {show.owners && (
                        <span className="flex items-center gap-1.5">
                          <Ava name="Tomás Ortega" size="xs" /> Tomás Ortega
                        </span>
                      )}
                      {show.contributors && (
                        <span className="flex items-center gap-1.5">
                          <AvaStack names={['Maya Chen', 'Priya Raman', 'Lena Novak']} size="xs" /> 3 contributors
                        </span>
                      )}
                      {show.modified && <span>Updated Dec 16, 2026</span>}
                    </div>
                  )}
                  <div className={cx('mt-5 flex flex-col gap-3 leading-relaxed', SIZES[size])}>
                    <p>We launch the self-serve plan on January 12. This page is the single place for scope, owners and dates.</p>
                    <h2 className="pt-2 font-semibold">Goals</h2>
                    <ul className="list-disc ps-5">
                      <li>Self-serve signup without a sales call</li>
                      <li>Checkout in under two minutes</li>
                      <li>500 paying workspaces by March 31</li>
                    </ul>
                    <h2 className="pt-2 font-semibold">Open questions</h2>
                    <p>Do annual plans get the launch discount? Dev to confirm with finance by December 19.</p>
                  </div>
                </article>
              </main>

              {open && (
                <aside
                  id="cu-page-styles"
                  data-part="Page styles panel"
                  aria-label="Page styles"
                  className="absolute inset-y-0 end-0 z-10 flex w-full max-w-72 @md:end-10 flex-col border-s border-line bg-surface shadow-(--shadow-pop) @xl:static @xl:w-64 @xl:shadow-none"
                >
                  <div className="flex h-10 shrink-0 items-center border-b border-line ps-3 pe-1">
                    <h2 className="flex-1 text-sm font-semibold">Page styles</h2>
                    <IconBtn label="Close page styles" icon="x" size="sm" onClick={() => setOpen(false)} />
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-3">
                    <div className="flex flex-col gap-1.5">
                      <span id="ps-font" className="text-xs font-medium text-ink-2">
                        Font
                      </span>
                      <RadioGroup aria-labelledby="ps-font" value={font} onValueChange={(v) => v && setFont(v as typeof font)} className="grid grid-cols-3 gap-2">
                        {FONTS.map((f) => (
                          <label
                            key={f.value}
                            className="relative flex cursor-pointer flex-col items-center gap-1 rounded-(--radius) border border-line py-2 hover:bg-muted has-data-checked:border-accent has-data-checked:bg-accent-soft has-focus-visible:outline-2 has-focus-visible:outline-accent"
                          >
                            <span className={cx('text-2xl leading-none', f.cls)} aria-hidden="true">
                              Aa
                            </span>
                            <span className="text-xs">{f.label}</span>
                            <span className="absolute end-1 top-1">
                              <Radio value={f.value} className="size-3">
                                <RadioIndicator />
                              </Radio>
                            </span>
                          </label>
                        ))}
                      </RadioGroup>
                    </div>
                    <Seg
                      part="Font size"
                      label="Font size"
                      value={size}
                      onChange={setSize}
                      options={[
                        ['small', 'Small'],
                        ['default', 'Default'],
                        ['large', 'Large'],
                      ]}
                    />
                    <Seg
                      part="Page width"
                      label="Page width"
                      value={width}
                      onChange={setWidth}
                      options={[
                        ['default', 'Default'],
                        ['full', 'Full'],
                      ]}
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className="pb-1 text-xs font-medium text-ink-2">Header</span>
                      {HEADER.map(([k, label]) => (
                        <label key={k} className="flex h-8 cursor-pointer items-center justify-between gap-2 text-sm">
                          {label}
                          <Switch checked={show[k]} onCheckedChange={(c) => setShow((s) => ({ ...s, [k]: c }))}>
                            <SwitchThumb />
                          </Switch>
                        </label>
                      ))}
                    </div>
                  </div>
                </aside>
              )}
              <nav data-part="Tool rail" aria-label="Doc tools" className="hidden w-10 shrink-0 flex-col items-center gap-1 border-s border-line py-2 @md:flex">
                <IconBtn size="sm" label="Page styles" icon="sliders" aria-pressed={open} onClick={() => setOpen(!open)} className="aria-pressed:bg-accent-soft aria-pressed:text-ink" />
                <IconBtn size="sm" label="Comments" icon="message" />
                <IconBtn size="sm" label="Contents" icon="list" />
                <IconBtn size="sm" label="Activity" icon="clock" />
              </nav>
            </div>
          </CuCard>
        </div>
      </div>
    </CuFrame>
  )
}

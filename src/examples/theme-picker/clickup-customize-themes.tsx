/**
 * Pattern as seen in ClickUp: the Customize dialog's Themes tab shows Light, Dark and Auto as small screen previews,
 * then a grid of named theme colours. Both are radio groups, and the choice applies at once (no Save).
 */
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { DialogTitle } from '@ui-sdk/react/dialog'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { I, IconBtn, cx } from '../_kit'
import { Modal, useDialog } from '../components/Dialog'
import { CuFrame, CuSpacePage, CuTopBar } from '../components/clickup'

type Mode = 'Light' | 'Dark' | 'Auto'
/** Auto inherits the page around it, so the example follows the site's light or dark mode */
const SCHEME: Record<Mode, string | undefined> = { Light: 'light', Dark: 'dark', Auto: undefined }
/** [name, accent, text on accent, swatch if it differs]; colours come from the clickup skin */
const THEMES: [string, string, string, string?][] = [
  ['Purple', 'var(--accent)', 'var(--accent-ink)'], // the skin's own accent
  ['Blue', 'var(--cu-status-blue)', 'var(--cu-status-on)'],
  ['Azure', 'var(--cu-pill-azure)', 'var(--cu-status-on)'],
  ['Violet', 'var(--cu-status-violet)', 'var(--cu-status-on)'],
  ['Pink', 'var(--cu-status-pink)', 'var(--cu-status-on)'],
  ['Red', 'var(--cu-status-red)', 'var(--cu-status-on)'],
  ['Orange', 'var(--cu-status-orange)', 'var(--cu-status-on-light)'],
  ['Teal', 'var(--cu-status-teal)', 'var(--cu-status-on)'],
  ['Brown', 'var(--cu-status-brown)', 'var(--cu-status-on-light)'],
  ['Black', 'var(--cu-inverse)', 'var(--paper)', 'var(--cu-theme-black)'], // the accent flips in dark so it stays visible
]

/** A tiny screen: sidebar, header bar and three lines, in the mode it stands for. */
function Preview({ mode }: { mode: Mode }) {
  const pane = (scheme: string, half?: 'start' | 'end') => (
    <div style={{ colorScheme: scheme } as CSSProperties} className={cx('absolute inset-y-0 flex bg-paper', half === 'start' ? 'start-0 w-1/2' : half === 'end' ? 'end-0 w-1/2' : 'inset-x-0')}>
      <span className="w-1/4 bg-(--cu-shell)" />
      <span className="flex flex-1 flex-col gap-1 p-1.5">
        <span className="h-1.5 w-2/3 rounded-full bg-accent" />
        <span className="h-1 w-full rounded-full bg-line-strong" />
        <span className="h-1 w-5/6 rounded-full bg-line-strong" />
        <span className="h-1 w-1/2 rounded-full bg-line-strong" />
      </span>
    </div>
  )
  return (
    <span aria-hidden="true" className="relative block h-16 overflow-hidden rounded-(--radius-sm) border border-line">
      {mode === 'Auto' ? (
        <>
          {pane('light', 'start')}
          {pane('dark', 'end')}
        </>
      ) : (
        pane(SCHEME[mode] ?? 'light')
      )}
    </span>
  )
}

export function ClickupCustomizeThemes({ state }: { state?: string }) {
  const dialog = useDialog(state !== 'Closed')
  const [mode, setMode] = useState<Mode>('Auto')
  const [theme, setTheme] = useState('Purple')
  const [, accent, ink] = THEMES.find((t) => t[0] === theme) ?? THEMES[0]
  return (
    <CuFrame
      style={
        {
          colorScheme: SCHEME[mode],
          ...(theme === 'Purple' ? {} : { '--accent': accent, '--accent-ink': ink, '--accent-soft': `color-mix(in srgb, ${accent} 16%, var(--surface))`, '--cu-rail-bg': accent }),
        } as CSSProperties
      }
    >
      <Modal
        state={dialog}
        size="lg"
        page={
          <>
            <CuTopBar />
            <div className="relative flex min-h-0 flex-1 px-1.5 pb-1.5">
              <CuSpacePage className="flex-1" shown={3} />
            </div>
          </>
        }
      >
        <div className="flex items-center gap-1 ps-4 pe-1 pt-3">
          <DialogTitle className="flex-1 text-base font-semibold">Customize</DialogTitle>
          <IconBtn size="sm" label="Close" icon="x" onClick={() => dialog.setOpen(false)} />
        </div>
        <Tabs defaultValue="Themes" className="flex min-h-0 flex-col">
          <TabsList data-part="Dialog tabs" className="flex gap-0.5 border-b border-line px-3">
            {['Navigation', 'Home', 'Sections', 'Themes'].map((t) => (
              <TabsTab
                key={t}
                value={t}
                className="relative h-9 border-0 bg-transparent px-2 text-xs font-medium text-ink-2 hover:text-ink data-selected:text-ink data-selected:after:absolute data-selected:after:inset-x-2 data-selected:after:bottom-0 data-selected:after:h-0.5 data-selected:after:rounded-full data-selected:after:bg-accent"
              >
                {t}
              </TabsTab>
            ))}
          </TabsList>
          {['Navigation', 'Home', 'Sections'].map((t) => (
            <TabsPanel key={t} value={t} className="p-4 text-sm text-ink-2">
              Choose what shows in {t.toLowerCase()}. Changes apply to you only.
            </TabsPanel>
          ))}
          <TabsPanel value="Themes" className="flex min-h-0 flex-col gap-4 overflow-auto p-4">
            <fieldset className="flex flex-col gap-2">
              <legend className="pb-2 text-sm font-semibold">Appearance</legend>
              <RadioGroup aria-label="Appearance" value={mode} onValueChange={(v) => setMode(v as Mode)} className="grid grid-cols-3 gap-2">
                {(['Light', 'Dark', 'Auto'] as Mode[]).map((m) => (
                  <label
                    key={m}
                    data-part="Appearance card"
                    className="flex cursor-pointer flex-col gap-2 rounded-(--radius) border border-line p-2 has-data-checked:border-accent has-data-checked:ring-1 has-data-checked:ring-accent"
                  >
                    <Preview mode={m} />
                    <span className="flex items-center gap-2 text-sm">
                      <Radio value={m} className="grid size-4 place-items-center rounded-full border border-line-strong data-checked:border-accent">
                        <RadioIndicator data-part="Selected state" className="size-2 rounded-full bg-accent" />
                      </Radio>
                      {m}
                    </span>
                  </label>
                ))}
              </RadioGroup>
            </fieldset>
            <fieldset className="flex flex-col gap-2">
              <legend className="pb-2 text-sm font-semibold">Theme colour</legend>
              <RadioGroup aria-label="Theme colour" value={theme} onValueChange={(v) => setTheme(String(v))} className="grid grid-cols-2 gap-1.5 @md:grid-cols-3">
                {THEMES.map(([n, c, , sw]) => (
                  <label
                    key={n}
                    data-part="Theme swatch"
                    className="flex h-9 cursor-pointer items-center gap-2 rounded-(--radius-sm) border border-line px-2 text-sm hover:bg-(--cu-hover) has-focus-visible:outline-2 has-focus-visible:outline-(--focus) has-data-checked:border-transparent has-data-checked:bg-accent-soft"
                  >
                    <Radio value={n} aria-label={n} className="peer sr-only" />
                    <span aria-hidden="true" className="size-4 shrink-0 rounded-full bg-(--sw)" style={{ '--sw': sw ?? c } as CSSProperties} />
                    <span className="flex-1">{n}</span>
                    {theme === n && <I name="check" size={14} aria-hidden="true" />}
                  </label>
                ))}
              </RadioGroup>
            </fieldset>
            <p className="text-xs text-ink-3">Changes apply right away. Your Workspace can set its own colour.</p>
          </TabsPanel>
        </Tabs>
      </Modal>
    </CuFrame>
  )
}

/**
 * AiComposer: a prompt box with mode tabs above it and a tool row inside it.
 *   - size 'hero': large rounded box (AI home), radius from --cu-radius-xl when the skin sets it.
 *   - size 'panel': docked assistant panel.
 *   - size 'chat': message composer (Message / Post / Ask).
 * Enter sends, Shift+Enter adds a line. The mode is a radio group (SegmentedControl) drawn as text tabs.
 * Anatomy parts: Text area, Attach button, Mode or model picker, Send / Stop button, Context chips. The root takes any
 * extra data-part (e.g. "Prompt box", "Comment composer").
 */
import { useState } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { Textarea } from '@ui-sdk/react/textarea'
import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Menu, MenuContent, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { I, IconBtn, cx } from '../_kit'
import type { IconName } from '../_kit'

export type Tool = { label: string; icon: IconName; text?: string }

const SIZE = {
  hero: { box: 'rounded-(--cu-radius-xl,var(--radius)) p-3 shadow-(--shadow-pop)', area: 'min-h-16 text-base' },
  panel: { box: 'rounded-(--radius) p-2.5', area: 'min-h-12 text-sm' },
  chat: { box: 'rounded-(--radius) p-2', area: 'min-h-10 text-sm' },
}

export function AiComposer({
  modes,
  defaultMode,
  placeholder,
  size = 'panel',
  tools = [{ label: 'Add context', icon: 'plus' }],
  skills = true,
  models = ['Auto', 'Fast', 'Reasoning'],
  mic = true,
  context,
  onSend,
  className,
  ...rest
}: Omit<ComponentProps<'div'>, 'children'> & {
  modes?: string[]
  defaultMode?: string
  /** per mode, or one string for every mode */
  placeholder?: string | Record<string, string>
  size?: keyof typeof SIZE
  /** icon buttons at the start of the tool row; the first is the Attach button */
  tools?: Tool[]
  skills?: boolean
  /** model picker values; empty hides it */
  models?: string[]
  mic?: boolean
  /** chips above the text area, e.g. the List or Doc in view */
  context?: ReactNode
  onSend?: (text: string, mode: string) => void
}) {
  const [mode, setMode] = useState(defaultMode ?? modes?.[0] ?? '')
  const [text, setText] = useState('')
  const [model, setModel] = useState(models[0] ?? '')
  const ph = typeof placeholder === 'string' ? placeholder : (placeholder?.[mode] ?? 'Ask anything…')
  const send = () => {
    if (!text.trim()) return
    onSend?.(text.trim(), mode)
    setText('')
  }
  const s = SIZE[size]
  return (
    <div className={cx('flex flex-col gap-1.5', className)} {...rest}>
      {modes && modes.length > 1 && (
        <SegmentedControl aria-label="Mode" value={mode} onValueChange={(v) => v && setMode(v)} className="flex gap-1 self-start border-0 bg-transparent p-0">
          {modes.map((m) => (
            <SegmentedControlItem
              key={m}
              value={m}
              className="h-7 rounded-(--radius-sm) border-0 bg-transparent px-2 text-xs font-medium text-ink-2 hover:bg-muted hover:text-ink data-checked:bg-muted data-checked:text-ink"
            >
              {m}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      )}
      <div className={cx('flex flex-col gap-2 border border-line bg-surface focus-within:border-line-strong', s.box)}>
        {context && (
          <div data-part="Context chips" className="flex flex-wrap gap-1">
            {context}
          </div>
        )}
        <Textarea
          data-part="Text area"
          aria-label={mode ? `${mode} prompt` : 'Prompt'}
          autoResize
          rows={1}
          value={text}
          onValueChange={setText}
          placeholder={ph}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              send()
            }
          }}
          className={cx('max-h-40 w-full resize-none border-0 bg-transparent p-1 text-ink shadow-none outline-none placeholder:text-ink-3', s.area)}
        />
        <div className="flex items-center gap-1">
          {tools.map((t, k) => (
            <IconBtn key={t.label} size="sm" label={t.label} icon={t.icon} data-part={k === 0 ? 'Attach button' : undefined} />
          ))}
          {skills && <IconBtn size="sm" label="Skills" icon="zap" />}
          <span className="flex-1" />
          {models.length > 0 && (
            <Menu>
              <MenuTrigger
                data-part="Mode or model picker"
                aria-label={`Model: ${model}`}
                className="flex h-7 items-center gap-1 rounded-(--radius-sm) px-2 text-xs font-medium text-ink-2 hover:bg-muted hover:text-ink data-open:bg-muted"
              >
                <I name="sparkle" size={14} />
                {model}
                <I name="chevronDown" size={12} />
              </MenuTrigger>
              <MenuContent className="min-w-44">
                <MenuRadioGroup value={model} onValueChange={(v) => setModel(String(v))}>
                  {models.map((m) => (
                    <MenuRadioItem key={m} value={m} className="text-sm">
                      {m}
                      <MenuItemIndicator className="ms-auto">
                        <I name="check" size={14} />
                      </MenuItemIndicator>
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuContent>
            </Menu>
          )}
          {mic && <IconBtn size="sm" label="Dictate" icon="mic" />}
          <IconBtn
            size="sm"
            label="Send"
            icon="arrowUp"
            data-part="Send / Stop button"
            disabled={!text.trim()}
            onClick={send}
            className="rounded-full bg-accent text-(--accent-ink) hover:bg-accent hover:text-(--accent-ink) hover:brightness-95 disabled:bg-muted disabled:text-ink-3"
          />
        </div>
      </div>
    </div>
  )
}

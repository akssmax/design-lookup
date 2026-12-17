/**
 * The dialog that modal-dialog and confirm-destructive share. It renders in place (`inline`), above its own example
 * frame and not the browser's top layer, so it stays inside the frame on the pattern page and in a card thumbnail.
 * `modal="trap-focus"` keeps Tab inside it while the page around the frame stays usable.
 *
 * <Modal state page>   frame content (with a DialogTrigger), the scrim, and the dialog surface
 *   <DialogHeader>     title, optional eyebrow and description, close button
 *   <DialogBody>       the scrolling middle
 *   <DialogFooter>     the actions: right-aligned, or full-bleed halves (`bleed`)
 *
 * A confirm is the same Modal with `confirm`: role="alertdialog", no outside-press close, focus on Cancel.
 */
import { useState } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@ui-sdk/react/dialog'
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { I, INLINE, btn, cx } from '../_kit'
import type { BtnVariant } from '../_kit'

/** Open state that remembers whether a person opened it: a dialog open on first paint takes no focus. */
export function useDialog(initial: boolean) {
  const [open, setOpenRaw] = useState(initial)
  const [byUser, setByUser] = useState(false)
  // follow the preview's Open / Closed state when it changes
  const [prev, setPrev] = useState(initial)
  if (prev !== initial) {
    setPrev(initial)
    setOpenRaw(initial)
  }
  const setOpen = (o: boolean) => {
    if (o) setByUser(true)
    setOpenRaw(o)
  }
  return { open, setOpen, byUser }
}
export type DialogState = { open: boolean; setOpen: (o: boolean) => void; byUser: boolean }

// design-lint-ignore sizes are relative to the example frame
const CENTER = 'absolute inset-0 z-50 m-auto flex h-fit max-h-[calc(100%-2rem)] flex-col gap-0 overflow-hidden p-0 shadow-(--shadow-pop)'
// design-lint-ignore ui-sdk animates scale and opacity together; no utility names that pair
const MOTION = 'transition-[opacity,scale] duration-150 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none'
const SIZE = {
  sm: 'w-[min(26rem,calc(100%-2rem))]', // design-lint-ignore sizes are relative to the example frame
  md: 'w-[min(32rem,calc(100%-2rem))]', // design-lint-ignore sizes are relative to the example frame
  lg: 'w-[min(46rem,calc(100%-2rem))]', // design-lint-ignore sizes are relative to the example frame
  full: 'absolute inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none flex-col gap-0 rounded-none border-0 p-0',
}

export function Modal({
  state,
  page,
  size = 'md',
  confirm,
  dismissible,
  onDismissAttempt,
  initialFocus,
  className,
  children,
}: {
  state: DialogState
  /** the frame content behind the dialog; put its DialogTrigger here */
  page: ReactNode
  size?: keyof typeof SIZE
  /** alert dialog: role="alertdialog", outside presses don't close it, focus starts on Cancel */
  confirm?: boolean
  /** false while a form has unsaved changes: Escape then calls onDismissAttempt */
  dismissible?: boolean
  onDismissAttempt?: () => void
  /** where focus goes when a person opens it; default: the first field, or Cancel in a confirm */
  initialFocus?: string
  className?: string
  children: ReactNode
}) {
  const focus = !state.byUser ? 'none' : (initialFocus ?? (confirm ? '[data-cancel]' : 'auto'))
  return (
    <Dialog
      open={state.open}
      onOpenChange={(open, d) => {
        // a press on the site around the frame (its toolbar, the Parts switch) is not a press on this page
        if (!open && d.reason === 'outside-press' && !(d.event?.target as Element | null)?.closest?.('[data-live-example]')) return d.cancel()
        state.setOpen(open)
      }}
      modal="trap-focus"
      closeOnOutsidePress={!confirm}
      dismissible={dismissible}
      onDismissAttempt={onDismissAttempt}
    >
      {page}
      {size !== 'full' && <DialogBackdrop data-part="Scrim" className={INLINE.backdrop} />}
      <DialogContent
        inline
        initialFocus={focus}
        // ui-sdk gives role="alertdialog" only to AlertDialog, which is always fully modal and would freeze the page
        // around a preview; a trap-focus Dialog takes the role here. React won't reset it: its own value never changes.
        ref={confirm ? asAlert : undefined}
        data-part-also="Dialog"
        className={cx(size === 'full' ? SIZE.full : cx(CENTER, SIZE[size]), MOTION, className)}
      >
        {children}
      </DialogContent>
    </Dialog>
  )
}

function asAlert(el: HTMLDivElement | null) {
  if (el) el.setAttribute('role', 'alertdialog')
}

const CLOSE = 'inline-flex size-8 shrink-0 items-center justify-center rounded-(--radius-sm) text-ink-2 hover:bg-muted hover:text-ink'

export function DialogHeader({
  title,
  eyebrow,
  description,
  close = 'Close',
  descriptionPart,
  className,
  children,
}: {
  title: ReactNode
  eyebrow?: ReactNode
  description?: ReactNode
  /** accessible name of the × button; false hides it */
  close?: string | false
  /** anatomy name for the description, e.g. "Consequence text" in a confirm */
  descriptionPart?: string
  className?: string
  /** extra header controls, placed before the × */
  children?: ReactNode
}) {
  return (
    <div className={cx('flex shrink-0 items-start gap-2 ps-5 pe-3 pt-4 pb-2', className)}>
      <div className="min-w-0 flex-1 pt-1">
        {eyebrow && <p className="mb-0.5 text-xs text-ink-3">{eyebrow}</p>}
        <DialogTitle data-part="Dialog title" className="text-base font-semibold text-ink">
          {title}
        </DialogTitle>
        {description && (
          <DialogDescription data-part={descriptionPart} className="mt-1 text-sm text-ink-2">
            {description}
          </DialogDescription>
        )}
      </div>
      {children}
      {close !== false && (
        <DialogClose data-part="Close button" aria-label={close} className={CLOSE}>
          <I name="x" />
        </DialogClose>
      )}
    </div>
  )
}

export function DialogBody({ className, ...rest }: ComponentProps<'div'>) {
  return <div data-part="Dialog body" className={cx('flex min-h-0 flex-1 flex-col gap-4 overflow-auto px-5 py-3', className)} {...rest} />
}

/** Right-aligned actions; `bleed` makes them two full-width halves on the dialog's bottom edge. */
export function DialogFooter({ bleed, className, ...rest }: ComponentProps<'div'> & { bleed?: boolean }) {
  return (
    <div
      data-part="Footer actions"
      className={cx('flex shrink-0 items-center gap-2', bleed ? 'mt-4 grid grid-cols-2 gap-0 *:h-14 *:justify-start *:rounded-none *:border-0 *:px-4' : 'justify-end px-5 pt-3 pb-4', className)}
      {...rest}
    />
  )
}

/** The safe answer. In a confirm it gets focus first. */
export function CancelButton({ children = 'Cancel', variant = 'outline', className }: { children?: ReactNode; variant?: BtnVariant; className?: string }) {
  return (
    <DialogClose data-cancel="" data-part="Cancel button" className={btn(variant, 'md', className)}>
      {children}
    </DialogClose>
  )
}

/** The destructive answer, named after the action. `disabled` until a type-to-confirm matches. */
export function DestructiveButton({ onConfirm, disabled, className, children }: { onConfirm: () => void; disabled?: boolean; className?: string; children: ReactNode }) {
  return (
    <DialogClose data-part="Destructive button" disabled={disabled} action={onConfirm} className={btn('danger', 'md', className)}>
      {children}
    </DialogClose>
  )
}

/** Type-to-confirm: the label shows the exact text, pasting works, case and spaces must match. */
export function ConfirmInput({
  expect,
  value,
  onValueChange,
  label,
  autoFocus,
}: {
  expect: string
  value: string
  onValueChange: (v: string) => void
  label?: ReactNode
  /** when it replaces the focused control, e.g. a step button */
  autoFocus?: boolean
}) {
  const ok = value === expect
  return (
    <Field data-part="Confirmation input" className="flex flex-col gap-1.5">
      <FieldLabel className="text-sm text-ink-2">
        {label ?? (
          <>
            Type <strong className="font-mono font-semibold text-ink">{expect}</strong> to confirm {/* design-lint-ignore an exact string to retype, shown like code */}
          </>
        )}
      </FieldLabel>
      {/* design-lint-ignore typed value is compared character by character */}
      <Input value={value} onValueChange={onValueChange} autoFocus={autoFocus} autoComplete="off" spellCheck={false} className="h-9 w-full font-mono text-sm" />
      <FieldDescription className={cx('text-xs', ok ? 'text-ink-2' : 'text-ink-3')}>{ok ? 'Matches.' : 'Case and spaces must match.'}</FieldDescription>
    </Field>
  )
}

/** Label + input in the dialogs' forms. */
export function TextField({ label, hint, className, ...rest }: { label: string; hint?: string } & ComponentProps<typeof Input>) {
  return (
    <Field className="flex flex-col gap-1.5">
      <FieldLabel className="text-xs font-medium text-ink-2">{label}</FieldLabel>
      <Input className={cx('h-8 w-full text-sm', className as string)} {...rest} />
      {hint && <FieldDescription className="text-xs text-ink-3">{hint}</FieldDescription>}
    </Field>
  )
}

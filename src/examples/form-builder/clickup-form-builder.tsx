import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { FileInput, FileInputDropzone, FileInputItem, FileInputItemRemove, FileInputList, FileInputTrigger } from '@ui-sdk/react/file-input'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Btn, I, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import { CuRoot } from '../_clickup'

const ROLES = ['Senior frontend engineer', 'Product designer', 'Data analyst', 'Backend engineer', 'Support lead']
const PAGES: [string, IconName][] = [
  ['Start page', 'home'],
  ['Questions', 'list'],
  ['End page', 'checkCircle'],
]

function Label({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <FieldLabel className="text-xs font-medium text-ink">
      {children}
      {required && (
        <span data-cu-c="red" className="cu-ink ms-0.5" aria-hidden="true">
          *
        </span>
      )}
    </FieldLabel>
  )
}

const CTRL = 'h-8 w-full text-sm'

/** The questions, as built and as a respondent sees them. */
function Fields({ id }: { id: string }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 @md:grid-cols-2">
        <Field data-part="Field block" className="flex flex-col gap-1.5">
          <Label required>Full name</Label>
          <Input required placeholder="Your full name" autoComplete="off" className={CTRL} />
        </Field>
        <Field data-part="Field block" className="flex flex-col gap-1.5">
          <Label required>Email</Label>
          <Input required type="email" placeholder="you@example.com" autoComplete="off" className={CTRL} />
        </Field>
        <Field data-part="Field block" className="flex flex-col gap-1.5">
          <Label required>Role</Label>
          <Select items={ROLES} placeholder="Choose a role" required>
            <SelectTrigger className={cx(CTRL, 'bg-surface')}>
              <SelectValue className="min-w-0 truncate" />
            </SelectTrigger>
            <SelectContent className="text-sm shadow-(--shadow-pop)">
              {ROLES.map((r) => (
                <SelectItem key={r} value={r} className="gap-2">
                  <span className="flex-1">{r}</span>
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field data-part="Field block" className="flex flex-col gap-1.5">
          <Label>Years of experience</Label>
          <Input inputMode="numeric" placeholder="e.g. 5" className={CTRL} />
        </Field>
      </div>
      <Field data-part="Field block" className="flex flex-col gap-1.5">
        <Label required>Why Northwind?</Label>
        <Textarea required rows={3} placeholder="A few lines on what draws you to the team" className="w-full text-sm" />
      </Field>
      <div data-part="Field block" className="flex flex-col gap-1.5">
        <p id={`${id}-cv`} className="text-xs font-medium text-ink">
          CV or portfolio
        </p>
        <FileInput multiple accept=".pdf,.doc,.docx,image/*" name={`${id}-files`}>
          <FileInputDropzone
            aria-labelledby={`${id}-cv`}
            data-part="File drop zone"
            className="flex flex-col items-center gap-2 rounded-(--radius) border border-dashed border-line-strong bg-surface px-4 py-5 text-center data-dragging:border-accent data-dragging:bg-accent-soft"
          >
            <I name="upload" size={20} className="text-ink-3" />
            <p className="text-sm text-ink-2">Drop your files here to upload</p>
            <FileInputTrigger className="text-xs font-medium text-(--cu-link) underline-offset-2 hover:underline">Browse files</FileInputTrigger>
          </FileInputDropzone>
          <FileInputList aria-label="Attached files" className="flex flex-col gap-1 empty:hidden">
            <FileInputItem className="flex h-8 items-center gap-2 rounded-(--radius-sm) border border-line px-2 text-xs">
              {({ file }) => (
                <>
                  <I name="paperclip" size={14} className="text-ink-3" />
                  <span className="min-w-0 flex-1 truncate">{file.name}</span>
                  <FileInputItemRemove aria-label={`Remove ${file.name}`} className="inline-flex size-6 items-center justify-center rounded-(--radius-sm) text-ink-2 hover:bg-muted">
                    <I name="x" size={12} />
                  </FileInputItemRemove>
                </>
              )}
            </FileInputItem>
          </FileInputList>
        </FileInput>
      </div>
    </div>
  )
}

function Intro({ editable }: { editable?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <h2 className={cx('text-xl font-semibold', editable && 'rounded-(--radius-sm) hover:bg-(--cu-hover)')}>Northwind job application</h2>
      <p className="text-sm text-ink-2">Tell us a little about yourself. We reply to every application within five working days.</p>
    </div>
  )
}

const TAB = 'relative flex h-full items-center border-0 bg-transparent px-2 text-sm font-medium text-ink-2 hover:text-ink data-selected:text-ink after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full data-selected:after:bg-accent'

export function ClickupFormBuilder() {
  const [page, setPage] = useState('Questions')
  return (
    <CuRoot className="flex flex-col">
      <Tabs defaultValue="build" className="flex min-h-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b border-line bg-paper px-3">
          <I name="doc" className="hidden text-ink-3 @sm:block" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">Northwind job application</p>
            <p className="hidden text-xs text-ink-3 @md:block">0 responses</p>
          </div>
          <TabsList data-part="Builder tabs" aria-label="Form builder" className="flex h-full shrink-0 items-stretch gap-0.5 border-0">
            <TabsTab value="build" className={TAB}>
              Build
            </TabsTab>
            <TabsTab value="settings" className={TAB}>
              Settings
            </TabsTab>
            <TabsTab value="preview" className={TAB}>
              Preview
            </TabsTab>
          </TabsList>
          <div className="flex flex-1 justify-end">
            <Btn data-part="Publish button" variant="primary" size="sm">
              Publish
            </Btn>
          </div>
        </header>

        <TabsPanel value="build" className="flex min-h-0 flex-1">
          <nav data-part="Page rail" aria-label="Form pages" className="hidden w-44 shrink-0 flex-col gap-0.5 border-e border-line bg-paper p-2 @lg:flex">
            <p className="px-2 pt-1 pb-1 text-xs font-semibold text-ink-3">Pages</p>
            {PAGES.map(([p, icon], i) => (
              <a
                key={p}
                href="#"
                onClick={(e) => {
                  prevent(e)
                  setPage(p)
                }}
                aria-current={page === p ? 'page' : undefined}
                data-active={page === p ? '' : undefined}
                className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 hover:bg-(--cu-hover) data-active:bg-accent-soft data-active:font-medium data-active:text-ink"
              >
                <span className="w-4 text-center text-xs text-ink-2 tabular-nums">{i + 1}</span>
                <I name={icon} size={14} />
                <span className="truncate">{p}</span>
              </a>
            ))}
            <Btn variant="ghost" size="sm" icon="plus" className="mt-1 justify-start">
              Add page
            </Btn>
          </nav>
          <div className="min-h-0 min-w-0 flex-1 overflow-auto p-3 @md:p-5">
            <div data-part="Form canvas" aria-label={`${page}, editing`} role="region" className="cu-e1 mx-auto flex max-w-2xl flex-col gap-5 rounded-(--radius) border border-line bg-paper p-4 @md:p-6">
              <div className="flex flex-wrap gap-1 rounded-(--radius-sm) border border-dashed border-line px-2 py-1.5">
                <Btn variant="ghost" size="sm" icon="image">
                  Add cover
                </Btn>
                <Btn variant="ghost" size="sm" icon="addSquare">
                  Add logo
                </Btn>
              </div>
              <Intro editable />
              {page === 'Questions' && <Fields id="build" />}
              {page === 'Start page' && <Btn className="self-start">Start application</Btn>}
              {page === 'End page' && (
                <p className="flex items-center gap-2 text-sm text-ink-2">
                  <I name="checkCircle" /> Thanks for applying. We'll be in touch by email.
                </p>
              )}
            </div>
          </div>
        </TabsPanel>

        <TabsPanel value="settings" className="min-h-0 flex-1 overflow-auto p-3 @md:p-5">
          <div className="cu-e1 mx-auto max-w-2xl rounded-(--radius) border border-line bg-paper">
            {[
              ['Collect email addresses', 'Respondents confirm their email before they submit', true],
              ['Notify me of new responses', 'An Inbox notification for each application', true],
              ['One response per person', 'Asks respondents to sign in first', false],
            ].map(([label, hint, on]) => (
              <Field key={label as string} className="flex min-h-12 items-center gap-4 border-b border-line px-4 py-2 last:border-b-0">
                <div className="min-w-0 flex-1">
                  <FieldLabel className="text-sm">{label}</FieldLabel>
                  <p className="text-xs text-ink-3">{hint}</p>
                </div>
                <Switch defaultChecked={on as boolean}>
                  <SwitchThumb />
                </Switch>
              </Field>
            ))}
          </div>
        </TabsPanel>

        <TabsPanel value="preview" className="min-h-0 flex-1 overflow-auto bg-muted p-3 @md:p-5">
          <form onSubmit={(e) => e.preventDefault()} aria-label="Northwind job application" className="cu-e1 mx-auto flex max-w-xl flex-col gap-5 rounded-(--radius) border border-line bg-paper p-4 @md:p-6">
            <Intro />
            <Fields id="preview" />
            <Btn type="submit" variant="solid" className="self-start">
              Submit
            </Btn>
          </form>
        </TabsPanel>
      </Tabs>
    </CuRoot>
  )
}

import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from '@ui-sdk/react/input'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Radio, RadioGroup } from '@ui-sdk/react/radio'
import { Badge, Btn, I, cx, prevent } from '../_kit'
import type { IconName } from '../_kit'
import { CuCard, CuFrame, CuRail, CuTopBar } from '../components/clickup'

const NAV: [string, [string, IconName][]][] = [
  [
    'My settings',
    [
      ['Profile', 'user'],
      ['Notifications', 'bell'],
      ['Apps', 'puzzle'],
    ],
  ],
  [
    'Admin',
    [
      ['General', 'settings'],
      ['People', 'users'],
      ['Teams', 'team'],
      ['Billing', 'card'],
      ['Roles and permissions', 'shield'],
      ['Security', 'lock'],
      ['Audit logs', 'clipboard'],
      ['Connections', 'link'],
      ['Trash', 'trash'],
    ],
  ],
  [
    'AI',
    [
      ['AI settings', 'sparkle'],
      ['Agents', 'bot'],
    ],
  ],
  [
    'Features',
    [
      ['Custom fields', 'layers'],
      ['Tags', 'tag'],
      ['Templates', 'files'],
    ],
  ],
]

const THEMES: [string, string][] = [
  ['Purple', 'bg-(--cu-status-purple)'],
  ['Blue', 'bg-(--cu-status-blue)'],
  ['Teal', 'bg-(--cu-status-teal)'],
  ['Green', 'bg-(--cu-status-green)'],
  ['Orange', 'bg-(--cu-status-orange)'],
  ['Pink', 'bg-(--cu-status-pink)'],
]

function Section({ title, scope, children, danger }: { title: string; scope?: string; children: ReactNode; danger?: boolean }) {
  return (
    <section className="flex flex-col gap-2">
      <header className="flex items-center gap-2">
        <h3 className="text-sm font-semibold">{title}</h3>
        {scope && <span className="text-xs text-ink-3">{scope}</span>}
      </header>
      <div data-part="Settings card" className={cx('rounded-(--radius) border bg-surface', danger ? 'border-(--tone-critical-solid)' : 'border-line')}>
        {children}
      </div>
    </section>
  )
}

function Row({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <div data-part="Setting row" className="flex min-h-12 flex-wrap items-center gap-x-4 gap-y-1 border-b border-line px-4 py-2 last:border-b-0">
      <div className="min-w-0 flex-1">
        <p className="text-sm">{label}</p>
        {hint && <p className="text-xs text-ink-3">{hint}</p>}
      </div>
      {children}
    </div>
  )
}

function Toggle({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <Switch aria-label={label} defaultChecked={defaultChecked}>
      <SwitchThumb />
    </Switch>
  )
}

export function ClickupSettings() {
  const [page, setPage] = useState('Profile')
  const [q, setQ] = useState('')
  const [theme, setTheme] = useState('Purple')
  const groups = NAV.map(([g, items]) => [g, items.filter(([n]) => n.toLowerCase().includes(q.trim().toLowerCase()))] as const).filter(
    ([, items]) => items.length,
  )
  return (
    <CuFrame>
      <CuTopBar />
      <div className="flex min-h-0 flex-1">
        <CuRail active="" onSelect={() => {}} className="hidden @md:flex" />
        <div className="flex min-w-0 flex-1 p-1.5 pt-0">
          <CuCard className="flex-row">
            <nav data-part="Grouped settings nav" aria-label="Settings" className="hidden w-56 shrink-0 flex-col border-e border-line @lg:flex">
              <div className="p-2">
                <Input
                  aria-label="Search settings"
                  placeholder="Search settings"
                  value={q}
                  onChange={(e) => setQ(e.currentTarget.value)}
                  className="h-8 w-full text-sm"
                />
              </div>
              <div className="min-h-0 flex-1 overflow-auto px-2 pb-2">
                {groups.map(([g, items]) => (
                  <div key={g} className="mb-2">
                    <p className="px-2 pb-1 pt-2 text-xs font-semibold text-ink-3">{g}</p>
                    <ul>
                      {items.map(([n, icon]) => (
                        <li key={n}>
                          <a
                            href="#"
                            onClick={(e) => {
                              prevent(e)
                              setPage(n)
                            }}
                            aria-current={page === n ? 'page' : undefined}
                            data-active={page === n ? '' : undefined}
                            className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 hover:bg-muted data-active:bg-accent-soft data-active:font-semibold data-active:text-ink"
                          >
                            <I name={icon} size={14} />
                            <span className="truncate">{n}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {groups.length === 0 && <p className="px-2 text-xs text-ink-3">No settings match “{q}”.</p>}
              </div>
            </nav>
            <main className="min-h-0 min-w-0 flex-1 overflow-auto">
              <div className="mx-auto flex max-w-2xl flex-col gap-6 p-4 @md:p-6">
                <header className="flex items-center gap-2">
                  <h2 className="flex-1 text-base font-semibold">{page}</h2>
                  <Btn size="sm">View public profile</Btn>
                </header>
                <Section title="Profile" scope="Only you">
                  <Row label="Full name" hint="Maya Chen">
                    <Btn data-part="Edit action" size="sm" variant="ghost">
                      Edit
                    </Btn>
                  </Row>
                  <Row label="Email" hint="maya@northwind.io">
                    <Btn data-part="Edit action" size="sm" variant="ghost">
                      Edit
                    </Btn>
                  </Row>
                  <Row label="Time zone" hint="Europe/Berlin (GMT+1)">
                    <Btn data-part="Edit action" size="sm" variant="ghost">
                      Edit
                    </Btn>
                  </Row>
                </Section>
                <Section title="Security" scope="Only you">
                  <Row
                    label="Two-factor authentication"
                    hint={
                      <span className="inline-flex items-center gap-1">
                        Text message <Badge tone="soft">Recommended</Badge>
                      </span>
                    }
                  >
                    <Toggle label="Two-factor authentication by text message" />
                  </Row>
                  <Row label="Authenticator app" hint="Codes from an app on your phone">
                    <Toggle label="Authenticator app" defaultChecked />
                  </Row>
                </Section>
                <Section title="Appearance" scope="Workspace: Northwind">
                  <div className="p-4">
                    <RadioGroup
                      aria-label="Theme colour"
                      value={theme}
                      onValueChange={(v) => setTheme(String(v))}
                      className="grid grid-cols-2 gap-2 @md:grid-cols-3"
                    >
                      {THEMES.map(([t, swatch]) => (
                        <label
                          key={t}
                          className="flex h-9 cursor-pointer items-center gap-2 rounded-(--radius-sm) border border-line px-2 text-sm has-data-checked:border-accent has-data-checked:bg-accent-soft"
                        >
                          <Radio value={t} className="sr-only" />
                          <span aria-hidden className={cx('size-4 rounded-full', swatch)} />
                          <span className="flex-1">{t}</span>
                          {theme === t && <I name="check" size={14} />}
                        </label>
                      ))}
                    </RadioGroup>
                  </div>
                </Section>
                <Section title="Delete account" danger>
                  <Row label="Delete your account" hint="Removes you from Northwind. Your tasks stay with the workspace.">
                    <Btn size="sm" variant="danger">
                      Delete account
                    </Btn>
                  </Row>
                </Section>
              </div>
            </main>
          </CuCard>
        </div>
      </div>
    </CuFrame>
  )
}

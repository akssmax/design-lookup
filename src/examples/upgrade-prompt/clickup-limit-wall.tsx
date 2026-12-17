/**
 * Pattern as seen in ClickUp: running into a use-based limit opens a dialog that names the exact limit, recommends one
 * plan with its price and a full-width button, ticks what the plan adds, and links to the full comparison. "Not now"
 * closes it without guilt.
 */
import { useState } from 'react'
import { DialogClose, DialogDescription, DialogTitle } from '@ui-sdk/react/dialog'
import { Meter, MeterIndicator, MeterTrack } from '@ui-sdk/react/meter'
import { Btn, I, IconBtn, btn, prevent } from '../_kit'
import { Modal, useDialog } from '../components/Dialog'
import { CuFrame, CuSpacePage, CuTopBar } from '../components/clickup'

const FEATURES = ['10,000 automation runs a month', 'Unlimited Dashboards', 'Custom roles and permissions', 'Time tracking with timesheets', 'Priority support']

export function ClickupLimitWall({ state }: { state?: string }) {
  const dialog = useDialog(state !== 'Closed')
  const [upgraded, setUpgraded] = useState(false)
  return (
    <CuFrame>
      <Modal
        state={dialog}
        size="sm"
        page={
          <>
            <CuTopBar />
            <div className="relative flex min-h-0 flex-1 px-1.5 pb-1.5">
              <CuSpacePage className="flex-1" shown={3} />
              <div className="absolute end-4 bottom-4 flex items-center gap-2">
                {upgraded && (
                  <p role="status" className="rounded-(--radius) bg-ink px-3 py-1.5 text-xs text-paper">
                    Checkout opened for the Business plan.
                  </p>
                )}
                <Btn icon="zap" onClick={() => dialog.setOpen(true)}>
                  Run automation
                </Btn>
              </div>
            </div>
          </>
        }
      >
        <div className="relative flex flex-col gap-3 p-5">
          <IconBtn size="sm" label="Close" icon="x" onClick={() => dialog.setOpen(false)} className="absolute end-2 top-2" />
          <div data-part="Limit message" className="flex flex-col gap-1 pe-6">
            <DialogTitle className="text-base font-semibold">You’ve used all 100 automation runs this month</DialogTitle>
            <DialogDescription className="text-sm text-ink-2">Automations pause until Jan 1 on the Free plan. Upgrade to keep them running today.</DialogDescription>
          </div>
          <Meter value={100} max={100} aria-label="Automation runs used" data-part="Usage meter" className="flex flex-col gap-1">
            <span className="flex justify-between text-xs text-ink-2">
              <span>Automation runs</span>
              <span className="tabular-nums">100 of 100</span>
            </span>
            <MeterTrack className="h-1.5 overflow-hidden rounded-full bg-muted">
              <MeterIndicator className="h-full rounded-full bg-(--tone-critical-solid)" />
            </MeterTrack>
          </Meter>
          <div className="flex flex-col gap-3 rounded-(--radius) border border-line p-3">
            <div className="flex items-center gap-2">
              <span data-part="Plan badge" className="flex items-center gap-2 text-sm font-semibold">
                Business
                <span className="rounded-full bg-accent-soft px-2 text-xs font-medium">Most popular</span>
              </span>
              <span data-part="Price" className="ms-auto text-sm">
                <span className="text-lg font-semibold tabular-nums">$12</span> <span className="text-ink-2">per user / month</span>
              </span>
            </div>
            <DialogClose data-part="Upgrade button" onClick={() => setUpgraded(true)} className={btn('primary', 'md', 'w-full')}>
              Upgrade to Business
            </DialogClose>
            <p className="-mt-1.5 text-center text-xs text-ink-3">Cancel any time. Full refund within 30 days.</p>
            <ul data-part="Feature checklist" className="flex flex-col gap-1 text-sm">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <I name="check" size={14} className="text-(--tone-success-ink)" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-between text-sm">
            <a href="#" onClick={prevent} data-part="Compare plans" className="text-(--cu-link) no-underline hover:underline">
              Compare all plans
            </a>
            <DialogClose className={btn('ghost', 'sm')}>Not now</DialogClose>
          </div>
        </div>
      </Modal>
    </CuFrame>
  )
}

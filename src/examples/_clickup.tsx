/**
 * Shared bits for the ClickUp pass 3 examples: a made-up Northwind hiring pipeline (no real workspace data), status
 * pills, status icons and tinted chips. Colours come from skins/clickup.css through skins/clickup-parts.css.
 */
import type { ComponentProps, ReactNode } from 'react'
import { I, cx } from './_kit'
import type { IconName } from './_kit'
import { CuCard, CuFrame, CuPill } from './components/clickup'
import './skins/clickup.css'
import './skins/clickup-parts.css'

export type CuColor = 'open' | 'grey' | 'blue' | 'azure' | 'purple' | 'violet' | 'pink' | 'red' | 'orange' | 'teal' | 'green' | 'brown'

export type StatusName = 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Hired' | 'Declined'
export type StatusDef = { name: StatusName; c: CuColor; icon: IconName; closed?: boolean }

/** Open circle → part-filled → check, so progress reads without colour. */
export const STATUSES: StatusDef[] = [
  { name: 'Applied', c: 'open', icon: 'circleDashed' },
  { name: 'Screening', c: 'blue', icon: 'circle' },
  { name: 'Interview', c: 'violet', icon: 'circleHalf' },
  { name: 'Offer', c: 'pink', icon: 'circleDot' },
  { name: 'Hired', c: 'green', icon: 'checkCircle', closed: true },
  { name: 'Declined', c: 'grey', icon: 'xCircle', closed: true },
]
export const status = (n: StatusName) => STATUSES.find((s) => s.name === n) ?? STATUSES[0]

export type Exp = '0–2 yrs' | '3–5 yrs' | '6–9 yrs' | '10+ yrs'
export const EXP_C: Record<Exp, CuColor> = { '0–2 yrs': 'teal', '3–5 yrs': 'azure', '6–9 yrs': 'purple', '10+ yrs': 'brown' }

export type Priority = 'Urgent' | 'High' | 'Normal' | 'Low'
export const PRIORITY_C: Record<Priority, CuColor> = { Urgent: 'red', High: 'orange', Normal: 'blue', Low: 'grey' }

export type Candidate = {
  id: string
  name: string
  role: string
  status: StatusName
  /** recruiter or hiring manager, from the Northwind team */
  owner: string
  /** next step due, December 2026; today is Dec 17 */
  due: string
  overdue?: boolean
  exp: Exp
  source: string
  priority: Priority
  /** culture, skills, communication: 1–5 */
  scores: [number, number, number]
  subtasks?: number
  cv: string
  salary: string
}

export const TODAY = 'Dec 17'
export const LIST = 'Northwind hiring · Q1 2027'

export const CANDIDATES: Candidate[] = [
  { id: 'NW-201', name: 'Rhea Kapoor', role: 'Senior frontend engineer', status: 'Interview', owner: 'Jonas Weber', due: 'Dec 15', overdue: true, exp: '6–9 yrs', source: 'Referral', priority: 'High', scores: [5, 4, 4], subtasks: 2, cv: 'rhea-kapoor-cv.pdf', salary: '$148,000' },
  { id: 'NW-202', name: 'Marcus Bell', role: 'Product designer', status: 'Screening', owner: 'Maya Chen', due: 'Dec 18', exp: '3–5 yrs', source: 'Careers page', priority: 'Normal', scores: [4, 4, 3], cv: 'marcus-bell-portfolio.pdf', salary: '$122,000' },
  { id: 'NW-203', name: 'Ines Duarte', role: 'Data analyst', status: 'Offer', owner: 'Aiko Tanaka', due: 'Dec 19', exp: '3–5 yrs', source: 'Job board', priority: 'Urgent', scores: [4, 5, 5], subtasks: 1, cv: 'ines-duarte-cv.pdf', salary: '$104,000' },
  { id: 'NW-204', name: 'Kofi Mensah', role: 'Senior frontend engineer', status: 'Applied', owner: 'Jonas Weber', due: 'Dec 22', exp: '10+ yrs', source: 'Agency', priority: 'Normal', scores: [3, 4, 3], cv: 'kofi-mensah-cv.pdf', salary: '$155,000' },
  { id: 'NW-205', name: 'Hana Sato', role: 'Support lead', status: 'Interview', owner: 'Sam Okafor', due: 'Dec 16', overdue: true, exp: '6–9 yrs', source: 'Referral', priority: 'High', scores: [5, 3, 5], subtasks: 1, cv: 'hana-sato-cv.pdf', salary: '$96,000' },
  { id: 'NW-206', name: 'Oliver Brandt', role: 'Backend engineer', status: 'Screening', owner: 'Lena Novak', due: 'Dec 14', overdue: true, exp: '0–2 yrs', source: 'Careers page', priority: 'Low', scores: [3, 3, 4], cv: 'oliver-brandt-cv.pdf', salary: '$98,000' },
  { id: 'NW-207', name: 'Amara Nwosu', role: 'Product designer', status: 'Applied', owner: 'Maya Chen', due: 'Dec 23', exp: '0–2 yrs', source: 'Job board', priority: 'Normal', scores: [4, 3, 4], cv: 'amara-nwosu-portfolio.pdf', salary: '$92,000' },
  { id: 'NW-208', name: 'Luca Romano', role: 'Account executive', status: 'Hired', owner: 'Dev Patel', due: 'Dec 10', exp: '6–9 yrs', source: 'Agency', priority: 'Normal', scores: [5, 4, 5], cv: 'luca-romano-cv.pdf', salary: '$118,000' },
  { id: 'NW-209', name: 'Zoe Laurent', role: 'Backend engineer', status: 'Interview', owner: 'Lena Novak', due: 'Dec 18', exp: '3–5 yrs', source: 'Referral', priority: 'Normal', scores: [4, 5, 3], subtasks: 3, cv: 'zoe-laurent-cv.pdf', salary: '$132,000' },
  { id: 'NW-210', name: 'Tariq Haddad', role: 'Data analyst', status: 'Declined', owner: 'Aiko Tanaka', due: 'Dec 9', exp: '0–2 yrs', source: 'Job board', priority: 'Low', scores: [2, 3, 3], cv: 'tariq-haddad-cv.pdf', salary: '$88,000' },
  { id: 'NW-211', name: 'Nadia Petrova', role: 'Customer success manager', status: 'Applied', owner: 'Dev Patel', due: 'Dec 28', exp: '3–5 yrs', source: 'Careers page', priority: 'Normal', scores: [4, 3, 4], cv: 'nadia-petrova-cv.pdf', salary: '$94,000' },
  { id: 'NW-212', name: 'Felix Gruber', role: 'Engineering manager', status: 'Offer', owner: 'Jonas Weber', due: 'Dec 21', exp: '10+ yrs', source: 'Referral', priority: 'High', scores: [5, 5, 4], subtasks: 2, cv: 'felix-gruber-cv.pdf', salary: '$176,000' },
]

export const byStatus = (n: StatusName, list = CANDIDATES) => list.filter((c) => c.status === n)

/** The shared ClickUp frame (grey shell) with the content in a white card. `shell` leaves the cards to the caller. */
export function CuRoot({ shell, className, children, ...rest }: ComponentProps<'div'> & { shell?: boolean }) {
  return (
    <CuFrame className={cx('@container text-sm', shell ? className : 'p-1.5')} {...rest}>
      {shell ? children : <CuCard className={className}>{children}</CuCard>}
    </CuFrame>
  )
}

/** A hiring-pipeline status as the chrome's CuPill, with an optional count beside the name. */
export function StatusPill({ name, count, trailing, ...rest }: Omit<ComponentProps<'span'>, 'color'> & { name: StatusName; count?: number; trailing?: ReactNode }) {
  const s = status(name)
  return (
    <CuPill
      color={s.c}
      icon={s.icon}
      label={
        <>
          {name}
          {count !== undefined && <span className="ms-1">{count}</span>}
          {trailing}
        </>
      }
      {...rest}
    />
  )
}

/** Status icon in its colour; the shape alone also tells the stage. */
export function StatusIcon({ name, size = 16, className }: { name: StatusName; size?: number; className?: string }) {
  const s = status(name)
  return (
    <span data-cu-c={s.c === 'open' ? 'grey' : s.c} role="img" aria-label={name} className={cx('cu-ink inline-flex shrink-0', className)}>
      <I name={s.icon} size={size} strokeWidth={2} />
    </span>
  )
}

/** Tinted label chip, e.g. an experience band. */
export function Chip({ c, children, className, ...rest }: ComponentProps<'span'> & { c: CuColor }) {
  return (
    <span data-cu-c={c} className={cx('cu-chip inline-flex h-6 shrink-0 items-center rounded-(--radius-sm) px-2 text-xs font-medium whitespace-nowrap', className)} {...rest}>
      {children}
    </span>
  )
}

/** Priority flag with a word, coloured by level. */
export function Flag({ level, label = true }: { level: Priority; label?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-ink-2">
      <span data-cu-c={PRIORITY_C[level]} className="cu-ink inline-flex" aria-hidden={label || undefined} role={label ? undefined : 'img'} aria-label={label ? undefined : `${level} priority`}>
        <I name="flag" size={14} />
      </span>
      {label && level}
    </span>
  )
}

/** Due date; past dates read in danger red with an "overdue" word for screen readers. */
export function Due({ c, className, ...rest }: { c: Pick<Candidate, 'due' | 'overdue'>; className?: string; 'data-part'?: string }) {
  return (
    <span {...rest} className={cx('inline-flex items-center gap-1 text-xs whitespace-nowrap', c.overdue ? 'cu-late font-medium' : 'text-ink-2', className)}>
      {c.due}
      {c.overdue && <span className="sr-only">(overdue)</span>}
    </span>
  )
}

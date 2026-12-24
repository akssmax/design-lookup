/**
 * Shared building blocks for live examples. Token classes only (see src/styles.css).
 * ui-sdk parts get their base look from @ui-sdk/core/web.css, themed by our --ui-* tokens.
 */
import type { ComponentProps, ReactNode, MouseEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import type { IconSvgElement } from '@hugeicons/react'
// role defaults (tones, danger red) for every example frame, skinned or not
import './skins/_base.css'
import {
  Add01Icon,
  Bookshelf01Icon,
  Chair01Icon,
  CurtainsIcon,
  DiningTableIcon,
  LampFloorIcon,
  Alert02Icon,
  Archive01Icon,
  ArrowDown01Icon,
  ArrowDown02Icon,
  ArrowExpand01Icon,
  ArrowLeft01Icon,
  ArrowLeft02Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  ArrowUp01Icon,
  ArrowUp02Icon,
  AtIcon,
  Attachment01Icon,
  Bookmark02Icon,
  Calendar03Icon,
  Call02Icon,
  Cancel01Icon,
  CancelCircleIcon,
  ChartLineData01Icon,
  CheckmarkCircle02Icon,
  CircleIcon,
  Clock01Icon,
  CommandIcon,
  ComputerTerminal01Icon,
  Copy01Icon,
  CreditCardIcon,
  DashedLineCircleIcon,
  Delete02Icon,
  Download01Icon,
  DragDropVerticalIcon,
  File01Icon,
  File02Icon,
  FilterHorizontalIcon,
  FilterIcon,
  Flag02Icon,
  FlashIcon,
  Folder01Icon,
  GitBranchIcon,
  Globe02Icon,
  GridViewIcon,
  HashtagIcon,
  Home01Icon,
  Image01Icon,
  InboxIcon,
  InformationCircleIcon,
  KanbanIcon,
  Key01Icon,
  Layers01Icon,
  LeftToRightListBulletIcon,
  Link01Icon,
  Loading03Icon,
  LockIcon,
  Logout03Icon,
  Mail01Icon,
  MapsIcon,
  Menu01Icon,
  Message01Icon,
  Mic01Icon,
  MinusSignIcon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  Notification01Icon,
  PackageIcon,
  PauseIcon,
  PencilEdit01Icon,
  PinIcon,
  PlayIcon,
  RecordIcon,
  RefreshIcon,
  Search01Icon,
  SentIcon,
  Settings01Icon,
  Shield01Icon,
  ShoppingCart01Icon,
  SidebarLeftIcon,
  SlidersHorizontalIcon,
  SmileIcon,
  Sorting05Icon,
  SourceCodeIcon,
  SparklesIcon,
  StarIcon,
  StopIcon,
  Table01Icon,
  Tag01Icon,
  ThumbsUpIcon,
  Tick02Icon,
  UnfoldMoreIcon,
  Upload01Icon,
  UserGroupIcon,
  UserIcon,
  ViewIcon,
  WorkflowSquare03Icon,
  AddSquareIcon,
  Analytics01Icon,
  ArrowTurnBackwardIcon,
  Undo02Icon,
  RestoreBinIcon,
  AudioWave01Icon,
  Book02Icon,
  Bug01Icon,
  ChartHistogramIcon,
  Chat01Icon,
  CheckListIcon,
  ClipboardIcon,
  CloudIcon,
  Compass01Icon,
  ComputerIcon,
  CropIcon,
  DashboardSquare01Icon,
  Database01Icon,
  DeliveryTruck01Icon,
  DiscountTag01Icon,
  FavouriteIcon,
  Files01Icon,
  GalleryVerticalEndIcon,
  HeadphonesIcon,
  HelpCircleIcon,
  InboxDownloadIcon,
  Invoice01Icon,
  Layers02Icon,
  LibraryIcon,
  Megaphone01Icon,
  MessageMultiple01Icon,
  MusicNote01Icon,
  Note01Icon,
  PencilEdit02Icon,
  PieChartIcon,
  PuzzleIcon,
  RoboticIcon,
  Rotate01Icon,
  ServerStack01Icon,
  ShoppingBag01Icon,
  Store01Icon,
  Store04Icon,
  Target01Icon,
  Task01Icon,
  UserCircleIcon,
  UserGroup03Icon,
  Video01Icon,
  VolumeHighIcon,
  Wallet01Icon,
} from '@hugeicons/core-free-icons'
import { Button } from '@ui-sdk/react/button'
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar'
import { Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger } from '@ui-sdk/react/tooltip'
import './skins/wire.css' // Wireframe mode: the preview wraps an example in data-skin="wire"

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/** A kit part's own display class gives way when the caller hides it, so `hidden @md:inline-flex` works on every part. */
const shown = (base: string, extra?: string) => (/(^|\s)hidden(\s|$)/.test(extra ?? '') ? base.replace(/(^|\s)inline-(flex|grid|block)(?=\s|$)/, '$1') : base)

/** For `<a href="#">` inside examples: keep the page where it is. */
export const prevent = (e: MouseEvent) => e.preventDefault()

/* ── Icons ─────────────────────────────────────────────────────────────── */

/** Short names for the Hugeicons the examples use (free set, MIT). */
const P = {
  search: Search01Icon,
  x: Cancel01Icon,
  plus: Add01Icon,
  minus: MinusSignIcon,
  lamp: LampFloorIcon,
  chair: Chair01Icon,
  diningTable: DiningTableIcon,
  shelf: Bookshelf01Icon,
  textile: CurtainsIcon,
  check: Tick02Icon,
  chevronDown: ArrowDown01Icon,
  chevronUp: ArrowUp01Icon,
  chevronRight: ArrowRight01Icon,
  chevronLeft: ArrowLeft01Icon,
  chevronsUpDown: UnfoldMoreIcon,
  arrowUp: ArrowUp02Icon,
  arrowDown: ArrowDown02Icon,
  arrowRight: ArrowRight02Icon,
  arrowLeft: ArrowLeft02Icon,
  more: MoreHorizontalIcon,
  moreV: MoreVerticalIcon,
  filter: FilterHorizontalIcon,
  funnel: FilterIcon,
  sort: Sorting05Icon,
  sliders: SlidersHorizontalIcon,
  home: Home01Icon,
  inbox: InboxIcon,
  bell: Notification01Icon,
  settings: Settings01Icon,
  user: UserIcon,
  users: UserGroupIcon,
  calendar: Calendar03Icon,
  clock: Clock01Icon,
  folder: Folder01Icon,
  file: File01Icon,
  doc: File02Icon,
  star: StarIcon,
  grid: GridViewIcon,
  list: LeftToRightListBulletIcon,
  board: KanbanIcon,
  table: Table01Icon,
  timeline: WorkflowSquare03Icon,
  chart: ChartLineData01Icon,
  trash: Delete02Icon,
  archive: Archive01Icon,
  edit: PencilEdit01Icon,
  copy: Copy01Icon,
  link: Link01Icon,
  upload: Upload01Icon,
  download: Download01Icon,
  menu: Menu01Icon,
  sidebar: SidebarLeftIcon,
  info: InformationCircleIcon,
  alert: Alert02Icon,
  checkCircle: CheckmarkCircle02Icon,
  xCircle: CancelCircleIcon,
  circle: CircleIcon,
  circleDashed: DashedLineCircleIcon,
  circleHalf: Loading03Icon,
  circleDot: RecordIcon,
  lock: LockIcon,
  sparkle: SparklesIcon,
  send: SentIcon,
  paperclip: Attachment01Icon,
  at: AtIcon,
  hash: HashtagIcon,
  eye: ViewIcon,
  globe: Globe02Icon,
  tag: Tag01Icon,
  flag: Flag02Icon,
  command: CommandIcon,
  play: PlayIcon,
  pause: PauseIcon,
  refresh: RefreshIcon,
  zap: FlashIcon,
  mail: Mail01Icon,
  message: Message01Icon,
  phone: Call02Icon,
  card: CreditCardIcon,
  cart: ShoppingCart01Icon,
  box: PackageIcon,
  git: GitBranchIcon,
  code: SourceCodeIcon,
  terminal: ComputerTerminal01Icon,
  layers: Layers01Icon,
  image: Image01Icon,
  pin: PinIcon,
  bookmark: Bookmark02Icon,
  thumbUp: ThumbsUpIcon,
  smile: SmileIcon,
  expand: ArrowExpand01Icon,
  logout: Logout03Icon,
  shield: Shield01Icon,
  key: Key01Icon,
  drag: DragDropVerticalIcon,
  mic: Mic01Icon,
  stop: StopIcon,
  map: MapsIcon,
  headphones: HeadphonesIcon,
  compass: Compass01Icon,
  volume: VolumeHighIcon,
  chartBar: ChartHistogramIcon,
  megaphone: Megaphone01Icon,
  discount: DiscountTag01Icon,
  store: Store01Icon,
  wallet: Wallet01Icon,
  bot: RoboticIcon,
  book: Book02Icon,
  crop: CropIcon,
  pieChart: PieChartIcon,
  messages: MessageMultiple01Icon,
  puzzle: PuzzleIcon,
  bug: Bug01Icon,
  files: Files01Icon,
  cloud: CloudIcon,
  server: ServerStack01Icon,
  database: Database01Icon,
  help: HelpCircleIcon,
  video: Video01Icon,
  target: Target01Icon,
  dashboard: DashboardSquare01Icon,
  bag: ShoppingBag01Icon,
  checklist: CheckListIcon,
  reply: ArrowTurnBackwardIcon,
  undo: Undo02Icon,
  restore: RestoreBinIcon,
  gallery: GalleryVerticalEndIcon,
  waveform: AudioWave01Icon,
  note: Note01Icon,
  monitor: ComputerIcon,
  receipt: Invoice01Icon,
  truck: DeliveryTruck01Icon,
  pos: Store04Icon,
  triage: InboxDownloadIcon,
  cycle: Rotate01Icon,
  view: Layers02Icon,
  team: UserGroup03Icon,
  kanbanBoard: KanbanIcon,
  clipboard: ClipboardIcon,
  task: Task01Icon,
  addSquare: AddSquareIcon,
  analytics: Analytics01Icon,
  chat: Chat01Icon,
  heart: FavouriteIcon,
  music: MusicNote01Icon,
  library: LibraryIcon,
  person: UserCircleIcon,
  newDoc: PencilEdit02Icon,
} satisfies Record<string, IconSvgElement>

export type IconName = keyof typeof P

/** Hugeicon by short name. 16px, 1.5 stroke, colour from currentColor. */
type IconProps = { name: IconName; size?: number; strokeWidth?: number; className?: string; 'aria-label'?: string; role?: string; 'aria-hidden'?: boolean | 'true' | 'false' }

/** Hugeicons glyph. Decorative by default; pass aria-label (with role="img") when the icon alone carries meaning. */
export function I({ name, size = 16, strokeWidth = 1.5, className, 'aria-label': label, role, 'aria-hidden': hidden }: IconProps) {
  return (
    <HugeiconsIcon
      icon={P[name]}
      size={size}
      strokeWidth={strokeWidth}
      aria-label={label}
      role={label ? (role ?? 'img') : role}
      aria-hidden={hidden ?? (label ? undefined : true)}
      focusable="false"
      className={cx('shrink-0', className)}
    />
  )
}

/* ── Buttons ──────────────────────────────────────────────────────────── */

export type BtnVariant = 'primary' | 'solid' | 'outline' | 'ghost' | 'danger'

const BTN_BASE =
  'inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-(--radius-sm) border font-medium transition-colors select-none disabled:opacity-50 data-disabled:opacity-50'
const BTN_SIZE = { sm: 'h-7 px-2 text-xs', md: 'h-8 px-3 text-sm' }
const BTN_VARIANT: Record<BtnVariant, string> = {
  primary: 'border-accent bg-accent text-(--accent-ink) hover:brightness-95',
  solid: 'border-ink bg-ink text-paper hover:opacity-90',
  outline: 'border-line-strong bg-surface text-ink hover:bg-muted',
  ghost: 'border-transparent bg-transparent text-ink-2 hover:bg-muted hover:text-ink',
  danger: 'border-(--tone-critical-solid) bg-(--tone-critical-solid) text-(--tone-critical-on) hover:brightness-95',
}

/** Class string for any ui-sdk part rendered as a button (DialogClose, MenuTrigger…). */
export const btn = (variant: BtnVariant = 'outline', size: 'sm' | 'md' = 'md', extra = '') => cx(shown(/(^|\s)justify-/.test(extra) ? BTN_BASE.replace('justify-center ', '') : BTN_BASE, extra), BTN_SIZE[size], BTN_VARIANT[variant], extra)

type BtnProps = Omit<ComponentProps<typeof Button>, 'children'> & { children?: ReactNode; variant?: BtnVariant; size?: 'sm' | 'md'; icon?: IconName }

/** One `primary` per view. `danger` is for the destructive answer only. */
export function Btn({ variant = 'outline', size = 'md', icon, className, children, ...rest }: BtnProps) {
  return (
    <Button className={btn(variant, size, className as string)} {...rest}>
      {icon && <I name={icon} size={size === 'sm' ? 14 : 16} />}
      {children}
    </Button>
  )
}

/** Always square: xs (24px) in dense rows, sm (28px) and md (32px) elsewhere. The hover box is the button box. */
const ICON_BTN_SIZE = { xs: 'size-6', sm: 'size-7', md: 'size-8' }

/** Square icon-only button with an accessible name and a tooltip. */
export function IconBtn({
  label,
  icon,
  size = 'md',
  shortcut,
  className,
  ...rest
}: Omit<ComponentProps<typeof Button>, 'children'> & { label: string; icon: IconName; size?: 'xs' | 'sm' | 'md'; shortcut?: string }) {
  return (
    <Tooltip delay={400} shortcut={shortcut}>
      <TooltipTrigger
        render={
          <Button
            aria-label={label}
            className={cx(
              shown(
                'inline-flex aspect-square min-h-0 min-w-0 shrink-0 items-center justify-center rounded-(--radius-sm) border border-transparent bg-transparent p-0 text-ink-2 hover:bg-muted hover:text-ink data-pressed:bg-muted',
                className as string,
              ),
              ICON_BTN_SIZE[size],
              className as string,
            )}
            {...rest}
          />
        }
      >
        <I name={icon} size={size === 'md' ? 16 : 14} />
      </TooltipTrigger>
      <TipContent>
        {label}
        {shortcut && <TooltipShortcut className="ml-2 text-ink-3" />}
      </TipContent>
    </Tooltip>
  )
}

export function TipContent({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <TooltipContent sideOffset={6} className={cx('rounded-(--radius-sm) bg-ink px-2 py-1 text-xs text-paper shadow-(--shadow-pop)', className)}>
      {children}
    </TooltipContent>
  )
}

/** Wrap any focusable element in a label tooltip. */
export function Tip({ label, children, shortcut }: { label: ReactNode; children: React.ReactElement; shortcut?: string }) {
  return (
    <Tooltip delay={400} shortcut={shortcut}>
      <TooltipTrigger render={children} />
      <TipContent>
        {label}
        {shortcut && <TooltipShortcut className="ml-2 text-ink-3" />}
      </TipContent>
    </Tooltip>
  )
}

/* ── Small display parts ───────────────────────────────────────────────── */

export type Tone = 'neutral' | 'strong' | 'accent' | 'soft' | 'outline' | 'subtle'

const BADGE_TONE: Record<Tone, string> = {
  neutral: 'bg-muted text-ink-2 border-transparent',
  strong: 'bg-ink text-paper border-ink',
  accent: 'bg-accent text-(--accent-ink) border-accent',
  soft: 'bg-accent-soft text-ink border-transparent',
  outline: 'bg-transparent text-ink-2 border-line-strong',
  subtle: 'bg-transparent text-ink-3 border-transparent',
}

export function Badge({ tone = 'neutral', icon, className, children, ...rest }: ComponentProps<'span'> & { tone?: Tone; icon?: IconName }) {
  return (
    <span
      className={cx(shown('inline-flex h-5 w-fit max-w-full shrink-0 items-center gap-1 justify-self-start whitespace-nowrap rounded-full border px-2 text-xs leading-none font-medium', className), !/(^|\s)self-/.test(className ?? '') && 'self-center', BADGE_TONE[tone], className)}
      {...rest}
    >
      {icon && <I name={icon} size={12} />}
      {children}
    </span>
  )
}

/** A stand-in photo: a small landscape drawn in CSS. The same seed always gives the same scene. */
export function Photo({ seed, className, ...rest }: ComponentProps<'span'> & { seed: string }) {
  const n = [...seed].reduce((a, c) => a + c.charCodeAt(0), 0) % 6
  return <span aria-hidden="true" data-photo={n} className={cx('block overflow-hidden rounded-(--radius)', className)} {...rest} />
}

/** Status dot. `accent` = needs attention, `strong` = done/active, `hollow` = not started. */
export function Dot({ tone = 'neutral', className, ...rest }: ComponentProps<'span'> & { tone?: 'neutral' | 'strong' | 'accent' | 'hollow' }) {
  const t = {
    neutral: 'bg-ink-3',
    strong: 'bg-ink',
    accent: 'bg-accent',
    hollow: 'border border-ink-3 bg-transparent',
  }[tone]
  return <span aria-hidden="true" className={cx('inline-block size-2 shrink-0 rounded-full', t, className)} {...rest} />
}

export function Kbd({ children, className, ...rest }: ComponentProps<'kbd'>) {
  return (
    <kbd className={cx(shown('inline-flex h-5 min-w-5 items-center justify-center rounded-(--radius-sm) border border-line bg-paper px-1 font-mono text-xs text-ink-2', className), className)} {...rest}>
      {children}
    </kbd>
  )
}

/* Box size, initials size and tones live in skins/_base.css ([data-ava], [data-ava-tone]); skins re-point --ava-*. */
type AvaSize = 'xs' | 'sm' | 'md' | 'lg'
const AVA_ICON: Record<AvaSize, number> = { xs: 12, sm: 14, md: 16, lg: 20 }
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

/** ui-sdk Avatar with initials. No photos: realistic names, one tone set per skin. */
export function Ava({ name, size = 'sm', className, ring, ...rest }: Omit<ComponentProps<typeof Avatar>, 'children'> & { name: string; size?: AvaSize; ring?: boolean }) {
  return (
    <Avatar
      title={name}
      data-ava={size}
      data-ava-tone={hash(name) % 5}
      className={cx(shown('inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full', className as string), ring && 'ring-2 ring-(--surface)', className as string)}
      {...rest}
    >
      <AvatarFallback aria-label={name}>{initials(name)}</AvatarFallback>
    </Avatar>
  )
}

/** The empty slot where an avatar would be: same box, so an assignee column lines up whether or not it is set. */
export function AvaEmpty({ size = 'sm', label = 'Unassigned', className }: { size?: AvaSize; label?: string; className?: string }) {
  return (
    <span role="img" aria-label={label} data-ava={size} className={cx('inline-grid shrink-0 place-items-center rounded-full border border-dashed border-line-strong text-ink-3', className)}>
      <I name="user" size={AVA_ICON[size]} aria-hidden="true" />
    </span>
  )
}

export function AvaStack({ names, max = 4, size = 'sm', ...rest }: ComponentProps<'div'> & { names: string[]; max?: number; size?: 'xs' | 'sm' | 'md' }) {
  const shown = names.slice(0, max)
  const extra = names.length - shown.length
  return (
    <div className="flex items-center -space-x-1" {...rest}>
      {shown.map((n) => (
        <Ava key={n} name={n} size={size} ring />
      ))}
      {extra > 0 && (
        <span data-ava={size} className="grid shrink-0 place-items-center rounded-full bg-muted font-semibold text-ink-2 tabular-nums ring-2 ring-(--surface)">
          +{extra}
        </span>
      )}
    </div>
  )
}

export function Spark({ data, kind = 'line', className, label }: { data: number[]; kind?: 'line' | 'bar' | 'area'; className?: string; label?: string }) {
  const w = 100
  const h = 32
  const max = Math.max(...data, 1)
  const min = Math.min(...data, 0)
  const y = (v: number) => h - ((v - min) / (max - min || 1)) * (h - 2) - 1
  const x = (i: number) => (i / Math.max(data.length - 1, 1)) * w
  const line = data.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cx('block h-8 w-full', className)}>
      {kind === 'bar' ? (
        data.map((v, i) => {
          const bw = w / data.length
          return <rect key={i} x={i * bw + bw * 0.15} y={y(v)} width={bw * 0.7} height={h - y(v)} rx={1} fill="currentColor" opacity={0.85} />
        })
      ) : (
        <>
          {kind === 'area' && <path d={`${line}L${w},${h}L0,${h}Z`} fill="currentColor" opacity={0.12} />}
          <path d={line} fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        </>
      )}
    </svg>
  )
}

/** Hairline card. */
export function Card({ className, ...rest }: ComponentProps<'div'>) {
  return <div className={cx('rounded-(--radius) border border-line bg-surface', className)} {...rest} />
}

/** Neutral placeholder art for empty states and covers: no brand artwork. */
export function Glyph({ icon, className }: { icon: IconName; className?: string }) {
  return (
    <div aria-hidden="true" className={cx('grid size-12 place-items-center rounded-(--radius) border border-line bg-muted text-ink-2', className)}>
      <I name={icon} size={22} />
    </div>
  )
}

/* ── Sample content ────────────────────────────────────────────────────── */

export const PEOPLE = [
  { name: 'Maya Chen', email: 'maya@northwind.io', role: 'Product designer' },
  { name: 'Jonas Weber', email: 'jonas@northwind.io', role: 'Engineering lead' },
  { name: 'Priya Raman', email: 'priya@northwind.io', role: 'Frontend engineer' },
  { name: 'Tomás Ortega', email: 'tomas@northwind.io', role: 'Product manager' },
  { name: 'Aiko Tanaka', email: 'aiko@northwind.io', role: 'Data analyst' },
  { name: 'Sam Okafor', email: 'sam@northwind.io', role: 'Support lead' },
  { name: 'Lena Novak', email: 'lena@northwind.io', role: 'Backend engineer' },
  { name: 'Dev Patel', email: 'dev@northwind.io', role: 'Customer success' },
] as const

export const ISSUES = [
  { key: 'NW-482', title: 'Checkout fails when coupon and gift card are combined', status: 'In progress', priority: 'Urgent', assignee: 'Priya Raman', labels: ['Bug', 'Payments'], due: 'Dec 19' },
  { key: 'NW-479', title: 'Add bulk export to CSV for invoices', status: 'Todo', priority: 'High', assignee: 'Lena Novak', labels: ['Feature'], due: 'Dec 22' },
  { key: 'NW-476', title: 'Onboarding checklist skips the invite step on mobile', status: 'In review', priority: 'Medium', assignee: 'Maya Chen', labels: ['Bug', 'Onboarding'], due: 'Dec 18' },
  { key: 'NW-471', title: 'Rate-limit webhook retries per endpoint', status: 'Backlog', priority: 'Low', assignee: 'Jonas Weber', labels: ['Infra'], due: 'Jan 8' },
  { key: 'NW-468', title: 'Dark mode contrast on status badges', status: 'Done', priority: 'Medium', assignee: 'Maya Chen', labels: ['Design'], due: 'Dec 12' },
  { key: 'NW-465', title: 'Search results ignore archived projects filter', status: 'Todo', priority: 'High', assignee: 'Tomás Ortega', labels: ['Bug', 'Search'], due: 'Dec 20' },
  { key: 'NW-461', title: 'Slack notification digest at 9am local time', status: 'In progress', priority: 'Medium', assignee: 'Dev Patel', labels: ['Feature'], due: 'Jan 3' },
  { key: 'NW-458', title: 'SSO login loops for users with expired sessions', status: 'Todo', priority: 'Urgent', assignee: 'Jonas Weber', labels: ['Bug', 'Auth'], due: 'Dec 18' },
  { key: 'NW-455', title: 'Audit log export includes deleted members', status: 'In review', priority: 'Low', assignee: 'Aiko Tanaka', labels: ['Compliance'], due: 'Jan 10' },
  { key: 'NW-452', title: 'Kanban card shows wrong due date across time zones', status: 'Backlog', priority: 'Medium', assignee: 'Sam Okafor', labels: ['Bug'], due: 'Jan 14' },
] as const

/** Status → icon + badge tone, so state never relies on colour alone. */
export const STATUS: Record<string, { icon: IconName; tone: Tone }> = {
  Backlog: { icon: 'circleDashed', tone: 'outline' },
  Todo: { icon: 'circle', tone: 'neutral' },
  'In progress': { icon: 'circleHalf', tone: 'soft' },
  'In review': { icon: 'circleDot', tone: 'soft' },
  Done: { icon: 'checkCircle', tone: 'strong' },
  Canceled: { icon: 'xCircle', tone: 'subtle' },
}

export const PRIORITY: Record<string, { bars: number; label: string }> = {
  Urgent: { bars: 4, label: 'Urgent' },
  High: { bars: 3, label: 'High' },
  Medium: { bars: 2, label: 'Medium' },
  Low: { bars: 1, label: 'Low' },
}

export function PriorityIcon({ level, ...rest }: ComponentProps<'span'> & { level: keyof typeof PRIORITY | string }) {
  const p = PRIORITY[level] ?? PRIORITY.Low
  if (level === 'Urgent')
    return (
      <span role="img" aria-label="Urgent" className="inline-grid size-4 shrink-0 place-items-center rounded-sm bg-accent text-xs font-bold leading-none text-(--accent-ink)" {...rest}>
        !
      </span>
    )
  return (
    <span role="img" aria-label={p.label} className="inline-flex h-4 shrink-0 items-end gap-0.5" {...rest}>
      {(['h-1.5', 'h-2.5', 'h-3.5'] as const).map((h, i) => (
        <span key={h} className={cx('w-1 rounded-sm', h, i < p.bars ? 'bg-ink-2' : 'bg-line-strong')} />
      ))}
    </span>
  )
}

/* ── Inline overlays ───────────────────────────────────────────────────── */

/**
 * Class presets for a Dialog / AlertDialog rendered with `inline` and `modal="trap-focus"`, so it stays
 * inside the example frame. The example root must be `relative h-full`. They undo web.css's fixed, centred box.
 */
export const INLINE = {
  // design-lint-ignore sizes are relative to the example frame
  backdrop: 'absolute inset-0 z-40 bg-(--scrim) transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none',
  center:
    // design-lint-ignore sizes are relative to the example frame
    'absolute inset-0 z-50 m-auto max-h-[calc(100%-2rem)] w-[min(28rem,calc(100%-2rem))] gap-4 p-5 shadow-(--shadow-pop) transition-[opacity,scale] duration-150 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none',
  right:
    // design-lint-ignore sizes are relative to the example frame
    'absolute inset-y-0 end-0 start-auto z-50 m-0 h-full max-h-none w-[min(22rem,90%)] gap-0 rounded-none border-y-0 border-e-0 p-0 shadow-(--shadow-pop) transition-transform duration-200 data-starting-style:translate-x-full data-ending-style:translate-x-full motion-reduce:transition-none',
  // design-lint-ignore sizes are relative to the example frame
  left: 'absolute inset-y-0 start-0 end-auto z-50 m-0 h-full max-h-none w-[min(18rem,85%)] gap-0 rounded-none border-y-0 border-s-0 p-0 shadow-(--shadow-pop) transition-transform duration-200 data-starting-style:-translate-x-full data-ending-style:-translate-x-full motion-reduce:transition-none',
  bottom:
    // design-lint-ignore sizes are relative to the example frame
    'absolute inset-x-0 bottom-0 top-auto z-50 m-0 h-auto max-h-[85%] w-full max-w-none gap-0 rounded-b-none border-x-0 border-b-0 p-0 shadow-(--shadow-pop) transition-transform duration-200 data-starting-style:translate-y-full data-ending-style:translate-y-full motion-reduce:transition-none',
}

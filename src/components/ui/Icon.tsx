import { HugeiconsIcon } from '@hugeicons/react'
import {
  Add01Icon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Book02Icon,
  Cancel01Icon,
  ContrastIcon,
  Copy01Icon,
  DashboardSquare01Icon,
  InboxIcon,
  Layers01Icon,
  LayoutLeftIcon,
  LinkSquare02Icon,
  Menu01Icon,
  Moon02Icon,
  RulerIcon,
  Search01Icon,
  Sun03Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'

const icons = {
  search: Search01Icon,
  x: Cancel01Icon,
  sun: Sun03Icon,
  moon: Moon02Icon,
  auto: ContrastIcon,
  tray: InboxIcon,
  plus: Add01Icon,
  check: Tick02Icon,
  copy: Copy01Icon,
  menu: Menu01Icon,
  arrow: ArrowRight02Icon,
  back: ArrowLeft02Icon,
  external: LinkSquare02Icon,
  pattern: DashboardSquare01Icon,
  rule: RulerIcon,
  blueprint: LayoutLeftIcon,
  source: Layers01Icon,
  book: Book02Icon,
} as const

export type IconName = keyof typeof icons

export function Icon({ name, size = 16, className }: { name: IconName; size?: number; className?: string; 'aria-hidden'?: boolean }) {
  return (
    <HugeiconsIcon
      icon={icons[name]}
      size={size}
      strokeWidth={1.5}
      color="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  )
}

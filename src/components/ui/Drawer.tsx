import type { ReactNode } from 'react'
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@ui-sdk/react/drawer'
import { Icon } from './Icon'

export { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger }

export function DrawerHeader({ title, description }: { title: ReactNode; description?: ReactNode }) {
  return (
    <div className="drawer-head">
      <div className="min-w-0 flex-1">
        <DrawerTitle>{title}</DrawerTitle>
        {description ? <DrawerDescription>{description}</DrawerDescription> : null}
      </div>
      <DrawerClose className="btn" data-variant="ghost" data-icon="" aria-label="Close">
        <Icon name="x" />
      </DrawerClose>
    </div>
  )
}

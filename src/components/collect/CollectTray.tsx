import { Suspense, lazy, useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { setCollected, useCollect } from '#/lib/collect'
import { getBrief, getCollected } from '#/lib/server-fns'
import { Button } from '#/components/ui/Button'
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerHeader, DrawerTrigger } from '#/components/ui/Drawer'
import { Icon } from '#/components/ui/Icon'
import { SourceTag } from '#/components/ui/SourceTag'
import { toast } from '#/components/ui/Toast'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    ;(document.querySelector('[data-slot="drawer-content"]') ?? document.body).appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    if (!ok) throw new Error('copy blocked')
  }
}

type Item = Awaited<ReturnType<typeof getCollected>>[number]

// the renderer loads with the tray's first open, not with every page's header
const Wireframe = lazy(() => import('#/components/wireframe/Wireframe').then((m) => ({ default: m.Wireframe })))

export function CollectTray() {
  const collect = useCollect()
  const count = collect.items.length
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<Item[]>([])
  // the tray's records load when it opens, and again when the collection changes while it's open
  const keys = collect.items.join('\n')
  useEffect(() => {
    if (!open || !count) return
    let live = true
    getCollected({ data: collect.items }).then((r) => live && setItems(r))
    return () => {
      live = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, keys])
  const shown = items.filter((it) => collect.items.includes(it.key))

  async function copyBrief() {
    try {
      await copyText(await getBrief({ data: collect.items }))
      toast('Brief copied', { description: `${count} layout${count === 1 ? '' : 's'} as Markdown, ready to paste into your agent.` })
    } catch {
      toast.error('Could not copy', { description: 'Your browser blocked the clipboard.' })
    }
  }

  return (
    <Drawer side="right" onOpenChange={setOpen}>
      <DrawerTrigger className="btn collect-trigger" data-variant="ghost" aria-label={`Collected layouts: ${count}`}>
        <Icon name="tray" />
        <span className="max-xl:hidden">Collect</span>
        {count > 0 ? <span className="count-badge" aria-hidden="true">{count}</span> : null}
      </DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerHeader
          title="Collected layouts"
          description={count ? `${count} saved in this browser` : 'Nothing collected yet'}
        />
        <div className="drawer-body">
          {count === 0 ? (
            <div className="flex flex-col gap-3 py-6 text-ink-2">
              <p className="m-0">
                Press the <span className="kbd">+</span> on any layout to keep it here. When you have a few, copy them as one
                brief and paste it into your coding agent.
              </p>
              <DrawerClose render={<Link to="/" className="link self-start" />}>Browse patterns</DrawerClose>
            </div>
          ) : (
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {shown.map(({ key, pattern, variant }) => (
                <li key={key} className="card flex gap-3 p-2">
                  <div className="tray-thumb w-28 flex-none overflow-hidden rounded-md bg-paper p-1.5">
                    {variant.layout ? (
                      <Suspense fallback={null}>
                        <Wireframe node={variant.layout} size="sm" frame={variant.frame} />
                      </Suspense>
                    ) : null}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1 py-1">
                    <DrawerClose
                      render={<Link to="/patterns/$slug" params={{ slug: pattern.slug }} search={{ ex: variant.id }} className="link tray-link text-sm font-semibold" />}
                    >
                      {pattern.name}: {variant.name}
                    </DrawerClose>
                    <SourceTag id={variant.source} />
                  </div>
                  <Button variant="ghost" icon size="sm" aria-label={`Remove ${variant.name}`} onClick={() => collect.remove(key)}>
                    <Icon name="x" size={16} />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {count > 0 ? (
          <div className="drawer-foot">
            <Button variant="primary" onClick={copyBrief} className="flex-1">
              <Icon name="copy" />
              Copy brief for agent
            </Button>
            <Button variant="ghost" onClick={() => {
                const previous = collect.items
                collect.clear()
                toast("Tray cleared", { action: { label: "Undo", onAction: () => setCollected(previous) } })
              }}>
              Clear
            </Button>
          </div>
        ) : null}
      </DrawerContent>
    </Drawer>
  )
}

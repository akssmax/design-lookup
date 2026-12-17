import { useState } from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselViewport } from '@ui-sdk/react/carousel'
import { Btn, I } from '../_kit'
import type { IconName } from '../_kit'
import { CuCard, CuFrame, CuRail } from '../components/clickup'

const SLIDES: {
  icon: IconName
  title: string
  text: string
  bars: number[]
}[] = [
  {
    icon: 'target',
    title: 'Set a target',
    text: 'Name the outcome and pick how you’ll measure it.',
    bars: [100, 0, 0],
  },
  {
    icon: 'checklist',
    title: 'Link the work',
    text: 'Tasks and lists roll up into progress on their own.',
    bars: [100, 60, 0],
  },
  {
    icon: 'chartBar',
    title: 'Track it weekly',
    text: 'See what moved and what’s at risk at a glance.',
    bars: [100, 80, 45],
  },
]

export function ClickupFeatureIntro() {
  const [rail, setRail] = useState('More')
  return (
    <CuFrame>
      <div className="flex min-h-0 flex-1">
        <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
        <div className="flex min-w-0 flex-1 p-1.5">
          <CuCard className="@container">
            <div className="flex min-h-0 flex-1 overflow-auto p-4">
              <div className="m-auto flex w-full max-w-xl flex-col items-center gap-4 text-center">
                <h2 data-part="Headline" className="text-2xl font-semibold">
                  Goals keep Northwind pointed the same way
                </h2>
                <p className="text-sm text-ink-2">Set targets, link the tasks that move them, and watch progress fill in by itself.</p>
                <Carousel data-part="Intro carousel" aria-label="How goals work" className="relative w-full">
                  <CarouselViewport className="overflow-hidden rounded-(--radius) border border-line bg-surface">
                    <CarouselContent>
                      {SLIDES.map((s, i) => (
                        <CarouselItem key={s.title} className="flex shrink-0 basis-full flex-col items-center gap-3 p-5">
                          <div className="flex w-full max-w-xs flex-col gap-2 rounded-(--radius-sm) border border-line bg-paper p-3 text-start" aria-hidden>
                            <span className="inline-flex items-center gap-2 text-xs font-semibold">
                              <I name={s.icon} size={14} />
                              Q1 · Grow trial sign-ups
                            </span>
                            {['Website', 'Email', 'Partners'].map((n, j) => (
                              <span key={n} className="flex items-center gap-2 text-xs text-ink-3">
                                <span className="w-14">{n}</span>
                                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                                  {/* design-lint-ignore progress width is data */}
                                  <span className="block h-full rounded-full bg-accent" style={{ width: `${s.bars[j]}%` }} />
                                </span>
                              </span>
                            ))}
                          </div>
                          <p className="text-sm font-semibold">
                            {i + 1}. {s.title}
                          </p>
                          <p className="text-xs text-ink-3">{s.text}</p>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                  </CarouselViewport>
                  <CarouselPrevious
                    aria-label="Previous slide"
                    className="absolute start-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink-2 hover:bg-muted data-disabled:opacity-40"
                  >
                    <I name="chevronLeft" size={16} />
                  </CarouselPrevious>
                  <CarouselNext
                    aria-label="Next slide"
                    className="absolute end-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink-2 hover:bg-muted data-disabled:opacity-40"
                  >
                    <I name="chevronRight" size={16} />
                  </CarouselNext>
                </Carousel>
                <div className="flex flex-wrap justify-center gap-2">
                  <Btn data-part="Primary action" variant="primary" icon="plus">
                    Create a goal
                  </Btn>
                  <Btn variant="ghost" icon="play">
                    Watch a 2-minute tour
                  </Btn>
                </div>
              </div>
            </div>
          </CuCard>
        </div>
      </div>
    </CuFrame>
  )
}

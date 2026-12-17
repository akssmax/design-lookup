import { useLayoutEffect, type RefObject } from 'react'

/** Below this share of the thumbnail, the subject gets zoomed (docs/visual-quality.md §1: cards crop to ≥ 50%). */
const MIN_SHARE = 0.5
/** Small components that fit whole zoom up to this, centred (visual-quality §1). */
const MAX_FIT_ZOOM = 5
const MAX_ZOOM = 5
const TARGET_SHARE = 0.55
/** Length-to-thickness ratio from which a subject counts as a bar or rail. */
const THIN_RATIO = 4
const BAR_THICKNESS = 0.25
const MAX_BAR_ZOOM = 2.5
const HAIRLINE = 0.1
/** Largest on-screen size of a live example relative to its native size (visual-quality §1: zoom only as far as it reads). */
const MAX_LIVE_SCALE = 1.5

/** What a live example's meta says about its subject: a `data-part` name, else a horizontal band of the 1100px canvas. */
export interface LiveSubject {
  subject?: string
  focus?: { x: number; w: number }
}

const quote = (v: string) => v.replace(/["\\]/g, '\\$&')

/**
 * Zooms a thumbnail onto the thing the pattern is about, so it fills the card (docs/visual-quality.md §1).
 * Wireframe: the node marked `data-subject`; nothing happens until one is marked.
 * Live (`live` given): the `.thumb-stage` is first scaled to fit the card, then zoomed onto its subject part,
 * else its focus band, else shown whole and centred.
 */
export function useSubjectCrop(ref: RefObject<HTMLElement | null>, live: LiveSubject | null = null) {
  const subjectName = live?.subject
  const focusX = live?.focus?.x
  const focusW = live?.focus?.w
  const isLive = live !== null
  useLayoutEffect(() => {
    const box = ref.current
    const frame = box?.querySelector<HTMLElement>(isLive ? '.thumb-stage' : '.wf-frame')
    if (!box || !frame) return
    const subjectRect = (): DOMRect | null => {
      if (!isLive) {
        const node = frame.querySelector<HTMLElement>('[data-subject]')
        return node ? contentBox(node, box) : null
      }
      if (subjectName) {
        const q = quote(subjectName)
        const node = frame.querySelector<HTMLElement>(`[data-part="${q}"], [data-part-also="${q}"]`)
        if (node) return contentBox(node, box)
      }
      if (focusX !== undefined && focusW !== undefined) {
        const f = frame.getBoundingClientRect()
        return new DOMRect(f.left + focusX * f.width, f.top, focusW * f.width, f.height)
      }
      return null
    }
    const fit = () => {
      frame.style.transformOrigin = '0 0'
      const c = box.getBoundingClientRect()
      if (!c.width || !c.height) return
      const base = isLive ? Math.min(c.width / frame.offsetWidth, c.height / frame.offsetHeight) : 1
      frame.style.transform = isLive ? `scale(${base})` : ''
      const f = frame.getBoundingClientRect()
      const fx = f.left - c.left
      const fy = f.top - c.top
      const r = subjectRect()
      const small = r && r.width && r.height && (r.width * r.height) / (c.width * c.height) < MIN_SHARE
      if (!r || !small) {
        // Live examples without a subject (or one already big enough) show whole, centred in the card.
        if (isLive) frame.style.transform = `translate(${(c.width - f.width) / 2 - fx}px, ${(c.height - f.height) / 2 - fy}px) scale(${base})`
        return
      }
      // Live UI is already legible at 1:1; past MAX_LIVE_SCALE a small part (a tooltip, a badge) just looks blown up.
      const s = Math.min(zoomFor(r.width, r.height, c.width, c.height), isLive ? Math.max(1, MAX_LIVE_SCALE / base) : Infinity)
      const sx = r.left - f.left
      const sy = r.top - f.top
      // A subject wider (or taller) than the card is cropped from its start edge, where bars keep their logo and first items.
      let tx = r.width * s > c.width ? -fx - sx * s : c.width / 2 - fx - (sx + r.width / 2) * s
      let ty = r.height * s > c.height ? -fy - sy * s : c.height / 2 - fy - (sy + r.height / 2) * s
      if (f.width * s >= c.width) tx = Math.min(-fx, Math.max(c.width - fx - f.width * s, tx))
      if (f.height * s >= c.height) ty = Math.min(-fy, Math.max(c.height - fy - f.height * s, ty))
      frame.style.transform = `translate(${tx}px, ${ty}px) scale(${base * s})`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(box)
    return () => ro.disconnect()
  }, [ref, isLive, subjectName, focusX, focusW])
}

/** Smallest zoom at which the visible part of the subject covers TARGET_SHARE of the card: whole if it fits by MAX_FIT_ZOOM, else cropped, up to MAX_ZOOM. */
function zoomFor(rw: number, rh: number, cw: number, ch: number) {
  const visible = (z: number) => (Math.min(rw * z, cw) * Math.min(rh * z, ch)) / (cw * ch)
  const fit = Math.min((cw * 0.92) / rw, (ch * 0.92) / rh)
  const whole = Math.min(fit, MAX_FIT_ZOOM)
  if (fit >= 1 && visible(whole) >= MIN_SHARE) return whole
  const crop = cropZoom(visible)
  // Bars and rails (QA R4-14): the short side reaches at least BAR_THICKNESS of the card, but zoom stops at
  // MAX_BAR_ZOOM so several items stay in view; the crop anchors at the start edge.
  const thickness = rw / rh >= THIN_RATIO ? (ch * BAR_THICKNESS) / rh : rh / rw >= THIN_RATIO ? (cw * BAR_THICKNESS) / rw : 0
  if (thickness) {
    // A hairline (one line of text, QA R4-15) would still be a sliver at MAX_BAR_ZOOM, so it may zoom to MAX_ZOOM.
    const short = rw >= rh ? rh / ch : rw / cw
    const cap = short * MAX_BAR_ZOOM < HAIRLINE ? MAX_ZOOM : MAX_BAR_ZOOM
    return Math.max(1, Math.min(cap, Math.max(thickness, crop)))
  }
  return crop
}

function cropZoom(visible: (z: number) => number) {
  let lo = 1
  let hi = MAX_ZOOM
  if (visible(hi) < TARGET_SHARE) return hi
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2
    if (visible(mid) >= TARGET_SHARE) hi = mid
    else lo = mid
  }
  return hi
}

/**
 * The subject's box, or for a one-line subject (QA R4-15/§1) the union of its children's boxes: a breadcrumb row
 * spans the frame with the trail at its start, and centring the row would show the empty middle.
 */
function contentBox(subject: HTMLElement, box: HTMLElement): DOMRect {
  const r = subject.getBoundingClientRect()
  const c = box.getBoundingClientRect()
  const thin = r.height && r.width / r.height >= THIN_RATIO
  if (!thin || (r.height / c.height) * MAX_BAR_ZOOM >= HAIRLINE) return r
  const kids = [...subject.children].map((k) => k.getBoundingClientRect()).filter((k) => k.width && k.height)
  if (!kids.length) return r
  const left = Math.min(...kids.map((k) => k.left))
  const top = Math.min(...kids.map((k) => k.top))
  const right = Math.max(...kids.map((k) => k.right))
  const bottom = Math.max(...kids.map((k) => k.bottom))
  return new DOMRect(left, top, right - left, bottom - top)
}

import { useEffect, useState } from 'react'

type Slim = typeof import('./slim')

let mod: Slim | undefined
let pending: Promise<Slim> | undefined

/** Loads the slim index on demand, so code on every page (header, tray, palette) doesn't carry it. */
export function loadSlim(): Promise<Slim> {
  return (pending ??= import('./slim').then((m) => (mod = m)))
}

export function useSlim(): Slim | undefined {
  const [m, setM] = useState(mod)
  useEffect(() => {
    if (!m) loadSlim().then(setM)
  }, [m])
  return m
}

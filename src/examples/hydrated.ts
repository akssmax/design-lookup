import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/**
 * False on the server and during hydration, true after. Live examples mount only once this is true: their code is
 * not in the server build, and server and first client render must match (both show the placeholder).
 */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
}

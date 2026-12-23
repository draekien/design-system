import * as React from "react"

const wideQuery = "(min-width: 40rem)"

function subscribeWide(onChange: () => void) {
  const query = window.matchMedia(wideQuery)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

/** Whether the viewport is wide enough for Export to sit in the bar. */
export function useIsWide(): boolean {
  return React.useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(wideQuery).matches,
    () => true
  )
}

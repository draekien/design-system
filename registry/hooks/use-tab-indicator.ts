/** What {@link useTabIndicator} returns; spread it on `TabsNav`. */
export type TabIndicator = {
  ref: (nav: HTMLElement | null) => (() => void) | undefined
}

function scaleOf(drawn: number, laidOut: number): number {
  return laidOut === 0 || Math.abs(drawn - laidOut) < 1 ? 1 : drawn / laidOut
}

function place(nav: HTMLElement): void {
  const indicator = nav.querySelector<HTMLElement>("[data-slot=tabs-indicator]")
  const track = indicator?.parentElement
  if (indicator == null || track == null) {
    return
  }
  const link = nav.querySelector("[data-slot=tab-item][aria-current=page]")
  const box = link?.getBoundingClientRect()
  if (box === undefined || box.width === 0) {
    indicator.hidden = true
    return
  }
  const frame = track.getBoundingClientRect()
  const scaleX = scaleOf(frame.width, track.offsetWidth)
  const scaleY = scaleOf(frame.height, track.offsetHeight)
  const edges = {
    left: (box.left - frame.left) / scaleX,
    top: (box.top - frame.top) / scaleY,
    width: box.width / scaleX,
    height: box.height / scaleY,
  }
  for (const [edge, value] of Object.entries(edges)) {
    indicator.style.setProperty(`--active-tab-${edge}`, `${value}px`)
  }
  indicator.hidden = false
}

function reveal(nav: HTMLElement): void {
  const link = nav.querySelector("[data-slot=tab-item][aria-current=page]")?.getBoundingClientRect()
  if (link === undefined) {
    return
  }
  const row = nav.getBoundingClientRect()
  const fade = Number.parseFloat(getComputedStyle(nav).scrollPaddingLeft) || 0
  nav.scrollLeft +=
    Math.max(link.right + fade - row.right, 0) + Math.min(link.left - fade - row.left, 0)
}

function follow(nav: HTMLElement | null): (() => void) | undefined {
  if (nav === null) {
    return
  }
  const sizes = new ResizeObserver(() => place(nav))
  const watchSizes = (): void => {
    sizes.disconnect()
    for (const element of nav.querySelectorAll("[data-slot=tabs-track], [data-slot=tab-item]")) {
      sizes.observe(element)
    }
  }
  const links = new MutationObserver((records) => {
    if (records.some((record) => record.type === "childList")) {
      watchSizes()
    }
    if (records.some((record) => record.type === "attributes")) {
      reveal(nav)
    }
    place(nav)
  })
  watchSizes()
  links.observe(nav, { attributeFilter: ["aria-current"], subtree: true })
  const track = nav.querySelector("[data-slot=tabs-track]")
  if (track !== null) {
    links.observe(track, { childList: true })
  }
  place(nav)
  reveal(nav)
  return () => {
    sizes.disconnect()
    links.disconnect()
  }
}

const indicator: TabIndicator = { ref: follow }

/**
 * Slides `TabsNav`'s fill and bar to the link with `aria-current="page"` when another page opens or
 * a link changes size, and scrolls a row wider than its space to that link. It writes the position on the element, so it never renders your component
 * again. `Tabs` needs no hook: Base UI measures its tabs.
 */
export function useTabIndicator(): TabIndicator {
  return indicator
}

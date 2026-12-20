import * as React from "react"

/** The keys that move focus between items: ↑ ↓ to the previous and next, Home and End to the ends. */
export const rovingFocusKeys = {
  next: ["ArrowDown"],
  previous: ["ArrowUp"],
  first: ["Home"],
  last: ["End"],
} as const

export type RovingFocusMove = "next" | "previous" | "first" | "last"

/** Props for one item: a tab stop only while it is the active item. */
export type RovingFocusItemProps = {
  tabIndex: 0 | -1
  "data-roving-value": string
  onFocus: () => void
}

/** What {@link useRovingFocus} returns. */
export type RovingFocus = {
  /** The value of the item that takes Tab, or `null` before the items render. */
  activeValue: string | null
  /** Props for the element that holds the items. Items of a roving group nested inside it are not its items. */
  getContainerProps: () => {
    ref: (element: HTMLElement | null) => void
    "data-roving-container": ""
  }
  getItemProps: (value: string) => RovingFocusItemProps
  /** Focuses the item with `value`. */
  focus: (value: string) => void
  /** Focuses the item `to` names, in document order, and returns its value, or `null` past either end. */
  move: (to: RovingFocusMove) => string | null
}

function itemsIn(container: HTMLElement | null): ReadonlyArray<HTMLElement> {
  return container === null
    ? []
    : Array.from(container.querySelectorAll<HTMLElement>("[data-roving-value]")).filter(
        (item) => item.closest("[data-roving-container]") === container
      )
}

/**
 * Makes a set of items one tab stop: only the active item takes Tab, and `move` focuses another.
 * The first item is active until another one takes focus, and again when the active one is removed.
 * Before the first effect runs, as in server-rendered HTML, the first item whose props are read
 * during render takes Tab.
 */
export function useRovingFocus(): RovingFocus {
  const containerRef = React.useRef<HTMLElement | null>(null)
  const [activeValue, setActiveValue] = React.useState<string | null>(null)
  const setContainer = React.useCallback((element: HTMLElement | null) => {
    containerRef.current = element
  }, [])

  React.useEffect(() => {
    const items = itemsIn(containerRef.current)
    if (!items.some((item) => item.dataset.rovingValue === activeValue)) {
      setActiveValue(items[0]?.dataset.rovingValue ?? null)
    }
  })

  let hasFallbackStop = false
  function tabIndexOf(value: string): 0 | -1 {
    if (activeValue === null && !hasFallbackStop) {
      hasFallbackStop = true
      return 0
    }
    return value === activeValue ? 0 : -1
  }

  function focusItem(item: HTMLElement | undefined): string | null {
    item?.focus()
    return item?.dataset.rovingValue ?? null
  }

  return {
    activeValue,
    getContainerProps: () => ({ ref: setContainer, "data-roving-container": "" }),
    getItemProps: (value) => ({
      tabIndex: tabIndexOf(value),
      "data-roving-value": value,
      onFocus: () => setActiveValue(value),
    }),
    focus: (value) => {
      focusItem(itemsIn(containerRef.current).find((item) => item.dataset.rovingValue === value))
    },
    move: (to) => {
      const items = itemsIn(containerRef.current)
      const index = items.findIndex((item) => item.dataset.rovingValue === activeValue)
      switch (to) {
        case "next":
          return focusItem(items[index + 1])
        case "previous":
          return index > 0 ? focusItem(items[index - 1]) : null
        case "first":
          return focusItem(items[0])
        case "last":
          return focusItem(items.at(-1))
        default:
          return assertNever(to)
      }
    },
  }
}

function assertNever(value: never): never {
  throw new Error(`Unhandled move: ${String(value)}`)
}

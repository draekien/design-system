import { useControllableState } from "@/hooks/use-controllable-state"

/** The keys the design rules give peek: Space toggles it on the focused item, Esc closes it. */
export const peekKeys = {
  toggle: ["Space"],
  close: ["Escape"],
} as const

/** Options for {@link usePeek}. */
export type UsePeekOptions = {
  /** Pass with `onPeekValueChange` to control which value is peeked. */
  peekValue?: string | null | undefined
  defaultPeekValue?: string | null | undefined
  onPeekValueChange?: ((value: string | null) => void) | undefined
}

/** Props for the control that toggles peek on one value. */
export type PeekTriggerProps = {
  "aria-expanded": boolean
  onClick: () => void
}

/** What {@link usePeek} returns. */
export type Peek = {
  /** The peeked value, or `null` while peek is closed. */
  peekValue: string | null
  isPeeked: (value: string) => boolean
  open: (value: string) => void
  close: () => void
  toggle: (value: string) => void
  /** Moves an open peek to `value`, such as when focus moves to another item; does nothing while peek is closed. */
  follow: (value: string) => void
  getTriggerProps: (value: string) => PeekTriggerProps
}

/** Holds the one value whose preview is open, so a click can still open the item's own page. */
export function usePeek({
  peekValue: peekValueProp,
  defaultPeekValue = null,
  onPeekValueChange,
}: UsePeekOptions = {}): Peek {
  const [peekValue, setPeekValue] = useControllableState<string | null>({
    value: peekValueProp,
    defaultValue: defaultPeekValue,
    onChange: onPeekValueChange,
  })
  const toggle = (value: string) => setPeekValue((previous) => (previous === value ? null : value))

  return {
    peekValue,
    isPeeked: (value) => peekValue === value,
    open: (value) => setPeekValue(value),
    close: () => setPeekValue(null),
    toggle,
    follow: (value) => {
      if (peekValue !== null && peekValue !== value) {
        setPeekValue(value)
      }
    },
    getTriggerProps: (value) => ({
      "aria-expanded": peekValue === value,
      onClick: () => toggle(value),
    }),
  }
}

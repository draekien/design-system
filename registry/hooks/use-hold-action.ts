import * as React from "react"
import {
  type ConfirmActionKeys,
  type ConfirmActionProps,
  confirmActionKeys,
  useConfirmActionState,
} from "@/hooks/use-confirm-action"
import { createKeyDownHandler, matchesKey } from "@/hooks/use-key-bindings"

/** The keys `useHoldAction` binds by default: holding Space or Enter holds, Esc cancels a hold or stops the asking. */
export const holdActionKeys = {
  hold: ["Space", "Enter"],
  cancel: confirmActionKeys.cancel,
} as const

/** Shortcuts, in `aria-keyshortcuts` syntax, for each action in {@link holdActionKeys}. */
export type HoldActionKeys = ConfirmActionKeys & { readonly hold: ReadonlyArray<string> }

/** Options for {@link useHoldAction}. */
export type UseHoldActionOptions = {
  /** The label's verb, such as `void`: while held, the button reads `Hold to void`. */
  verb: string
  /** The question asked when a screen reader clicks, since it cannot hold, such as `Void invoice INV-2041?`. */
  question: string
  /** Runs once the button is held for `--transition-duration-hold`, or on a screen reader's second click. */
  onHold: () => void
  /** Replaces the keys of any action in {@link holdActionKeys}; pass `[]` to turn an action off. */
  keys?: Partial<HoldActionKeys> | undefined
}

/**
 * What {@link useHoldAction} returns: spread it on a `Button` with a text label, which draws the
 * tooltip, the hold fill and the held label from `confirmation`. On another element, take
 * `confirmation` out and draw them yourself.
 */
export type HoldActionProps = Omit<ConfirmActionProps, "confirmation"> & {
  confirmation: Omit<ConfirmActionProps["confirmation"], "kind"> & {
    kind: "hold"
    isHolding: boolean
    /** True for 2 seconds after a press released before the hold finished. */
    isHinting: boolean
  }
  onPointerDown: (event: React.PointerEvent<HTMLElement>) => void
  onPointerUp: (event: React.PointerEvent<HTMLElement>) => void
  onPointerLeave: (event: React.PointerEvent<HTMLElement>) => void
  onPointerCancel: (event: React.PointerEvent<HTMLElement>) => void
}

const holdFallback = 1200
const hintDuration = 2000

function readHoldDuration(element: HTMLElement): number {
  const text = getComputedStyle(element).getPropertyValue("--transition-duration-hold").trim()
  const value = Number.parseFloat(text)
  if (Number.isNaN(value)) {
    return holdFallback
  }
  return text.endsWith("s") && !text.endsWith("ms") ? value * 1000 : value
}

/**
 * Runs `onHold` only after the pointer, Space or Enter is held for `--transition-duration-hold`;
 * releasing early, dragging off, moving focus away or pressing Esc cancels the hold. A screen reader's click,
 * which cannot hold, asks `question` instead and runs `onHold` on the second click, as
 * `useConfirmAction` does. Label the button with the action, such as `Void INV-2041`, never
 * `Hold to`.
 */
export function useHoldAction({
  verb,
  question,
  onHold,
  keys,
}: UseHoldActionOptions): HoldActionProps {
  const { props: asking, confirm } = useConfirmActionState({
    verb,
    question,
    onConfirm: onHold,
    keys,
  })
  const [phase, setPhase] = React.useState<"idle" | "holding" | "hinting">("idle")
  const timerRef = React.useRef<number | null>(null)
  const isKeyPressRef = React.useRef(false)
  const stopKeyReleaseRef = React.useRef<(() => void) | null>(null)

  React.useEffect(() => {
    if (phase !== "hinting") {
      return
    }
    const timer = window.setTimeout(() => setPhase("idle"), hintDuration)
    return () => window.clearTimeout(timer)
  }, [phase])

  React.useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      stopKeyReleaseRef.current?.()
    },
    []
  )

  function startHold(element: HTMLElement) {
    if (timerRef.current !== null) {
      return
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      setPhase("idle")
      confirm()
    }, readHoldDuration(element))
    setPhase("holding")
  }

  function endHold() {
    if (timerRef.current === null) {
      return false
    }
    window.clearTimeout(timerRef.current)
    timerRef.current = null
    setPhase("idle")
    return true
  }

  function releaseHold() {
    if (endHold()) {
      setPhase("hinting")
    }
  }

  function stopKeyRelease() {
    stopKeyReleaseRef.current?.()
    stopKeyReleaseRef.current = null
  }

  const holdKeys = keys?.hold ?? holdActionKeys.hold

  function listenForKeyRelease(element: HTMLElement) {
    stopKeyRelease()
    const document = element.ownerDocument
    const onKeyUp = (event: KeyboardEvent) => {
      if (!holdKeys.some((shortcut) => matchesKey(event, shortcut))) {
        return
      }
      stopKeyRelease()
      releaseHold()
      window.setTimeout(() => {
        isKeyPressRef.current = false
      })
    }
    document.addEventListener("keyup", onKeyUp)
    stopKeyReleaseRef.current = () => document.removeEventListener("keyup", onKeyUp)
  }

  const hold = createKeyDownHandler([
    {
      keys: holdKeys,
      when: (event) => !event.repeat,
      run: (event) => {
        isKeyPressRef.current = true
        listenForKeyRelease(event.currentTarget)
        startHold(event.currentTarget)
      },
    },
  ])

  const abort = createKeyDownHandler([
    {
      keys: keys?.cancel ?? holdActionKeys.cancel,
      when: () => timerRef.current !== null,
      run: (event) => {
        event.stopPropagation()
        endHold()
      },
    },
  ])

  return {
    confirmation: {
      ...asking.confirmation,
      kind: "hold",
      isHolding: phase === "holding",
      isHinting: phase === "hinting",
    },
    onClick: (event) => {
      if (event.detail > 0 || isKeyPressRef.current) {
        return
      }
      setPhase((current) => (current === "hinting" ? "idle" : current))
      asking.onClick(event)
    },
    onKeyDown: (event) => {
      abort(event)
      asking.onKeyDown(event)
      hold(event)
    },
    onBlur: (event) => {
      endHold()
      setPhase("idle")
      stopKeyRelease()
      isKeyPressRef.current = false
      asking.onBlur(event)
    },
    onPointerDown: (event) => {
      const element = event.currentTarget
      if (element.hasPointerCapture?.(event.pointerId)) {
        element.releasePointerCapture(event.pointerId)
      }
      isKeyPressRef.current = false
      if (event.button === 0) {
        startHold(element)
      }
    },
    onPointerUp: releaseHold,
    onPointerLeave: endHold,
    onPointerCancel: endHold,
  }
}

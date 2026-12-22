import * as React from "react"
import {
  type ConfirmActionKeys,
  type ConfirmActionProps,
  confirmActionKeys,
  useConfirmAction,
} from "@/hooks/use-confirm-action"
import { createKeyDownHandler, matchesKey } from "@/hooks/use-key-bindings"

/** The keys `useHoldAction` binds by default: holding Space or Enter holds, Esc stops the asking. */
export const holdActionKeys = {
  hold: ["Space", "Enter"],
  cancel: confirmActionKeys.cancel,
} as const

/** Shortcuts, in `aria-keyshortcuts` syntax, for each action in {@link holdActionKeys}. */
export type HoldActionKeys = ConfirmActionKeys & { readonly hold: ReadonlyArray<string> }

/** Options for {@link useHoldAction}. */
export type UseHoldActionOptions = {
  /** The question asked when a screen reader clicks, since it cannot hold, such as `Void invoice INV-2041?`. */
  question: string
  /** Runs once the button is held for `--transition-duration-hold`, or on a screen reader's second click. */
  onHold: () => void
  /** Replaces the keys of any action in {@link holdActionKeys}; pass `[]` to turn an action off. */
  keys?: Partial<HoldActionKeys> | undefined
}

/**
 * What {@link useHoldAction} returns: spread it on `Button`, which draws the hold fill and the
 * question from `confirmation`. On another element, take `confirmation` out and draw them yourself.
 */
export type HoldActionProps = Omit<ConfirmActionProps, "confirmation"> & {
  confirmation: { kind: "hold"; question: string; isAsking: boolean; isHolding: boolean }
  onPointerDown: (event: React.PointerEvent<HTMLElement>) => void
  onPointerUp: (event: React.PointerEvent<HTMLElement>) => void
  onPointerLeave: (event: React.PointerEvent<HTMLElement>) => void
  onPointerCancel: (event: React.PointerEvent<HTMLElement>) => void
}

const holdFallback = 1200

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
 * releasing early, dragging off or moving focus away cancels the hold. A screen reader's click,
 * which cannot hold, asks `question` instead and runs `onHold` on the second click, as
 * `useConfirmAction` does. Name the hold and its target in the button's label, such as `Hold to void INV-2041`.
 */
export function useHoldAction({ question, onHold, keys }: UseHoldActionOptions): HoldActionProps {
  const confirm = useConfirmAction({ question, onConfirm: onHold, keys })
  const [isHolding, setIsHolding] = React.useState(false)
  const timerRef = React.useRef<number | null>(null)
  const isKeyPressRef = React.useRef(false)
  const stopKeyReleaseRef = React.useRef<(() => void) | null>(null)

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
      setIsHolding(false)
      onHold()
    }, readHoldDuration(element))
    setIsHolding(true)
  }

  function endHold() {
    if (timerRef.current === null) {
      return
    }
    window.clearTimeout(timerRef.current)
    timerRef.current = null
    setIsHolding(false)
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
      endHold()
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

  return {
    confirmation: { ...confirm.confirmation, kind: "hold", isHolding },
    onClick: (event) => {
      if (event.detail > 0 || isKeyPressRef.current) {
        return
      }
      confirm.onClick(event)
    },
    onKeyDown: (event) => {
      confirm.onKeyDown(event)
      hold(event)
    },
    onBlur: (event) => {
      endHold()
      stopKeyRelease()
      isKeyPressRef.current = false
      confirm.onBlur(event)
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
    onPointerUp: endHold,
    onPointerLeave: endHold,
    onPointerCancel: endHold,
  }
}

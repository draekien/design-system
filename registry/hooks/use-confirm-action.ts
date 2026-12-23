import * as React from "react"
import { createKeyDownHandler } from "@/hooks/use-key-bindings"

/** The keys `useConfirmAction` binds by default: Esc stops the asking. */
export const confirmActionKeys = {
  cancel: ["Escape"],
} as const

/** Shortcuts, in `aria-keyshortcuts` syntax, for each action in {@link confirmActionKeys}. */
export type ConfirmActionKeys = {
  readonly [Action in keyof typeof confirmActionKeys]: ReadonlyArray<string>
}

/** Options for {@link useConfirmAction}. */
export type UseConfirmActionOptions = {
  /** The label's verb, such as `remove`: after the first press the button reads `Confirm remove`. */
  verb: string
  /** What screen readers hear after the first press, such as `Remove Priya Shah?`. */
  question: string
  /** Runs on the second press, while the button asks. */
  onConfirm: () => void
  /** How long, in milliseconds, a question asked by a pointer press stays. Defaults to 4000. */
  timeout?: number | undefined
  /** Replaces the keys of any action in {@link confirmActionKeys}; pass `[]` to turn an action off. */
  keys?: Partial<ConfirmActionKeys> | undefined
}

/**
 * What {@link useConfirmAction} returns: spread it on a `Button` with a text label, which draws
 * `Confirm` and the verb from `confirmation`. On another element, take `confirmation` out and draw
 * them yourself.
 */
export type ConfirmActionProps = {
  confirmation: { kind: "press"; verb: string; question: string; isAsking: boolean }
  onClick: (event: React.MouseEvent<HTMLElement>) => void
  onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void
  onBlur: (event: React.FocusEvent<HTMLElement>) => void
}

const defaultTimeout = 4000

type Asking = "no" | "until-timeout" | "until-blur"

function isRepeatedActivation(event: React.KeyboardEvent): boolean {
  return event.repeat && (event.key === "Enter" || event.key === " ")
}

/**
 * Asks on the first press and runs `onConfirm` on the second. Esc, focus leaving the button, or
 * `timeout` after a pointer press stop the asking; a question asked from the keyboard or a screen
 * reader stays until focus leaves. A double-click never confirms, and a held Enter or Space does
 * not repeat into a confirm.
 */
export function useConfirmAction(options: UseConfirmActionOptions): ConfirmActionProps {
  return useConfirmActionState(options).props
}

/** `useConfirmAction` with `confirm`, which stops the asking and runs `onConfirm`, for a hook built on it. */
export function useConfirmActionState({
  verb,
  question,
  onConfirm,
  timeout = defaultTimeout,
  keys,
}: UseConfirmActionOptions): { props: ConfirmActionProps; confirm: () => void } {
  const [asking, setAsking] = React.useState<Asking>("no")
  const isAsking = asking !== "no"

  React.useEffect(() => {
    if (asking !== "until-timeout") {
      return
    }
    const timer = window.setTimeout(() => setAsking("no"), timeout)
    return () => window.clearTimeout(timer)
  }, [asking, timeout])

  const stopAsking = () => setAsking("no")
  const confirm = () => {
    stopAsking()
    onConfirm()
  }

  const cancel = createKeyDownHandler([
    {
      keys: keys?.cancel ?? confirmActionKeys.cancel,
      when: () => isAsking,
      run: (event) => {
        event.stopPropagation()
        stopAsking()
      },
    },
  ])

  const props: ConfirmActionProps = {
    confirmation: { kind: "press", verb, question, isAsking },
    onClick: (event) => {
      if (!isAsking) {
        setAsking(event.detail > 0 ? "until-timeout" : "until-blur")
        return
      }
      if (event.detail > 1) {
        return
      }
      confirm()
    },
    onKeyDown: (event) => {
      if (isRepeatedActivation(event)) {
        event.preventDefault()
        return
      }
      cancel(event)
    },
    onBlur: stopAsking,
  }
  return { props, confirm }
}

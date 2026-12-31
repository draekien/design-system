import * as React from "react"
import { flushSync } from "react-dom"
import { Button } from "@/components/button.tsx"
import { cn } from "@/lib/cn.ts"

/** What an action did: a message and, when it can be undone, the message its Undo states. */
export type ActionResult =
  | { kind: "final"; message: string }
  | { kind: "undoable"; message: string; undone: string }

/** Moves focus to a result's Undo, or to its message when it has none. */
export type ActionResultHandle = { focus: () => void }

/**
 * States an action's result where it was run, with Undo while it can be reversed. Keep it mounted so
 * screen readers hear the message. After Undo the message stating the reversal takes focus.
 */
export function ActionResultLine({
  result,
  onUndo,
  ref,
  className,
}: {
  result: ActionResult | null
  onUndo: (next: ActionResult) => void
  ref?: React.Ref<ActionResultHandle> | undefined
  className?: string
}): React.ReactElement {
  const messageRef = React.useRef<HTMLParagraphElement>(null)
  const undoRef = React.useRef<HTMLButtonElement>(null)
  React.useImperativeHandle(
    ref,
    () => ({ focus: () => (undoRef.current ?? messageRef.current)?.focus() }),
    []
  )
  return (
    <div className={cn("flex items-center gap-related", className)}>
      <p
        ref={messageRef}
        role="status"
        tabIndex={-1}
        className="rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
      >
        {result?.message}
      </p>
      {result?.kind === "undoable" ? (
        <Button
          ref={undoRef}
          variant="inline"
          className="pointer-coarse:min-w-11"
          onKeyDown={(event) => {
            if (event.repeat && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault()
            }
          }}
          onClick={() => {
            flushSync(() => onUndo({ kind: "final", message: result.undone }))
            messageRef.current?.focus()
          }}
        >
          Undo
        </Button>
      ) : null}
    </div>
  )
}

import * as React from "react"

/** The part of Base UI's change details that {@link useRichTooltip} reads. */
export type RichTooltipChange = { reason: string; event: Event; cancel: () => void }

function returnsFocusToTrigger(target: EventTarget | null): boolean {
  if (target === document.body) {
    return true
  }
  return target instanceof Element && target.closest('[data-slot="rich-tooltip-content"]') !== null
}

/** What {@link useRichTooltip} returns: spread each key on the part it names. */
export type RichTooltipProps = {
  /** Spread on `RichTooltip`. */
  root: {
    open: boolean
    actionsRef: React.RefObject<{ close: () => void; unmount: () => void } | null>
    onOpenChange: (open: boolean, details: RichTooltipChange) => void
  }
  /** Spread on `RichTooltipTrigger`. */
  trigger: {
    onFocus: (event: React.FocusEvent<HTMLElement>) => void
    onBlur: () => void
  }
  /** Spread on `RichTooltipContent`. */
  content: {
    initialFocus: false
  }
}

/**
 * Opens a `RichTooltip` when its trigger takes keyboard focus, which Base UI's Popover does not do.
 * Focus stays on the trigger and Tab moves into the content. While focus opened it, pressing the
 * trigger or moving the pointer off it leaves it open. Esc closes it, and it stays closed until
 * focus leaves the trigger and returns.
 */
export function useRichTooltip(): RichTooltipProps {
  const [open, setOpen] = React.useState(false)
  const focus = React.useRef<"idle" | "opened" | "dismissed">("idle")
  const actions = React.useRef<{ close: () => void; unmount: () => void }>(null)
  return {
    root: {
      open,
      actionsRef: actions,
      onOpenChange: (next, details) => {
        const keptOpen = details.reason === "trigger-press" || details.reason === "trigger-hover"
        if (!next && keptOpen && focus.current === "opened") {
          details.cancel()
          return
        }
        if (details.reason === "escape-key" && returnsFocusToTrigger(details.event.target)) {
          focus.current = "dismissed"
        } else if (!next) {
          focus.current = "idle"
        }
        setOpen(next)
      },
    },
    trigger: {
      onFocus: (event) => {
        if (focus.current !== "dismissed" && event.currentTarget.matches(":focus-visible")) {
          if (open) {
            // biome-ignore lint/suspicious/noUnnecessaryConditions: Base UI assigns actionsRef; the rule reads only its initial null
            actions.current?.close()
          }
          focus.current = "opened"
          setOpen(true)
        }
      },
      onBlur: () => {
        if (focus.current === "dismissed") {
          focus.current = "idle"
        }
      },
    },
    content: { initialFocus: false },
  }
}

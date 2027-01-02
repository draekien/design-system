/** The part of Base UI's change details that {@link useTruncatedTooltip} reads. */
export type TruncatedTooltipChange = { trigger?: Element | undefined; cancel: () => void }

function isTruncated(element: Element): boolean {
  return (
    element.scrollWidth > element.clientWidth &&
    getComputedStyle(element).textOverflow === "ellipsis"
  )
}

/** What {@link useTruncatedTooltip} returns: spread each key on the part it names. */
export type TruncatedTooltipProps = {
  /** Spread on `Tooltip`. */
  root: {
    onOpenChange: (open: boolean, details: TruncatedTooltipChange) => void
  }
}

function labelIsTruncated(trigger: Element): boolean {
  const label = trigger.querySelector('[data-slot="menu-item-label"]')
  const texts = label === null ? [trigger, ...trigger.querySelectorAll("*")] : [label]
  return texts.some(isTruncated)
}

const props: TruncatedTooltipProps = {
  root: {
    onOpenChange: (open, { trigger, cancel }) => {
      if (!open || trigger === undefined) {
        return
      }
      const pointerOpensPopup = trigger.hasAttribute("aria-haspopup") && trigger.matches(":hover")
      if (pointerOpensPopup || !labelIsTruncated(trigger)) {
        cancel()
      }
    },
  },
}

/**
 * Keeps a `Tooltip` closed unless its trigger's text is cut off by an ellipsis, measured each time it
 * would open. On a menu item only the label counts, not the addon. A trigger with its own popup, such
 * as a submenu, shows no tooltip under the pointer. Give the tooltip the same text as the label.
 */
export function useTruncatedTooltip(): TruncatedTooltipProps {
  return props
}

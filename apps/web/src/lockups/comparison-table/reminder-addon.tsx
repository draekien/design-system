import { Mail01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ButtonAddon } from "@workspace/registry/components/button.tsx"
import { Figure } from "@workspace/registry/components/figure.tsx"
import type * as React from "react"

/** The word for `count` reminders. */
export function reminderNoun(count: number): string {
  return count === 1 ? "reminder" : "reminders"
}

/**
 * The count after `Send reminder`. Call it in the button's children rather than rendering a
 * component, so `Button` still finds a `ButtonAddon` and keeps it while the button is held.
 */
export function reminderAddon(count: number): React.ReactElement {
  return (
    <ButtonAddon>
      <HugeiconsIcon icon={Mail01Icon} />
      <Figure value={count} />
      <span className="sr-only">{reminderNoun(count)}</span>
    </ButtonAddon>
  )
}

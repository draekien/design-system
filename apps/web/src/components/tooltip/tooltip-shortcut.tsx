import { ViewIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

export function TooltipShortcutExample(): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="ghost" size="icon" aria-label="Peek" aria-keyshortcuts="Space" />}
      >
        <HugeiconsIcon icon={ViewIcon} strokeWidth={1.75} aria-hidden="true" />
      </TooltipTrigger>
      <TooltipContent shortcut="Space">Peek</TooltipContent>
    </Tooltip>
  )
}

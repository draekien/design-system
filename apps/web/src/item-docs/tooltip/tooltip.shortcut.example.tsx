import { ViewIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonMedia } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

export function TooltipShortcutExample(): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="ghost" aria-label="Peek" aria-keyshortcuts="Space" />}
      >
        <ButtonMedia>
          <HugeiconsIcon icon={ViewIcon} strokeWidth={1.75} aria-hidden="true" />
        </ButtonMedia>
      </TooltipTrigger>
      <TooltipContent shortcut="Space">Peek</TooltipContent>
    </Tooltip>
  )
}

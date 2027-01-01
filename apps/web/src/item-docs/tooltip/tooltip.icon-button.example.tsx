import { Link01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonMedia } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

export function TooltipIconButton(): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" aria-label="Copy link" />}>
        <ButtonMedia>
          <HugeiconsIcon icon={Link01Icon} strokeWidth={1.75} aria-hidden="true" />
        </ButtonMedia>
      </TooltipTrigger>
      <TooltipContent>Copy link</TooltipContent>
    </Tooltip>
  )
}

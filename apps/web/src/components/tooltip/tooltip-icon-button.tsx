import { MailSend01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

export function TooltipIconButton(): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Send reminder" />}>
        <HugeiconsIcon icon={MailSend01Icon} strokeWidth={1.75} aria-hidden="true" />
      </TooltipTrigger>
      <TooltipContent>Send reminder</TooltipContent>
    </Tooltip>
  )
}

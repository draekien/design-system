import { MoreVerticalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonMedia } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { RecordMenu } from "../button/button-parts.guidelines.tsx"

export function MenuTrigger(): React.ReactElement {
  return (
    <Tooltip disabled>
      <TooltipTrigger render={<Button variant="ghost" aria-label="Show actions" />}>
        <ButtonMedia>
          <HugeiconsIcon icon={MoreVerticalIcon} />
        </ButtonMedia>
      </TooltipTrigger>
      <TooltipContent>Show actions</TooltipContent>
    </Tooltip>
  )
}

export function InvoiceMenu(): React.ReactElement {
  return <RecordMenu items={["Reassign", "Archive"]} divided={false} />
}

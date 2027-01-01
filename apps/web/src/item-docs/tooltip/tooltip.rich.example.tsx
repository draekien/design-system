import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonLink, ButtonMedia } from "@/components/button.tsx"
import {
  RichTooltip,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
} from "@/components/tooltip.tsx"
import { useRichTooltip } from "@/hooks/use-rich-tooltip.ts"

export function TooltipRich(): React.ReactElement {
  const help = useRichTooltip()
  return (
    <div className="flex items-center gap-related text-sm">
      Reference
      <RichTooltip {...help.root}>
        <RichTooltipTrigger
          {...help.trigger}
          render={<Button variant="ghost" aria-label="Reference format" />}
        >
          <ButtonMedia>
            <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={1.75} aria-hidden="true" />
          </ButtonMedia>
        </RichTooltipTrigger>
        <RichTooltipContent {...help.content}>
          <RichTooltipTitle>Reference format</RichTooltipTitle>
          <RichTooltipDescription>
            INV, a hyphen, then four digits, such as&nbsp;INV-2041.
          </RichTooltipDescription>
          <ButtonLink variant="inline" href="#numbering-rules">
            Numbering rules
          </ButtonLink>
        </RichTooltipContent>
      </RichTooltip>
    </div>
  )
}

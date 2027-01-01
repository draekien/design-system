import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Button, ButtonMedia } from "@/components/button.tsx"
import {
  RichTooltip,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
} from "@/components/tooltip.tsx"
import { useRichTooltip } from "@/hooks/use-rich-tooltip.ts"

export function UseRichTooltipUnavailable(): React.ReactElement {
  const help = useRichTooltip()
  const [asked, setAsked] = React.useState(false)
  return (
    <div className="flex items-center gap-related">
      <Button variant="outline" disabled>
        Void INV-2041
      </Button>
      <RichTooltip {...help.root}>
        <RichTooltipTrigger
          {...help.trigger}
          render={<Button variant="ghost" aria-label="Voiding is unavailable" />}
        >
          <ButtonMedia>
            <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={1.75} aria-hidden="true" />
          </ButtonMedia>
        </RichTooltipTrigger>
        <RichTooltipContent side="bottom" {...help.content}>
          <RichTooltipTitle>Voiding is unavailable</RichTooltipTitle>
          <RichTooltipDescription>
            Only a billing admin can void a paid invoice.
          </RichTooltipDescription>
          <Button
            variant="outline"
            size="sm"
            disabled={asked}
            focusableWhenDisabled
            onClick={() => setAsked(true)}
          >
            Ask an admin
          </Button>
          <p role="status" className="empty:sr-only">
            {asked ? "Asked 1 billing admin" : null}
          </p>
        </RichTooltipContent>
      </RichTooltip>
    </div>
  )
}

import { Tooltip } from "@base-ui/react/tooltip"
import { ArrowRight02Icon, Download04Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button } from "@/components/button.tsx"

export function ButtonIcons(): React.ReactElement {
  return (
    <div className="flex flex-wrap items-center gap-related">
      <Button variant="outline">
        <HugeiconsIcon icon={Download04Icon} data-icon="inline-start" />
        Export
      </Button>
      <Button>
        Review invoices
        <HugeiconsIcon
          icon={ArrowRight02Icon}
          data-icon="inline-end"
          className="rtl:-scale-x-100"
        />
      </Button>
      <Tooltip.Root>
        <Tooltip.Trigger
          delay={300}
          render={<Button variant="ghost" size="icon" aria-label="More actions" />}
        >
          <HugeiconsIcon icon={MoreHorizontalIcon} />
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner side="top" sideOffset={4} className="z-popover">
            <Tooltip.Popup className="rounded-sm bg-foreground px-1.5 py-0.5 text-background text-label">
              More actions
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </div>
  )
}

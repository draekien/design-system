import { Menu } from "@base-ui/react/menu"
import { MoreVerticalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Button, ButtonMedia } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

const menuItem =
  "flex min-h-8 w-full cursor-default items-center rounded-sm px-2 text-left text-sm outline-hidden data-highlighted:bg-muted pointer-coarse:min-h-11"

export function TooltipMenuTrigger(): React.ReactElement {
  const [open, setOpen] = React.useState(false)
  return (
    <Menu.Root open={open} onOpenChange={setOpen}>
      <Tooltip disabled={open}>
        <TooltipTrigger
          render={<Menu.Trigger render={<Button variant="ghost" aria-label="Show actions" />} />}
        >
          <ButtonMedia>
            <HugeiconsIcon icon={MoreVerticalIcon} strokeWidth={1.75} aria-hidden="true" />
          </ButtonMedia>
        </TooltipTrigger>
        <TooltipContent>Show actions</TooltipContent>
      </Tooltip>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="start" sideOffset={4} className="z-popover">
          <Menu.Popup className="flex w-48 flex-col gap-run rounded-lg border bg-background p-1 shadow-popover outline-hidden">
            <Menu.Item className={menuItem}>Reassign</Menu.Item>
            <Menu.Item className={menuItem}>Archive</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

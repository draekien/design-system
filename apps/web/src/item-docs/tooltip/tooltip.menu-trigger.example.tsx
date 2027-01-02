import { MoreVerticalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Button, ButtonMedia } from "@/components/button.tsx"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/menu.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

export function TooltipMenuTrigger(): React.ReactElement {
  const [open, setOpen] = React.useState(false)
  return (
    <Menu open={open} onOpenChange={setOpen}>
      <Tooltip disabled={open}>
        <TooltipTrigger
          render={<MenuTrigger render={<Button variant="ghost" aria-label="Show actions" />} />}
        >
          <ButtonMedia>
            <HugeiconsIcon icon={MoreVerticalIcon} strokeWidth={1.75} aria-hidden="true" />
          </ButtonMedia>
        </TooltipTrigger>
        <TooltipContent>Show actions</TooltipContent>
      </Tooltip>
      <MenuContent>
        <MenuItem>Reassign</MenuItem>
        <MenuItem>Archive</MenuItem>
      </MenuContent>
    </Menu>
  )
}

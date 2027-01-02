import { MoreHorizontalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"

import { Button, ButtonMedia } from "@/components/button.tsx"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/menu.tsx"
import { Separator } from "@/components/separator.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

export function MenuAboveBar(): React.ReactElement {
  const [open, setOpen] = React.useState(false)
  const [result, setResult] = React.useState("")

  return (
    <div className="flex w-full max-w-sm flex-col gap-related pt-32 text-body">
      <output className="flex min-h-6 items-center gap-related text-muted-foreground">
        {result}
        {result === "Draft discarded" ? (
          <Button variant="inline" onClick={() => setResult("Draft restored")}>
            Undo
          </Button>
        ) : null}
      </output>
      <div className="flex items-center justify-end gap-related rounded-lg border p-1">
        <Button variant="ghost" onClick={() => setResult("Reply sent")}>
          Send reply
        </Button>
        <Menu open={open} onOpenChange={setOpen}>
          <Tooltip disabled={open}>
            <TooltipTrigger
              render={
                <MenuTrigger render={<Button variant="ghost" aria-label="Show reply actions" />} />
              }
            >
              <ButtonMedia>
                <HugeiconsIcon icon={MoreHorizontalIcon} />
              </ButtonMedia>
            </TooltipTrigger>
            <TooltipContent>Show reply actions</TooltipContent>
          </Tooltip>
          <MenuContent side="top" align="end">
            <MenuItem onClick={() => setResult("Reply scheduled for 9:00")}>Schedule send</MenuItem>
            <MenuItem onClick={() => setResult("Draft saved")}>Save draft</MenuItem>
            <Separator />
            <MenuItem color="destructive" onClick={() => setResult("Draft discarded")}>
              Discard draft
            </MenuItem>
          </MenuContent>
        </Menu>
      </div>
    </div>
  )
}

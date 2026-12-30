import { AlertDialog } from "@base-ui/react/alert-dialog"
import * as React from "react"
import { Button } from "@/components/button.tsx"

/**
 * States what an action does before it runs. Cancel takes focus, and `onConfirmed` runs once the
 * dialog has closed from a press of the action's button.
 */
export function ConsequenceDialog({
  open,
  onOpenChange,
  title,
  consequence,
  action,
  onConfirmed,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  consequence: string
  action: string
  onConfirmed: () => void
}): React.ReactElement {
  const cancelRef = React.useRef<HTMLButtonElement>(null)
  const isConfirmed = React.useRef(false)
  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(next) => onOpenChange(next)}
      onOpenChangeComplete={(next) => {
        if (!next && isConfirmed.current) {
          isConfirmed.current = false
          onConfirmed()
        }
      }}
    >
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-popover bg-foreground/20" />
        <AlertDialog.Popup
          initialFocus={cancelRef}
          className="fixed top-1/2 left-1/2 z-popover flex w-80 max-w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-related rounded-lg border bg-background p-3 shadow-popover outline-hidden"
        >
          <AlertDialog.Title className="font-semibold text-sm">{title}</AlertDialog.Title>
          <AlertDialog.Description className="text-muted-foreground text-sm">
            {consequence}
          </AlertDialog.Description>
          <div className="flex justify-end gap-related">
            <AlertDialog.Close ref={cancelRef} render={<Button variant="ghost" />}>
              Cancel
            </AlertDialog.Close>
            <Button
              variant="ghost"
              color="destructive"
              onClick={() => {
                isConfirmed.current = true
                onOpenChange(false)
              }}
            >
              {action}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

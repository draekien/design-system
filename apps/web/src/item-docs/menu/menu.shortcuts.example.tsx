import * as React from "react"

import { Button } from "@/components/button.tsx"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemLabel,
  MenuItemShortcut,
  MenuTrigger,
} from "@/components/menu.tsx"
import { useKeyBindings } from "@/hooks/use-key-bindings.ts"

export function MenuShortcuts(): React.ReactElement {
  const [open, setOpen] = React.useState(false)
  const [result, setResult] = React.useState("")

  const finish = (message: string): void => {
    setResult(message)
    setOpen(false)
  }
  const handleEdit = (): void => finish("Editing TSK-14")
  const handleDuplicate = (): void => finish("Duplicated TSK-14")
  const handleCopyLink = (): void => finish("Link copied")

  const keys = useKeyBindings([
    { keys: ["E"], run: handleEdit },
    { keys: ["D"], run: handleDuplicate },
    { keys: ["Shift+C"], run: handleCopyLink },
  ])

  return (
    <div className="flex flex-col items-start gap-related text-body">
      <Menu open={open} onOpenChange={setOpen}>
        <MenuTrigger
          render={<Button variant="filled" color="secondary" />}
          onKeyDown={keys.onKeyDown}
        >
          Task shortcuts
        </MenuTrigger>
        <MenuContent onKeyDown={keys.onKeyDown}>
          <MenuItem aria-keyshortcuts="E" onClick={handleEdit}>
            <MenuItemLabel>Edit task</MenuItemLabel>
            <MenuItemShortcut>E</MenuItemShortcut>
          </MenuItem>
          <MenuItem aria-keyshortcuts="D" onClick={handleDuplicate}>
            <MenuItemLabel>Duplicate task</MenuItemLabel>
            <MenuItemShortcut>D</MenuItemShortcut>
          </MenuItem>
          <MenuItem aria-keyshortcuts="Shift+C" onClick={handleCopyLink}>
            <MenuItemLabel>Copy link</MenuItemLabel>
            <MenuItemShortcut>⇧C</MenuItemShortcut>
          </MenuItem>
          <MenuItem onClick={() => finish("Added TSK-14 to favourites")}>
            Add to favourites
          </MenuItem>
        </MenuContent>
      </Menu>
      <output className="min-h-6 text-muted-foreground">{result}</output>
    </div>
  )
}

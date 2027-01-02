import * as React from "react"

import { Button } from "@/components/button.tsx"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/components/menu.tsx"
import { Separator } from "@/components/separator.tsx"

const people = ["Mira Okafor", "Jun Park", "Dev Patel", "Ana Lim"]
const states = ["Backlog", "In progress", "In review", "Done"]

export function MenuSubmenus(): React.ReactElement {
  const [result, setResult] = React.useState("")

  return (
    <div className="flex flex-col items-start gap-related text-body">
      <Menu>
        <MenuTrigger render={<Button variant="filled" color="secondary" />}>
          Task actions
        </MenuTrigger>
        <MenuContent>
          <MenuSubmenu>
            <MenuSubmenuTrigger>Assign to</MenuSubmenuTrigger>
            <MenuContent>
              {people.map((person) => (
                <MenuItem key={person} onClick={() => setResult(`Assigned to ${person}`)}>
                  {person}
                </MenuItem>
              ))}
            </MenuContent>
          </MenuSubmenu>
          <MenuSubmenu>
            <MenuSubmenuTrigger>Move to</MenuSubmenuTrigger>
            <MenuContent>
              {states.map((state) => (
                <MenuItem key={state} onClick={() => setResult(`Moved to ${state}`)}>
                  {state}
                </MenuItem>
              ))}
            </MenuContent>
          </MenuSubmenu>
          <MenuItem onClick={() => setResult("Duplicated TSK-14")}>Duplicate task</MenuItem>
          <MenuItem onClick={() => setResult("Link copied")}>Copy link</MenuItem>
          <Separator />
          <MenuItem onClick={() => setResult("Archived TSK-14")}>Archive task</MenuItem>
        </MenuContent>
      </Menu>
      <output className="flex min-h-6 items-center gap-related text-muted-foreground">
        {result}
        {result === "Archived TSK-14" ? (
          <Button variant="inline" onClick={() => setResult("Restored TSK-14")}>
            Undo
          </Button>
        ) : null}
      </output>
    </div>
  )
}

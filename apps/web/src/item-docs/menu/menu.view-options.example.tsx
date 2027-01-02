import * as React from "react"

import { Button } from "@/components/button.tsx"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components/menu.tsx"
import { Separator } from "@/components/separator.tsx"

const properties = [
  { value: "id", name: "ID" },
  { value: "owner", name: "Owner" },
  { value: "due", name: "Due date" },
] as const

type Property = (typeof properties)[number]["value"]

const tasks = [
  { id: "TSK-14", name: "Renew insurance", owner: "Mira Okafor", due: "9 Mar", day: 9 },
  { id: "TSK-15", name: "Audit access", owner: "Jun Park", due: "4 Mar", day: 4 },
] as const

export function MenuViewOptions(): React.ReactElement {
  const [shown, setShown] = React.useState<ReadonlyArray<Property>>(["id", "owner", "due"])
  const [order, setOrder] = React.useState("due")
  const sorted = [...tasks].sort((a, b) =>
    order === "due" ? a.day - b.day : a.name.localeCompare(b.name)
  )

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-related text-body">
      <Menu>
        <MenuTrigger render={<Button variant="filled" color="secondary" />}>
          View options
        </MenuTrigger>
        <MenuContent>
          <MenuGroup>
            <MenuGroupLabel>Show</MenuGroupLabel>
            {properties.map(({ value, name }) => (
              <MenuCheckboxItem
                key={value}
                checked={shown.includes(value)}
                onCheckedChange={(checked) =>
                  setShown(checked ? [...shown, value] : shown.filter((item) => item !== value))
                }
              >
                {name}
              </MenuCheckboxItem>
            ))}
          </MenuGroup>
          <Separator />
          <MenuRadioGroup value={order} onValueChange={setOrder}>
            <MenuGroupLabel>Sort by</MenuGroupLabel>
            <MenuRadioItem value="due">Due date</MenuRadioItem>
            <MenuRadioItem value="name">Name</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
      <ul className="flex w-full flex-col gap-run">
        {sorted.map((task) => (
          <li key={task.id} className="flex min-h-row items-center gap-related">
            {shown.includes("id") ? (
              <span className="text-muted-foreground tabular-nums">{task.id}</span>
            ) : null}
            <span className="min-w-0 flex-1 truncate">{task.name}</span>
            {shown.includes("owner") ? <span>{task.owner}</span> : null}
            {shown.includes("due") ? <span className="tabular-nums">{task.due}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

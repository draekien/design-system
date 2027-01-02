import { ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"

import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupItemLabel,
  ToggleGroupItemMedia,
} from "@/components/toggle-group.tsx"

const properties = [
  { value: "id", name: "ID" },
  { value: "owner", name: "Owner" },
  { value: "due", name: "Due date" },
] as const

type Property = (typeof properties)[number]["value"]

const tasks = [
  { id: "TSK-14", name: "Renew insurance", owner: "Mira Okafor", due: "4 Mar" },
  { id: "TSK-15", name: "Review access", owner: "Jun Park", due: "9 Mar" },
] as const

export function ToggleGroupDisplay(): React.ReactElement {
  const titleId = React.useId()
  const [shown, setShown] = React.useState<ReadonlyArray<Property>>(["id", "owner"])

  return (
    <div className="flex w-full max-w-sm flex-col gap-related text-body">
      <p id={titleId} className="text-label text-muted-foreground">
        Properties
      </p>
      <ToggleGroup<Property>
        multiple
        size="sm"
        aria-labelledby={titleId}
        value={shown}
        onValueChange={setShown}
      >
        {properties.map(({ value, name }) => (
          <ToggleGroupItem key={value} value={value}>
            <ToggleGroupItemMedia>
              <HugeiconsIcon icon={shown.includes(value) ? ViewIcon : ViewOffSlashIcon} />
            </ToggleGroupItemMedia>
            <ToggleGroupItemLabel>{name}</ToggleGroupItemLabel>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ul className="flex flex-col gap-run">
        {tasks.map((task) => (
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

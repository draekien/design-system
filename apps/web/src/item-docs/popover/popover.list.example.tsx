import type * as React from "react"
import { Button } from "@/components/button.tsx"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/popover.tsx"

const watchers = [
  { initials: "MO", name: "Mira Okafor", role: "Security lead" },
  { initials: "JL", name: "Jonas Lindqvist", role: "Compliance" },
]

export function PopoverList(): React.ReactElement {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="filled" color="secondary" size="sm" />}>
        2 watchers
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Watchers · 2</PopoverTitle>
        <PopoverDescription>Told when the record changes.</PopoverDescription>
        <ul>
          {watchers.map((watcher) => (
            <li key={watcher.initials} className="flex min-h-7 items-center">
              <Entity>
                <EntityMedia>{watcher.initials}</EntityMedia>
                <EntityName>{watcher.name}</EntityName>
                <EntityDescription>{watcher.role}</EntityDescription>
              </Entity>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

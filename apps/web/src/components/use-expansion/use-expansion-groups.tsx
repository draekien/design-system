import * as React from "react"
import { Button } from "@/components/button.tsx"
import {
  type Expansion,
  useExpansion,
  useExpansionTrigger,
  useIsExpanded,
} from "@/hooks/use-expansion.ts"

const groups = [
  { value: "in-review", name: "In review", records: ["Quarterly access review"] },
  { value: "approved", name: "Approved", records: ["Retention policy update"] },
  { value: "draft", name: "Draft", records: ["Vendor contract renewal"] },
]

export function UseExpansionGroups(): React.ReactElement {
  const expansion = useExpansion({ defaultExpandedValues: ["in-review"] })
  return (
    <div className="flex flex-col gap-related text-sm pointer-coarse:gap-hit-coarse-gap">
      {groups.map((group) => (
        <Group key={group.value} expansion={expansion} group={group} />
      ))}
    </div>
  )
}

function Group({
  expansion,
  group,
}: {
  expansion: Expansion
  group: (typeof groups)[number]
}): React.ReactElement {
  const id = React.useId()
  const trigger = useExpansionTrigger(expansion, group.value)
  const isExpanded = useIsExpanded(expansion, group.value)
  return (
    <section className="flex flex-col gap-related">
      <Button variant="ghost" size="sm" aria-controls={id} {...trigger}>
        {group.name}
      </Button>
      <ul id={id} hidden={!isExpanded}>
        {group.records.map((record) => (
          <li key={record} className="px-2">
            {record}
          </li>
        ))}
      </ul>
    </section>
  )
}

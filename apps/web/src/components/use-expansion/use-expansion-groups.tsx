import * as React from "react"
import { Button } from "@/components/button.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"

const groups = [
  { value: "in-review", name: "In review", records: ["Quarterly access review"] },
  { value: "approved", name: "Approved", records: ["Retention policy update"] },
  { value: "draft", name: "Draft", records: ["Vendor contract renewal"] },
]

export function UseExpansionGroups(): React.ReactElement {
  const expansion = useExpansion({ defaultExpandedValues: ["in-review"] })
  const id = React.useId()
  return (
    <div className="flex flex-col gap-related text-sm">
      {groups.map((group) => (
        <section key={group.value} className="flex flex-col gap-related">
          <Button
            variant="ghost"
            size="sm"
            aria-controls={`${id}-${group.value}`}
            {...expansion.getTriggerProps(group.value)}
          >
            {group.name}
          </Button>
          <ul id={`${id}-${group.value}`} hidden={!expansion.isExpanded(group.value)}>
            {group.records.map((record) => (
              <li key={record} className="px-2">
                {record}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

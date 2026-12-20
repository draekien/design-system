import type * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"
import { useSelection } from "@/hooks/use-selection.ts"

const records = [
  { id: "REC-104", title: "Quarterly access review" },
  { id: "REC-103", title: "Retention policy update" },
  { id: "REC-102", title: "Vendor contract renewal" },
]

export function UseSelectionGroup(): React.ReactElement {
  const selection = useSelection()
  return (
    <div className="flex flex-col gap-related text-sm">
      <span className="flex items-center gap-related font-medium">
        <Checkbox
          aria-label="Approved"
          {...selection.getCheckboxProps(records.map((record) => record.id))}
        />
        <span aria-hidden="true">Approved</span>
      </span>
      <ul className="flex flex-col gap-related px-2">
        {records.map((record) => (
          <li key={record.id}>
            <span className="flex items-center gap-related">
              <Checkbox aria-label={record.title} {...selection.getCheckboxProps([record.id])} />
              <span aria-hidden="true">{record.title}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

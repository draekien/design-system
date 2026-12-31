import type * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"
import { type Selection, useSelection, useSelectionCheckbox } from "@/hooks/use-selection.ts"

const records = [
  { id: "REC-104", title: "Quarterly access review" },
  { id: "REC-103", title: "Retention policy update" },
  { id: "REC-102", title: "Vendor contract renewal" },
]

const recordIds = records.map((record) => record.id)

export function UseSelectionGroup(): React.ReactElement {
  const selection = useSelection()
  return (
    <div className="flex flex-col gap-related text-sm">
      <span className="flex items-center gap-related font-medium">
        <Checkbox aria-label="Approved" {...useSelectionCheckbox(selection, recordIds)} />
        <span aria-hidden="true">Approved</span>
      </span>
      <ul className="flex flex-col gap-related px-2">
        {records.map((record) => (
          <RecordRow key={record.id} selection={selection} record={record} />
        ))}
      </ul>
    </div>
  )
}

function RecordRow({
  selection,
  record,
}: {
  selection: Selection
  record: (typeof records)[number]
}): React.ReactElement {
  return (
    <li>
      <span className="flex items-center gap-related">
        <Checkbox aria-label={record.title} {...useSelectionCheckbox(selection, [record.id])} />
        <span aria-hidden="true">{record.title}</span>
      </span>
    </li>
  )
}

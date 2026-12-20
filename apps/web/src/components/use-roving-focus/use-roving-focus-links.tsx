import type * as React from "react"
import { useKeyBindings } from "@/hooks/use-key-bindings.ts"
import { rovingFocusKeys, useRovingFocus } from "@/hooks/use-roving-focus.ts"

const records = [
  { id: "REC-104", title: "Quarterly access review" },
  { id: "REC-103", title: "Retention policy update" },
  { id: "REC-102", title: "Vendor contract renewal" },
]

export function UseRovingFocusLinks(): React.ReactElement {
  const roving = useRovingFocus()
  const keys = useKeyBindings([
    { keys: rovingFocusKeys.next, run: () => roving.move("next") },
    { keys: rovingFocusKeys.previous, run: () => roving.move("previous") },
    { keys: rovingFocusKeys.first, run: () => roving.move("first") },
    { keys: rovingFocusKeys.last, run: () => roving.move("last") },
  ])
  return (
    <ul
      aria-label="Records"
      className="flex flex-col gap-related text-sm"
      {...roving.getContainerProps()}
      {...keys}
    >
      {records.map((record) => (
        <li key={record.id}>
          <a href={`#${record.id}`} className="underline" {...roving.getItemProps(record.id)}>
            {record.title}
          </a>
        </li>
      ))}
    </ul>
  )
}

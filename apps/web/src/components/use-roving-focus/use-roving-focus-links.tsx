import type * as React from "react"
import { useKeyBindings } from "@/hooks/use-key-bindings.ts"
import {
  type RovingFocus,
  rovingFocusKeys,
  useRovingFocus,
  useRovingItem,
} from "@/hooks/use-roving-focus.ts"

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
        <RecordLink key={record.id} roving={roving} record={record} />
      ))}
    </ul>
  )
}

function RecordLink({
  roving,
  record,
}: {
  roving: RovingFocus
  record: (typeof records)[number]
}): React.ReactElement {
  return (
    <li>
      <a
        href={`#${record.id}`}
        className="border-current/30 border-b hover:border-current"
        {...useRovingItem(roving, record.id)}
      >
        {record.title}
      </a>
    </li>
  )
}

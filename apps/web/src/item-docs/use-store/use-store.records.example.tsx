import * as React from "react"
import { Button } from "@/components/button.tsx"
import { createStore, useStoreValue, type WritableStore } from "@/hooks/use-store.ts"

const records = [
  { id: "REC-104", title: "Quarterly access review" },
  { id: "REC-103", title: "Retention policy update" },
  { id: "REC-102", title: "Vendor contract renewal" },
]

export function UseStoreRecords(): React.ReactElement {
  const [pinned] = React.useState(() => createStore<string | null>(null))
  return (
    <div className="flex flex-col gap-related text-sm">
      <ul className="flex flex-col gap-related pointer-coarse:gap-hit-coarse-gap">
        {records.map((record) => (
          <PinButton key={record.id} pinned={pinned} record={record} />
        ))}
      </ul>
      <PinnedTitle pinned={pinned} />
    </div>
  )
}

function PinButton({
  pinned,
  record,
}: {
  pinned: WritableStore<string | null>
  record: (typeof records)[number]
}): React.ReactElement {
  const isPinned = useStoreValue(pinned, () => pinned.get() === record.id)
  return (
    <li>
      <Button
        variant="outline"
        size="sm"
        aria-pressed={isPinned}
        onClick={() => pinned.set((current) => (current === record.id ? null : record.id))}
      >
        Pin {record.title}
      </Button>
    </li>
  )
}

function PinnedTitle({ pinned }: { pinned: WritableStore<string | null> }): React.ReactElement {
  const pinnedId = useStoreValue(pinned, pinned.get)
  const record = records.find((candidate) => candidate.id === pinnedId)
  return <p>{record === undefined ? "No record pinned" : `Pinned: ${record.title}`}</p>
}

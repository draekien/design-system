import * as React from "react"
import { Button } from "@/components/button.tsx"
import { type Peek, usePeek, usePeekTrigger, usePeekValue } from "@/hooks/use-peek.ts"

const records = [
  { id: "REC-104", title: "Quarterly access review", owner: "Mira Okafor" },
  { id: "REC-103", title: "Retention policy update", owner: "Jonas Lindqvist" },
]

export function UsePeekRecords(): React.ReactElement {
  const peek = usePeek()
  const peekId = React.useId()
  return (
    <div className="flex flex-col gap-related text-sm">
      <ul className="flex flex-col gap-related pointer-coarse:gap-hit-coarse-gap">
        {records.map((record) => (
          <RecordRow key={record.id} peek={peek} peekId={peekId} record={record} />
        ))}
      </ul>
      <PeekPanel peek={peek} id={peekId} />
    </div>
  )
}

function RecordRow({
  peek,
  peekId,
  record,
}: {
  peek: Peek
  peekId: string
  record: (typeof records)[number]
}): React.ReactElement {
  return (
    <li className="flex items-center gap-related">
      <a href={`#${record.id}`} className="border-current/30 border-b hover:border-current">
        {record.title}
      </a>
      <Button
        variant="outline"
        size="sm"
        aria-controls={peekId}
        {...usePeekTrigger(peek, record.id)}
      >
        Peek
      </Button>
    </li>
  )
}

function PeekPanel({ peek, id }: { peek: Peek; id: string }): React.ReactElement {
  const peekValue = usePeekValue(peek)
  const peeked = records.find((record) => record.id === peekValue)
  return (
    <section id={id} aria-label="Peek" hidden={peeked === undefined}>
      {peeked === undefined ? null : `${peeked.id} · Owner ${peeked.owner}`}
    </section>
  )
}

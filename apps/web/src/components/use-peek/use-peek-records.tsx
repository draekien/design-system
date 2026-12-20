import * as React from "react"
import { Button } from "@/components/button.tsx"
import { usePeek } from "@/hooks/use-peek.ts"

const records = [
  { id: "REC-104", title: "Quarterly access review", owner: "Mira Okafor" },
  { id: "REC-103", title: "Retention policy update", owner: "Jonas Lindqvist" },
]

export function UsePeekRecords(): React.ReactElement {
  const peek = usePeek()
  const peekId = React.useId()
  const peeked = records.find((record) => peek.isPeeked(record.id))
  return (
    <div className="flex flex-col gap-related text-sm">
      <ul className="flex flex-col gap-related">
        {records.map((record) => (
          <li key={record.id} className="flex items-center gap-related">
            <a href={`#${record.id}`} className="underline">
              {record.title}
            </a>
            <Button
              variant="outline"
              size="sm"
              aria-controls={peekId}
              {...peek.getTriggerProps(record.id)}
            >
              Peek
            </Button>
          </li>
        ))}
      </ul>
      <section id={peekId} aria-label="Peek" hidden={peeked === undefined}>
        {peeked === undefined ? null : `${peeked.id} · Owner ${peeked.owner}`}
      </section>
    </div>
  )
}

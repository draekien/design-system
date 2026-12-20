import type * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"
import { useKeyBindings } from "@/hooks/use-key-bindings.ts"
import { peekKeys, usePeek } from "@/hooks/use-peek.ts"
import { rovingFocusKeys, useRovingFocus } from "@/hooks/use-roving-focus.ts"
import { selectionKeys, useSelection } from "@/hooks/use-selection.ts"

const records = [
  { id: "REC-104", title: "Quarterly access review", owner: "Mira Okafor" },
  { id: "REC-103", title: "Retention policy update", owner: "Jonas Lindqvist" },
  { id: "REC-102", title: "Vendor contract renewal", owner: "Aisha Rahman" },
]

export function UseKeyBindingsRecords(): React.ReactElement {
  const roving = useRovingFocus()
  const selection = useSelection()
  const peek = usePeek()
  const active = roving.activeValue
  const keys = useKeyBindings([
    { keys: rovingFocusKeys.next, run: () => roving.move("next") },
    { keys: rovingFocusKeys.previous, run: () => roving.move("previous") },
    { keys: selectionKeys.toggle, run: () => active !== null && selection.toggle([active]) },
    { keys: peekKeys.toggle, run: () => active !== null && peek.toggle(active) },
    {
      keys: peekKeys.close,
      preventDefault: false,
      run: () => (peek.peekValue === null ? selection.clear() : peek.close()),
    },
  ])
  const peeked = records.find((record) => peek.isPeeked(record.id))
  return (
    <div className="flex flex-col gap-related text-sm">
      <ul
        aria-label="Records"
        className="flex flex-col gap-related"
        {...roving.getContainerProps()}
      >
        {records.map((record) => (
          <li key={record.id} className="flex items-center gap-related">
            <Checkbox
              aria-label={`Select ${record.title}`}
              tabIndex={-1}
              {...selection.getCheckboxProps([record.id])}
            />
            <a
              href={`#${record.id}`}
              className="underline"
              aria-keyshortcuts="X Shift+Space Space Escape"
              {...roving.getItemProps(record.id)}
              {...keys}
            >
              {record.title}
            </a>
          </li>
        ))}
      </ul>
      <section aria-label="Peek" hidden={peeked === undefined}>
        {peeked === undefined ? null : `${peeked.id} · Owner ${peeked.owner}`}
      </section>
    </div>
  )
}

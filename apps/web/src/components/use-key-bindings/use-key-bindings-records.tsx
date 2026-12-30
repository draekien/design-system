import type * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"
import { useKeyBindings } from "@/hooks/use-key-bindings.ts"
import { type Peek, peekKeys, usePeek, usePeekValue } from "@/hooks/use-peek.ts"
import {
  type RovingFocus,
  rovingFocusKeys,
  useRovingFocus,
  useRovingItem,
} from "@/hooks/use-roving-focus.ts"
import {
  type Selection,
  selectionKeys,
  useSelection,
  useSelectionCheckbox,
} from "@/hooks/use-selection.ts"

const records = [
  { id: "REC-104", title: "Quarterly access review", owner: "Mira Okafor" },
  { id: "REC-103", title: "Retention policy update", owner: "Jonas Lindqvist" },
  { id: "REC-102", title: "Vendor contract renewal", owner: "Aisha Rahman" },
]

export function UseKeyBindingsRecords(): React.ReactElement {
  const roving = useRovingFocus()
  const selection = useSelection()
  const peek = usePeek()
  const keys = useKeyBindings([
    { keys: rovingFocusKeys.next, run: () => roving.move("next") },
    { keys: rovingFocusKeys.previous, run: () => roving.move("previous") },
    {
      keys: selectionKeys.toggle,
      run: () => {
        const active = roving.getActiveValue()
        if (active !== null) {
          selection.toggle([active])
        }
      },
    },
    {
      keys: peekKeys.toggle,
      run: () => {
        const active = roving.getActiveValue()
        if (active !== null) {
          peek.toggle(active)
        }
      },
    },
    {
      keys: peekKeys.close,
      preventDefault: false,
      run: () => (peek.getPeekValue() === null ? selection.clear() : peek.close()),
    },
  ])
  return (
    <div className="flex flex-col gap-related text-sm">
      <ul
        aria-label="Records"
        className="flex flex-col gap-related"
        {...roving.getContainerProps()}
        {...keys}
      >
        {records.map((record) => (
          <RecordRow key={record.id} roving={roving} selection={selection} record={record} />
        ))}
      </ul>
      <PeekPanel peek={peek} />
    </div>
  )
}

function RecordRow({
  roving,
  selection,
  record,
}: {
  roving: RovingFocus
  selection: Selection
  record: (typeof records)[number]
}): React.ReactElement {
  return (
    <li className="flex items-center gap-related">
      <Checkbox
        aria-label={`Select ${record.title}`}
        tabIndex={-1}
        {...useSelectionCheckbox(selection, [record.id])}
      />
      <a
        href={`#${record.id}`}
        className="border-current/30 border-b hover:border-current"
        aria-keyshortcuts="X Shift+Space Space Escape"
        {...useRovingItem(roving, record.id)}
      >
        {record.title}
      </a>
    </li>
  )
}

function PeekPanel({ peek }: { peek: Peek }): React.ReactElement {
  const peekValue = usePeekValue(peek)
  const peeked = records.find((record) => record.id === peekValue)
  return (
    <section aria-label="Peek" hidden={peeked === undefined}>
      {peeked === undefined ? null : `${peeked.id} · Owner ${peeked.owner}`}
    </section>
  )
}

import * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"
import {
  SelectionBar,
  SelectionBarAction,
  SelectionBarActions,
  SelectionBarMenu,
  SelectionBarMenuItem,
} from "@/components/selection-bar.tsx"
import {
  type Selection,
  useSelectedValues,
  useSelection,
  useSelectionCheckbox,
  useSelectionClear,
} from "@/hooks/use-selection.ts"

const invoices = ["INV-2041", "INV-2040", "INV-2039"]

export function SelectionBarRecords(): React.ReactElement {
  const selection = useSelection()
  const selected = useSelectedValues(selection)
  const [result, setResult] = React.useState("")
  const listRef = React.useRef<HTMLUListElement>(null)
  const clear = useSelectionClear({
    onClear: () => {
      listRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus()
      selection.clear()
    },
  })

  return (
    <div className="flex flex-col gap-related text-sm">
      <ul ref={listRef} className="flex flex-col gap-related">
        {invoices.map((invoice) => (
          <InvoiceRow key={invoice} selection={selection} invoice={invoice} />
        ))}
      </ul>
      <p role="status" className="min-h-lh text-muted-foreground">
        {result}
      </p>
      <SelectionBar count={selected.length} label="Selected invoices" {...clear}>
        <SelectionBarActions>
          <SelectionBarAction onClick={() => setResult(`Exported ${selected.join(", ")}`)}>
            Export
          </SelectionBarAction>
        </SelectionBarActions>
        <SelectionBarMenu>
          <SelectionBarMenuItem onClick={() => setResult(`Printed ${selected.join(", ")}`)}>
            Print
          </SelectionBarMenuItem>
        </SelectionBarMenu>
      </SelectionBar>
    </div>
  )
}

function InvoiceRow({
  selection,
  invoice,
}: {
  selection: Selection
  invoice: string
}): React.ReactElement {
  return (
    <li className="flex items-center gap-related">
      <Checkbox aria-label={invoice} {...useSelectionCheckbox(selection, [invoice])} />
      <span aria-hidden="true">{invoice}</span>
    </li>
  )
}

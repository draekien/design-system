import * as React from "react"
import { flushSync } from "react-dom"
import { Button } from "@/components/button.tsx"
import { Checkbox } from "@/components/checkbox.tsx"
import {
  SelectionBar,
  SelectionBarAction,
  SelectionBarActions,
  SelectionBarMenu,
  SelectionBarMenuItem,
  SelectionBarMenuSeparator,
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
  const [batch, setBatch] = React.useState<ReadonlyArray<string>>([])
  const [rows, setRows] = React.useState<ReadonlyArray<string>>(invoices)
  const listRef = React.useRef<HTMLUListElement>(null)
  const undoRef = React.useRef<HTMLButtonElement>(null)
  const clear = useSelectionClear({
    onClear: () => {
      listRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus()
      selection.clear()
    },
  })

  function report(message: string) {
    setBatch([])
    setResult(message)
  }

  function handleRemove() {
    flushSync(() => {
      setRows(rows.filter((row) => !selected.includes(row)))
      setBatch(selected)
      setResult(`Removed ${selected.join(", ")}`)
      selection.clear()
    })
    undoRef.current?.focus()
  }

  function handleRestore() {
    flushSync(() => {
      setRows(invoices.filter((invoice) => rows.includes(invoice) || batch.includes(invoice)))
      report(`Restored ${batch.join(", ")}`)
    })
    listRef.current?.querySelector<HTMLElement>(`[aria-label="${batch[0]}"]`)?.focus()
  }

  return (
    <div className="flex flex-col gap-related text-sm">
      <ul ref={listRef} className="flex flex-col gap-related">
        {rows.map((invoice) => (
          <InvoiceRow key={invoice} selection={selection} invoice={invoice} />
        ))}
      </ul>
      <p className="min-h-lh text-muted-foreground">
        <span role="status">{result}</span>
        {batch.length > 0 ? (
          <>
            {". "}
            <Button ref={undoRef} variant="inline" onClick={handleRestore}>
              Undo
            </Button>
          </>
        ) : null}
      </p>
      <SelectionBar count={selected.length} label="Selected invoices" {...clear}>
        <SelectionBarActions>
          <SelectionBarAction onClick={() => report(`Exported ${selected.join(", ")}`)}>
            Export
          </SelectionBarAction>
        </SelectionBarActions>
        <SelectionBarMenu>
          <SelectionBarMenuItem onClick={() => report(`Printed ${selected.join(", ")}`)}>
            Print
          </SelectionBarMenuItem>
          <SelectionBarMenuSeparator />
          <SelectionBarMenuItem variant="destructive" onClick={handleRemove}>
            Remove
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

import {
  SelectionBarMenuItem,
  SelectionBarMenuSeparator,
} from "@workspace/registry/components/selection-bar.tsx"
import type * as React from "react"
import { invoiceCount } from "./table-model.ts"

/** The selection menu's items. Pass `onExport` only where Export is not in the bar. */
export function InvoiceMenuItems({
  count,
  onExport,
  onRecordPayment,
  onVoid,
}: {
  count: number
  onExport?: (() => void) | undefined
  onRecordPayment?: (() => void) | undefined
  onVoid?: (() => void) | undefined
}): React.ReactElement {
  return (
    <>
      {onExport === undefined ? null : (
        <SelectionBarMenuItem onClick={onExport}>Export</SelectionBarMenuItem>
      )}
      <SelectionBarMenuItem onClick={onRecordPayment}>Record payment</SelectionBarMenuItem>
      <SelectionBarMenuSeparator />
      <SelectionBarMenuItem variant="destructive" onClick={onVoid}>
        Void {invoiceCount(count)}
      </SelectionBarMenuItem>
    </>
  )
}

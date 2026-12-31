import type * as React from "react"
import { Button } from "@/components/button.tsx"
import { type SortState, useSort, useSortHeader, useSortValue } from "@/hooks/use-sort.ts"

const invoices = [
  { id: "INV-2041", amount: 12_840.5 },
  { id: "INV-2042", amount: 3_215 },
  { id: "INV-2043", amount: 7_402.25 },
]

const aud = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" })

const columns = [
  { key: "id", name: "Invoice" },
  { key: "amount", name: "Amount" },
] as const

export function UseSortTable(): React.ReactElement {
  const sortState = useSort()
  const sort = useSortValue(sortState)
  const rows = [...invoices].sort((a, b) => {
    if (sort === null) {
      return 0
    }
    const order = sort.column === "amount" ? a.amount - b.amount : a.id.localeCompare(b.id)
    return sort.direction === "ascending" ? order : -order
  })
  return (
    <table className="text-sm">
      <thead>
        <tr>
          {columns.map((column) => (
            <HeaderCell key={column.key} sortState={sortState} column={column} />
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((invoice) => (
          <tr key={invoice.id}>
            <td className="px-2">{invoice.id}</td>
            <td className="px-2 tabular-nums">{aud.format(invoice.amount)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function HeaderCell({
  sortState,
  column,
}: {
  sortState: SortState
  column: (typeof columns)[number]
}): React.ReactElement {
  const { headerProps, buttonProps } = useSortHeader(sortState, column.key)
  return (
    <th className="text-start" {...headerProps}>
      <Button variant="ghost" size="sm" {...buttonProps}>
        {column.name}
      </Button>
    </th>
  )
}

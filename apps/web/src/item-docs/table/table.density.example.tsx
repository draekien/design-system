import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/table.tsx"

const invoices = [
  { id: "INV-2041", customer: "Harbour Print", amount: "$12,840.50" },
  { id: "INV-2042", customer: "Northside", amount: "$3,215.00" },
] as const

const densities = [
  { density: "compact", name: "Compact" },
  { density: "default", name: "Default" },
  { density: "spacious", name: "Spacious" },
] as const

export function TableDensity(): React.ReactElement {
  return (
    <div className="flex w-full max-w-lg flex-col gap-section">
      {densities.map(({ density, name }) => (
        <div
          key={density}
          className="overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)]"
        >
          <Table density={density}>
            <TableCaption className="px-2 pt-2">{name}</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead align="end">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableHead>{invoice.customer}</TableHead>
                  <TableCell mono>{invoice.id}</TableCell>
                  <TableCell align="end">{invoice.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ))}
    </div>
  )
}

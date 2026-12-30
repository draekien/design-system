import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableRowAction,
  TableRowExpand,
  TableRowLink,
  TableRowSelect,
  TableSelectAll,
  TableSortButton,
} from "@/components/table.tsx"
import { Surface } from "./table-parts.guidelines.tsx"

export function SortedTable(): React.ReactElement {
  return (
    <Surface className="min-w-56">
      <Table>
        <TableCaption className="sr-only">Amounts</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead align="end" aria-sort="descending">
              <TableSortButton direction="descending">Amount</TableSortButton>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell align="end">$980.00</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Surface>
  )
}

export function ControlRow({
  control,
}: {
  control: "select" | "expand" | "open"
}): React.ReactElement {
  return (
    <Surface className="min-w-56">
      <Table role="treegrid">
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableBody>
          <TableRow expanded={control === "expand" ? false : undefined}>
            <TableCell className="w-0 px-1 first:pl-2">
              {control === "select" ? <TableRowSelect label="Select" className="visible" /> : null}
              {control === "expand" ? <TableRowExpand label="Expand" /> : null}
            </TableCell>
            <TableHead>
              <TableRowLink href="#INV-2041">Priya Shah</TableRowLink>
            </TableHead>
            <TableCell className="w-0 px-1">
              {control === "open" ? (
                <TableRowAction label="Open" className="opacity-100">
                  <HugeiconsIcon icon={ArrowRight01Icon} aria-hidden="true" />
                </TableRowAction>
              ) : null}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Surface>
  )
}

export function SelectAllHeader(): React.ReactElement {
  return (
    <Surface className="min-w-56">
      <Table>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-0 px-1 first:pl-2">
              <TableSelectAll label="Select all" indeterminate />
            </TableHead>
            <TableHead>Customer</TableHead>
          </TableRow>
        </TableHeader>
      </Table>
    </Surface>
  )
}

export function FocusedSortButton(): React.ReactElement {
  return <TableSortButton className="outline-2 outline-ring outline-solid">Amount</TableSortButton>
}

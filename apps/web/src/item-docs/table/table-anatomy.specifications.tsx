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
  TableRowSelect,
  TableSortButton,
} from "@/components/table.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"

export function TableAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <div
        data-anatomy-box
        className="w-72 rounded-sm outline outline-foreground/30 outline-offset-4 sm:w-112 [&_[data-slot=table-container]]:overflow-visible"
      >
        <Table>
          <TableCaption>
            <AnatomyPart n={2} side="up">
              Invoices
            </AnatomyPart>
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-0 pr-1 pl-9">
                <span className="sr-only">Select</span>
              </TableHead>
              <TableHead>Customer</TableHead>
              <TableHead align="end">
                <AnatomyPart n={3} side="up">
                  <TableSortButton direction="descending">Amount</TableSortButton>
                </AnatomyPart>
              </TableHead>
              <TableHead className="w-0 px-1">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="w-0 pr-1 pl-9">
                <AnatomyPart n={4} side="down">
                  <TableRowSelect label="Select" checked />
                </AnatomyPart>
              </TableCell>
              <TableHead className="font-medium">
                <AnatomyPart n={5} side="down">
                  Priya
                </AnatomyPart>
              </TableHead>
              <TableCell align="end">
                <AnatomyPart n={6} side="down">
                  $980.00
                </AnatomyPart>
              </TableCell>
              <TableCell className="w-0 px-1">
                <AnatomyPart n={7} side="down">
                  <TableRowAction label="Open" className="opacity-100">
                    <HugeiconsIcon icon={ArrowRight01Icon} aria-hidden="true" />
                  </TableRowAction>
                </AnatomyPart>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </AnatomyContainer>
  )
}

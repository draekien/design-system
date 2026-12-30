import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableGroupRow,
  TableHead,
  TableHeader,
  TableRow,
  TableRowAction,
  TableRowExpand,
  TableRowLink,
  TableRowLoading,
  TableRowMessage,
  TableRowSelect,
  TableSortButton,
} from "@/components/table.tsx"
import { Surface } from "./table-parts.guidelines.tsx"

const revealed = "[&_[data-slot=table-row-select]]:visible [&_[data-table-row-action]]:opacity-100"

const forcedStates = {
  hover: `[--row-tint:var(--state-hover)] ${revealed}`,
  focus: `[--row-tint:var(--state-hover)] [--row-ring:2px] [--row-ring-color:var(--ring)] ${revealed}`,
  selectedHover: `aria-selected:[--row-tint:var(--state-active)] ${revealed}`,
} as const

type StateRowProps = {
  force?: keyof typeof forcedStates
  selected?: boolean
  peeked?: boolean
}

export function StateTable({ force, selected, peeked }: StateRowProps): React.ReactElement {
  return (
    <Surface>
      <Table role="treegrid">
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableBody>
          <TableRow
            className={force === undefined ? undefined : forcedStates[force]}
            selected={selected}
            peeked={peeked}
          >
            <TableCell className="w-0 px-1 first:pl-2">
              <TableRowSelect label="Select" checked={selected === true} />
            </TableCell>
            <TableHead>
              <TableRowLink href="#INV-2041">Priya Shah</TableRowLink>
            </TableHead>
            <TableCell align="end">$980.00</TableCell>
            <TableCell className="w-0 px-1">
              <TableRowAction label="Open">
                <HugeiconsIcon icon={ArrowRight01Icon} aria-hidden="true" />
              </TableRowAction>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Surface>
  )
}

export function ExpandedRows(): React.ReactElement {
  return (
    <Surface>
      <Table role="treegrid">
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableBody>
          <TableRow expanded>
            <TableCell className="w-0 px-1 first:pl-2">
              <TableRowExpand label="Collapse" />
            </TableCell>
            <TableHead>Priya Shah</TableHead>
            <TableCell align="end">$980.00</TableCell>
          </TableRow>
          <TableRow level={2}>
            <TableCell className="w-0 px-1 first:pl-2" />
            <TableHead className="text-muted-foreground">Print proofs</TableHead>
            <TableCell align="end" className="text-muted-foreground">
              $980.00
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Surface>
  )
}

export function GroupRow(): React.ReactElement {
  return (
    <Surface>
      <Table role="treegrid">
        <TableCaption className="sr-only">Invoices by status</TableCaption>
        <TableBody>
          <TableGroupRow expanded>
            <TableCell className="w-0 px-1 first:pl-2">
              <TableRowExpand label="Collapse" />
            </TableCell>
            <TableHead className="font-medium">
              Sent <span className="text-muted-foreground tabular-nums">2</span>
            </TableHead>
            <TableCell align="end">$16,055.50</TableCell>
          </TableGroupRow>
        </TableBody>
      </Table>
    </Surface>
  )
}

export function SortedHeaders(): React.ReactElement {
  return (
    <Surface>
      <Table>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>
              <TableSortButton>Due</TableSortButton>
            </TableHead>
            <TableHead>
              <TableSortButton>Customer</TableSortButton>
            </TableHead>
            <TableHead align="end" aria-sort="descending">
              <TableSortButton direction="descending">Amount</TableSortButton>
            </TableHead>
          </TableRow>
        </TableHeader>
      </Table>
    </Surface>
  )
}

export function LoadingRows(): React.ReactElement {
  return (
    <Surface>
      <Table>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableBody>
          <TableRowLoading>
            <TableHead>Customer</TableHead>
            <TableCell align="end">Amount</TableCell>
          </TableRowLoading>
        </TableBody>
      </Table>
    </Surface>
  )
}

export function MessageRow(): React.ReactElement {
  return (
    <Surface>
      <Table>
        <TableCaption className="sr-only">Drafts</TableCaption>
        <TableBody>
          <TableRowMessage colSpan={2}>No drafts are waiting to be sent.</TableRowMessage>
        </TableBody>
      </Table>
    </Surface>
  )
}

import { type CompositionNode, type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { tableDocs } from "../../item-docs/table/table.docs.ts"
import { TableInvoices } from "./comparison-table.invoices.example.tsx"
import { TableLoading } from "./comparison-table.loading.example.tsx"

const tableLockupSources = import.meta.glob<string>(
  "./comparison-table.{invoices,loading}.example.tsx",
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const previewCard: CompositionNode = {
  name: "PreviewCard",
  item: "preview-card",
  children: [
    { name: "PreviewCardTrigger", item: null, children: [] },
    { name: "PreviewCardContent", item: null, children: [] },
  ],
}

function withPreviewCard(node: CompositionNode): CompositionNode {
  return {
    ...node,
    children: node.name === "TableRowLink" ? [previewCard] : node.children.map(withPreviewCard),
  }
}

export const comparisonTableLockupDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@/components/preview-card"
import { CardDescription, CardName, CardSubject } from "@/components/card"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableGroupRow,
  TableHead,
  TableHeader,
  TableRow,
  TableRowExpand,
  TableRowLink,
  TableRowSelect,
} from "@/components/table"
import { useExpansion } from "@/hooks/use-expansion"
import { useTreegrid, useTreegridGroupRow, useTreegridRow } from "@/hooks/use-treegrid"`,
    code: `const expansion = useExpansion({ defaultExpandedValues: ["sent"] })
const grid = useTreegrid({ expansion })

<Table {...grid.getTableProps()}>
  <TableCaption>Invoices by status</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead><span className="sr-only">Group</span></TableHead>
      <TableHead>Customer</TableHead>
      <TableHead align="end">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <SentRows grid={grid} />
  </TableBody>
</Table>

function SentRows({ grid }) {
  const row = useTreegridGroupRow(grid, "sent", ["INV-2041"])
  return (
    <>
      <TableGroupRow {...row.rowProps}>
        <TableCell>
          <TableRowExpand {...row.expandProps} />
        </TableCell>
        <TableHead>Sent · 1</TableHead>
        <TableCell align="end">$12,840.50</TableCell>
      </TableGroupRow>
      {row.rowProps.expanded ? <InvoiceRow grid={grid} /> : null}
    </>
  )
}

function InvoiceRow({ grid }) {
  const row = useTreegridRow(grid, "INV-2041")
  return (
    <TableRow {...row.rowProps} level={2}>
      <TableCell />
      <TableHead>
        <TableRowLink href="/invoices/INV-2041">
          <PreviewCard>
            <PreviewCardTrigger>Harbour Print Co.</PreviewCardTrigger>
            <PreviewCardContent>
              <CardSubject>
                <CardName>Sam Okafor</CardName>
                <CardDescription>Billing contact</CardDescription>
              </CardSubject>
            </PreviewCardContent>
          </PreviewCard>
        </TableRowLink>
      </TableHead>
      <TableCell align="end">$12,840.50</TableCell>
    </TableRow>
  )
}`,
    description:
      "Use a table when people compare values down a column, and a list when they scan for one record. On a coarse pointer there is no peek, so a hidden column is read on the row's page.",
  },
  composition: { ...withPreviewCard(tableDocs.composition), item: "table" },
  examples: [
    {
      name: "comparison-table-invoices",
      title: "Invoices",
      description:
        "Use when records fall into groups that people sort, select and act on together.",
      Preview: TableInvoices,
      source: requireSource(tableLockupSources, "./comparison-table.invoices.example.tsx"),
    },
    {
      name: "comparison-table-loading",
      title: "Loading",
      description: "Use while the rows load, so the columns keep their widths.",
      Preview: TableLoading,
      source: requireSource(tableLockupSources, "./comparison-table.loading.example.tsx"),
    },
  ],
}

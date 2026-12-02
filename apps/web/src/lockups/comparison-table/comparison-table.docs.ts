import { type CompositionNode, type LockupDocs, requireSource } from "../../components/item-docs.ts"
import { tableDocs } from "../../components/table/table.docs.ts"
import { TableInvoices } from "./comparison-table-invoices.tsx"
import { TableLoading } from "./comparison-table-loading.tsx"

const tableLockupSources = import.meta.glob<string>("./comparison-table-{invoices,loading}.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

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
} from "@/components/table"`,
    code: `<Table expandedValues={expanded} onExpandedValuesChange={setExpanded}>
  <TableCaption>Invoices by status</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead><span className="sr-only">Group</span></TableHead>
      <TableHead>Customer</TableHead>
      <TableHead align="end">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableGroupRow value="sent" values={["INV-2041"]}>
      <TableCell><TableRowExpand /></TableCell>
      <TableHead>Sent · 1</TableHead>
      <TableCell align="end">$12,840.50</TableCell>
    </TableGroupRow>
    <TableRow value="INV-2041" level={2}>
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
  </TableBody>
</Table>`,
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
      source: requireSource(tableLockupSources, "./comparison-table-invoices.tsx"),
    },
    {
      name: "comparison-table-loading",
      title: "Loading",
      description: "Use while the rows load, so the columns keep their widths.",
      Preview: TableLoading,
      source: requireSource(tableLockupSources, "./comparison-table-loading.tsx"),
    },
  ],
}

import type { Checkbox } from "@base-ui/react/checkbox"
import type {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableCellDetail,
  TableColumn,
  TableColumnGroup,
  TableFooter,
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
  TableSelectAll,
  TableSortButton,
} from "@/components/table.tsx"
import {
  type ApiTable,
  type ComponentDocs,
  labelProp,
  renderProp,
  requireSource,
  shortcutProp,
} from "../item-docs.ts"
import { TableChildRows } from "./table.child-rows.example.tsx"
import { TableDensity } from "./table.density.example.tsx"
import { TableEmpty } from "./table.empty.example.tsx"
import { TableGroups } from "./table.groups.example.tsx"
import { TablePinnedColumns } from "./table.pinned.example.tsx"
import { TableRowActions } from "./table.row-actions.example.tsx"
import { TableSortable } from "./table.sortable.example.tsx"
import { TableTanstack } from "./table.tanstack.example.tsx"
import { TableTotals } from "./table.totals.example.tsx"

export const tableSources = import.meta.glob<string>(
  [
    "./*.tsx",
    "!./*.test.tsx",
    "!./*.specifications.tsx",
    "!./*.guidelines.tsx",
    "!./*.accessibility.tsx",
  ],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const tr = { label: "<tr>", href: null }

const alignProp = {
  type: '"start" | "end"',
  required: false,
  default: '"start"',
  description: "end right-aligns the column in tabular figures, for numbers.",
} as const

const narrowProp = {
  type: '"keep" | "abbreviate" | "hide"',
  required: false,
  default: '"keep"',
  description:
    "How the column behaves when the table is narrow: keep draws it in full, abbreviate swaps its values for their short form below 768px, hide also removes it below 640px.",
} as const

const pinnedProp = {
  type: '{ side: "start" | "end"; offset: number | string }',
  required: false,
  default: null,
} as const

const levelProp = {
  type: "number",
  required: false,
  default: "1",
  description: "The row's depth: 1 for a top-level row, 2 for its children, and so on.",
} as const

export const tableDocs: ComponentDocs = {
  kind: "component",
  summary: [
    {
      term: "Two layouts",
      detail: "comparison scrolls sideways; content draws narrow rows as cards",
    },
    { term: "Three densities", detail: "compact, default and spacious rows" },
    { term: "Columns", detail: "align, abbreviate, hide or pin to the start or end" },
    { term: "Rows", detail: "record, child, group, footer, loading and message rows" },
    { term: "No state", detail: "useSort holds the order and your code sorts the rows" },
    {
      term: "Keyboard",
      detail: "useTreegrid adds row keys, selection, expansion and preview",
    },
  ],
  usage: {
    imports: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableSortButton,
} from "@/components/table"
import { useSort, useSortHeader } from "@/hooks/use-sort"
import { useTreegrid, useTreegridRow, useTreegridSortButton } from "@/hooks/use-treegrid"`,
    code: `const sort = useSort({ defaultSort: { column: "amount", direction: "descending" } })
const grid = useTreegrid()

<Table {...grid.getTableProps()}>
  <TableCaption>Invoices</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Customer</TableHead>
      <AmountHead grid={grid} sort={sort} />
    </TableRow>
  </TableHeader>
  <TableBody>
    <InvoiceRow grid={grid} invoice={invoice} />
  </TableBody>
</Table>

function AmountHead({ grid, sort }) {
  const header = useSortHeader(sort, "amount")
  return (
    <TableHead {...header.headerProps} align="end">
      <TableSortButton
        direction={header.direction}
        {...header.buttonProps}
        {...useTreegridSortButton(grid)}
      >
        Amount
      </TableSortButton>
    </TableHead>
  )
}

function InvoiceRow({ grid, invoice }) {
  const row = useTreegridRow(grid, invoice.id)
  return (
    <TableRow {...row.rowProps}>
      <TableHead>{invoice.customer}</TableHead>
      <TableCell align="end">{invoice.amount}</TableCell>
    </TableRow>
  )
}`,
    description:
      "Table holds no state: useTreegrid makes the table a treegrid and binds its keys to the selection, expansion and peek you pass. Render each body row in its own component. Name every table with TableCaption and each body row with a TableHead.",
  },
  composition: {
    name: "Table",
    item: null,
    children: [
      { name: "TableCaption", item: null, children: [] },
      {
        name: "TableColumnGroup",
        item: null,
        children: [{ name: "TableColumn", item: null, children: [] }],
      },
      {
        name: "TableHeader",
        item: null,
        children: [
          {
            name: "TableRow",
            item: null,
            children: [
              {
                name: "TableHead",
                item: null,
                children: [
                  { name: "TableSelectAll", item: null, children: [] },
                  { name: "TableSortButton", item: null, children: [] },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "TableBody",
        item: null,
        children: [
          {
            name: "TableGroupRow",
            item: null,
            children: [
              {
                name: "TableCell",
                item: null,
                children: [
                  { name: "TableRowSelect", item: null, children: [] },
                  { name: "TableRowExpand", item: null, children: [] },
                ],
              },
              {
                name: "TableHead",
                item: null,
                children: [{ name: "InlineItem", item: "inline-item", children: [] }],
              },
            ],
          },
          {
            name: "TableRow",
            item: null,
            children: [
              {
                name: "TableHead",
                item: null,
                children: [
                  { name: "TableRowLink", item: null, children: [] },
                  { name: "TableCellDetail", item: null, children: [] },
                ],
              },
              {
                name: "TableCell",
                item: null,
                children: [
                  { name: "TableRowSelect", item: null, children: [] },
                  { name: "TableRowExpand", item: null, children: [] },
                  { name: "InlineItem", item: "inline-item", children: [] },
                  { name: "Entity", item: "entity", children: [] },
                  { name: "Figure", item: "figure", children: [] },
                  { name: "RelativeTime", item: "relative-time", children: [] },
                  { name: "TableRowAction", item: null, children: [] },
                ],
              },
            ],
          },
          { name: "TableRowLoading", item: null, children: [] },
          { name: "TableRowMessage", item: null, children: [] },
        ],
      },
      {
        name: "TableFooter",
        item: null,
        children: [
          {
            name: "TableRow",
            item: null,
            children: [
              { name: "TableHead", item: null, children: [] },
              { name: "TableCell", item: null, children: [] },
            ],
          },
        ],
      },
    ],
  },
  examples: [
    {
      name: "table-totals",
      title: "Caption, columns and totals",
      description: "Use for a read-only table of figures that needs a total.",
      Preview: TableTotals,
      source: requireSource(tableSources, "./table.totals.example.tsx"),
    },
    {
      name: "table-sortable",
      title: "Sorting and selection",
      description: "Use when readers must reorder rows and select several to act on.",
      Preview: TableSortable,
      source: requireSource(tableSources, "./table.sortable.example.tsx"),
    },
    {
      name: "table-child-rows",
      title: "Child rows",
      description: "Use when a record owns lines that should show only on demand.",
      Preview: TableChildRows,
      source: requireSource(tableSources, "./table.child-rows.example.tsx"),
    },
    {
      name: "table-groups",
      title: "Groups",
      description: "Use when rows fall into groups that need their own totals or bulk selection.",
      Preview: TableGroups,
      source: requireSource(tableSources, "./table.groups.example.tsx"),
    },
    {
      name: "table-row-actions",
      title: "Row actions",
      description: "Use when each row offers actions the caller takes without opening the record.",
      Preview: TableRowActions,
      source: requireSource(tableSources, "./table.row-actions.example.tsx"),
    },
    {
      name: "table-density",
      title: "Density",
      description:
        "Use compact rows for long lists and spacious rows for records read one at a time.",
      Preview: TableDensity,
      source: requireSource(tableSources, "./table.density.example.tsx"),
    },
    {
      name: "table-empty",
      title: "Empty and failed",
      description: "Use a message row when there is nothing to show or the rows failed to load.",
      Preview: TableEmpty,
      source: requireSource(tableSources, "./table.empty.example.tsx"),
    },
    {
      name: "table-pinned",
      title: "Pinned columns",
      description:
        "Use when a table scrolls sideways and the row's name and action must stay in view.",
      Preview: TablePinnedColumns,
      source: requireSource(tableSources, "./table.pinned.example.tsx"),
    },
    {
      name: "table-tanstack",
      title: "TanStack Table",
      description: "Use when TanStack Table already holds sort, selection and expansion.",
      Preview: TableTanstack,
      source: requireSource(tableSources, "./table.tanstack.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Table",
      spreads: { label: "<table>", href: null },
      props: {
        layout: { type: '"comparison" | "content"', required: false, default: '"comparison"' },
        density: {
          type: '"compact" | "default" | "spacious"',
          required: false,
          default: '"default"',
        },
        render: renderProp,
      } satisfies ApiTable<typeof Table, "table">,
    },
    {
      kind: "part",
      name: "TableCaption",
      spreads: { label: "<caption>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TableCaption, "caption">,
    },
    {
      kind: "part",
      name: "TableColumnGroup",
      spreads: { label: "<colgroup>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TableColumnGroup, "colgroup">,
    },
    {
      kind: "part",
      name: "TableColumn",
      spreads: { label: "<col>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TableColumn, "col">,
    },
    {
      kind: "part",
      name: "TableHeader",
      spreads: { label: "<thead>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TableHeader, "thead">,
    },
    {
      kind: "part",
      name: "TableBody",
      spreads: { label: "<tbody>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TableBody, "tbody">,
    },
    {
      kind: "part",
      name: "TableFooter",
      spreads: { label: "<tfoot>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TableFooter, "tfoot">,
    },
    {
      kind: "part",
      name: "TableRow",
      spreads: tr,
      props: {
        render: renderProp,
        level: levelProp,
        selected: {
          type: "boolean",
          required: false,
          default: null,
        },
        expanded: {
          type: "boolean",
          required: false,
          default: null,
        },
        peeked: {
          type: "boolean",
          required: false,
          default: "false",
        },
      } satisfies ApiTable<typeof TableRow, "tr">,
    },
    {
      kind: "part",
      name: "TableGroupRow",
      spreads: tr,
      props: {
        render: renderProp,
        level: levelProp,
        selected: {
          type: "boolean",
          required: false,
          default: null,
        },
        expanded: {
          type: "boolean",
          required: false,
          default: null,
        },
        peeked: {
          type: "boolean",
          required: false,
          default: "false",
        },
      } satisfies ApiTable<typeof TableGroupRow, "tr">,
    },
    {
      kind: "part",
      name: "TableRowLoading",
      spreads: tr,
      props: { render: renderProp } satisfies ApiTable<typeof TableRowLoading, "tr">,
    },
    {
      kind: "part",
      name: "TableHead",
      spreads: { label: "<th>", href: null },
      props: {
        render: renderProp,
        align: alignProp,
        narrow: narrowProp,
        pinned: pinnedProp,
      } satisfies ApiTable<typeof TableHead, "th">,
    },
    {
      kind: "part",
      name: "TableSortButton",
      spreads: { label: "<button>", href: null },
      props: {
        render: renderProp,
        direction: {
          type: '"ascending" | "descending" | null',
          required: false,
          default: "null",
        },
      } satisfies ApiTable<typeof TableSortButton, "button">,
    },
    {
      kind: "part",
      name: "TableCell",
      spreads: { label: "<td>", href: null },
      props: {
        render: renderProp,
        align: alignProp,
        narrow: narrowProp,
        pinned: pinnedProp,
        label: { type: "string", required: false, default: null },
        mono: { type: "boolean", required: false, default: "false" },
      } satisfies ApiTable<typeof TableCell, "td">,
    },
    {
      kind: "part",
      name: "TableCellDetail",
      spreads: { label: "<span>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TableCellDetail, "span">,
    },
    {
      kind: "part",
      name: "TableRowSelect",
      spreads: {
        label: "Base UI Checkbox.Root",
        href: "https://base-ui.com/react/components/checkbox#api-reference",
      },
      props: {
        label: labelProp,
        shortcut: shortcutProp,
      } satisfies ApiTable<typeof TableRowSelect, typeof Checkbox.Root>,
    },
    {
      kind: "part",
      name: "TableSelectAll",
      spreads: {
        label: "Base UI Checkbox.Root",
        href: "https://base-ui.com/react/components/checkbox#api-reference",
      },
      props: {
        label: labelProp,
      } satisfies ApiTable<typeof TableSelectAll, typeof Checkbox.Root>,
    },
    {
      kind: "part",
      name: "TableRowMessage",
      spreads: tr,
      props: {
        colSpan: { type: "number", required: true, default: null },
        render: renderProp,
      } satisfies ApiTable<typeof TableRowMessage, "tr">,
    },
    {
      kind: "part",
      name: "TableRowExpand",
      spreads: { label: "<button>", href: null },
      props: {
        render: renderProp,
        label: labelProp,
        shortcut: shortcutProp,
      } satisfies ApiTable<typeof TableRowExpand, "button">,
    },
    {
      kind: "part",
      name: "TableRowLink",
      spreads: { label: "<a>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TableRowLink, "a">,
    },
    {
      kind: "part",
      name: "TableRowAction",
      spreads: { label: "<button>", href: null },
      props: {
        render: renderProp,
        label: labelProp,
        shortcut: shortcutProp,
      } satisfies ApiTable<typeof TableRowAction, "button">,
    },
  ],
}

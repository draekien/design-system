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
  TableRowSelect,
} from "@/components/table.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { TableChildRows } from "./table-child-rows.tsx"
import { TableGroups } from "./table-groups.tsx"
import { TableRowActions } from "./table-row-actions.tsx"
import { TableSortable } from "./table-sortable.tsx"
import { TableTotals } from "./table-totals.tsx"

export const tableSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const tr = { label: "<tr>", href: null }

const renderProp = {
  type: "React.ReactElement | ((props, state) => React.ReactElement)",
  required: false,
  default: null,
  description: "Replaces the rendered element, or receives its props and state to render it.",
} as const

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

const levelProp = {
  type: "number",
  required: false,
  default: "1",
  description: "The row's depth: 1 for a top-level row, 2 for its children, and so on.",
} as const

export const tableDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/table"`,
    code: `<Table>
  <TableCaption>Invoices</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Customer</TableHead>
      <TableHead align="end">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableHead>Harbour Print Co.</TableHead>
      <TableCell align="end">$12,840.50</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    description:
      "Name every table with TableCaption and each body row with a TableHead. Setting sort, expandedValues, selectedValues or peekValue makes the table a treegrid; give every body row a value then.",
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
            children: [{ name: "TableHead", item: null, children: [] }],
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
                children: [{ name: "Status", item: "status", children: [] }],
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
                  { name: "Status", item: "status", children: [] },
                  { name: "Entity", item: "entity", children: [] },
                  { name: "Figure", item: "figure", children: [] },
                  { name: "RelativeTime", item: "relative-time", children: [] },
                  { name: "TableRowAction", item: null, children: [] },
                ],
              },
            ],
          },
          { name: "TableRowLoading", item: null, children: [] },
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
      source: requireSource(tableSources, "./table-totals.tsx"),
    },
    {
      name: "table-sortable",
      title: "Sorting and selection",
      description: "Use when readers must reorder rows and select several to act on.",
      Preview: TableSortable,
      source: requireSource(tableSources, "./table-sortable.tsx"),
    },
    {
      name: "table-child-rows",
      title: "Child rows",
      description: "Use when a record owns lines that should show only on demand.",
      Preview: TableChildRows,
      source: requireSource(tableSources, "./table-child-rows.tsx"),
    },
    {
      name: "table-groups",
      title: "Groups",
      description: "Use when rows fall into groups that need their own totals or bulk selection.",
      Preview: TableGroups,
      source: requireSource(tableSources, "./table-groups.tsx"),
    },
    {
      name: "table-row-actions",
      title: "Row actions",
      description: "Use when each row offers actions the caller takes without opening the record.",
      Preview: TableRowActions,
      source: requireSource(tableSources, "./table-row-actions.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Table",
      spreads: { label: "<table>", href: null },
      props: {
        render: renderProp,
        sort: {
          type: "TableSort | null",
          required: false,
          default: null,
        },
        defaultSort: {
          type: "TableSort | null",
          required: false,
          default: "null",
        },
        onSortChange: {
          type: "(sort: TableSort) => void",
          required: false,
          default: null,
        },
        expandedValues: {
          type: "ReadonlyArray<string>",
          required: false,
          default: null,
        },
        defaultExpandedValues: {
          type: "ReadonlyArray<string>",
          required: false,
          default: "[]",
        },
        onExpandedValuesChange: {
          type: "(values: ReadonlyArray<string>) => void",
          required: false,
          default: null,
        },
        selectedValues: {
          type: "ReadonlyArray<string>",
          required: false,
          default: null,
        },
        defaultSelectedValues: {
          type: "ReadonlyArray<string>",
          required: false,
          default: "[]",
        },
        onSelectedValuesChange: {
          type: "(values: ReadonlyArray<string>) => void",
          required: false,
          default: null,
        },
        peekValue: {
          type: "string | null",
          required: false,
          default: null,
        },
        defaultPeekValue: {
          type: "string | null",
          required: false,
          default: "null",
        },
        onPeekValueChange: {
          type: "(value: string | null) => void",
          required: false,
          default: null,
        },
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
        value: {
          type: "string",
          required: false,
          default: null,
        },
        level: levelProp,
      } satisfies ApiTable<typeof TableRow, "tr">,
    },
    {
      kind: "part",
      name: "TableGroupRow",
      spreads: tr,
      props: {
        render: renderProp,
        value: {
          type: "string",
          required: true,
          default: null,
        },
        values: {
          type: "ReadonlyArray<string>",
          required: true,
          default: null,
        },
        level: levelProp,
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
        column: {
          type: "string",
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof TableHead, "th">,
    },
    {
      kind: "part",
      name: "TableCell",
      spreads: { label: "<td>", href: null },
      props: {
        render: renderProp,
        align: alignProp,
        narrow: narrowProp,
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
      props: {} satisfies ApiTable<typeof TableRowSelect, typeof Checkbox.Root>,
    },
    {
      kind: "part",
      name: "TableRowExpand",
      spreads: { label: "<button>", href: null },
      props: {} satisfies ApiTable<typeof TableRowExpand, "button">,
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
        label: {
          type: "string",
          required: true,
          default: null,
        },
      } satisfies ApiTable<typeof TableRowAction, "button">,
    },
  ],
}

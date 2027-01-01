import type { Checkbox } from "@base-ui/react/checkbox"
import type { Popover } from "@base-ui/react/popover"
import type {
  List,
  ListGroup,
  ListGroupAdd,
  ListGroupCount,
  ListGroupHeader,
  ListGroupName,
  ListGroupRows,
  ListGroupTrigger,
  ListPeek,
  ListRow,
  ListRowAction,
  ListRowDescription,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowLoading,
  ListRowMedia,
  ListRowName,
  ListRowPeek,
  ListRowSelect,
  ListRowSubject,
} from "@/components/list.tsx"
import {
  type ApiTable,
  type ComponentDocs,
  labelProp,
  renderProp,
  requireSource,
  shortcutProp,
} from "../item-docs.ts"
import { ListAction } from "./list.action.example.tsx"
import { ListFigures } from "./list.figures.example.tsx"
import { ListGroups } from "./list.groups.example.tsx"
import { ListMissing } from "./list.missing.example.tsx"
import { ListNarrow } from "./list.narrow.example.tsx"

const sources = import.meta.glob<string>(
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

const li = { label: "<li>", href: null }
const span = { label: "<span>", href: null }
const button = { label: "<button>", href: null }

const narrowProp = {
  type: '"keep" | "abbreviate" | "hide"',
  required: false,
  default: '"keep"',
  description:
    "How the part behaves when the list is narrow: keep draws it in full, abbreviate swaps it for its short form when the list is under 768px wide, hide also removes it under 640px. Both widths are the list's own, not the screen's.",
} as const

export const listDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Row", detail: "the subject, up to eight facts and a link to the record's page" },
    {
      term: "Controls",
      detail: "a checkbox, a peek button and one action, shown on hover or focus",
    },
    { term: "Groups", detail: "a pinned header with a count; collapsible, never nested" },
    { term: "Keyboard", detail: "one tab stop and arrow keys once useList is wired" },
    {
      term: "Narrow",
      detail:
        "facts, IDs and media can shorten or hide, by the width of the list, not of the screen",
    },
    { term: "Loading", detail: "placeholder rows built from the same parts" },
  ],
  usage: {
    imports: `import {
  List,
  ListRow,
  ListRowLink,
  ListRowName,
  ListRowSubject,
} from "@/components/list"
import { useList, useListRow } from "@/hooks/use-list"`,
    code: `const list = useList()

<List aria-label="Records" {...list.getListProps()}>
  <RecordRow list={list} />
</List>

function RecordRow({ list }) {
  const row = useListRow(list, "REC-104")
  return (
    <ListRow {...row.rowProps}>
      <ListRowLink href="/records/REC-104" {...row.linkProps}>
        <ListRowSubject>
          <ListRowName>Quarterly access review</ListRowName>
        </ListRowSubject>
      </ListRowLink>
    </ListRow>
  )
}`,
    description:
      "List holds no state: useList gives the keys, and useListRow, useListGroup and useListPeek give each part its props. Put one value in each ListRowFact, at most eight per row. Show the keyboard hints near the list and point aria-describedby at them.",
  },
  composition: {
    name: "List",
    item: null,
    children: [
      {
        name: "ListRow",
        item: null,
        children: [
          { name: "ListRowSelect", item: null, children: [] },
          {
            name: "ListRowLink",
            item: null,
            children: [
              {
                name: "ListRowSubject",
                item: null,
                children: [
                  {
                    name: "ListRowMedia",
                    item: null,
                    children: [
                      { name: "InlineItem", item: "inline-item", children: [] },
                      { name: "Entity", item: "entity", children: [] },
                    ],
                  },
                  { name: "ListRowId", item: null, children: [] },
                  { name: "ListRowName", item: null, children: [] },
                  { name: "ListRowDescription", item: null, children: [] },
                ],
              },
              {
                name: "ListRowFact",
                item: null,
                children: [
                  { name: "InlineItem", item: "inline-item", children: [] },
                  { name: "Entity", item: "entity", children: [] },
                  { name: "Figure", item: "figure", children: [] },
                  { name: "Meter", item: "meter", children: [] },
                  { name: "RelativeTime", item: "relative-time", children: [] },
                ],
              },
            ],
          },
          { name: "ListRowPeek", item: null, children: [] },
          {
            name: "ListRowAction",
            item: null,
            children: [],
          },
        ],
      },
      {
        name: "ListGroup",
        item: null,
        children: [
          {
            name: "ListGroupHeader",
            item: null,
            children: [
              { name: "ListRowSelect", item: null, children: [] },
              {
                name: "ListGroupTrigger",
                item: null,
                children: [
                  {
                    name: "ListGroupName",
                    item: null,
                    children: [{ name: "InlineItem", item: "inline-item", children: [] }],
                  },
                  { name: "ListGroupCount", item: null, children: [] },
                ],
              },
              { name: "ListGroupAdd", item: null, children: [] },
            ],
          },
          {
            name: "ListGroupRows",
            item: null,
            children: [{ name: "ListRow", item: null, children: [] }],
          },
        ],
      },
      { name: "ListRowLoading", item: null, children: [] },
      { name: "ListPeek", item: "card", children: [] },
    ],
  },
  examples: [
    {
      name: "list-figures",
      title: "Figures",
      description: "Use when rows compare a few figures, states or dates.",
      Preview: ListFigures,
      source: requireSource(sources, "./list.figures.example.tsx"),
    },
    {
      name: "list-narrow",
      title: "Narrow list",
      description: "Use when the list must stay readable in a narrow panel.",
      Preview: ListNarrow,
      source: requireSource(sources, "./list.narrow.example.tsx"),
    },
    {
      name: "list-missing",
      title: "Missing facts and peek",
      description: "Use when a fact can fail to load or be hidden by role, and rows can preview.",
      Preview: ListMissing,
      source: requireSource(sources, "./list.missing.example.tsx"),
    },
    {
      name: "list-action",
      title: "Row action",
      description: "Use when each row offers an action the caller takes without opening the item.",
      Preview: ListAction,
      source: requireSource(sources, "./list.action.example.tsx"),
    },
    {
      name: "list-groups",
      title: "Groups",
      description:
        "Use when rows share a value, such as a status, and groups must collapse or be added to.",
      Preview: ListGroups,
      source: requireSource(sources, "./list.groups.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "List",
      spreads: { label: "<ul>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof List, "ul">,
    },
    {
      kind: "part",
      name: "ListRow",
      spreads: li,
      props: {
        render: renderProp,
        selected: {
          type: "boolean",
          required: false,
          default: "false",
        },
        peeked: {
          type: "boolean",
          required: false,
          default: "false",
        },
      } satisfies ApiTable<typeof ListRow, "li">,
    },
    {
      kind: "part",
      name: "ListRowSelect",
      spreads: {
        label: "Base UI Checkbox.Root",
        href: "https://base-ui.com/react/components/checkbox#api-reference",
      },
      props: {
        label: labelProp,
        shortcut: shortcutProp,
      } satisfies ApiTable<typeof ListRowSelect, typeof Checkbox.Root>,
    },
    {
      kind: "part",
      name: "ListRowLink",
      spreads: { label: "<a>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof ListRowLink, "a">,
    },
    {
      kind: "part",
      name: "ListRowSubject",
      spreads: span,
      props: { render: renderProp } satisfies ApiTable<typeof ListRowSubject, "span">,
    },
    {
      kind: "part",
      name: "ListRowId",
      spreads: span,
      props: { render: renderProp, narrow: narrowProp } satisfies ApiTable<
        typeof ListRowId,
        "span"
      >,
    },
    {
      kind: "part",
      name: "ListRowMedia",
      spreads: span,
      props: {
        render: renderProp,
        narrow: narrowProp,
        variant: {
          type: '"default" | "icon"',
          required: false,
          default: '"default"',
        },
        label: {
          type: "string",
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof ListRowMedia, "span">,
    },
    {
      kind: "part",
      name: "ListRowName",
      spreads: span,
      props: { render: renderProp } satisfies ApiTable<typeof ListRowName, "span">,
    },
    {
      kind: "part",
      name: "ListRowDescription",
      spreads: span,
      props: { render: renderProp } satisfies ApiTable<typeof ListRowDescription, "span">,
    },
    {
      kind: "part",
      name: "ListRowFact",
      spreads: span,
      props: {
        render: renderProp,
        narrow: narrowProp,
        missing: {
          type: '"unavailable" | "hidden"',
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof ListRowFact, "span">,
    },
    {
      kind: "part",
      name: "ListRowPeek",
      spreads: { label: "<button>", href: null },
      props: {
        render: renderProp,
        label: labelProp,
        shortcut: shortcutProp,
      } satisfies ApiTable<typeof ListRowPeek, "button">,
    },
    {
      kind: "part",
      name: "ListRowAction",
      spreads: button,
      props: {
        render: renderProp,
        label: labelProp,
        shortcut: shortcutProp,
      } satisfies ApiTable<typeof ListRowAction, "button">,
    },
    {
      kind: "part",
      name: "ListPeek",
      spreads: {
        label: "Base UI Popover.Popup",
        href: "https://base-ui.com/react/components/popover",
      },
      props: {
        open: {
          type: "boolean",
          required: true,
          default: null,
        },
        anchor: {
          type: "Element | null",
          required: true,
          default: null,
        },
        onOpenChange: {
          type: "(open: boolean, details: Popover.Root.ChangeEventDetails) => void",
          required: true,
          default: null,
        },
      } satisfies ApiTable<typeof ListPeek, typeof Popover.Popup>,
    },
    {
      kind: "part",
      name: "ListRowLoading",
      spreads: li,
      props: { render: renderProp } satisfies ApiTable<typeof ListRowLoading, "li">,
    },
    {
      kind: "part",
      name: "ListGroup",
      spreads: li,
      props: {
        render: renderProp,
        expanded: {
          type: "boolean",
          required: false,
          default: "false",
        },
      } satisfies ApiTable<typeof ListGroup, "li">,
    },
    {
      kind: "part",
      name: "ListGroupHeader",
      spreads: { label: "<div>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof ListGroupHeader, "div">,
    },
    {
      kind: "part",
      name: "ListGroupTrigger",
      spreads: button,
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof ListGroupTrigger, "button">,
    },
    {
      kind: "part",
      name: "ListGroupName",
      spreads: span,
      props: { render: renderProp } satisfies ApiTable<typeof ListGroupName, "span">,
    },
    {
      kind: "part",
      name: "ListGroupCount",
      spreads: span,
      props: { render: renderProp } satisfies ApiTable<typeof ListGroupCount, "span">,
    },
    {
      kind: "part",
      name: "ListGroupAdd",
      spreads: button,
      props: {
        render: renderProp,
        label: labelProp,
        shortcut: shortcutProp,
      } satisfies ApiTable<typeof ListGroupAdd, "button">,
    },
    {
      kind: "part",
      name: "ListGroupRows",
      spreads: { label: "<ul>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof ListGroupRows, "ul">,
    },
  ],
}

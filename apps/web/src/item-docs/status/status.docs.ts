import type { Status, StatusDescription, StatusMedia, StatusName } from "@/components/status.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { StatusInRow } from "./status.in-row.example.tsx"
import { StatusWithDescription } from "./status.with-description.example.tsx"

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

const span = { label: "<span>", href: null }

export const statusDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Parts", detail: "a dot, a name and an optional one-line description" },
    { term: "Three fills", detail: "none (a dashed ring), half and full" },
    {
      term: "Color",
      detail: "no status color; an empty dot is muted, the others take the text color",
    },
    {
      term: "Dot alone",
      detail: "in ListRowMedia, and in a list, table or card part abbreviated on a narrow width",
    },
    { term: "Narrow", detail: "the description truncates before the name" },
    { term: "Screen readers", detail: "the dot is hidden, so the name states the state" },
  ],
  usage: {
    imports: `import { Status, StatusMedia, StatusName } from "@/components/status"`,
    code: `<Status>
  <StatusMedia fill="half" />
  <StatusName>In review</StatusName>
</Status>`,
    description: null,
  },
  composition: {
    name: "Status",
    item: null,
    children: [
      { name: "StatusMedia", item: null, children: [] },
      { name: "StatusName", item: null, children: [] },
      { name: "StatusDescription", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "status-in-row",
      title: "In a list row",
      description: "Use when a list row shows the state as a dot alone.",
      Preview: StatusInRow,
      source: requireSource(sources, "./status.in-row.example.tsx"),
    },
    {
      name: "status-with-description",
      title: "Description",
      description: "Use when a state needs a line of detail after its name.",
      Preview: StatusWithDescription,
      source: requireSource(sources, "./status.with-description.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Status",
      spreads: span,
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof Status, "span">,
    },
    {
      kind: "part",
      name: "StatusMedia",
      spreads: span,
      props: {
        fill: {
          type: '"none" | "half" | "full"',
          required: true,
          default: null,
        },
        render: renderProp,
      } satisfies ApiTable<typeof StatusMedia, "span">,
    },
    {
      kind: "part",
      name: "StatusName",
      spreads: span,
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof StatusName, "span">,
    },
    {
      kind: "part",
      name: "StatusDescription",
      spreads: span,
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof StatusDescription, "span">,
    },
  ],
}

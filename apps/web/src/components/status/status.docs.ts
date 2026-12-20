import type { Status, StatusDescription, StatusMedia, StatusName } from "@/components/status.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { StatusInRow } from "./status-in-row.tsx"
import { StatusWithDescription } from "./status-with-description.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const span = { label: "<span>", href: null }

export const statusDocs: ComponentDocs = {
  kind: "component",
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
      source: requireSource(sources, "./status-in-row.tsx"),
    },
    {
      name: "status-with-description",
      title: "Description",
      description: "Use when a state needs a line of detail after its name.",
      Preview: StatusWithDescription,
      source: requireSource(sources, "./status-with-description.tsx"),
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

import type { Separator } from "@/components/separator.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { SeparatorGroups } from "./separator.groups.example.tsx"

export const separatorSources = import.meta.glob<string>("./*.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const separatorReference = "https://base-ui.com/react/components/separator"

export const separatorDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Shape", detail: "a 1px line, across its container or 16px down" },
    { term: "Spacing", detail: "none of its own; the container's gap sets it" },
    { term: "Screen readers", detail: "announced as a separator unless hidden" },
  ],
  usage: {
    imports: `import { Button } from "@/components/button"
import { Separator } from "@/components/separator"`,
    code: `<div className="flex gap-1">
  <Button variant="ghost">Assign</Button>
  <Separator orientation="vertical" />
  <Button variant="ghost" color="destructive">Archive</Button>
</div>`,
    description:
      "Use between groups that spacing alone does not tell apart. Set the space around it with the container's gap.",
  },
  composition: {
    name: "Separator",
    item: null,
    children: [],
  },
  examples: [
    {
      name: "separator-groups",
      title: "Groups",
      description: "Use a horizontal line between sections and a vertical one between controls.",
      Preview: SeparatorGroups,
      source: requireSource(separatorSources, "./separator.groups.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Separator",
      spreads: { label: "Base UI Separator", href: separatorReference },
      props: {
        orientation: {
          type: '"horizontal" | "vertical"',
          required: false,
          default: '"horizontal"',
        },
        style: {
          type: "CSSProperties | ((state) => CSSProperties)",
          required: false,
          default: null,
        },
        render: renderProp,
      } satisfies ApiTable<typeof Separator, "div">,
    },
  ],
}

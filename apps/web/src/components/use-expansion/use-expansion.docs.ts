import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseExpansionGroups } from "./use-expansion-groups.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useExpansionDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { expansionKeys, useExpansion } from "@/hooks/use-expansion"`,
    code: `const expansion = useExpansion({ defaultExpandedValues: ["in-review"] })

<Button {...expansion.getTriggerProps("approved")}>Approved</Button>`,
    description: `expansionKeys holds → to expand, ← to collapse, and Enter or Space to toggle. Bind them with useKeyBindings.`,
  },
  examples: [
    {
      name: "use-expansion-groups",
      title: "Groups",
      description: `Groups whose records show only while the group is expanded.`,
      Preview: UseExpansionGroups,
      source: requireSource(sources, "./use-expansion-groups.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useExpansion",
      signature: `useExpansion({ expandedValues?, defaultExpandedValues?, onExpandedValuesChange? }): Expansion`,
      description: `Holds the expanded values, with isExpanded, setExpanded and toggle.`,
    },
    {
      kind: "function",
      name: "getTriggerProps",
      signature: `expansion.getTriggerProps(value: string): { aria-expanded, onClick }`,
      description: `Props for the button that expands value; pair it with aria-controls naming what it shows.`,
    },
  ],
}

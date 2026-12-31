import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseExpansionGroups } from "./use-expansion.groups.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useExpansionDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { expansionKeys, useExpansion, useExpansionTrigger, useIsExpanded } from "@/hooks/use-expansion"`,
    code: `const expansion = useExpansion({ defaultExpandedValues: ["in-review"] })

function Group({ expansion, group }) {
  const isExpanded = useIsExpanded(expansion, group.value)
  return <Button {...useExpansionTrigger(expansion, group.value)}>{group.name}</Button>
}`,
    description: `expansionKeys holds → to expand, ← to collapse, and Enter or Space to toggle. Bind them with useKeyBindings.`,
  },
  examples: [
    {
      name: "use-expansion-groups",
      title: "Groups",
      description: `Groups whose records show only while the group is expanded.`,
      Preview: UseExpansionGroups,
      source: requireSource(sources, "./use-expansion.groups.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useExpansion",
      signature: `useExpansion({ expandedValues?, defaultExpandedValues?, onExpandedValuesChange? }): Expansion`,
      description: `Returns one object that never changes, holding the expanded values, with isExpanded, setExpanded and toggle. Reading it does not re-render the component that called useExpansion.`,
    },
    {
      kind: "function",
      name: "useExpansionTrigger",
      signature: `useExpansionTrigger(expansion: Expansion, value: string): { aria-expanded, onClick }`,
      description: `Props for the button that expands value; pair it with aria-controls naming what it shows.`,
    },
    {
      kind: "function",
      name: "useIsExpanded",
      signature: `useIsExpanded(expansion: Expansion, value: string): boolean`,
      description: `Whether value is expanded; re-renders only when that changes.`,
    },
  ],
}

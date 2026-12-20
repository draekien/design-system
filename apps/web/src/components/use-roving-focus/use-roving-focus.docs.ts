import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseRovingFocusLinks } from "./use-roving-focus-links.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useRovingFocusDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { rovingFocusKeys, useRovingFocus } from "@/hooks/use-roving-focus"`,
    code: `const roving = useRovingFocus()

<ul {...roving.getContainerProps()}>
  <li><a {...roving.getItemProps(record.id)}>{record.title}</a></li>
</ul>`,
    description: `rovingFocusKeys holds ↑ ↓ Home End. Bind them to move with useKeyBindings.`,
  },
  examples: [
    {
      name: "use-roving-focus-links",
      title: "Links",
      description: `A list of links that takes one Tab, with arrow keys between the links.`,
      Preview: UseRovingFocusLinks,
      source: requireSource(sources, "./use-roving-focus-links.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useRovingFocus",
      signature: `useRovingFocus(): RovingFocus`,
      description: `Makes the items one tab stop; the first item takes Tab until another one takes focus.`,
    },
    {
      kind: "function",
      name: "move",
      signature: `roving.move(to: "next" | "previous" | "first" | "last"): string | null`,
      description: `Focuses that item in document order and returns its value, or null past either end.`,
    },
    {
      kind: "function",
      name: "getItemProps",
      signature: `roving.getItemProps(value: string): { tabIndex, data-roving-value, onFocus }`,
      description: `Props for one item; spread getContainerProps() on the element that holds the items.`,
    },
  ],
}

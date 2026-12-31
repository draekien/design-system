import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseRovingFocusLinks } from "./use-roving-focus.links.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useRovingFocusDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { rovingFocusKeys, useRovingFocus, useRovingItem } from "@/hooks/use-roving-focus"`,
    code: `const roving = useRovingFocus()

<ul {...roving.getContainerProps()}>
  {records.map((record) => <RecordLink key={record.id} roving={roving} record={record} />)}
</ul>

function RecordLink({ roving, record }) {
  return <li><a {...useRovingItem(roving, record.id)}>{record.title}</a></li>
}`,
    description: `rovingFocusKeys holds ↑ ↓ Home End, ← to the parent and Tab to the action. Bind them with useKeyBindings.`,
  },
  examples: [
    {
      name: "use-roving-focus-links",
      title: "Links",
      description: `A list of links that takes one Tab, with arrow keys between the links.`,
      Preview: UseRovingFocusLinks,
      source: requireSource(sources, "./use-roving-focus.links.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useRovingFocus",
      signature: `useRovingFocus(): RovingFocus`,
      description: `Returns one object that never changes and makes the items one tab stop; the first item takes Tab until another one takes focus. Every item takes Tab in server-rendered HTML, before the items mount.`,
    },
    {
      kind: "function",
      name: "move",
      signature: `roving.move(to: "next" | "previous" | "first" | "last", from?: string): string | null`,
      description: `Focuses that item in document order, counting next and previous from the item with from or else the active item, and returns its value, or null past either end.`,
    },
    {
      kind: "function",
      name: "focus",
      signature: `roving.focus(value: string): string | null`,
      description: `Focuses the item with value and returns it, or null when no item has it.`,
    },
    {
      kind: "function",
      name: "setActive",
      signature: `roving.setActive(value: string): void`,
      description: `Makes the item with value take Tab without focusing it, such as while focus is on its action.`,
    },
    {
      kind: "function",
      name: "useRovingItem",
      signature: `useRovingItem(roving: RovingFocus, value: string): { tabIndex, data-roving-value, onFocus }`,
      description: `Props for one item; spread getContainerProps() on the element that holds the items. Moving the tab stop re-renders only the two items it moves between.`,
    },
    {
      kind: "function",
      name: "useActiveValue",
      signature: `useActiveValue(roving: RovingFocus): string | null`,
      description: `The value of the item that takes Tab, or null before the items mount.`,
    },
  ],
}

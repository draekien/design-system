import { type LibDocs, requireSource } from "../item-docs.ts"
import { UsePeekRecords } from "./use-peek.records.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const usePeekDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { peekKeys, usePeek, usePeekTrigger, usePeekValue } from "@/hooks/use-peek"`,
    code: `const peek = usePeek()

function RecordRow({ peek, record }) {
  return <Button {...usePeekTrigger(peek, record.id)}>Peek</Button>
}`,
    description: `peekKeys holds the design rules' keys: Space toggles peek on the focused item, Esc closes it. Bind them with useKeyBindings.`,
  },
  examples: [
    {
      name: "use-peek-records",
      title: "Records",
      description: `Each record's Peek button opens its preview while its link still opens the record.`,
      Preview: UsePeekRecords,
      source: requireSource(sources, "./use-peek.records.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "usePeek",
      signature: `usePeek({ peekValue?, defaultPeekValue?, onPeekValueChange? }): Peek`,
      description: `Returns one object that never changes, holding the one peeked value, or null while peek is closed, with isPeeked, open, close and toggle. Reading it does not re-render the component that called usePeek.`,
    },
    {
      kind: "function",
      name: "follow",
      signature: `peek.follow(value: string): void`,
      description: `Moves an open peek to value, such as when focus moves to another item; does nothing while peek is closed.`,
    },
    {
      kind: "function",
      name: "usePeekTrigger",
      signature: `usePeekTrigger(peek: Peek, value: string): { aria-expanded, onClick }`,
      description: `Props for the button that toggles peek on value; re-renders only when value opens or closes.`,
    },
    {
      kind: "function",
      name: "usePeekValue",
      signature: `usePeekValue(peek: Peek): string | null`,
      description: `The peeked value, or null while peek is closed; call it in the component that renders the preview.`,
    },
    {
      kind: "function",
      name: "useIsPeeked",
      signature: `useIsPeeked(peek: Peek, value: string): boolean`,
      description: `Whether value is peeked; re-renders only when that changes.`,
    },
  ],
}

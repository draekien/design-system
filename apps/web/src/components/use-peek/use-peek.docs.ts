import { type LibDocs, requireSource } from "../item-docs.ts"
import { UsePeekRecords } from "./use-peek-records.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const usePeekDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { peekKeys, usePeek } from "@/hooks/use-peek"`,
    code: `const peek = usePeek()

<Button {...peek.getTriggerProps(record.id)}>Peek</Button>`,
    description: `peekKeys holds the design rules' keys: Space toggles peek on the focused item, Esc closes it. Bind them with useKeyBindings.`,
  },
  examples: [
    {
      name: "use-peek-records",
      title: "Records",
      description: `Each record's Peek button opens its preview while its link still opens the record.`,
      Preview: UsePeekRecords,
      source: requireSource(sources, "./use-peek-records.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "usePeek",
      signature: `usePeek({ peekValue?, defaultPeekValue?, onPeekValueChange? }): Peek`,
      description: `Holds the one peeked value, or null while peek is closed, with isPeeked, open, close and toggle.`,
    },
    {
      kind: "function",
      name: "follow",
      signature: `peek.follow(value: string): void`,
      description: `Moves an open peek to value, such as when focus moves to another item; does nothing while peek is closed.`,
    },
    {
      kind: "function",
      name: "getTriggerProps",
      signature: `peek.getTriggerProps(value: string): { aria-expanded, onClick }`,
      description: `Props for the button that toggles peek on value.`,
    },
  ],
}

import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseKeyBindingsRecords } from "./use-key-bindings.records.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useKeyBindingsDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useKeyBindings } from "@/hooks/use-key-bindings"`,
    code: `const keys = useKeyBindings([
  { keys: selectionKeys.toggle, run: () => selection.toggle([active]) },
  { keys: peekKeys.toggle, run: () => peek.toggle(active) },
])

<ul {...keys}>…</ul>`,
    description: `Write keys as aria-keyshortcuts names, such as X, Shift+Space or ArrowDown. A letter matches with or without Shift, unless the shortcut has Control or Meta. The first matching binding runs and prevents the key's default.`,
  },
  examples: [
    {
      name: "use-key-bindings-records",
      title: "Records",
      description: `Records answering the design rules' keys: arrows move, X selects, Space peeks, Esc closes.`,
      Preview: UseKeyBindingsRecords,
      source: requireSource(sources, "./use-key-bindings.records.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useKeyBindings",
      signature: `useKeyBindings(bindings: ReadonlyArray<{ keys, run, preventDefault?, when? }>): { onKeyDown }`,
      description: `Runs the first binding whose keys match a key press and whose when returns true, and skips a key press another handler already prevented.`,
    },
    {
      kind: "function",
      name: "createKeyDownHandler",
      signature: `createKeyDownHandler(bindings: ReadonlyArray<KeyBinding>): (event) => void`,
      description: `The handler useKeyBindings returns, for a prop getter, where a hook cannot be called.`,
    },
    {
      kind: "function",
      name: "matchesKey",
      signature: `matchesKey(event: KeyboardEvent, shortcut: string): boolean`,
      description: `Whether a key press is the shortcut, written as an aria-keyshortcuts name.`,
    },
  ],
}

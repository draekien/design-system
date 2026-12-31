import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseStoreRecords } from "./use-store.records.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useStoreDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { createStore, useStoreValue } from "@/hooks/use-store"`,
    code: `const [pinned] = React.useState(() => createStore<string | null>(null))

function PinButton({ pinned, record }) {
  const isPinned = useStoreValue(pinned, () => pinned.get() === record.id)
  return (
    <Button aria-pressed={isPinned} onClick={() => pinned.set(record.id)}>
      Pin
    </Button>
  )
}`,
    description: `Read a store with useStoreValue in the component that shows the value. Return a boolean or string from read, so the component renders again only when its own value changes.`,
  },
  examples: [
    {
      name: "use-store-records",
      title: "Records",
      description: `Pin buttons that read one store, so pinning renders again only the buttons it changes.`,
      Preview: UseStoreRecords,
      source: requireSource(sources, "./use-store.records.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "createStore",
      signature: `createStore<TValue>(initial: TValue): { get, set, subscribe }`,
      description: `Holds a value outside React. set takes a value or a function of the current value and tells subscribers only when the value changes; subscribe returns { unsubscribe }.`,
    },
    {
      kind: "function",
      name: "useStoreValue",
      signature: `useStoreValue<TValue>(source: Subscribable, read: () => TValue): TValue`,
      description: `Returns read() and renders the component again when it returns a different value. source is any object whose subscribe(listener) returns { unsubscribe }, such as a TanStack Table atom.`,
    },
    {
      kind: "function",
      name: "useControllableStore",
      signature: `useControllableStore<TValue>({ value, defaultValue, onChange }): WritableStore<TValue>`,
      description: `A store that holds value while it is defined, otherwise a value starting from defaultValue; set calls onChange either way.`,
    },
  ],
}

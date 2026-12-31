import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseControllableStateWatch } from "./use-controllable-state.watch.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useControllableStateDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useControllableState } from "@/hooks/use-controllable-state"`,
    code: `const [watching, setWatching] = useControllableState({
  value: props.watching,
  defaultValue: false,
  onChange: props.onWatchingChange,
})`,
    description: null,
  },
  examples: [
    {
      name: "use-controllable-state-watch",
      title: "Watch",
      description: `A button that holds its own pressed state until the caller passes watching.`,
      Preview: UseControllableStateWatch,
      source: requireSource(sources, "./use-controllable-state.watch.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useControllableState",
      signature: `useControllableState<TValue>({ value, defaultValue, onChange }): readonly [TValue, (next: TValue | ((previous: TValue) => TValue)) => void]`,
      description: `Returns value while it is defined, otherwise a value the hook holds starting from defaultValue; the setter takes a value or a function of the latest value, and calls onChange either way.`,
    },
  ],
}

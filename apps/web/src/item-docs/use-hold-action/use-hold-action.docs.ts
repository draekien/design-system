import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseHoldActionDiscard } from "./use-hold-action.discard.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useHoldActionDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useHoldAction } from "@/hooks/use-hold-action"`,
    code: `const hold = useHoldAction({
  verb: "discard",
  question: "Discard draft INV-2045?",
  onHold: discardDraft,
})

<Button color="destructive" {...hold}>Discard INV-2045</Button>`,
    description: `Use for an action that cannot be undone, when the label and the surface say everything a person needs. Button shows Press and hold, then Hold to and the verb. Screen readers click instead, so Button asks the question and the second click runs onHold.`,
  },
  examples: [
    {
      name: "use-hold-action-discard",
      title: "Discard a draft",
      description: `Use when discarding deletes the draft for good.`,
      Preview: UseHoldActionDiscard,
      source: requireSource(sources, "./use-hold-action.discard.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useHoldAction",
      signature: `useHoldAction({ verb, question, onHold, keys? }): HoldActionProps`,
      description: `Returns the props to spread on a Button: its pointer, key, click and blur handlers and confirmation, from which Button draws the fill. onHold runs once the pointer, Space or Enter is held to the end of the fill; releasing early, dragging off or moving focus away cancels it.`,
    },
    {
      kind: "function",
      name: "holdActionKeys",
      signature: `holdActionKeys: { hold: ["Space", "Enter"], cancel: ["Escape"] }`,
      description: `The keys that hold the button and stop a screen reader's question. Pass your own through keys, or [] to turn one off.`,
    },
  ],
}

import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseHoldActionDiscard } from "./use-hold-action-discard.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useHoldActionDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useHoldAction } from "@/hooks/use-hold-action"`,
    code: `const hold = useHoldAction({ question: "Void invoice INV-2041?", onHold: voidInvoice })

<Button variant="destructive" {...hold}>Hold to void INV-2041</Button>`,
    description: `Use for an action that cannot be undone, when the label says everything a person needs before acting. Name the hold and its target in the label. Screen readers click instead of holding, so Button asks the question and the second click runs onHold.`,
  },
  examples: [
    {
      name: "use-hold-action-discard",
      title: "Discard a draft",
      description: `Use when discarding deletes the draft for good.`,
      Preview: UseHoldActionDiscard,
      source: requireSource(sources, "./use-hold-action-discard.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useHoldAction",
      signature: `useHoldAction({ question, onHold, keys? }): HoldActionProps`,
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

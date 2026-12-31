import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseConfirmActionLeave } from "./use-confirm-action.leave.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useConfirmActionDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useConfirmAction } from "@/hooks/use-confirm-action"`,
    code: `const confirm = useConfirmAction({
  verb: "remove",
  question: "Remove Priya Shah?",
  onConfirm: removeMember,
})

<Button color="destructive" {...confirm}>Remove Priya Shah</Button>`,
    description: `Use for an action that cannot be undone, when the label and the surface say everything a person needs. After the first press Button reads Confirm and the verb, and announces the question. Esc, moving focus away or the timeout stop the asking.`,
  },
  examples: [
    {
      name: "use-confirm-action-leave",
      title: "Leave a team",
      description: `Use when leaving cannot be undone and the page already names the team.`,
      Preview: UseConfirmActionLeave,
      source: requireSource(sources, "./use-confirm-action.leave.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useConfirmAction",
      signature: `useConfirmAction({ verb, question, onConfirm, timeout?, keys? }): ConfirmActionProps`,
      description: `Returns the props to spread on a Button: its click, key and blur handlers and confirmation, which Button draws. The first press asks; the second runs onConfirm. A question asked by a pointer stops after timeout, 4000 by default; one asked from the keyboard or a screen reader stays until focus leaves.`,
    },
    {
      kind: "function",
      name: "confirmActionKeys",
      signature: `confirmActionKeys: { cancel: ["Escape"] }`,
      description: `The key that stops the asking. Pass keys: { cancel: [] } when a dialog around the button takes Esc.`,
    },
  ],
}

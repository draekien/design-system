import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseConfirmActionLeave } from "./use-confirm-action-leave.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useConfirmActionDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useConfirmAction } from "@/hooks/use-confirm-action"`,
    code: `const confirm = useConfirmAction({ question: "Remove Priya Shah?", onConfirm: removeMember })

<Button variant="destructive" {...confirm}>Remove member</Button>`,
    description: `Use for an action that cannot be undone, when one short question adds something the label does not, such as a name or a count. Button shows the question in the label's width and announces it. Esc, moving focus away or the timeout stop the asking.`,
  },
  examples: [
    {
      name: "use-confirm-action-leave",
      title: "Leave a team",
      description: `Use when the question names the team and the button does not.`,
      Preview: UseConfirmActionLeave,
      source: requireSource(sources, "./use-confirm-action-leave.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useConfirmAction",
      signature: `useConfirmAction({ question, onConfirm, timeout?, keys? }): ConfirmActionProps`,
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

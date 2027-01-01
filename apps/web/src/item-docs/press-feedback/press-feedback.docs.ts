import { type LibDocs, requireSource } from "../item-docs.ts"
import { PressFeedbackTile } from "./press-feedback.tile.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const pressFeedbackDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { pressFeedback } from "@/lib/press-feedback"`,
    code: `<button
  type="button"
  className="relative isolate rounded-sm border border-transparent"
  {...pressFeedback}
>
  <span data-slot="press-layer" aria-hidden="true" />
  March
</button>`,
    description:
      "Button and Tabs already draw this press. Use it on a control of your own that should press the same way. The press layer covers a 1px border, so give the control one.",
  },
  examples: [
    {
      name: "press-feedback-tile",
      title: "Custom control",
      description: "Press near an edge to see the shadow deepen there.",
      Preview: PressFeedbackTile,
      source: requireSource(sources, "./press-feedback.tile.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "pressFeedback",
      signature: `pressFeedback: { "data-press", onPointerDown, onPointerEnter, onPointerUp, onPointerLeave, onPointerCancel, onKeyDown, onBlur }`,
      description:
        "Sets data-pressing on the control while it is pressed, and runs no action. A control with data-disabled draws no press. Leave the press layer out for the shadow alone.",
    },
    {
      kind: "function",
      name: "releasePointer",
      signature: "releasePointer(event: React.PointerEvent<HTMLElement>): void",
      description:
        "Lets go of a touch or pen on onPointerDown, so lifting it off the control does not press it. Use it alone on a control that draws no press.",
    },
  ],
}

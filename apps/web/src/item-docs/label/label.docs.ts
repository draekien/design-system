import type { Label } from "@/components/label.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { LabelField } from "./label.field.example.tsx"

export const labelSources = import.meta.glob<string>("./*.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const labelDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Text", detail: "14px medium, in the color of the text around it" },
    { term: "Layout", detail: "a control inside it sits in a row with the words, 8px apart" },
    { term: "Disabled", detail: "the cursor shows the control cannot be used" },
    { term: "In a field", detail: "render it from Field.Label, which wires the name" },
  ],
  usage: {
    imports: `import { Checkbox } from "@/components/checkbox"
import { Label } from "@/components/label"`,
    code: `<Label>
  <Checkbox name="weekly-summary" />
  Email me a weekly summary
</Label>`,
    description:
      "Put a checkbox or switch inside it, or point htmlFor at another control's id. In a Base UI Field.Root, write Field.Label render={<Label />}.",
  },
  composition: {
    name: "Label",
    item: null,
    children: [],
  },
  examples: [
    {
      name: "label-field",
      title: "Fields",
      description: "Use beside or around every control that has no other visible name.",
      Preview: LabelField,
      source: requireSource(labelSources, "./label.field.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Label",
      spreads: { label: "<label>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof Label, "label">,
    },
  ],
}

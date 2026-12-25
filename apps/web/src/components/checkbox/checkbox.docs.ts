import type { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import type { Checkbox } from "@/components/checkbox.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { CheckboxField } from "./checkbox-field.tsx"
import { CheckboxInvalid } from "./checkbox-invalid.tsx"
import { CheckboxStates } from "./checkbox-states.tsx"

export const checkboxSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const checkboxDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Field } from "@base-ui/react/field"
import { Checkbox } from "@/components/checkbox"`,
    code: `<Field.Root>
  <Checkbox name="weekly-summary" />
  <Field.Label>Email me a weekly summary</Field.Label>
</Field.Root>`,
    description:
      "Name every checkbox with a label. Show an invalid box with a Field.Error that says what is wrong.",
  },
  composition: {
    name: "Checkbox",
    item: null,
    children: [],
  },
  examples: [
    {
      name: "checkbox-field",
      title: "Field",
      description: "Use when a checkbox sits in a form and needs a visible label.",
      Preview: CheckboxField,
      source: requireSource(checkboxSources, "./checkbox-field.tsx"),
    },
    {
      name: "checkbox-invalid",
      title: "Invalid",
      description: "Use a Field.Error to say what is wrong and how to fix it.",
      Preview: CheckboxInvalid,
      source: requireSource(checkboxSources, "./checkbox-invalid.tsx"),
    },
    {
      name: "checkbox-states",
      title: "States",
      description: "Use to choose between checked, mixed, invalid, disabled and read-only states.",
      Preview: CheckboxStates,
      source: requireSource(checkboxSources, "./checkbox-states.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Checkbox",
      spreads: {
        label: "Base UI Checkbox",
        href: "https://base-ui.com/react/components/checkbox#api-reference",
      },
      props: {} satisfies ApiTable<typeof Checkbox, typeof BaseCheckbox.Root>,
    },
  ],
}

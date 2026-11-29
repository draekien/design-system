import type { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import type { Checkbox } from "@/components/checkbox.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { CheckboxField } from "./checkbox-field.tsx"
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
      "Name every checkbox with a label. A checked box the caller cannot change, disabled or read-only, fills grey. Show an invalid box with a Field.Error that says what is wrong; the red edge alone does not.",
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
      description: "A checkbox in a Base UI Field, named by its Field.Label.",
      Preview: CheckboxField,
      source: requireSource(checkboxSources, "./checkbox-field.tsx"),
    },
    {
      name: "checkbox-states",
      title: "States",
      description: "Unchecked, checked, mixed, invalid, disabled and read-only.",
      Preview: CheckboxStates,
      source: requireSource(checkboxSources, "./checkbox-states.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Checkbox",
      description:
        "A 16px box with a 24×24px hit area, 44×44px on a coarse pointer. Pass indeterminate for a group that is partly selected. checkboxCascadeClass(index) returns the className that delays the check of the row at index among rows one action checked.",
      spreads: {
        label: "Base UI Checkbox",
        href: "https://base-ui.com/react/components/checkbox#api-reference",
      },
      props: {} satisfies ApiTable<typeof Checkbox, typeof BaseCheckbox.Root>,
    },
  ],
}

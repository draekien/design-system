import type { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import type { Checkbox } from "@/components/checkbox.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { CheckboxField } from "./checkbox.field.example.tsx"
import { CheckboxInvalid } from "./checkbox.invalid.example.tsx"
import { CheckboxStates } from "./checkbox.states.example.tsx"

export const checkboxSources = import.meta.glob<string>(
  [
    "./*.tsx",
    "!./*.test.tsx",
    "!./*.specifications.tsx",
    "!./*.guidelines.tsx",
    "!./*.accessibility.tsx",
  ],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

export const checkboxDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Values", detail: "unchecked, checked or mixed, set with checked and indeterminate" },
    { term: "Size", detail: "a 16px box with a 24px hit area, 44px on a touch screen" },
    { term: "Name", detail: "none built in; add a Field.Label, a label or aria-label" },
    { term: "Errors", detail: "aria-invalid draws a red edge on an unchecked box only" },
    { term: "Locked", detail: "disabled dims the box; read-only keeps full opacity and focus" },
    { term: "Forms", detail: "Space toggles it and Enter submits the form" },
  ],
  usage: {
    imports: `import { Field } from "@base-ui/react/field"
import { Checkbox } from "@/components/checkbox"`,
    code: `<Field.Root>
  <Checkbox name="weekly-summary" />
  <Field.Label>Email me a weekly summary</Field.Label>
</Field.Root>`,
    description:
      "Name every checkbox. Show an invalid box with a Field.Error that says what is wrong.",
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
      source: requireSource(checkboxSources, "./checkbox.field.example.tsx"),
    },
    {
      name: "checkbox-invalid",
      title: "Invalid",
      description: "Use a Field.Error to say what is wrong and how to fix it.",
      Preview: CheckboxInvalid,
      source: requireSource(checkboxSources, "./checkbox.invalid.example.tsx"),
    },
    {
      name: "checkbox-states",
      title: "States",
      description: "Use to choose between checked, mixed, invalid, disabled and read-only states.",
      Preview: CheckboxStates,
      source: requireSource(checkboxSources, "./checkbox.states.example.tsx"),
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

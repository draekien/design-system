import { Checkbox } from "@/components/checkbox.tsx"
import type { Accessibility } from "../accessibility.ts"
import { forcedFocus } from "../forced-focus.ts"
import { Option } from "./checkbox-parts.guidelines.tsx"

export const checkboxAccessibility: Accessibility = {
  cases: [
    "Find a checkbox and hear its name and whether it is checked, unchecked or mixed",
    "Check or uncheck it",
    "Hear what is wrong when it is invalid",
    "Tell that it cannot be changed",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "The edge and the mark need 3:1 against what is around them. Measured on the default theme.",
      examples: [
        {
          Specimen: () => <Checkbox aria-label="Unchecked example" />,
          text: "Unchecked",
          measures: [{ term: "Edge", foreground: "control-border", background: "background" }],
        },
        {
          Specimen: () => <Checkbox aria-label="Checked example" defaultChecked />,
          text: "Checked and mixed",
          measures: [
            { term: "Edge", foreground: "ring", background: "background" },
            { term: "Mark", foreground: "primary-foreground", background: "primary" },
          ],
        },
        {
          Specimen: () => <Checkbox aria-label="Invalid example" aria-invalid />,
          text: "Invalid",
          measures: [{ term: "Edge", foreground: "destructive", background: "background" }],
        },
        {
          Specimen: () => <Checkbox aria-label="Read-only example" readOnly defaultChecked />,
          text: "Read-only, checked",
          measures: [
            { term: "Fill", foreground: "muted-foreground", background: "background" },
            { term: "Mark", foreground: "background", background: "muted-foreground" },
          ],
        },
      ],
    },
    {
      title: "Focus and target size",
      body: "Focus draws a 2px ring outside the box. The box is 16px, with a 24px hit area that grows to 44px on a touch screen. Leave room between stacked boxes so touch areas do not overlap.",
      examples: [
        {
          Specimen: () => <Checkbox aria-label="Focused example" className={forcedFocus} />,
          text: "Focused",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "State without color",
      body: "A check mark marks checked and a dash marks mixed. An invalid box differs only in edge color, so put the error in words beside it.",
      examples: [],
    },
    {
      title: "Disabled and read-only",
      body: "Tab skips a disabled box, and screen readers hear it as disabled. A read-only box takes focus and is announced as read-only. Neither changes when pressed.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "The check mark and dash fade in without drawing.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Navigate to a checkbox" },
      { keys: "Space", action: "Check or uncheck it" },
      { keys: "Enter", action: "Submit the form the checkbox is in" },
    ],
    notes: ["Enter never checks a checkbox."],
  },
  labelling: {
    body: "Name a checkbox with a Base UI Field.Label, a label around it, or aria-label where the surface already shows what it picks. A Field.Error or Field.Description is read with the box.",
    examples: [
      {
        role: "checkbox",
        name: "Email me a weekly summary",
        Specimen: () => <Option label="Email me a weekly summary" />,
      },
      {
        role: "checkbox",
        name: "Attach the PDF",
        Specimen: () => (
          // biome-ignore lint/a11y/noLabelWithoutControl: Checkbox renders the input the label wraps
          <label className="flex items-center gap-related">
            <Checkbox defaultChecked />
            Attach the PDF
          </label>
        ),
      },
      {
        role: "checkbox",
        name: "Select INV-2041",
        Specimen: () => (
          <span className="flex items-center gap-related">
            <Checkbox aria-label="Select INV-2041" />
            <span aria-hidden="true">INV-2041</span>
          </span>
        ),
      },
    ],
  },
}

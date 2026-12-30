import { Button } from "@/components/button.tsx"
import { Checkbox } from "@/components/checkbox.tsx"
import { Switch } from "@/components/switch.tsx"
import type { Guidelines } from "../guideline.ts"
import { Option, Options } from "./checkbox-parts.guidelines.tsx"

const onlyAdmins = "Only an admin can change this. Ask Mira Okafor."

export const checkboxGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a checkbox to pick any number of items, or to agree to something that is sent with a form. For a setting that saves as soon as it is pressed, use a switch.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Use checkboxes where the reader can pick none, one or several.",
        Specimen: () => (
          <Options>
            <Option label="Attach the PDF" defaultChecked />
            <Option label="Attach the receipt" />
          </Options>
        ),
      },
      {
        verdict: "dont",
        caption: "Checkboxes let the reader check both answers to a question that takes one.",
        Specimen: () => (
          <fieldset>
            <legend className="font-medium">Pay by</legend>
            <Options>
              <Option label="Card" defaultChecked />
              <Option label="Bank transfer" defaultChecked />
            </Options>
          </fieldset>
        ),
      },
      {
        verdict: "do",
        caption: "Use a switch for a setting that saves on press.",
        Specimen: () => (
          <div className="flex items-center gap-related">
            <span>Email reminders</span>
            <Switch aria-label="Email reminders" defaultChecked />
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "A checkbox that saves on press leaves the reader looking for a Save button.",
        Specimen: () => (
          <div className="flex flex-col gap-1">
            <Option label="Email reminders" defaultChecked />
            <span className="text-muted-foreground text-xs">Saved</span>
          </div>
        ),
      },
    ],
  },
  {
    id: "label",
    title: "Label",
    body: "Give a checkbox in a form a visible label that says what checking it does; a row's selection checkbox takes aria-label. Pressing the label toggles the box.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Name what happens when the box is checked.",
        Specimen: () => <Option label="Send me a copy" />,
      },
      {
        verdict: "dont",
        caption: "A negative label makes an empty box mean yes.",
        Specimen: () => <Option label="Don't send me a copy" />,
      },
      {
        verdict: "do",
        caption: "Put the text in the label so the reader knows what they agree to.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <Option label="Accept the payment terms" />
            <Button>Send invoice</Button>
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "A box beside a button does not say what checking it agrees to.",
        Specimen: () => (
          <div className="flex items-center gap-related">
            <Checkbox aria-label="Accept the payment terms" />
            <Button>Send invoice</Button>
          </div>
        ),
      },
    ],
  },
  {
    id: "mixed",
    title: "Mixed",
    body: "A checkbox that stands for several items shows mixed while only some are picked. Set indeterminate from those items, because pressing the box does not clear it.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Show mixed while only some of the group is checked.",
        Specimen: () => (
          <Options>
            <Option label="All invoices" indeterminate />
            <Option className="ps-6" label="INV-2041" defaultChecked />
            <Option className="ps-6" label="INV-2042" />
          </Options>
        ),
      },
      {
        verdict: "dont",
        caption: "An empty group box hides that one invoice is already picked.",
        Specimen: () => (
          <Options>
            <Option label="All invoices" />
            <Option className="ps-6" label="INV-2041" defaultChecked />
            <Option className="ps-6" label="INV-2042" />
          </Options>
        ),
      },
    ],
  },
  {
    id: "errors",
    title: "Errors",
    body: "Say what is wrong in a Field.Error beside the box. Clear the error once the box is checked, because a checked box draws no red edge.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The message says what to do, and screen readers hear it with the box.",
        Specimen: () => (
          <Option label="Accept the payment terms" invalid error="Check the box to send." />
        ),
      },
      {
        verdict: "dont",
        caption: "A red edge alone does not say what is wrong.",
        Specimen: () => <Option label="Accept the payment terms" invalid />,
      },
      {
        verdict: "do",
        caption: "Remove the error as soon as the box is checked.",
        Specimen: () => <Option label="Accept the payment terms" defaultChecked />,
      },
      {
        verdict: "dont",
        caption: "An error left under a checked box contradicts it.",
        Specimen: () => (
          <Option
            label="Accept the payment terms"
            defaultChecked
            invalid
            error="Check the box to send."
          />
        ),
      },
    ],
  },
  {
    id: "locked",
    title: "Disabled and read-only",
    body: "Use disabled when the choice does not apply now, and read-only when the reader needs the value but cannot change it. Say why, and who can change it.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Read-only keeps the value easy to read and reachable with Tab.",
        Specimen: () => (
          <Option label="Charge a late fee" readOnly defaultChecked reason={onlyAdmins} />
        ),
      },
      {
        verdict: "caution",
        caption: "A disabled box with no reason leaves the reader unable to continue.",
        Specimen: () => <Option label="Charge a late fee" disabled />,
      },
    ],
  },
]

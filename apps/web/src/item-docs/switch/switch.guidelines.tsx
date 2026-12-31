import { Field } from "@base-ui/react/field"
import { Button } from "@/components/button.tsx"
import { Card, CardAside, CardName } from "@/components/card.tsx"
import { Checkbox } from "@/components/checkbox.tsx"
import { Switch } from "@/components/switch.tsx"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/table.tsx"
import type { Guidelines } from "../guideline.ts"
import { SwitchFailed } from "./switch.failed.example.tsx"
import { Setting } from "./switch-parts.guidelines.tsx"

const records = ["INV-2041", "INV-2042"] as const

export const switchGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a switch for one setting that is on or off and saves as soon as it is pressed. Where the choice is sent with a form, use a checkbox.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The change takes effect on the press, with nothing else to confirm.",
        Specimen: () => <Setting label="Email reminders" defaultChecked />,
      },
      {
        verdict: "dont",
        caption: "A Save button after a switch leaves the reader unsure whether it has saved.",
        Specimen: () => (
          <div className="flex w-full max-w-xs flex-col items-end gap-related">
            <Setting label="Email reminders" defaultChecked />
            <Button>Save</Button>
          </div>
        ),
      },
      {
        verdict: "do",
        caption: "Use a checkbox for a choice that waits for the button.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <Field.Root className="flex items-center gap-related">
              <Checkbox />
              <Field.Label>Send me a copy</Field.Label>
            </Field.Root>
            <Button>Send invoice</Button>
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "A button reading On does not say whether pressing it turns the setting off.",
        Specimen: () => <Button variant="outline">Email reminders: On</Button>,
      },
    ],
  },
  {
    id: "label",
    title: "Label",
    body: "Say what turning the switch on does, and keep the label the same in both states. The switch draws On or Off itself.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The label reads the same on and off.",
        Specimen: () => <Setting label="Email me when a record is due" />,
      },
      {
        verdict: "dont",
        caption: "A label that states a value contradicts the switch once it is off.",
        Specimen: () => <Setting label="Due emails are on" />,
      },
      {
        verdict: "do",
        caption: "Name the thing that on gives the reader.",
        Specimen: () => <Setting label="Weekly summary" defaultChecked />,
      },
      {
        verdict: "dont",
        caption: "With a negative label, the reader turns the switch on to stop something.",
        Specimen: () => <Setting label="Stop weekly summary" />,
      },
    ],
  },
  {
    id: "saving",
    title: "While it saves and after",
    body: "Flip the switch at once and pass pending until the save ends. Announce saving in a polite live region, and set the value back if the save fails.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Pending shows the new value and ignores a second press.",
        Specimen: () => <Setting label="Watch this record" defaultChecked pending />,
      },
      {
        verdict: "dont",
        caption: "Disabling a saving switch makes it look as if the reader may not change it.",
        Specimen: () => <Setting label="Watch this record" defaultChecked disabled />,
      },
      {
        verdict: "do",
        caption: "Press to try it: the switch goes back and a toast offers Try again.",
        Specimen: () => (
          <div className="w-full max-w-xs">
            <SwitchFailed />
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "A switch left on after a failed save shows a value that was not saved.",
        Specimen: () => (
          <Setting label="Watch this record" defaultChecked reason="The change did not save." />
        ),
      },
    ],
  },
  {
    id: "locked",
    title: "Settings the reader cannot change",
    body: "Use disabled when the setting does not apply or is turned off for the reader, and read-only when the reader needs its value. Say why, and who can change that.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "A reason tells the reader whom to ask.",
        Specimen: () => (
          <Setting label="Email me on delete" disabled reason="Your admin turned this off." />
        ),
      },
      {
        verdict: "caution",
        caption: "A locked switch with no reason leaves the reader unable to continue.",
        Specimen: () => <Setting label="Email me on delete" disabled />,
      },
      {
        verdict: "do",
        caption: "Read-only keeps the value easy to read and reachable with Tab.",
        Specimen: () => (
          <Setting
            label="Email me when due"
            defaultChecked
            readOnly
            reason="Only the record's owner can change this."
          />
        ),
      },
    ],
  },
  {
    id: "placement",
    title: "Placement",
    body: "Put a switch at the right end of a settings row, in CardAside or after a record's title. Never put one in a table.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "In CardAside, the switch applies to the whole card.",
        Specimen: () => (
          <Card className="w-full max-w-72">
            <CardName>Payment reminders</CardName>
            <CardAside>
              <Switch aria-label="Payment reminders" defaultChecked />
            </CardAside>
          </Card>
        ),
      },
      {
        verdict: "dont",
        caption: "A column of switches makes it easy to change the wrong record while scanning.",
        Specimen: () => (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Reminders</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map((id) => (
                <TableRow key={id}>
                  <TableHead>{id}</TableHead>
                  <TableCell>
                    <Switch aria-label={`Reminders for ${id}`} defaultChecked />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ),
      },
    ],
  },
]

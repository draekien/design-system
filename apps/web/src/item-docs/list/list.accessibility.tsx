import { File01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ListRow, ListRowMedia } from "@/components/list.tsx"
import { cn } from "@/lib/cn.ts"
import type { Accessibility } from "../accessibility.ts"
import { forcedFocus } from "../forced-focus.ts"
import { revealed } from "./list-data.specifications.tsx"
import { Group } from "./list-groups.specifications.tsx"
import { Frame, RecordLink } from "./list-parts.specifications.tsx"
import { IdentifiedRow, InvoiceRow } from "./list-specimens.accessibility.tsx"

const wide = "w-72 max-w-full"

const focused = cn("bg-state-hover inset-ring inset-ring-ring/40", revealed)

export const listAccessibility: Accessibility = {
  cases: [
    "Move through the records and hear each one's name and facts",
    "Open a record's page",
    "Select records and hear which are selected",
    "Preview a record without leaving the list",
    "Reach a row's action",
    "Collapse or expand a group and hear its count",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against the page; an edge, icon or focus ring needs 3:1. Measured at rest on the default theme.",
      examples: [
        {
          Specimen: IdentifiedRow,
          text: null,
          measures: [
            { term: "Label", foreground: "foreground", background: "background" },
            { term: "Text", foreground: "muted-foreground", background: "background" },
          ],
        },
        {
          Specimen: () => <InvoiceRow />,
          text: null,
          measures: [
            { term: "Edge", foreground: "control-border", background: "background" },
            { term: "Mark", foreground: "muted-foreground", background: "background" },
          ],
        },
      ],
    },
    {
      title: "Focus",
      body: "A focused row or group header takes a tint and a 1px ring at 40%, which measures under 3:1. The action and the add button draw a 2px outline.",
      examples: [
        {
          Specimen: () => <InvoiceRow className={focused} />,
          text: "Focused row: ring 1.8:1 light, 2.0:1 dark",
          measures: [],
        },
        {
          Specimen: () => <InvoiceRow actionClassName={forcedFocus} />,
          text: "Focused action",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "Target size",
      body: "The checkbox, peek button, action and add button have hit areas at least 24px across. On a touch screen they are always drawn and take 44px.",
      examples: [],
    },
    {
      title: "State without color",
      body: "A selected row draws its checkbox checked and adds selected to its link's name.",
      examples: [
        {
          Specimen: () => <InvoiceRow selected className="" />,
          text: "Selected: checked box and tint",
          measures: [],
        },
      ],
    },
    {
      title: "Loading and missing values",
      body: "Screen readers skip loading rows, so set aria-busy on the list and name it as loading. A missing fact reads as Unavailable or Hidden, without the name of the property.",
      examples: [],
    },
    {
      title: "Text size and narrow lists",
      body: "Row sizes grow with the text size, and names that do not fit are cut off. A part hidden on a narrow list is also hidden from screen readers.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "Loading bars do not pulse, the group chevron turns at once and the peek card appears without a transition.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Move into the list, on one row or group header" },
      { keys: "↑ or ↓", action: "Move to the previous or next row or header" },
      { keys: "Home or End", action: "Move to the first or last row or header" },
      { keys: "Enter", action: "Open the focused record's page" },
      { keys: "Space", action: "Open or close peek on the focused row" },
      { keys: "X or Shift+Space", action: "Select or deselect the focused row or group" },
      {
        keys: "Ctrl+A or ⌘+A",
        action: "Select every selectable row, including in collapsed groups",
      },
      { keys: "Esc", action: "Close peek; press again to clear the selection" },
      { keys: "←", action: "Move from a row to its group header, or collapse a group" },
      { keys: "→", action: "Expand a group, then move to its first row" },
      { keys: "Enter or Space, on a header", action: "Collapse or expand the group" },
      { keys: "Tab, from a row", action: "Reach the row's action, then an open peek" },
      { keys: "Tab, from a header", action: "Reach the group's add button" },
    ],
    notes: [
      "List binds no keys. Spread the props from useList, useListRow and useListGroup on the parts.",
      "Space needs usePeek, selection keys need useSelection and a checkbox, and collapsing and expanding need useExpansion.",
      "Ctrl+A also needs selectableValues.",
      "Without useList each row link is its own tab stop, and no key reaches the peek button or action.",
      "An open peek follows ↑ and ↓ to other rows, and stays on the last row while a header has focus.",
    ],
  },
  labelling: {
    body: "A row's link is named by everything inside it, and each control by its label and the row's name. Name every List with aria-label, and ListPeek too. Give ListPeek an id and pass it to each row's link and peek button as aria-controls.",
    examples: [
      {
        role: "link",
        name: "INV-2042 Northside Unavailable",
        Specimen: IdentifiedRow,
      },
      { role: "checkbox", name: "Select Harbour Print", Specimen: () => <InvoiceRow /> },
      { role: "button", name: "Peek Harbour Print", Specimen: () => <InvoiceRow /> },
      { role: "button", name: "Copy link Harbour Print", Specimen: () => <InvoiceRow /> },
      {
        role: "link",
        name: "Invoice Lumen",
        Specimen: () => (
          <Frame className={wide}>
            <ListRow>
              <RecordLink
                name="Lumen"
                media={
                  <ListRowMedia variant="icon" label="Invoice">
                    <HugeiconsIcon icon={File01Icon} />
                  </ListRowMedia>
                }
              />
            </ListRow>
          </Frame>
        ),
      },
      {
        role: "button",
        name: "Add Overdue",
        Specimen: () => (
          <Frame label="Invoices by state" className={wide}>
            <Group
              name="Overdue"
              fill="half"
              add
              addClassName="opacity-100"
              records={[["INV-2041", "Harbour Print"]]}
            />
          </Frame>
        ),
      },
    ],
  },
}

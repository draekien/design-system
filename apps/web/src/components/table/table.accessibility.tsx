import type { Accessibility } from "../accessibility.ts"
import {
  ControlRow,
  FocusedSortButton,
  SelectAllHeader,
  SortedTable,
} from "./table-parts.accessibility.tsx"
import { InvoiceTable } from "./table-parts.guidelines.tsx"
import { MessageRow } from "./table-states.specifications.tsx"

export const tableAccessibility: Accessibility = {
  cases: [
    "Find a table by its name and read each value with its column and row",
    "Sort by a column and hear the order",
    "Select one row or every row",
    "Open a row's record or run its action",
    "Show and hide a row's children",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against its background; a focus ring needs 3:1. Measured on the default theme without the translucent row tints.",
      examples: [
        {
          Specimen: () => <InvoiceTable count={1} />,
          text: null,
          measures: [
            { term: "Label", foreground: "muted-foreground", background: "muted" },
            { term: "Text", foreground: "card-foreground", background: "card" },
          ],
        },
        {
          Specimen: MessageRow,
          text: "Row message",
          measures: [{ term: "Text", foreground: "muted-foreground", background: "card" }],
        },
        {
          Specimen: FocusedSortButton,
          text: "Focus ring",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "Focus and target size",
      body: "A focused treegrid row draws a 2px ring inside it; sort buttons, chevrons and plain-table links draw a 2px outline. Sort buttons, checkboxes, chevrons and row actions are at least 24px, and 44px on a touch screen.",
      examples: [],
    },
    {
      title: "Hidden controls",
      body: "Row checkboxes and actions show on hover or focus, and always on a touch screen. A treegrid's hidden checkbox is not read by screen readers, but X still selects its row.",
      examples: [],
    },
    {
      title: "Narrow screens",
      body: "A comparison table scrolls sideways inside its container. A content table draws cards and hides its header until a control in it has focus.",
      examples: [],
    },
    {
      title: "Reading cards",
      body: "A card's visible column names are hidden from screen readers, which keep the column headers. A hidden column is not read, so repeat its value in TableCellDetail.",
      examples: [],
    },
    {
      title: "Loading and messages",
      body: "Loading rows are hidden from screen readers. The table announces no loading or result, so add a live region or an alert.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "Loading bars stop pulsing and the chevron turns without a transition.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Move to the table's focused row, then to that row's action" },
      { keys: "↑ ↓", action: "Move between rows; ↑ from the first row moves to a sort button" },
      { keys: "Home, End", action: "Move to the first or last row" },
      { keys: "→", action: "Expand a row, then move to its first child" },
      { keys: "←", action: "Collapse a row, or move to its parent" },
      { keys: "→ or ←, where neither does more", action: "Scroll a wide table sideways" },
      { keys: "Shift+→, Shift+←", action: "Scroll a wide table sideways from any row" },
      { keys: "Enter", action: "Open the row's link; expand or collapse a group" },
      { keys: "Space", action: "Open or close the row's preview; expand or collapse a group" },
      { keys: "X or Shift+Space", action: "Select or clear the row" },
      { keys: "Ctrl+A or ⌘+A", action: "Select every selectable row" },
      { keys: "Esc", action: "Close the preview, then clear the selection" },
      { keys: "← → on a sort button", action: "Move between sort buttons" },
      { keys: "↓ on a sort button", action: "Move to the first row" },
    ],
    notes: [
      "These row keys need useTreegrid. Preview, selection and expansion keys work only when you pass that state to it.",
      "Ctrl+A also needs selectableValues.",
      "A plain table has no row keys: Tab reaches each sort button, checkbox, chevron, link and action.",
      "A treegrid's sort buttons leave the Tab order while it has rows, so name ↑ in a hint below it.",
      "Enter and Space press a sort button. Space checks a focused checkbox.",
    ],
  },
  labelling: {
    body: "TableCaption names the table. Each row takes its name from its TableHead. A checkbox or action adds its label before that name; the chevron is named by its label and described by the row's name. Give select all a label, and name an empty column header with sr-only text.",
    examples: [
      { role: "table", name: "Amounts", Specimen: SortedTable },
      { role: "checkbox", name: "Select all", Specimen: SelectAllHeader },
      {
        role: "checkbox",
        name: "Select Priya Shah",
        Specimen: () => <ControlRow control="select" />,
      },
      { role: "button", name: "Expand", Specimen: () => <ControlRow control="expand" /> },
      { role: "button", name: "Open Priya Shah", Specimen: () => <ControlRow control="open" /> },
    ],
  },
}

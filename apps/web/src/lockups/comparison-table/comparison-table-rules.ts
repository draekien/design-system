import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { comparisonTableStory } from "./comparison-table-story.ts"

export const comparisonTableRules: ReadonlyArray<Rule<StoryGoal<typeof comparisonTableStory>>> = [
  {
    rule: "A table suits invoices because the caller compares amount, paid and due down each column; a list suits a caller who scans for one record.",
    source: "This design system's own decision",
    serves: "Compare values across records down a column",
  },
  {
    rule: "Every column is named by a header, and the readings can be sorted one column at a time, with the footer naming the sort.",
    detail:
      "Every column has a header naming it. Invoice, Customer, Lines, Amount, Paid % and Due headers are sort buttons; one column is sorted at a time, its header carries aria-sort, and the footer names the sort.",
    source: "ARIA 1.2 aria-sort",
    serves: "Compare values across records down a column",
  },
  {
    rule: "Numbers align on their right edge in figures of equal width so digits line up down the column.",
    detail:
      "Amount right-aligns in tabular figures, and Paid % is a meter whose value right-aligns in tabular figures; a negative amount uses the minus sign.",
    source: "Primer DataTable",
    serves: "Compare values across records down a column",
  },
  {
    rule: "An unpaid invoice past its date says Overdue and how late it is, while a paid invoice's due date recedes.",
    detail:
      "Due reads Overdue and the days past in medium weight on an unpaid invoice past its date; a paid invoice's due date is muted.",
    source: "This design system's own decision",
    serves: "Compare values across records down a column",
  },
  {
    rule: "Invoices group by status with the ones waiting on payment first, and each group header keeps its counts and totals even when collapsed.",
    detail:
      "Invoices group by status in the order Sent, Draft, Paid, so the invoices waiting on payment come first. Each group header shows the status, the invoice count, the line count sum and the amount sum, and keeps all four when collapsed. An empty group is hidden.",
    source:
      "Linear Display options; design rules: a collapsed group keeps its counts, following Chunking; the order is this design system's own decision (design rules: Goals)",
    serves: "See where each group stands, such as how much is waiting on payment",
  },
  {
    rule: "An invoice's lines are its child rows, collapsed until asked for, with the line count shown beforehand so the caller knows what is there.",
    detail:
      "An invoice's lines are its child rows: rank 3, collapsed by default, drawn under the invoice in its columns, each description aligned with the customer name. The line count is a rank 2 reading in the Lines column; the expand control is the chevron alone, and an invoice with no lines draws none.",
    source:
      "Carbon data table; Saga Interactive table; the line count column is this design system's own decision",
    serves: "See a record's breakdown, such as an invoice's lines",
  },
  {
    rule: "Sorting orders invoices within their status group and lines within their invoice.",
    source: "This design system's own decision",
    serves: "Compare values across records down a column",
  },
  {
    rule: "The table is one keyboard stop whose arrow keys move through rows, expand and collapse groups and invoices, and reach the column headers. Where ← and → neither expand, collapse nor move focus, they scroll a table wider than its space; Shift+← and Shift+→ scroll it from any row.",
    detail:
      "The table is a treegrid with one tab stop, on the rows. ↑ ↓ Home End move between rows; → expands a collapsed group or invoice, then moves to its first row; ← collapses it, or moves from a line to its invoice and from an invoice to its group. ↑ from the first row moves to the sorted column's header; ← → move between headers; ↓ returns to the rows.",
    source:
      "WAI-ARIA APG treegrid; moving focus with → and ← and into the headers is this design system's own decision",
    serves: "all",
  },
  {
    rule: "Enter opens the invoice and Space previews it, so the faster route to the full record is also the more deliberate one.",
    detail:
      "Enter opens the invoice page and toggles a group; Space peeks the invoice and toggles a group; on a line, Enter and Space act on its invoice. Esc closes peek, then clears the selection.",
    source: "Linear Peek",
    serves: "Open the record",
  },
  {
    rule: "Sort, collapsed groups and expanded invoices survive opening an invoice, and returning focuses the invoice that was opened.",
    detail:
      "Sort, collapsed groups and expanded invoices are kept while the invoice page is open; pressing Show invoices focuses the invoice that was opened.",
    source: "This design system's own decision",
    serves: "Open the record",
  },
  {
    rule: "Clicking an invoice row opens its page, and the preview opens only from the keyboard so a click never has two meanings.",
    detail:
      "A click on an invoice row opens its page; the checkbox and the expand control sit above the row's link. Peek opens only with Space on the focused invoice, as in the list.",
    source: "This design system's own decision",
    serves: "Open the record",
  },
  {
    rule: "Selecting an invoice, a whole group or every invoice is a keyboard and checkbox action, Control+A or ⌘+A selects every invoice, and lines cannot be selected.",
    detail:
      "X or Shift+Space selects the focused invoice, and on a group header selects every invoice in the group; a group checkbox and the header's Select all checkbox show mixed while only some are selected. Lines draw no checkbox and cannot be selected.",
    source: "WAI-ARIA APG treegrid (Shift+Space); this design system's own decision",
    serves: "Act on several records at once, such as sending reminders",
  },
  {
    rule: "Once invoices are selected a bar offers the few actions that apply to all of them, checks before one that cannot be undone, and offers Undo after one that can.",
    detail:
      "While any invoice is selected, the selection bar fixed to the bottom shows the count, Send reminder and Export, a ⋯ menu with Record payment and then Void after a divider, and Clear. The bar stays on one row: below 640px Export moves into the menu, Clear draws as a cross and its Esc hint goes; below 384px the count draws as a number, which screen readers still read as 3 selected. Send reminder ends with a count of the reminders it sends, one per selected sent invoice, 12px after its label, and keeps the count it was pressed with while it sends; with only paid or draft invoices selected it shows 0 and is disabled. Send reminder draws a loading bar while it sends, a live region says Sending a reminder for 3 invoices, and Export and the ⋯ button are disabled until it has sent. A sent reminder cannot be taken back, so Send reminder is pressed and held: while held it stays ghost, reads Hold to send and keeps its count, and releasing early sends nothing. A screen reader's click asks Send 3 reminders? and the second click sends. Esc cancels a hold and keeps the selection. Record payment runs on the first press, and its footer result has an Undo that takes focus, then states the reversal, such as Removed the payment from 3 invoices; a result with Undo stays when the selection changes, until Undo or the next action replaces it. Void asks to confirm in a dialog, with Cancel focused and the confirming button naming the count, such as Void 3 invoices. Each action clears the selection and states its result in the footer, such as Reminder sent for 3 invoices; the ⋯ button's tooltip reads Show actions.",
    source:
      "Linear select issues; Geist Menu; Stripe Accordion; Carbon menu buttons; limiting the actions follows Hick's Law; checks and Undo follow design rules: Triggers; the result line follows design rules: Loading, results and help",
    serves: "Act on several records at once, such as sending reminders",
  },
  {
    rule: "The invoice page shows every field that peek and the table show, with the lines collapsed behind a count.",
    detail:
      "The invoice page shows every field peek and the table show; its lines are rank 3, collapsed under a Lines button that shows the line count.",
    source: "This design system's own decision",
    serves: "Open the record",
  },
  {
    rule: "Customer opens a hover card with the billing contact, and peek and the invoice page reach the same field by keyboard and touch.",
    detail:
      "Customer opens a hover card with the billing contact after 300ms; peek and the invoice page are the keyboard and touch routes to the same field.",
    source: "Linear issue list (screenshots, 2026-10-08); Primer designer checklist",
    serves: "Check a record's details without leaving the table",
  },
  {
    rule: "Peek sits beside the table on wide screens and under the peeked row on narrow ones, and closing it returns focus to the row.",
    detail:
      "Peek opens beside the table at lg and wider, and under the peeked row below lg; Close returns focus to the peeked row.",
    source: "This design system's own decision (Linear Peek; Stripe Apps design)",
    serves: "Check a record's details without leaving the table",
  },
  {
    rule: "A narrow table drops its lower-ranked columns, moves Due under the customer and holds the customer at its left edge if it still scrolls, and every dropped value stays in peek and on the invoice page.",
    detail:
      "When the table is narrower than 640px it hides Invoice, Lines, Paid % and Due, each header with its cells, and Due moves under the customer name. The Customer column is pinned to the left edge while the table scrolls sideways. Every hidden value stays in peek and on the invoice page.",
    source: "Primer DataTable",
    serves: "Compare values across records down a column",
  },
  {
    rule: "When an invoice's lines fail to load it says so in their place and offers Retry, while the rest of the table stays readable.",
    detail:
      "When lines fail to load, an expanded invoice says so in place of its lines and offers Retry, and a live region announces it; the rest of the table stays readable.",
    source: "This design system's own decision",
    serves: "See a record's breakdown, such as an invoice's lines",
  },
  {
    rule: "A caller without the Billing admin role gets no selection controls, and the footer says which role is needed and who grants it.",
    detail:
      "A caller without the Billing admin role sees no checkboxes and no selection bar; the footer names the role and who grants it.",
    source: "Design rules: a row is selectable only when it draws a selection checkbox",
    serves: "Act on several records at once, such as sending reminders",
  },
  {
    rule: "Every control keeps the minimum hit area and grows to the touch size on a coarse pointer, and the expand control's tooltip names its action and key.",
    detail:
      "Every hit area is at least 24×24px, Retry lines included; checkboxes and the expand control grow to 44×44px on a coarse pointer. The expand control's tooltip names its action and key, Expand · → or Collapse · ←.",
    source: "Primer designer checklist; Fitts's Law; 44px is this design system's own decision",
    serves: "all",
  },
  {
    rule: "The footer lines up with the first data column so its text shares an edge with the rows.",
    detail:
      "The footer starts on the first data column, past the checkbox and chevron columns, so its text shares a left edge with the rows.",
    source: "This design system's own decision (Precise principle)",
    serves: "all",
  },
]

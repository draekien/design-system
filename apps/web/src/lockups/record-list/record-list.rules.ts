import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { recordListStory } from "./record-list.story.ts"

export const recordListRules: ReadonlyArray<Rule<StoryGoal<typeof recordListStory>>> = [
  {
    rule: "Every value takes the rank its reader needs: the subject leads the row, facts end it, and everything else waits in a hover card or on the item's page.",
    detail:
      "Every value takes one of five ranks, decided by what the caller came to decide: 1 Subject (media such as a status, ID, name, a one-line description) at the start of the row; 2 Fact (a state, a person or a figure the caller compares) at the end of the row; 4 Enrich in a hover card on a rank 1 or 2 value; 5 Elsewhere on the item's own page, which peek previews read-only.",
    source:
      "This design system's own decision (Geist Entity leads with the identifier; Saga Lists of objects ranks fields by typography)",
    serves: "Find the records that need action, such as records waiting for review",
  },
  {
    rule: "A list shows the subject and facts of every item before it shows any detail, and never moves what the caller reads on most visits into detail.",
    detail:
      "A list shows ranks 1 and 2 for every item before it shows rank 3 for any; rank 3 never holds what the caller reads on most visits.",
    source: "This design system's own decision",
    serves: "Find the records that need action, such as records waiting for review",
  },
  {
    rule: "A description is one muted line after the name that gives way before the name does.",
    detail:
      "A description is one muted line after the name; it truncates before the name and hides below 640px.",
    source: "This design system's own decision",
    serves: "Find the records that need action, such as records waiting for review",
  },
  {
    rule: "Only the checkbox, media and ID line up down the list; facts sit at the end of the row, sized to their values, with Updated last.",
    detail:
      "The checkbox, the media, then the ID start each row, and only they line up down the list. The name and description follow them, and the facts sit at the end of the row, each as wide as its value between 2rem and 12rem, with Updated last on the row's right edge; a figure uses tabular figures.",
    source:
      "Linear issue list (screenshots, 2026-10-08); Primer DataTable (tabular-num for numbers); the widths are this design system's own decision",
    serves: "Find the records that need action, such as records waiting for review",
  },
  {
    rule: "Records are grouped by status with the ones waiting for review first, newest update first within a group, and empty groups hidden.",
    detail:
      "Records are grouped by status, In review first, then Draft, then Approved, so the records waiting for review lead the list; within a group the most recently updated record comes first. An empty group is hidden.",
    source: "Design rules: Grouping and nesting, and Tables, default order, following Tesler's Law",
    serves: "Find the records that need action, such as records waiting for review",
  },
  {
    rule: "A row is a link to the item's page, which shows every field that peek shows.",
    detail:
      "The row is a link to the item's page; Enter or a click opens it. The item's page shows every field peek shows.",
    source: "Saga List page",
    serves: "Open the record",
  },
  {
    rule: "The list is one tab stop with arrow-key navigation, and peek previews part of the item's page without holding anything that page lacks.",
    detail:
      "The list is one tab stop. ↑ ↓ Home End move focus between rows; Space toggles peek on the focused row and an open peek follows focus; Esc closes peek. Peek previews part of the item's page and holds nothing that page lacks.",
    source: "Linear Peek",
    serves: "Check a record's details without leaving the list",
  },
  {
    rule: "A row with a peek button opens peek from it, so a click on the row still opens the item's page.",
    detail:
      "A row with a peek button opens peek from it on hover, focus or a coarse pointer, so a click on the row opens the item's page. The button's tooltip reads Peek, then its key, Space, in lighter text.",
    source:
      "This design system's own decision (Linear Peek previews without leaving the list); the tooltip follows design rules: Loading, results and help",
    serves: "Check a record's details without leaving the list",
  },
  {
    rule: "Peek and the item's page list facts before detail, so Owner and Updated come before Team.",
    detail:
      "Peek and the item's page list rank 2 fields before rank 4 ones, so Owner and Updated come before Team.",
    source: "This design system's own decision (design rules: Goals)",
    serves: "Check a record's details without leaving the list",
  },
  {
    rule: "Peek is a floating card under the peeked row, aligned to its end; nothing is drawn while peek is closed.",
    source: "Linear Peek (observed by the developer, 2026-11-25)",
    serves: "Check a record's details without leaving the list",
  },
  {
    rule: "Focus stays on the row while peek is open, so peek follows the caller down the list and closes without moving focus.",
    detail:
      "Focus stays on the row while peek is open, so ↑ ↓ move the card with it; Space, Esc or a press outside the list closes it. When the list is narrower than the card, the card takes the width the viewport leaves.",
    source: "Linear Peek (Space toggles peek); the rest is this design system's own decision",
    serves: "Check a record's details without leaving the list",
  },
  {
    rule: "A group header holds the status and its record count, keeps both when collapsed, and lines up with the rows beneath it.",
    detail:
      "A group header holds the status and its record count, and keeps both while the group is collapsed. A click on the header, Enter or Space toggles the group; → expands it, then moves to its first row; ← collapses it, and ← on a row moves to its header. The header's checkbox lines up with the rows' checkboxes; the rows are not indented.",
    source:
      "Design rules: Grouping and nesting, following Chunking; Linear issue list (observed by the developer, 2026-11-25)",
    serves: "Find the records that need action, such as records waiting for review",
  },
  {
    rule: "A row is selectable only when it has a checkbox, which appears when the caller reaches for the row.",
    detail:
      "A row is selectable only when it has a checkbox; the checkbox is drawn on a hovered, focused or selected row, and always on a coarse pointer.",
    source: "Linear select issues; Linear issue list (screenshots, 2026-10-08)",
    serves: "Act on several records at once",
  },
  {
    rule: "X toggles selection on the focused row, Control+A or ⌘+A selects every record, Esc clears the selection, and the footer counts it and offers Clear selection.",
    detail:
      "X toggles selection on the focused row when it has a checkbox, and the footer lists X only then; Control+A or ⌘+A on a row or group header selects every record, including those in collapsed groups, when rows have checkboxes; Esc clears the selection when peek is closed; the footer counts the selection and offers Clear selection.",
    source: "Design rules: Selecting records; this design system's own decision",
    serves: "Act on several records at once",
  },
  {
    rule: "A hover card sits on the value it describes; peek and the item's page are the keyboard and touch routes to the same fields.",
    detail:
      "A rank 4 hover card sits on the value it describes and opens on hover; peek and the item's page are the keyboard and touch routes to the same fields.",
    source: "Linear issue list (screenshots, 2026-10-08); Primer designer checklist",
    serves: "Check a record's details without leaving the list",
  },
  {
    rule: "A hover card opens after a short delay and closes at once, so moving down the list does not flash cards over the next row.",
    detail:
      "A hover card opens after 300ms and closes at once, so moving down the list does not flash cards over the next row.",
    source: "This design system's own decision",
    serves: "Check a record's details without leaving the list",
  },
  {
    rule: "Every control keeps the minimum hit area, and the checkbox grows to the touch size on a coarse pointer.",
    detail:
      "Every hit area is at least 24×24px; the checkbox grows to 44×44px on a coarse pointer.",
    source: "Primer designer checklist; Fitts's Law; 44px is this design system's own decision",
    serves: "all",
  },
  {
    rule: "When the list narrows, the description gives way first, then the name, then marked parts shorten, and the rest drop out into peek and the item's page.",
    detail:
      "When the list narrows, the description truncates first, then the name; below 768px a part marked abbreviate switches to its short form (a dot without its word, initials, 2h ago); below 640px the description and every part marked hide drop out. A hidden value stays in peek and on the item's page.",
    source:
      "Primer DataTable (remove less important columns); the order and widths are this design system's own decision",
    serves: "Find the records that need action, such as records waiting for review",
  },
  {
    rule: "Loading rows and headers compose the same parts as the ones they replace, so the list does not move when records arrive.",
    detail:
      "Loading rows compose the same parts as the rows they replace, and a loading header stands in for each group header, so they keep the row height and every part's width.",
    source: "This design system's own decision",
    serves: "all",
  },
  {
    rule: "A value that fails to load says Unavailable in its place; the rest of the row stays readable.",
    source: "This design system's own decision",
    serves: "all",
  },
  {
    rule: "An error states what went wrong, then how to fix it.",
    source: "Writing helpful error messages (Google Developers)",
    serves: "all",
  },
  {
    rule: "A withheld value says Hidden, and the footer names the role that can see it.",
    source: "This design system's own decision",
    serves: "all",
  },
  {
    rule: "The accent colour marks only what can be acted on: the checked checkbox and the ring around a focused or peeked row.",
    source:
      "Design rules: the accent marks only what can be acted on, following the Von Restorff Effect; the accented parts are this design system's own decision",
    serves: "all",
  },
  {
    rule: "The footer starts past the checkbox, so its text shares a left edge with the IDs.",
    source: "This design system's own decision (Precise principle)",
    serves: "all",
  },
  {
    rule: "A group header stays pinned while its group's rows scroll under it, and leaves with the group's last row.",
    detail:
      "A group header stays pinned to the top of the scroll area while its group's rows scroll under it, and scrolls away with the group's last row.",
    source: "Linear issue list (observed by the developer, 2026-11-25)",
    serves: "Find the records that need action, such as records waiting for review",
  },
  {
    rule: "A group header's checkbox selects every record in the group and shows mixed while only some are selected.",
    detail:
      "A group header's checkbox selects every record in the group and shows mixed while only some are; X on the focused header toggles it.",
    source: "Design rules: Selecting records",
    serves: "Act on several records at once",
  },
  {
    rule: "A group header's add button creates a draft record at the top of the group and moves focus to it.",
    detail:
      "The add button is the header's last item, drawn on a hovered or focused header and always on a coarse pointer; Tab on the focused header moves to it. It adds a draft record at the top of the group and moves focus to it.",
    source:
      "Linear issue list (observed by the developer, 2026-11-25); design rules: Loading, results and help",
    serves: "Add a record to a group",
  },
]

import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { labelPickerStory } from "./label-picker-story.ts"

export const labelPickerRules: ReadonlyArray<Rule<StoryGoal<typeof labelPickerStory>>> = [
  {
    rule: "The Labels field draws every label as a badge chip on one row that scrolls sideways.",
    detail:
      "The Labels field draws the record's labels as badge chips, 8px apart, on one row, so its height never changes, and the row fades at an edge that has labels past it; labels past the edge are reached by scrolling the row or in the list. The row scrolls to the caret while focus is in the field and back to the first label when focus leaves.",
    source:
      "Design rules: Goals (the top goal reads without opening anything); record-labels-rules.ts rule 1; badge chips (then named square) are the developer's answer, 2026-12-01; one scrolling row is the developer's answer, 2026-12-23",
    serves: "See the record's labels",
  },
  {
    rule: "The field shows its edge at rest with no placeholder, and every chip shows its remove button.",
    detail:
      "The field draws a 3:1 edge under the Labels name and no placeholder; every chip shows its remove button at rest, so removing a label takes one press with no hover first.",
    source:
      "WCAG 1.4.11; dropping the placeholder is the developer's answer, 2026-12-23, and departs from Design rules: Goals (every lower goal shows its trigger at rest); showing the remove buttons at rest is the developer's answer, 2026-12-24, and departs from the Quiet principle",
    serves: "Add a label",
  },
  {
    rule: "One list both adds and removes: typing filters it, the record's labels are ticked, and picking a ticked label removes it.",
    detail:
      "The list opens when a chip, the field or its name is pressed, when the user types, and on the down arrow; Tab into the field leaves it closed, so a screen reader still reaches the chips, and a chip's remove button does not open it. Typing filters the labels and highlights the first match, which Enter picks; the list ticks the record's labels, and picking an unticked label adds it while picking a ticked one removes it; the list stays on the field's bottom left edge while labels are picked, as wide as the field up to 20rem, opens above the field when there is no room below, and scrolls when neither side fits it; Enter on a query no label matches keeps the typed text and the no-match line; Escape closes the list and never clears the labels.",
    source:
      "Linear issue list (a picker is a filter field with the current value ticked); Base UI 1.8.0 Combobox multiple select; Design rules: Cards (a menu opens 4px below its trigger, aligned to its start edge); the 20rem limit is this design system's own decision",
    serves: "Change a label",
  },
  {
    rule: "Every remove button names its action and label in a tooltip, and the keyboard removes labels without reaching for the mouse.",
    detail:
      "Each remove button is named for its action and label, such as Remove Security, and shows that name in a tooltip; Backspace in the empty input removes the last label, and Backspace or Delete removes a chip reached with the left arrow.",
    source:
      "Design rules: an icon button names its action in a tooltip; Base UI 1.8.0 Combobox chips keyboard",
    serves: "Remove a label",
  },
  {
    rule: "A help line at the foot of the open list names the keys that remove a label, and stays hidden on touch screens.",
    detail:
      "The open list ends with a line saying Backspace removes the last label and the left arrow moves to the labels; the input reads the same line as its description, open or closed. When no label can be added there is no list, so the line shows under the field while it has focus. On a touch screen the line stays hidden, because those keys need a hardware keyboard.",
    source: "Design rules: Loading, results and help (help sits on the control it explains)",
    serves: "Remove a label",
  },
  {
    rule: "Each change is announced to screen readers as what changed, such as Removed Audit; the chips show it on screen.",
    source: "Design rules: Loading, results and help (Peak-End Rule)",
    serves: "all",
  },
  {
    rule: "While the record loads, the field draws a placeholder for each chip at its loaded width.",
    detail:
      "While the record loads, the field draws a placeholder where each chip will be, at its loaded width.",
    source: "Design rules: Loading, results and help (Doherty Threshold)",
    serves: "See the record's labels",
  },
  {
    rule: "A failed load says what failed and offers Retry; if only the label list fails, the record's labels stay removable.",
    detail:
      "When the labels fail to load the field says Unavailable, what failed and Retry; when only the label list fails, the record's labels stay and can be removed, and a line says no label can be added, with Retry.",
    source: "Design rules: an error states what went wrong, then how to fix it",
    serves: "all",
  },
  {
    rule: "A caller who may not edit sees a read-only summary with a +N chip, and is told who can change the labels.",
    detail:
      "A caller who may not edit the record sees the first two labels and a +N chip for the rest, with no input or remove button, and a sentence saying who can change them and whom to ask.",
    source:
      "Design rules: an error or refusal states what went wrong, then how to fix it; DESIGN.md Chip Run (at most two, then ChipMore); the editable field draws every label so each can be removed, the developer's answer, 2026-12-01",
    serves: "See the record's labels",
  },
]

import type { Rule } from "../../playground/rule-notes.tsx"

export const tabbedPageRules: ReadonlyArray<Rule> = [
  {
    rule: "A tab opens a view whose content no other tab repeats; a control that filters or redraws part of a view is a segmented control.",
    source:
      "Geist Collapse (sibling views take tabs); the line between tabs and a segmented control is this design system's own decision",
  },
  {
    rule: "The page's views are in a row below its title; views inside one of them are in a column beside their content.",
    source: "Law of Proximity; the two directions are this design system's own decision",
  },
  {
    rule: "A column of tabs becomes a row on a narrow page; a row too wide for its space scrolls and fades at the edge that hides tabs.",
    detail:
      "A column of tabs becomes a row below 640px. A row too wide for its space scrolls sideways and fades over 32px at the edge that hides tabs.",
    source: "This design system's own decision",
  },
  {
    rule: "Each tab is named with one or two nouns, and a count follows when how many is worth knowing first.",
    source: "Design rules: Ranking information",
  },
  {
    rule: "While the page loads, every tab shows and a bar holds the place of each count and of the view, so nothing moves.",
    source: "Doherty Threshold; Design rules: Loading, results and help",
  },
  {
    rule: "A view that fails says so in its own space, with Retry, and the other views still open.",
    source: "Design rules: an error states what went wrong, then how to fix it",
  },
  {
    rule: "A view the person cannot see keeps its tab and says who can see it and whom to ask.",
    source: "This design system's own decision",
  },
]

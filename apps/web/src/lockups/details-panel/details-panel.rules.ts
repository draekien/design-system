import type { Rule } from "../../playground/rule-notes.tsx"

export const detailsPanelRules: ReadonlyArray<Rule> = [
  {
    rule: "An inline item is one fact on one line, and the details panel names each fact's property beside it.",
    detail:
      "An inline item is one rank 2 fact on one line: icons and a label, at least 24px high. The details panel names each fact's property beside its item.",
    source: "Design rules: Ranking information; Linear issue list (screenshots, 2026-10-08)",
  },
  {
    rule: "An icon sits before or after the label in the order it is written, and every icon is muted.",
    detail:
      "An icon sits before or after the label in the order its InlineItemMedia is written, so [icon] [label], [icon] [label] [icon] and [label] [icon] need no props. Every icon is muted.",
    source:
      "Geist Entity (lead with the identifier); order as position is this design system's own decision",
  },
  {
    rule: "In a details list every inline item leads with an icon so labels share a left edge.",
    detail:
      "In a details list every inline item leads with an icon, so each label shares a left edge with the labels above and below it; an icon after the label never replaces the leading one.",
    source:
      "Design rules: Precise principle (a part shares a left edge with the part above or below)",
  },
  {
    rule: "An inline item comes in two sizes here, sm and md, and both keep a comfortable hit area.",
    detail:
      "An inline item comes in two sizes here: sm draws a 12px label, 14px icons and 20px avatars, as in the team and last update under the record's title; md draws a 14px label, 16px icons and 24px avatars, as in the details list. Both keep a hit area at least 24px high.",
    source:
      "The 12px label and 14px body sizes are DESIGN.md's type scale; the 24px floor is the Primer designer checklist",
  },
  {
    rule: "An icon after the label adds meaning and is announced to screen readers, never a caret announcing a menu.",
    detail:
      "An icon after the label adds meaning, such as restricted or opens in a new tab, and carries that word for screen readers through its label. It is never a caret announcing a menu.",
    source: "Primer progressive disclosure (a caret is not a disclosure control)",
  },
  {
    rule: "An icon stack is an avatar group, and the label beside it states the count.",
    detail:
      "An icon stack is an AvatarGroup from the avatar component, and the label beside it states the count, such as 3 reviewers; the item's size sets the avatars' size.",
    source:
      "Geist Show More (state how many items there are); Geist Avatar (20–24px beside a 14px label)",
  },
  {
    rule: "An inline item opens a popup by rendering as its trigger; one that opens nothing is drawn the same.",
    detail:
      "An inline item opens a popup by rendering as its trigger: Menu.Trigger for Priority's picker, PopoverTrigger for Reviewers, PreviewCardTrigger rendered as the workspace link for Workspace, and a link for Policy. Due will open a date picker; until it does, Due opens nothing and is drawn the same.",
    source: "Linear issue list (screenshots, 2026-10-08): pressing a property opens a picker",
  },
  {
    rule: "An inline item that opens something tints on hover and while open, and lines up with one that opens nothing.",
    detail:
      "An inline item that is a button or link tints Ink at 4% on hover and 7% while its popup is open; a hover card trigger draws no tint. The tint and the focus outline extend 4px past each side, so its first icon lines up with an item that opens nothing.",
    source:
      "The 4% and 7% tints match the list row; the 4px extension is this design system's own decision",
  },
  {
    rule: "Priority's picker ticks the current value; choosing one closes the picker and the item shows it.",
    source: "Linear issue list (screenshots, 2026-10-08)",
  },
  {
    rule: "Reviewers opens on hover and on press, so a keyboard reaches the same names.",
    detail:
      "Reviewers opens on hover after 300ms and on press, Enter or Space, so a keyboard reaches the names the hover shows.",
    source:
      "Design rules: every hover card has a keyboard route; the 300ms delay is this design system's own decision",
  },
  {
    rule: "Workspace is a link, so its hover card has a keyboard and touch route.",
    detail:
      "Workspace is a link to the workspace page: its hover card says who may open it, the lock's word, restricted, is in the link's accessible name, and the page is the keyboard and touch route to the card's text.",
    source:
      "Design rules: every hover card has a keyboard route; Linear issue list (screenshots, 2026-10-08)",
  },
  {
    rule: "A caller who cannot change priority sees an item that opens nothing, and a note names who can.",
    detail:
      "A caller who cannot change priority sees it as an item that opens nothing, and a note names who can change it.",
    source: "This design system's own decision",
  },
  {
    rule: "When the reviewers fail to load, their item says Could not load and a Retry link follows it; the other facts stay readable.",
    source: "Design rules: an error states what went wrong, then how to fix it",
  },
  {
    rule: "Every interactive inline item has a hit area large enough to press, larger on a coarse pointer.",
    detail:
      "Every interactive inline item's hit area is at least 24×24px, and 44px high on a coarse pointer.",
    source: "Primer designer checklist; Fitts's Law; 44px is this design system's own decision",
  },
]

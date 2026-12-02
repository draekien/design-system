import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { detailsPanelStory } from "./details-panel-story.ts"

export const detailsPanelRules: ReadonlyArray<Rule<StoryGoal<typeof detailsPanelStory>>> = [
  {
    rule: "A bullet is one fact on one line, and the details panel names each fact's property beside it.",
    detail:
      "A bullet is one rank 2 fact on one line: icons and a label, at least 24px high. The details panel names each fact's property beside its bullet.",
    source: "Design rules: Ranking information; Linear issue list (screenshots, 2026-10-08)",
    serves: "See the record's related details together at a glance",
  },
  {
    rule: "An icon sits before or after the label in the order it is written, and every icon is muted.",
    detail:
      "An icon sits before or after the label in the order its BulletMedia is written, so [icon] [label], [icon] [label] [icon] and [label] [icon] need no props. Every icon is muted.",
    source:
      "Geist Entity (lead with the identifier); order as position is this design system's own decision",
    serves: "See the record's related details together at a glance",
  },
  {
    rule: "In a details list every bullet leads with an icon so labels share a left edge.",
    detail:
      "In a details list every bullet leads with an icon, so each label shares a left edge with the labels above and below it; an icon after the label never replaces the leading one.",
    source:
      "Design rules: Precise principle (a part shares a left edge with the part above or below)",
    serves: "See the record's related details together at a glance",
  },
  {
    rule: "A bullet comes in two sizes, default and lg, and both keep a comfortable hit area.",
    detail:
      "A bullet comes in two sizes: default draws a 12px label, 14px icons and 20px avatars, as in the team and last update under the record's title; lg draws a 14px label, 16px icons and 24px avatars, as in the details list. Both keep a hit area at least 24px high.",
    source:
      "The 12px label and 14px body sizes are DESIGN.md's type scale; the 24px floor is the Primer designer checklist",
    serves: "See the record's related details together at a glance",
  },
  {
    rule: "An icon after the label adds meaning and is announced to screen readers, never a caret announcing a menu.",
    detail:
      "An icon after the label adds meaning, such as restricted or opens in a new tab, and carries that word for screen readers through its label. It is never a caret announcing a menu.",
    source: "Primer progressive disclosure (a caret is not a disclosure control)",
    serves: "See the record's related details together at a glance",
  },
  {
    rule: "An icon stack is an avatar group, and the label beside it states the count.",
    detail:
      "An icon stack is an AvatarGroup from the avatar component, and the label beside it states the count, such as 3 reviewers; the bullet's size sets the avatars' size.",
    source:
      "Geist Show More (state how many items there are); Geist Avatar (20–24px beside a 14px label)",
    serves: "See the record's related details together at a glance",
  },
  {
    rule: "A bullet opens a popup by rendering as its trigger; one that opens nothing is drawn the same.",
    detail:
      "A bullet opens a popup by rendering as its trigger: Menu.Trigger for Priority's picker, Popover.Trigger for Reviewers, PreviewCardTrigger rendered as the workspace link for Workspace, and a link for Policy. Due will open a date picker; until it does, Due opens nothing and is drawn the same.",
    source: "Linear issue list (screenshots, 2026-10-08): pressing a property opens a picker",
    serves: "Change one detail in place, such as priority or due date",
  },
  {
    rule: "A bullet that opens something tints on hover and while open, and lines up with one that opens nothing.",
    detail:
      "A bullet that is a button or link tints Ink at 4% on hover and 7% while its popup is open; a hover card trigger draws no tint. The tint and the focus outline extend 4px past each side, so its first icon lines up with a bullet that opens nothing.",
    source:
      "The 4% and 7% tints match the list row; the 4px extension is this design system's own decision",
    serves: "Change one detail in place, such as priority or due date",
  },
  {
    rule: "Priority's picker ticks the current value; choosing one closes the picker and the bullet shows it.",
    source: "Linear issue list (screenshots, 2026-10-08)",
    serves: "Change one detail in place, such as priority or due date",
  },
  {
    rule: "Reviewers opens on hover and on press, so a keyboard reaches the same names.",
    detail:
      "Reviewers opens on hover after 300ms and on press, Enter or Space, so a keyboard reaches the names the hover shows.",
    source:
      "Design rules: every hover card has a keyboard route; the 300ms delay is this design system's own decision",
    serves: "Get more about one detail, such as the reviewers' names or who may open the workspace",
  },
  {
    rule: "Workspace is a link, so its hover card has a keyboard and touch route.",
    detail:
      "Workspace is a link to the workspace page: its hover card says who may open it, the lock's word, restricted, is in the link's accessible name, and the page is the keyboard and touch route to the card's text.",
    source:
      "Design rules: every hover card has a keyboard route; Linear issue list (screenshots, 2026-10-08)",
    serves: "Get more about one detail, such as the reviewers' names or who may open the workspace",
  },
  {
    rule: "A caller who cannot change priority sees a bullet that opens nothing, and a note names who can.",
    detail:
      "A caller who cannot change priority sees it as a bullet that opens nothing, and a note names who can change it.",
    source: "This design system's own decision",
    serves: "Change one detail in place, such as priority or due date",
  },
  {
    rule: "When the reviewers fail to load, their bullet says Could not load and a Retry link follows it; the other facts stay readable.",
    source: "Design rules: an error states what went wrong, then how to fix it",
    serves: "all",
  },
  {
    rule: "Every interactive bullet has a hit area large enough to press, larger on a coarse pointer.",
    detail:
      "Every interactive bullet's hit area is at least 24×24px, and 44px high on a coarse pointer.",
    source: "Primer designer checklist; Fitts's Law; 44px is this design system's own decision",
    serves: "all",
  },
]

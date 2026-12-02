import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { peoplePanelStory } from "./people-panel-story.ts"

export const peoplePanelRules: ReadonlyArray<Rule<StoryGoal<typeof peoplePanelStory>>> = [
  {
    rule: "The people panel is the record's properties region for people, so each row reads as a name and its value without opening anything.",
    detail:
      "The people panel is the record's properties region for people: each row names a property, then its value, read down the names and across to one value without opening anything.",
    source: "Design rules: Goals (the properties summary is rank 2)",
    serves: "See who is responsible for the record at a glance",
  },
  {
    rule: "The rows run Assignee, Owner, Reviewers, Watchers: who is doing the work is the question most visits bring.",
    source: "Design rules: Goals; the order is this design system's own decision",
    serves: "See who is responsible for the record at a glance",
  },
  {
    rule: "An avatar draws one person or team as a picture, or initials while there is none, and the panel uses one size throughout.",
    detail:
      "An avatar draws one person or team as their picture, or their initials while there is none: 20px by default and 24px at lg. The panel draws every avatar at 24px.",
    source:
      "Geist Avatar (20–24px beside a 14px label; fall back to initials when the image is missing)",
    serves: "See who is responsible for the record at a glance",
  },
  {
    rule: "A person is round and a team or organisation is square, so the shape says what kind of entity it is.",
    detail: "A person is round; a team or organisation is a square with --radius-sm.",
    source: "Primer Avatar (square avatars represent non-human entities)",
    serves: "See who is responsible for the record at a glance",
  },
  {
    rule: "An avatar is hidden from screen readers: the name beside it, or the control around it, names who it is.",
    source:
      "Primer Avatar (alt text only without a name beside it); this design system's own decision",
    serves: "all",
  },
  {
    rule: "The assignee and owner show an avatar and name that link to their profile, with a hover card that adds their team.",
    detail:
      "The assignee and the owner show their avatar and name as a link to their profile; a hover card names them and their team after 300ms, and the link is its keyboard route.",
    source:
      "Design rules: Clear (a value names itself without a hover card), and every hover card has a keyboard route; the 300ms delay is this design system's own decision",
    serves: "Reach one of them",
  },
  {
    rule: "A group shows at most three faces and counts the rest, and always opens a list of everyone in it.",
    detail:
      "A group draws at most three avatars overlapping by half their width, then a +N avatar for the rest, never +1: four people draw as four avatars. It is always a trigger: its popover lists everyone as links to their profiles, on hover after 300ms or on press, and scrolls when the list is taller than the space below.",
    source:
      "Primer AvatarStack (2 to 4 avatars); Geist Avatar (a group gets one accessible label); the 300ms delay is this design system's own decision",
    serves: "See everyone involved",
  },
  {
    rule: "A group spreads its faces apart when hovered, focused or open, so every face shows whole.",
    detail:
      "A group spreads its avatars 4px apart while it is hovered, keyboard-focused or open, so every face shows whole. The spread animates margin-inline-start over 150ms with ease-out; under reduced motion the group spreads at once.",
    source:
      "Primer AvatarStack (avatars spread out on hover); spreading on focus and open, and the timing, are this design system's own decision",
    serves: "See everyone involved",
  },
  {
    rule: "An empty property reads Unassigned or None in muted text, so an empty value is not mistaken for one that failed to load.",
    source: "This design system's own decision",
    serves: "See who is responsible for the record at a glance",
  },
  {
    rule: "A caller who may not see the watchers sees their count only, and a note below the panel names who can see them and how to get access.",
    source: "Design rules: an error or refusal states what went wrong, then how to fix it",
    serves: "See everyone involved",
  },
  {
    rule: "A failed watchers row offers Retry while the other rows stay readable, and a failed panel keeps its heading and says why.",
    detail:
      "When the watchers fail to load, their row says Could not load with a Retry link and the other rows stay readable; when the whole panel fails, the heading stays and the message says why and offers Retry.",
    source: "Design rules: an error states what went wrong, then how to fix it",
    serves: "all",
  },
  {
    rule: "The panel draws no surface of its own and fills its rail, and names truncate before they wrap.",
    detail:
      "The panel draws no border or fill of its own; it fills the rail it sits in, and names truncate before they wrap.",
    source:
      "Design rules: Quiet, following Cognitive Load and Selective Attention; a list draws no surface of its own",
    serves: "all",
  },
  {
    rule: "Every link and trigger has a hit area large enough to press, and larger on a coarse pointer.",
    detail:
      "Every link and trigger has a hit area at least 24px high, and 44px on a coarse pointer.",
    source: "Primer designer checklist; Fitts's Law; 44px is this design system's own decision",
    serves: "all",
  },
]

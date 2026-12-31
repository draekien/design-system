import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import { cardRules } from "../shared/card.rules.ts"
import type { recordCardStory } from "./record-card.story.ts"

/** The rules the record card lockup follows. */
export const recordCardRules: ReadonlyArray<Rule<StoryGoal<typeof recordCardStory>>> = [
  { ...cardRules.ranks, serves: "Compare records side by side to pick one" },
  { ...cardRules.subject, serves: "Compare records side by side to pick one" },
  { ...cardRules.media, serves: "Compare records side by side to pick one" },
  { ...cardRules.mediaCrop, serves: "Compare records side by side to pick one" },
  { ...cardRules.missingPicture, serves: "Compare records side by side to pick one" },
  { ...cardRules.factRow, serves: "Compare records side by side to pick one" },
  { ...cardRules.factLimit, serves: "Compare records side by side to pick one" },
  { ...cardRules.aside, serves: "Act on one record without opening it" },
  { ...cardRules.asideActions, serves: "Act on one record without opening it" },
  { ...cardRules.asideFit, serves: "Act on one record without opening it" },
  { ...cardRules.narrow, serves: "Compare records side by side to pick one" },
  { ...cardRules.explain, serves: "Read more about one record in place" },
  { ...cardRules.ownerHover, serves: "Read more about one record in place" },
  { ...cardRules.link, serves: "Open the record" },
  { ...cardRules.surface, serves: "all" },
  { ...cardRules.grid, serves: "Compare records side by side to pick one" },
  { ...cardRules.missingFact, serves: "all" },
  { ...cardRules.empty, serves: "all" },
  { ...cardRules.hitArea, serves: "all" },
]

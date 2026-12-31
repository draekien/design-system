import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import { cardRules } from "../shared/card.rules.ts"
import type { profileCardStory } from "./profile-card.story.ts"

/** The rules the profile card lockup follows. */
export const profileCardRules: ReadonlyArray<Rule<StoryGoal<typeof profileCardStory>>> = [
  { ...cardRules.ranks, serves: "See who the person is" },
  { ...cardRules.person, serves: "See who the person is" },
  { ...cardRules.personCover, serves: "See who the person is" },
  { ...cardRules.personFacts, serves: "See how busy they are" },
  { ...cardRules.aside, serves: "Contact them" },
  { ...cardRules.asideActions, serves: "Contact them" },
  { ...cardRules.asideFit, serves: "Contact them" },
  { ...cardRules.link, serves: "Open their full profile" },
  { ...cardRules.surface, serves: "all" },
  { ...cardRules.grid, serves: "all" },
  { ...cardRules.missingFact, serves: "See how busy they are" },
  { ...cardRules.hitArea, serves: "all" },
]

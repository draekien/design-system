import type { Rule } from "../../playground/rule-notes.tsx"
import { cardRules } from "../shared/card.rules.ts"

/** The rules the profile card lockup follows. */
export const profileCardRules: ReadonlyArray<Rule> = [
  cardRules.ranks,
  cardRules.person,
  cardRules.personCover,
  cardRules.personFacts,
  cardRules.aside,
  cardRules.asideActions,
  cardRules.asideFit,
  cardRules.link,
  cardRules.surface,
  cardRules.grid,
  cardRules.missingFact,
  cardRules.hitArea,
]

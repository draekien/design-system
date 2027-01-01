import type { Rule } from "../../playground/rule-notes.tsx"
import { cardRules } from "../shared/card.rules.ts"

/** The rules the record card lockup follows. */
export const recordCardRules: ReadonlyArray<Rule> = [
  cardRules.ranks,
  cardRules.subject,
  cardRules.media,
  cardRules.mediaCrop,
  cardRules.missingPicture,
  cardRules.factRow,
  cardRules.factLimit,
  cardRules.aside,
  cardRules.asideActions,
  cardRules.asideFit,
  cardRules.narrow,
  cardRules.explain,
  cardRules.ownerHover,
  cardRules.link,
  cardRules.surface,
  cardRules.grid,
  cardRules.missingFact,
  cardRules.empty,
  cardRules.hitArea,
]

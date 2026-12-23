import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { metricCardStory } from "../metric-card/metric-card-story.ts"
import type { profileCardStory } from "../profile-card/profile-card-story.ts"
import type { summaryCardStory } from "../summary-card/summary-card-story.ts"
import type { recordCardStory } from "./record-card-story.ts"

const rules = {
  ranks: {
    rule: "A card holds one record's information in five ranks, and its parts are named for the rank they hold.",
    detail:
      "A card holds one record's ranks and names its parts for them: CardSubject is rank 1, CardFacts rank 2, CardDescription's more rank 3, a hover card on a fact rank 4 and CardLink rank 5.",
    source: "Design rules: Ranking information (name a component's parts for the rank they hold)",
  },
  subject: {
    rule: "A card's subject sits at the top and always shows the ID, name and description, so the record is recognised first.",
    detail:
      "CardSubject draws the ID, then the name in at most two lines, then a one-line description that truncates; it sits at the top of the card.",
    source: "Design rules: rank 1 shows always, at the start of the row or head",
  },
  media: {
    rule: "A record card takes a picture only where callers recognise a record by it; summary and metric cards take none.",
    detail:
      "a record card's picture is CardMedia, first in CardSubject, passed only on a surface whose callers recognise a record by its picture; summary and metric cards take none, since their figure is the subject.",
    source:
      "Design rules: the rank 1 Subject holds media; Goals. Passing it only for that goal is this design system's own decision",
  },
  mediaCrop: {
    rule: "A card's picture fills the top of the card at one fixed shape, so every card in a row starts its ID level.",
    detail:
      "CardMedia runs to the card's top and side edges inside its border, so no corner nests inside the card's 10px, and is cropped to 16:9, so every card in a grid row starts its ID on the same line.",
    source:
      "Design rules: Radius (media in a container bleeds to its edges); Precise principle. The 16:9 ratio is this design system's own decision",
  },
  missingPicture: {
    rule: "A missing, hidden or failed picture leaves an empty box with its reason, so a run of cards keeps its alignment.",
    detail:
      "in a run of cards with pictures, a record with none, a picture the caller may not see and a picture that fails to load each draw an empty 16:9 box with an image icon and No picture, Hidden or Unavailable; the picture's alt text is empty unless it says something the name does not.",
    source:
      "DESIGN.md: Missing fact; Avatar (the name beside it names it). The empty box is this design system's own decision",
  },
  factRow: {
    rule: "A record card shows its facts on one line in the same order on every card, so a fact is compared by position.",
    detail:
      "A record card draws its facts on one line under the head, in the same order on every card, so a caller compares a fact by its position across cards; each fact's property name is read by screen readers only.",
    source:
      "Linear Display options (properties on the board); the fixed order is this design system's own decision",
  },
  factLimit: {
    rule: "A record card holds few facts; a goal fewer visits bring goes to more, a hover card or the record's page.",
    detail:
      "A record card holds at most four facts; a goal fewer visits bring goes to CardDescription's more, a hover card or the record's page, never to a fifth fact.",
    source: "Design rules: Goals (a goal fewer visits bring is served at rank 3, 4 or 5)",
  },
  labelledFacts: {
    rule: "A summary card names each fact's property beside its value and shows a truncated value in full in a hover card.",
    detail:
      "A summary card draws one fact per 24px line after its property's name, every value starts on one left edge, and a value that does not fit truncates to one line; a truncated text value shows in full in a hover card that opens 6px past the card's right edge, past its left edge when the right has no room, and 4px below the value, or above it when below has no room, over the card only when neither side has room.",
    source:
      "Design rules: Precise principle; rank 4 (a truncated value); bullet lockup (the details panel names each fact's property)",
  },
  aside: {
    rule: "A card reserves its top right for a change, an action or a menu, so nothing runs under it or covers the picture.",
    detail:
      "a card reserves its top right for CardAside, which holds a change, an action or a menu beside the card's first part; the first part narrows to make room, neither runs under the other, and every later part spans the card; a picture keeps the card's full width and CardAside moves below it, beside the ID or a person card's avatar, so it never covers the picture.",
    source:
      "This design system's own decision; Precise principle (every part sits on the edge it belongs to)",
  },
  asideActions: {
    rule: "A card shows few actions, puts the rest in a menu with destructive ones last, and reveals actions on hover or focus.",
    detail:
      "CardAside holds at most two actions, then a ⋮ menu holding the rest with destructive actions last after a divider; its actions show on card hover, focus or open menu and always on a coarse pointer; as they appear the always-shown items slide toward the card's middle over 150ms and slide back as they hide, with no motion under reduced motion, and the slot keeps the width of both so the part beside it never reflows; Delete cannot be undone, so it opens a dialog that states this, with Cancel focused, and the result is then stated under the cards.",
    source:
      "Design rules: the selection bar holds at most two actions, then a ⋯ menu, following Hick's Law; DESIGN.md: revealed controls. Applying them to the card, and the vertical ⋮ in place of the selection bar's ⋯, is this design system's own decision",
  },
  asideFit: {
    rule: "The aside never crowds the part beside it, keeps every action reachable at any card width, and names each icon and action.",
    detail:
      "CardAside's always-shown items take at most a third of the card's content width, the part beside it keeps at least half, and its actions are never cut off in a card at least 18rem wide; on a coarse pointer each 24px action keeps its size and position and its hit area grows to 44px around it, with 20px between actions so hit areas do not overlap; 8px separates its always-shown items from its actions; its text truncates to one line and shows in full in a hover card, an icon names its meaning to screen readers and in a hover card, an icon button names its action in a tooltip, and its menus and hover cards open 4px below their trigger with their start edges aligned, or their end edges aligned when the viewport has no room.",
    source:
      "Design rules: Clear principle; No-Colour-Alone Rule (a shape drawn alone discloses its word). The one-third limit, the coarse-pointer hit area and the menu placement are this design system's own decisions",
  },
  metricOrder: {
    rule: "A metric card leads with its figure and its change against the previous period, then the name and unit.",
    detail:
      "A metric card leads with its figure at the top left and its change against the previous period at the top right, both in tabular figures; the name and unit sit below them. The change shows its percentage alone; the period and both months' figures are in a hover card on it, and the period is in its accessible name. This departs from the Clear principle, which keeps a value's meaning on screen; the change is a tab stop, and focus opens its hover card.",
    source:
      "Design rules: Clear principle (a figure names its unit); Tabular Figures Rule. The figure-first order is this design system's own decision",
  },
  metricDisplay: {
    rule: "A metric card's figure takes the display type, so it reads first.",
    detail: "the figure on a metric card is 24px semibold, the display type.",
    source: "This design system's own decision",
  },
  narrow: {
    rule: "A narrow card abbreviates the owner and then drops the update time; the record's page still shows both.",
    detail:
      "A narrow card abbreviates the owner to their initials below 16rem of content width and drops the update time below 13rem (`--container-card-abbreviate` and `--container-card-hide`); the record's page still shows both.",
    source:
      "Design rules: a narrow surface truncates, then abbreviates, then hides; a hidden value stays reachable at rank 5",
  },
  explain: {
    rule: "A card shows more on screen at rest and opens the summary in place, so the summary costs one press.",
    detail:
      "CardDescription's more is the word more at the end of the description, on screen at rest; it opens the summary in place under the description, shows the description in full and reads less while open.",
    source:
      "Design rules: Goals (every lower goal shows its trigger on screen at rest); rank 3 is one click away",
  },
  ownerHover: {
    rule: "The owner opens a hover card with their role and team, and the record's page is the keyboard and touch route to it.",
    detail:
      "The owner opens a hover card naming their role and team after 300ms; the record's page is the keyboard and touch route to the same text.",
    source: "Design rules: rank 4; every hover card has a keyboard route",
  },
  link: {
    rule: "The name is the card's link and its hit area covers the card, so a click anywhere except a control opens the record.",
    detail:
      "CardLink is the name; its hit area covers the card, so a click anywhere except a control follows it, Enter on the focused name does too, and focus draws Ink at 4% and a 1px inset ring at 40%.",
    source:
      "Design rules: rank 5 (link); the tint and ring match the list row, this design system's own decision",
  },
  surface: {
    rule: "A card is one bordered, shadowless surface that tints on hover only when it links to the record.",
    detail:
      "A card is Sheet with one hairline border, 12px padding and a 10px radius (--radius-lg), and casts no shadow; hover tints it with Ink at 4% only when it holds a CardLink.",
    source:
      "Design rules: Radius (a container of content takes 12px and --radius-lg); Flat-At-Rest Rule",
  },
  grid: {
    rule: "Cards in a grid sit apart so bordered cards never draw doubled borders.",
    detail:
      "cards in a grid are 8px apart (gap-related), since bordered cards with no gap would draw doubled borders.",
    source:
      "Design rules: spacing between components, following the Law of Proximity; the 8px grid gap is this design system's own decision",
  },
  missingFact: {
    rule: "A fact the caller cannot see shows Unavailable or Hidden in its slot, and the reason is stated once above the cards.",
    detail:
      "A fact the caller cannot see shows Unavailable or Hidden in its slot, after its property's name in a row of facts, such as Owner unavailable, and the reason is stated once above the cards.",
    source: "DESIGN.md: Missing fact",
  },
  compact: {
    rule: "A long metric figure switches to compact notation, and a change from zero shows a dash and explains itself in a hover card.",
    detail:
      "a metric figure longer than 12 characters at full length switches to compact notation, such as A$12B, and screen readers still read the full figure; a change against a previous figure of zero draws a muted dash in the change's slot, and its hover card names both months' figures and says a change from zero has no percentage.",
    source:
      "Design rules: Clear principle; Figure's compact form. The 12-character limit is this design system's own decision",
  },
  empty: {
    rule: "A run with no records says so and what makes a record appear, and text in a right-to-left script aligns to its own start.",
    detail:
      "A run with no records draws one line saying so and what makes a record appear, in place of the grid; a name, description or summary in a right-to-left script aligns to its own start.",
    source:
      "Design rules: error and refusal copy states what went wrong, then how to fix it; dir=auto is this design system's own decision",
  },
  person: {
    rule: "A person card leads with the person's avatar in place of an ID, then their name and role.",
    detail:
      "A card whose subject is one person leads CardSubject with a 40px Avatar in place of the ID, then their name and their role; the avatar draws their photo, or their initials while there is none.",
    source:
      "Design rules: Cards (a person card leads with a 40px avatar), this design system's own decision; avatar lockup (the name beside it names it)",
  },
  personFacts: {
    rule: "A person card shows the person's team and open records as bullets, each value naming itself.",
    detail:
      "A person card draws the person's team and open records as bullets: an icon, then a value that names itself, such as 4 open records, with the property's name read by screen readers.",
    source:
      "Design rules: Cards (facts about one entity are bullets), this design system's own decision",
  },
  personCover: {
    rule: "A person card's cover sits behind the avatar, and a missing cover draws one generated from the person's seed.",
    detail:
      "A person card's cover is CardMedia cropped to 3:1, and the avatar sits half over its bottom edge with a 2px ring in the card's colour. A missing cover draws CardMedia kind=\"generated\" from the person's seed; a cover that is loading, one the caller may not see, one that fails to load and one with no seed each draw an empty banner with no icon or words, because the avatar names the person.",
    source:
      "Design rules: Cards (CardMedia crops to 3:1 as the cover of a person card; a missing cover draws a cover generated from the person's seed), this design system's own decision",
  },
  hitArea: {
    rule: "Every control is large enough to hit, and larger on a coarse pointer.",
    detail: "Every control's hit area is at least 24×24px, and 44px high on a coarse pointer.",
    source: "Primer designer checklist; Fitts's Law; 44px is this design system's own decision",
  },
} satisfies Record<string, Omit<Rule<string>, "serves">>

/** The rules the record card lockup follows. */
export const recordCardRules: ReadonlyArray<Rule<StoryGoal<typeof recordCardStory>>> = [
  { ...rules.ranks, serves: "Compare records side by side to pick one" },
  { ...rules.subject, serves: "Compare records side by side to pick one" },
  { ...rules.media, serves: "Compare records side by side to pick one" },
  { ...rules.mediaCrop, serves: "Compare records side by side to pick one" },
  { ...rules.missingPicture, serves: "Compare records side by side to pick one" },
  { ...rules.factRow, serves: "Compare records side by side to pick one" },
  { ...rules.factLimit, serves: "Compare records side by side to pick one" },
  { ...rules.aside, serves: "Act on one record without opening it" },
  { ...rules.asideActions, serves: "Act on one record without opening it" },
  { ...rules.asideFit, serves: "Act on one record without opening it" },
  { ...rules.narrow, serves: "Compare records side by side to pick one" },
  { ...rules.explain, serves: "Read more about one record in place" },
  { ...rules.ownerHover, serves: "Read more about one record in place" },
  { ...rules.link, serves: "Open the record" },
  { ...rules.surface, serves: "all" },
  { ...rules.grid, serves: "Compare records side by side to pick one" },
  { ...rules.missingFact, serves: "all" },
  { ...rules.empty, serves: "all" },
  { ...rules.hitArea, serves: "all" },
]

/** The rules the summary card lockup follows. */
export const summaryCardRules: ReadonlyArray<Rule<StoryGoal<typeof summaryCardStory>>> = [
  { ...rules.ranks, serves: "Read the record's key facts down one edge" },
  { ...rules.subject, serves: "Read the record's key facts down one edge" },
  { ...rules.media, serves: "Read the record's key facts down one edge" },
  { ...rules.labelledFacts, serves: "Read the record's key facts down one edge" },
  { ...rules.link, serves: "Open the record" },
  { ...rules.surface, serves: "all" },
  { ...rules.missingFact, serves: "all" },
  { ...rules.hitArea, serves: "all" },
]

/** The rules the metric card lockup follows. */
export const metricCardRules: ReadonlyArray<Rule<StoryGoal<typeof metricCardStory>>> = [
  { ...rules.ranks, serves: "Read this month's figure" },
  { ...rules.media, serves: "Read this month's figure" },
  { ...rules.aside, serves: "See how it changed since last month" },
  { ...rules.asideFit, serves: "See how it changed since last month" },
  { ...rules.metricOrder, serves: "Read this month's figure" },
  { ...rules.metricDisplay, serves: "Read this month's figure" },
  { ...rules.compact, serves: "Read this month's figure" },
  { ...rules.link, serves: "Open what the figure counts, such as the overdue invoices" },
  { ...rules.surface, serves: "all" },
  { ...rules.grid, serves: "all" },
  { ...rules.missingFact, serves: "all" },
  { ...rules.hitArea, serves: "all" },
]

/** The rules the profile card lockup follows. */
export const profileCardRules: ReadonlyArray<Rule<StoryGoal<typeof profileCardStory>>> = [
  { ...rules.ranks, serves: "See who the person is" },
  { ...rules.person, serves: "See who the person is" },
  { ...rules.personCover, serves: "See who the person is" },
  { ...rules.personFacts, serves: "See how busy they are" },
  { ...rules.aside, serves: "Contact them" },
  { ...rules.asideActions, serves: "Contact them" },
  { ...rules.asideFit, serves: "Contact them" },
  { ...rules.link, serves: "Open their full profile" },
  { ...rules.surface, serves: "all" },
  { ...rules.grid, serves: "all" },
  { ...rules.missingFact, serves: "See how busy they are" },
  { ...rules.hitArea, serves: "all" },
]

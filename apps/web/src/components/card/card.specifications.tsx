import type * as React from "react"
import {
  Card,
  CardAside,
  CardDescription,
  CardFact,
  type CardFactProps,
  CardFacts,
  type CardFactsProps,
  CardId,
  CardMedia,
  type CardMediaProps,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { cn } from "@/lib/cn.ts"
import { pictureBase } from "../../lockups/profile-card/profile-people.ts"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { forcedInsetFocus } from "../forced-focus.ts"
import type { SourcedState, SourcedValue, Specification } from "../specification.ts"
import { PersonCard } from "./card-parts.guidelines.tsx"
import {
  ActionCard,
  FactsCard,
  MediaCard,
  MoreCard,
  NarrowCard,
} from "./card-parts.specifications.tsx"

type Variant = { use: string; Specimen: React.ComponentType }

const layouts: Readonly<Record<NonNullable<CardFactsProps["layout"]>, Variant>> = {
  row: {
    use: "For values that name themselves, compared across cards.",
    Specimen: () => <FactsCard layout="row" />,
  },
  labelled: {
    use: "For facts whose property name is the information.",
    Specimen: () => <FactsCard layout="labelled" />,
  },
  bullets: {
    use: "For facts about one entity, each drawn as an icon and a value that names itself.",
    Specimen: () => <FactsCard layout="bullets" />,
  },
}

const kinds: Readonly<Record<CardMediaProps["kind"], Variant>> = {
  picture: {
    use: "For a record people recognize by its picture.",
    Specimen: () => (
      <MediaCard>
        <CardMedia kind="picture" src={`${pictureBase}cover-hills.svg`} />
      </MediaCard>
    ),
  },
  missing: {
    use: "For a record with no picture, or one the reader may not see.",
    Specimen: () => (
      <MediaCard>
        <CardMedia kind="missing" reason="No picture" />
      </MediaCard>
    ),
  },
  generated: {
    use: "For a cover drawn from a stable ID, such as a person's.",
    Specimen: () => <PersonCard avatar />,
  },
}

const narrows: Readonly<Record<NonNullable<CardFactProps["narrow"]>, Variant>> = {
  keep: {
    use: "The default, for a value that stays whole on a narrow card.",
    Specimen: () => <NarrowCard narrow="keep" />,
  },
  abbreviate: {
    use: "For a value with a short form, shown below 16rem.",
    Specimen: () => <NarrowCard narrow="abbreviate" />,
  },
  hide: {
    use: "For a value in a row that abbreviates below 16rem and is hidden below 13rem; the record's page still shows it.",
    Specimen: () => <NarrowCard narrow="hide" />,
  },
}

function rows(prop: string, record: Readonly<Record<string, Variant>>) {
  return Object.entries(record).map(([value, variant]) => ({
    name: `${prop}="${value}"`,
    ...variant,
  }))
}

function table(by: string, prop: string, record: Readonly<Record<string, Variant>>) {
  const [first, ...rest] = rows(prop, record)
  if (first === undefined) {
    throw new Error(`${by} lists no variant.`)
  }
  return { by, rows: [first, ...rest] as const }
}

const tinted = "[--card-tint:var(--color-state-hover)]"

export const cardStates = [
  {
    name: "Rest",
    change: "A 1px inset edge; with a mouse, actions stay out of sight",
    from: ["inset-ring-border", "opacity-0"],
    Specimen: () => <ActionCard shown={false} />,
  },
  {
    name: "Hover",
    change: "A 4% tint on a card with a link, an underlined name and the actions",
    from: [
      "has-data-[slot=card-link]:hover:[--card-tint:var(--color-state-hover)]",
      "hover:underline",
      "group-hover/card:opacity-100",
    ],
    Specimen: () => (
      <ActionCard shown className={tinted} linkClassName="underline underline-offset-2" />
    ),
  },
  {
    name: "Link focus",
    change: "The 4% tint, a faint 1px ring around the card, and the actions show",
    from: [
      "has-[[data-slot=card-link]:focus-visible]:inset-ring-ring/40",
      "group-focus-within/card:opacity-100",
    ],
    Specimen: () => <ActionCard shown className={cn(tinted, "inset-ring-ring/40")} />,
  },
  {
    name: "Action hover",
    change: "A 7% tint and full-strength text on the action",
    from: ["hover:bg-state-active", "hover:text-foreground"],
    Specimen: () => (
      <ActionCard shown className={tinted} pinClassName="bg-state-active text-foreground" />
    ),
  },
  {
    name: "Action focus",
    change: "A 2px ring inside the action",
    from: ["focus-visible:outline-2", "focus-visible:-outline-offset-2"],
    Specimen: () => <ActionCard shown pinClassName={forcedInsetFocus} />,
  },
  {
    name: "Description closed",
    change: "The word more follows the line",
    from: ['{open ? "less" : "more"}'],
    Specimen: () => <MoreCard open={false} />,
  },
  {
    name: "Description open",
    change: "The line wraps, the rest shows under it and more reads less",
    from: ["group-data-open/more:whitespace-normal", "group-data-open/more:block"],
    Specimen: () => <MoreCard open />,
  },
  {
    name: "Picture failed",
    change: "The empty box reads Unavailable",
    from: ['reason="Unavailable"'],
    Specimen: () => (
      <MediaCard>
        <CardMedia kind="picture" src="data:image/png;base64," />
      </MediaCard>
    ),
  },
] as const satisfies ReadonlyArray<SourcedState>

function sourced(value: string, from: string): SourcedValue {
  return { value, from }
}

const padding = sourced("12px", "p-3")
const gap = sourced("8px", "gap-related")
const radius = sourced("10px", "rounded-lg")
const nameSize = sourced("16px", "text-base")
const nameWeight = sourced("600", "font-semibold")
const smallText = sourced("12px", "text-xs")
const medium = sourced("500", "font-medium")
const line = sourced("24px", "min-h-hit-min")

function measured(
  name: string,
  {
    height = null,
    touch = null,
    text = null,
    weight = null,
    padded = null,
    spaced = null,
    rounded = null,
  }: Partial<
    Record<
      "height" | "touch" | "text" | "weight" | "padded" | "spaced" | "rounded",
      SourcedValue | null
    >
  >
) {
  return { name, cells: [height, touch, text, weight, padded, spaced, rounded] }
}

export const cardMeasurements = [
  measured("Card", { padded: padding, spaced: gap, rounded: radius }),
  measured("CardName", {
    height: sourced("24px a line", "leading-6"),
    text: nameSize,
    weight: nameWeight,
  }),
  measured("CardId", { text: smallText, weight: medium }),
  measured("CardDescription", { text: smallText }),
  measured("CardFact in a row", { height: line, text: smallText }),
  measured("CardFact labelled", {
    height: sourced("24px", "h-hit-min"),
    text: sourced("12px name, 14px value", "text-xs text-sm"),
  }),
  measured("CardFooter", { height: sourced("24px", "leading-6"), text: smallText }),
  measured("CardAction", {
    height: sourced("24px", "h-hit-min"),
    touch: sourced("44px", "pointer-coarse:after:-inset-hit-outset"),
    text: smallText,
    weight: medium,
    padded: sourced("6px sides, 0 for an icon", "px-1.5 has-[>svg:only-child]:px-0"),
    rounded: sourced("6px", "rounded-sm"),
  }),
  measured("CardMedia", {
    height: sourced("16:9", "aspect-video"),
    rounded: sourced("9px top", "rounded-t-(--card-media-radius)"),
  }),
  measured("CardMedia on a person card", {
    height: sourced("3:1", "[&:has(>[data-slot=avatar])>[data-slot=card-media]]:aspect-3/1"),
  }),
  measured("Avatar in CardSubject", {
    height: sourced("40px", "*:data-[slot=avatar]:[--avatar-size:--spacing(10)]"),
  }),
]

const containerDetails = [
  { label: "Padding", ...padding },
  { label: "Gap between parts", ...gap },
  { label: "Radius", ...radius },
  { label: "Fill", value: "card", from: "bg-card" },
  { label: "Edge", value: "1px inset", from: "inset-ring" },
] as const

const idDetails = [
  { label: "Text", ...smallText },
  { label: "Weight", ...medium },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
] as const

const nameDetails = [
  { label: "Text", ...nameSize },
  { label: "Weight", ...nameWeight },
  { label: "Lines", value: "at most 2", from: "line-clamp-2" },
] as const

const asideDetails = [
  { label: "Position", value: "top right", from: "*:data-[slot=card-aside]:col-[2]" },
  { label: "Shown text width", value: "at most 33%", from: "max-w-(--card-aside-max)" },
  { label: "Height", ...line },
] as const

const descriptionDetails = [
  { label: "Text", ...smallText },
  { label: "Lines", value: "1", from: "truncate" },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
] as const

const factsDetails = [
  { label: "Height", ...line },
  { label: "Gap between facts", value: "8px", from: "gap-x-related" },
  { label: "Text", ...smallText },
] as const

const [firstMeasurement, ...otherMeasurements] = cardMeasurements

function CardAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <Card data-anatomy-box className="w-64">
        <CardSubject className="gap-1.5">
          <AnatomyPart n={2} side="up" className="h-auto self-start sm:h-auto">
            <CardId>INV-2041</CardId>
          </AnatomyPart>
          <AnatomyPart n={3} side="up" className="h-auto self-start sm:h-auto">
            <CardName>Annual license</CardName>
          </AnatomyPart>
          <AnatomyPart n={5} side="down" className="h-auto self-start sm:h-auto">
            <CardDescription>Bluegum Health, renews in June</CardDescription>
          </AnatomyPart>
        </CardSubject>
        <CardAside>
          <AnatomyPart n={4} side="up" className="h-auto sm:h-auto">
            <span className="text-muted-foreground text-xs">Draft</span>
          </AnatomyPart>
        </CardAside>
        <AnatomyPart n={6} side="down" className="h-auto justify-self-start sm:h-auto">
          <CardFacts>
            <CardFact label="Team">Finance team</CardFact>
          </CardFacts>
        </AnatomyPart>
      </Card>
    </AnatomyContainer>
  )
}

export const cardSpecification: Specification = {
  variants: [
    table("CardFacts layout", "layout", layouts),
    table("CardMedia kind", "kind", kinds),
    table("CardFact narrow", "narrow", narrows),
  ],
  configurations: [
    { setting: "Link", values: "`CardLink` in `CardName`, or none", unavailable: null },
    {
      setting: "Picture",
      values: "`CardMedia` first in `CardSubject`, or none",
      unavailable: null,
    },
    {
      setting: "Person",
      values: "`Avatar` in `CardSubject`, which crops `CardMedia` to 3:1",
      unavailable: null,
    },
    {
      setting: "Description",
      values: "One line, with or without `more`",
      unavailable: "`more` inside a hover card",
    },
    {
      setting: "Aside",
      values: "Shown content, `actions`, or both",
      unavailable: "`CardAction` inside a hover card",
    },
    {
      setting: "Footer",
      values: "One line of text",
      unavailable: "A link or a button as a direct child",
    },
  ],
  anatomy: {
    Drawing: CardAnatomy,
    parts: [
      { name: "Container", details: containerDetails },
      { name: "ID", details: idDetails },
      { name: "Name", details: nameDetails },
      { name: "Aside", details: asideDetails },
      { name: "Description", details: descriptionDetails },
      { name: "Facts", details: factsDetails },
    ],
  },
  colorColumn: "Part",
  colorParts: { container: "Fill", label: "Text", border: "Edge" },
  color: [
    {
      name: "Card",
      container: "bg-card",
      label: "text-card-foreground",
      border: "inset-ring-border",
    },
    {
      name: "Linked card, hovered",
      container: "has-data-[slot=card-link]:hover:[--card-tint:var(--color-state-hover)]",
      label: "inherits",
      border: "inset-ring-border",
    },
    {
      name: "Card with its link focused",
      container: "has-[[data-slot=card-link]:focus-visible]:[--card-tint:var(--color-state-hover)]",
      label: "inherits",
      border: "has-[[data-slot=card-link]:focus-visible]:inset-ring-ring/40",
    },
    { name: "CardId", container: null, label: "text-muted-foreground", border: null },
    { name: "CardDescription", container: null, label: "text-muted-foreground", border: null },
    { name: "CardAction", container: null, label: "text-muted-foreground", border: null },
    { name: "CardFooter", container: null, label: "text-muted-foreground", border: null },
    {
      name: "CardMedia empty box",
      container: "bg-muted",
      label: "text-muted-foreground",
      border: "border-border",
    },
  ],
  wideStates: true,
  states: cardStates,
  measurements: {
    heading: "Part",
    columns: ["Height", "Touch area", "Text size", "Weight", "Padding", "Gap", "Radius"],
    rows: [firstMeasurement, ...otherMeasurements],
  },
}

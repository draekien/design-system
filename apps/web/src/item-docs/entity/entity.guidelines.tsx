import { File02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { CardFact, CardFacts, CardName, CardSubject } from "@/components/card.tsx"
import { Entity, EntityMedia } from "@/components/entity.tsx"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { cn } from "@/lib/cn.ts"
import { entityNameLine } from "../../lockups/shared/lockup.styles.ts"
import type { Guidelines } from "../guideline.ts"
import { EntitySentence } from "./entity.sentence.example.tsx"
import { Lines, MediaRow, Named } from "./entity-parts.specifications.tsx"

function Owner(): React.ReactElement {
  return (
    <PreviewCard>
      <PreviewCardTrigger
        render={<a href="#priya-shah" />}
        className={cn("focus-visible:outline-2 focus-visible:outline-ring", entityNameLine)}
      >
        <Named name="Priya Shah" initials="PS" />
      </PreviewCardTrigger>
      <PreviewCardContent>
        <CardSubject>
          <CardName>Priya Shah</CardName>
        </CardSubject>
        <CardFacts layout="labelled">
          <CardFact label="Role">Analyst</CardFact>
          <CardFact label="Team">Finance</CardFact>
        </CardFacts>
      </PreviewCardContent>
    </PreviewCard>
  )
}

export const entityGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use an entity to name a person, team or organization as a value, such as an owner. Open a preview card with their role or member count and team, linked to their profile unless a row or card link surrounds it. In a sentence, a chip opens their profile card.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Name an owner with their initials or picture and their name.",
        Specimen: Owner,
      },
      {
        verdict: "dont",
        caption: "Initials on a document suggest it is a person.",
        Specimen: () => <Named name="Retention policy" initials="RP" />,
      },
      {
        verdict: "do",
        caption: "Name a document or other thing with an inline item.",
        Specimen: () => (
          <InlineItem size="md">
            <InlineItemMedia>
              <HugeiconsIcon icon={File02Icon} />
            </InlineItemMedia>
            <InlineItemLabel>Retention policy</InlineItemLabel>
          </InlineItem>
        ),
      },
    ],
  },
  {
    id: "name",
    title: "Name",
    body: "Always include EntityName. The media is hidden from screen readers.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Write the name in full beside the media.",
        Specimen: () => <Named name="Mira Okafor" initials="MO" />,
      },
      {
        verdict: "dont",
        caption: "Initials with no name leave the reader to guess who it is.",
        Specimen: () => (
          <Entity>
            <EntityMedia>MO</EntityMedia>
          </Entity>
        ),
      },
    ],
  },
  {
    id: "shape",
    title: "Shape",
    body: 'Keep the circle for a person and pass shape="square" for a team or organization.',
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The square tells a team apart from a person before the name is read.",
        Specimen: () => (
          <Lines>
            <Named name="Priya Shah" initials="PS" seed="usr_1002" />
            <Named name="Security team" initials="ST" shape="square" seed="team_7" />
          </Lines>
        ),
      },
      {
        verdict: "dont",
        caption: "A team in a circle reads as one more person.",
        Specimen: () => (
          <Lines>
            <Named name="Priya Shah" initials="PS" seed="usr_1002" />
            <Named name="Security team" initials="ST" seed="team_7" />
          </Lines>
        ),
      },
    ],
  },
  {
    id: "description",
    title: "Description",
    body: "Add EntityDescription for one short detail, such as a team. It truncates before the name does.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Keep the detail short enough to read in full.",
        Specimen: () => <Named name="Priya Shah" initials="PS" description="Finance" />,
      },
      {
        verdict: "dont",
        caption: "A long detail is cut off, so the reader misses its end.",
        Specimen: () => (
          <Named
            name="Priya Shah"
            initials="PS"
            description="Regional operations and compliance lead"
            className="w-56"
          />
        ),
      },
    ],
  },
  {
    id: "sentence",
    title: "In a sentence",
    body: "Inside running text, name a person or team with a chip holding a small avatar that opens their profile card. The chip is not a link.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "A chip sits on the text's baseline and keeps the lines even.",
        Specimen: EntitySentence,
      },
      {
        verdict: "dont",
        caption: "An entity is taller than the text, so it pushes the lines apart.",
        Specimen: () => (
          <p className="max-w-sm text-sm">
            Only <Named name="Mira Okafor" initials="MO" className="align-middle" />, the record's
            owner, can change its priority. Ask{" "}
            <Named name="Security team" initials="ST" shape="square" className="align-middle" /> for
            access.
          </p>
        ),
      },
    ],
  },
  {
    id: "media-alone",
    title: "Media alone",
    body: "In ListRowMedia the row draws the media alone. Wrap it in a preview card that shows the name, and show the name in peek or on the record's page.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Wrap the entity in a preview card, so hovering the initials shows the name.",
        Specimen: () => <MediaRow name="Mira Okafor" initials="MO" record="INV-2042" card />,
      },
      {
        verdict: "caution",
        caption: "Two people can share initials, so a row may not say which one it means.",
        Specimen: () => (
          <div className="flex w-full flex-col gap-related">
            <MediaRow name="Mira Okafor" initials="MO" record="INV-2043" card />
            <MediaRow name="Marcus Obi" initials="MO" record="INV-2044" card />
          </div>
        ),
      },
    ],
  },
]

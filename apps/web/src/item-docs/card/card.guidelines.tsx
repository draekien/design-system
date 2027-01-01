import { Download04Icon, Share08Icon } from "@hugeicons/core-free-icons"
import { Card, CardAside, CardMissing } from "@/components/card.tsx"
import type { Guidelines } from "../guideline.ts"
import {
  Footed,
  Metric,
  OneRecord,
  Owner,
  Person,
  PersonCard,
  PictureRun,
  Run,
  SeveralRecords,
} from "./card-parts.guidelines.tsx"
import { Frame, IconAction, MoreCard, PinAndMore, Subject } from "./card-parts.specifications.tsx"

export const cardGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a card for one record or one figure. Use a table to compare many records field by field.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "One record in one border is read, and opened, as one thing.",
        Specimen: OneRecord,
      },
      {
        verdict: "dont",
        caption: "Three records in one card read as one, and a click anywhere opens the last.",
        Specimen: SeveralRecords,
      },
      {
        verdict: "do",
        caption: "Keep cards in a run 8px apart.",
        Specimen: () => <Run gap="gap-related" />,
      },
      {
        verdict: "dont",
        caption: "Touching cards draw a doubled edge and lose where one record ends.",
        Specimen: () => <Run gap="gap-0" />,
      },
    ],
  },
  {
    id: "actions",
    title: "Link and actions",
    body: "Put the link to the record in the name, where it covers the card. Put every button and other link in CardAside, at most two and then a menu.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Keep two actions and a menu for the rest.",
        Specimen: () => (
          <Frame>
            <Card>
              <Subject name="Yearly site license" />
              <CardAside
                actions={
                  <>
                    <IconAction label="Download" icon={Download04Icon} shown />
                    <PinAndMore />
                  </>
                }
              />
            </Card>
          </Frame>
        ),
      },
      {
        verdict: "dont",
        caption: "A third action takes width from the name.",
        Specimen: () => (
          <Frame>
            <Card>
              <Subject name="Yearly site license" />
              <CardAside
                actions={
                  <>
                    <IconAction label="Share" icon={Share08Icon} shown />
                    <IconAction label="Download" icon={Download04Icon} shown />
                    <PinAndMore />
                  </>
                }
              />
            </Card>
          </Frame>
        ),
      },
    ],
  },
  {
    id: "facts",
    title: "Facts",
    body: "A row or bullets hide each property name from sight, so every value has to name itself. Label facts when the name is the information.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Label compared figures, so each amount keeps its month.",
        Specimen: () => <Metric layout="labelled" />,
      },
      {
        verdict: "dont",
        caption: "Two amounts in a row give no clue which month is which.",
        Specimen: () => <Metric layout="row" />,
      },
      {
        verdict: "do",
        caption: "Write each inline item so it reads alone.",
        Specimen: () => <Person values={["Finance team", "4 open records"]} />,
      },
      {
        verdict: "dont",
        caption: "A bare value leaves the reader to guess the property.",
        Specimen: () => <Person values={["Finance", "4"]} />,
      },
    ],
  },
  {
    id: "pictures",
    title: "Pictures",
    body: "Show a picture only when readers recognize records by it. A card about one person leads with their avatar.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "An empty box keeps every ID in a run at the same height.",
        Specimen: () => <PictureRun boxed />,
      },
      {
        verdict: "dont",
        caption: "Leaving the box out moves that card's ID and name up.",
        Specimen: () => <PictureRun boxed={false} />,
      },
      {
        verdict: "do",
        caption: "An avatar on the cover says the card is about a person.",
        Specimen: () => <PersonCard avatar />,
      },
      {
        verdict: "dont",
        caption: "Without the avatar, a person looks like any other record.",
        Specimen: () => <PersonCard avatar={false} />,
      },
    ],
  },
  {
    id: "description-and-footer",
    title: "Description and footer",
    body: "Put content read on some visits behind more. The footer holds one muted line about the record.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Keep extra detail behind more, so cards stay short.",
        Specimen: () => <MoreCard open={false} />,
      },
      {
        verdict: "dont",
        caption: "A status behind more costs a press on every visit.",
        Specimen: () => <MoreCard open more="Overdue by 12 days." />,
      },
      {
        verdict: "do",
        caption: "Use the footer for when the record last changed.",
        Specimen: Footed,
      },
    ],
  },
  {
    id: "missing-values",
    title: "Missing values",
    body: "Write a hidden or unavailable value in its own slot with CardMissing, and state the reason once outside the cards.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Name the property, because a row shows no label.",
        Specimen: () => (
          <div className="flex w-full min-w-0 flex-col items-center gap-related">
            <Owner>
              <CardMissing>Owner hidden</CardMissing>
            </Owner>
            <p className="text-muted-foreground text-xs">
              Your role hides owners. Ask Mira Okafor for access.
            </p>
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "Hidden alone does not say which value is missing.",
        Specimen: () => (
          <Owner>
            <CardMissing>Hidden</CardMissing>
          </Owner>
        ),
      },
    ],
  },
]

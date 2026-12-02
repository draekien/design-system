import { sampleRecords } from "@workspace/fixtures/records.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import {
  Card,
  CardDescription,
  CardName,
  CardSubject,
} from "@workspace/registry/components/card.tsx"
import * as React from "react"
import { clipSpecimen } from "../../experiments/clip-specimen.tsx"
import { ErrorMessage } from "../../experiments/wireframe-parts.tsx"
import {
  Constellation,
  type ConstellationGroup,
  type ConstellationPart,
} from "../../playground/constellation.tsx"
import { previewCardSpecimen } from "../lockup-styles.ts"
import { recordStatus } from "../record-list/datasets.tsx"
import { RecordCard, RecordCardLoading } from "./record-card.tsx"

type Drawing = {
  parts: ReadonlyArray<ConstellationPart>
  groups: ReadonlyArray<ConstellationGroup>
  centre: React.ReactNode
}

const record = firstRecord()

function firstRecord() {
  const found = sampleRecords[0]
  if (found === undefined) {
    throw new Error("The card constellation needs one sample record.")
  }
  return found
}

/** The record card drawn as its constellation: one record card at rest with its parts around it. */
export function RecordCardConstellation({ state }: { state: FixtureState }): React.ReactElement {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const drawing = cardDrawing(state)
  return (
    <Constellation
      key={state}
      label="Record card constellation"
      stage={stage}
      onStageChange={setStage}
      parts={drawing.parts.map(clipSpecimen)}
      groups={drawing.groups}
      centre={drawing.centre}
    />
  )
}

function cardDrawing(state: FixtureState): Drawing {
  switch (state) {
    case "error":
      return {
        parts: [{ n: 1, name: "ErrorMessage", depth: 0, note: "Replaces the cards" }],
        groups: [],
        centre: (
          <div data-anchor={1} className="w-72">
            <ErrorMessage subject="The records" />
          </div>
        ),
      }
    case "loading":
      return {
        parts: [
          {
            n: 1,
            name: "Card",
            depth: 0,
            note: "Bars in place of the ID, name, description and three facts",
          },
        ],
        groups: [],
        centre: (
          <div data-anchor={1} className="w-72">
            <RecordCardLoading media={false} />
          </div>
        ),
      }
    case "loaded":
    case "partial":
    case "no-permission":
      return restDrawing(state)
  }
}

function restDrawing(state: "loaded" | "partial" | "no-permission"): Drawing {
  const hasOwner = state === "loaded"
  const parts: ReadonlyArray<ConstellationPart> = [
    {
      n: 1,
      name: "Card",
      depth: 0,
      note: "12px padding, a 10px radius, a hairline border; 8px apart in a grid; 4% tint on hover with a CardLink; every control at least 24px, 44px high on a coarse pointer; narrow: owner as initials below 16rem, update time hidden below 13rem; CardAside: at most two actions, 150ms slide, a third of the width, 18rem card minimum, 20px between 44px hit areas, 8px from always-shown items, menus 4px below",
    },
    {
      n: 2,
      name: "CardSubject",
      depth: 1,
      note: "Rank 1: ID, name, description; a picture only where callers recognise records by it, cropped to 16:9 with an empty 16:9 box when missing",
    },
    { n: 3, name: "CardId", depth: 2, note: "Muted text, medium, tabular figures" },
    {
      n: 4,
      name: "CardName",
      depth: 2,
      note: "16px semibold, at most two lines",
      specimen: <span className="font-semibold text-base leading-6">{record.title}</span>,
    },
    {
      n: 5,
      name: "CardLink",
      depth: 3,
      note: "Rank 5: the record's page; its hit area covers the card; focus tints 4% with a 1px inset ring at 40%",
    },
    { n: 6, name: "CardDescription", depth: 2, note: "One line; truncates" },
    {
      n: 7,
      name: "more",
      depth: 3,
      note: "Rank 3: the summary, in place under the line",
      specimen: <p className="w-56 text-muted-foreground text-xs">{record.summary}</p>,
    },
    {
      n: 8,
      name: "CardFacts",
      depth: 1,
      note: "Rank 2: at most four facts on one line, in the same order on every card",
    },
    {
      n: 9,
      name: "CardFact",
      depth: 2,
      note: "One status, entity, figure or relative time; its property's name is read by screen readers only",
      specimen: <span className="text-xs">{recordStatus(record)}</span>,
    },
    ...(hasOwner
      ? [
          {
            n: 10,
            name: "PreviewCard",
            depth: 3,
            note: "The owner's role and team, on hover after 300ms",
            specimen: (
              <Card className={previewCardSpecimen}>
                <CardSubject>
                  <CardName>{record.owner}</CardName>
                  <CardDescription>Owner · {record.team} team</CardDescription>
                </CardSubject>
              </Card>
            ),
          },
        ]
      : []),
  ]

  const groups: ReadonlyArray<ConstellationGroup> = [
    {
      title: "Subject",
      rank: 1,
      summary: "What the card is about, at its top",
      reveal: "always",
      links: [
        { part: 2, anchor: 2 },
        { part: 3, anchor: 3 },
        { part: 4, anchor: 4 },
        { part: 6, anchor: 6 },
      ],
    },
    {
      title: "Fact",
      rank: 2,
      summary: "The facts the caller compares across cards",
      reveal: "always",
      links: [
        { part: 8, anchor: 8 },
        { part: 9, anchor: 9 },
      ],
    },
    {
      title: "Explain",
      rank: 3,
      summary: "Read on some visits, in place",
      reveal: "revealed",
      gesture: "Press more",
      links: [{ part: 7, anchor: 6 }],
    },
    ...(hasOwner
      ? [
          {
            title: "Enrich",
            rank: 4,
            summary: "More about the owner",
            reveal: "revealed" as const,
            gesture: "Hover",
            links: [{ part: 10, anchor: 10 }],
          },
        ]
      : []),
    {
      title: "Elsewhere",
      rank: 5,
      summary: "Everything about the record, on its page",
      reveal: "revealed",
      gesture: "Click or Enter",
      links: [{ part: 5, anchor: 4 }],
    },
  ]

  return {
    parts,
    groups,
    centre: (
      <div className="w-72 bg-background">
        <RecordCard
          record={record}
          state={state}
          media={false}
          anchors={{
            card: 1,
            subject: 2,
            id: 3,
            name: 4,
            description: 6,
            facts: 8,
            fact: 9,
            owner: 10,
          }}
        />
      </div>
    ),
  }
}

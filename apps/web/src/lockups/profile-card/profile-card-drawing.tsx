import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { clipSpecimen } from "../../experiments/clip-specimen.tsx"
import {
  Constellation,
  type ConstellationGroup,
  type ConstellationPart,
} from "../../playground/constellation.tsx"
import { ProfileCard } from "./profile-card.tsx"
import { ownerProfile } from "./profile-people.ts"

type Drawing = {
  parts: ReadonlyArray<ConstellationPart>
  groups: ReadonlyArray<ConstellationGroup>
}

/** The profile card drawn as its constellation: one card at rest with its parts around it. */
export function ProfileCardConstellation({ state }: { state: FixtureState }): React.ReactElement {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const drawing = profileDrawing(state)
  return (
    <Constellation
      key={state}
      label="Profile card constellation"
      stage={stage}
      onStageChange={setStage}
      parts={drawing.parts.map(clipSpecimen)}
      groups={drawing.groups}
      centre={
        <div data-anchor={state === "error" ? 1 : undefined} className="w-72 bg-background">
          <ProfileCard
            state={state}
            anchors={{
              card: 1,
              subject: 2,
              cover: 3,
              avatar: 4,
              name: 5,
              role: 7,
              facts: 8,
              fact: 9,
              openRecords: 10,
              aside: 11,
              email: 12,
            }}
          />
        </div>
      }
    />
  )
}

function profileDrawing(state: FixtureState): Drawing {
  switch (state) {
    case "error":
      return {
        parts: [{ n: 1, name: "ErrorMessage", depth: 0, note: "Replaces the card" }],
        groups: [],
      }
    case "loading":
      return {
        parts: [
          {
            n: 1,
            name: "Card",
            depth: 0,
            note: "An empty cover and avatar, bars in place of the name, role and each fact's value; the property names stay",
          },
        ],
        groups: [],
      }
    case "loaded":
    case "partial":
    case "no-permission":
      return restDrawing()
  }
}

function restDrawing(): Drawing {
  const parts: ReadonlyArray<ConstellationPart> = [
    {
      n: 1,
      name: "Card",
      depth: 0,
      note: "12px padding, a 10px radius, a hairline border; 8px apart in a grid; 4% tint on hover with a CardLink; every control at least 24px, 44px high on a coarse pointer",
    },
    { n: 2, name: "CardSubject", depth: 1, note: "Rank 1: cover, avatar, name and role" },
    {
      n: 3,
      name: "CardMedia",
      depth: 2,
      note: "The cover at 3:1, to the card's top and side edges; generated from the person's seed when missing, empty with no words while loading",
    },
    {
      n: 4,
      name: "Avatar",
      depth: 2,
      note: "40px, half over the cover's bottom edge, a 2px ring in the card's colour",
    },
    {
      n: 5,
      name: "CardName",
      depth: 2,
      note: "16px semibold, at most two lines",
      specimen: (
        <span className="font-semibold text-base leading-6">{ownerProfile.person.name}</span>
      ),
    },
    {
      n: 6,
      name: "CardLink",
      depth: 3,
      note: "Rank 5: their full profile; its hit area covers the card; focus tints 4% with a 1px inset ring at 40%",
    },
    {
      n: 7,
      name: "CardDescription",
      depth: 2,
      note: "Their role, one line",
      specimen: (
        <span className="text-muted-foreground text-xs">{ownerProfile.person.summary}</span>
      ),
    },
    {
      n: 8,
      name: "CardFacts",
      depth: 1,
      note: 'Rank 2, layout="bullets": an icon, then a value that names itself',
    },
    {
      n: 9,
      name: "CardFact",
      depth: 2,
      note: "Team; its property's name is read by screen readers only",
      specimen: <span className="text-sm">{ownerProfile.team} team</span>,
    },
    {
      n: 10,
      name: "CardFact",
      depth: 2,
      note: "Open records; Open records unavailable or Open records hidden in its slot when missing",
      specimen: <span className="text-sm">{ownerProfile.openRecords} open records</span>,
    },
    {
      n: 11,
      name: "CardAside",
      depth: 1,
      note: "Below the cover, beside the avatar; reserves the action's width; at most two actions, 150ms slide, a third of the width, 18rem card minimum, 20px between 44px hit areas, 8px from always-shown items, menus 4px below",
    },
    {
      n: 12,
      name: "CardAction",
      depth: 2,
      note: "Email them; shown on card hover or focus, always on a coarse pointer",
    },
    {
      n: 13,
      name: "Tooltip",
      depth: 3,
      note: "Names the action 300ms after hover or focus",
      specimen: (
        <span className="rounded-sm bg-foreground px-1.5 py-0.5 text-background text-xs">
          Email {ownerProfile.person.name}
        </span>
      ),
    },
  ]

  const groups: ReadonlyArray<ConstellationGroup> = [
    {
      title: "Subject",
      rank: 1,
      summary: "Who the person is",
      reveal: "always",
      links: [
        { part: 2, anchor: 2 },
        { part: 3, anchor: 3 },
        { part: 4, anchor: 4 },
        { part: 5, anchor: 5 },
        { part: 7, anchor: 7 },
      ],
    },
    {
      title: "Fact",
      rank: 2,
      summary: "Their team and how busy they are",
      reveal: "always",
      links: [
        { part: 8, anchor: 8 },
        { part: 9, anchor: 9 },
        { part: 10, anchor: 10 },
      ],
    },
    {
      title: "Contact",
      rank: null,
      summary: "Email them",
      reveal: "revealed",
      gesture: "Hover or focus",
      links: [
        { part: 11, anchor: 11 },
        { part: 12, anchor: 11 },
        { part: 13, anchor: 11 },
      ],
    },
    {
      title: "Elsewhere",
      rank: 5,
      summary: "Their full profile",
      reveal: "revealed",
      gesture: "Click or Enter",
      links: [{ part: 6, anchor: 5 }],
    },
  ]

  return { parts, groups }
}

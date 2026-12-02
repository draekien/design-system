import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Card } from "@/components/card.tsx"
import { cn } from "@/lib/cn.ts"
import { clipSpecimen } from "../experiments/clip-specimen.tsx"
import { type EntityPerson, mira, securityTeam } from "../lockups/entity/entity-data.ts"
import { EntityCentre, EntityLockup } from "../lockups/entity/entity-lockup.tsx"
import { EntityCard, EntityChip, EntityValue } from "../lockups/entity/entity-people.tsx"
import { previewCardSpecimen } from "../lockups/lockup-styles.ts"
import { pictureBase } from "../lockups/profile-card/profile-people.ts"
import {
  Constellation,
  type ConstellationGroup,
  type ConstellationPart,
  type Drawing,
} from "./constellation.tsx"
import type { CanvasOptions } from "./playground-search.ts"
import { StatesSection } from "./states-section.tsx"

/** The Entity lockup canvas: the five surfaces, or their States view. */
export function EntityCanvas({ options }: { options: CanvasOptions }): React.ReactElement {
  return (
    <main className="p-4 sm:p-6">
      <h1 className="sr-only">People on Quarterly access review</h1>
      {options.view === "states" ? (
        <StatesView state={options.state} />
      ) : (
        <EntityLockup state={options.state} />
      )}
    </main>
  )
}

const withPhoto: EntityPerson = { ...mira, photo: `${pictureBase}portrait.svg` }

const photoFails: EntityPerson = { ...mira, photo: `${pictureBase}unreachable.svg` }

const longName: EntityPerson = {
  ...mira,
  person: {
    ...mira.person,
    name: "Maximilian Wolfeschlegelsteinhausen-Bergerdorff",
    initials: "MW",
  },
}

function HoverCardSpecimen({ entity }: { entity: EntityPerson }) {
  return (
    <Card className={previewCardSpecimen}>
      <EntityCard entity={entity} />
    </Card>
  )
}

function StatesView({ state }: { state: FixtureState }) {
  switch (state) {
    case "error":
    case "loading":
      return (
        <StatesSection
          title={state === "error" ? "Error" : "Loading"}
          description={
            state === "error"
              ? "The message says what failed and offers Retry"
              : "Each name draws a muted circle and a bar at the name's width"
          }
        >
          <EntityLockup state={state} />
        </StatesSection>
      )
    case "loaded":
    case "partial":
    case "no-permission":
      return (
        <div className="flex flex-col gap-12">
          <StatesSection
            title="Interaction states"
            description="A name at rest, hovered with its hover card open, and focused from the keyboard"
          >
            <div className="flex flex-wrap items-start gap-8">
              <Specimen label="At rest">
                <EntityValue entity={mira} />
              </Specimen>
              <Specimen label="Hovered: the name underlines; the card opens after 300ms">
                <span className="inline-flex [&_[data-slot=entity-name]]:underline [&_[data-slot=entity-name]]:underline-offset-2">
                  <EntityValue entity={mira} />
                </span>
                <HoverCardSpecimen entity={mira} />
              </Specimen>
              <Specimen label="Focused from the keyboard: the card opens at once">
                <span className="inline-flex rounded-sm pe-1 outline-2 outline-ring">
                  <EntityValue entity={mira} />
                </span>
                <HoverCardSpecimen entity={mira} />
              </Specimen>
              <Specimen label="A team: square media and a member count">
                <EntityValue entity={securityTeam} />
                <HoverCardSpecimen entity={securityTeam} />
              </Specimen>
            </div>
          </StatesSection>
          <StatesSection
            title="Pictures and long names"
            description="A picture replaces the initials; a picture that fails to load falls back to them; a long name truncates and the hover card shows it in full"
          >
            <div className="flex flex-wrap items-start gap-8">
              <Specimen label="With a picture">
                <EntityValue entity={withPhoto} />
              </Specimen>
              <Specimen label="Picture fails to load">
                <EntityValue entity={photoFails} />
              </Specimen>
              <Specimen label="Long name in a 12rem cell" className="w-48">
                <span className="flex w-full min-w-0">
                  <EntityValue entity={longName} />
                </span>
              </Specimen>
            </div>
          </StatesSection>
          <StatesSection
            title="In a sentence"
            description="A 20px chip on the text's baseline, so the line keeps its height; a pill for a person, a badge for a team"
          >
            <div className="flex flex-wrap items-start gap-8">
              <Specimen label="At rest" className="w-72">
                <p className="text-sm">
                  Only <EntityChip entity={mira} />, the record's owner, can change its priority.
                  Ask <EntityChip entity={securityTeam} /> for access.
                </p>
              </Specimen>
              <Specimen label="A long name truncates in a narrow line" className="w-48">
                <p className="w-full text-sm">
                  Ask <EntityChip entity={longName} /> for access.
                </p>
              </Specimen>
            </div>
          </StatesSection>
          <StatesSection
            title="Narrow width"
            description="At 320px the surfaces stack, and each name truncates before its avatar shrinks"
          >
            <div className="w-80 max-w-full">
              <EntityLockup state={state} />
            </div>
          </StatesSection>
        </div>
      )
  }
}

function Specimen({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("flex flex-col items-start gap-1.5", className)}>
      <p className="text-muted-foreground text-xs">{label}</p>
      {children}
    </div>
  )
}

/** The Entity lockup drawn as its constellation: a summary card and a sentence at rest with their parts around them. */
export function EntityConstellation({ state }: { state: FixtureState }): React.ReactElement {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const drawing = entityDrawing(state)
  return (
    <Constellation
      key={state}
      label="Entity constellation"
      stage={stage}
      onStageChange={setStage}
      parts={drawing.parts.map(clipSpecimen)}
      groups={drawing.groups}
      centre={drawing.centre}
    />
  )
}

function entityDrawing(state: FixtureState): Drawing {
  switch (state) {
    case "error":
      return {
        parts: [{ n: 1, name: "ErrorMessage", depth: 0, note: "Replaces the surfaces" }],
        groups: [],
        centre: (
          <div data-anchor={1} className="w-96">
            <EntityLockup state="error" />
          </div>
        ),
      }
    case "loading":
      return {
        parts: [
          {
            n: 1,
            name: "Entity (loading)",
            depth: 0,
            note: "A 24px muted circle and a bar at the name's width; the property names stay",
          },
        ],
        groups: [],
        centre: (
          <div data-anchor={1} className="w-96 bg-background">
            <EntityCentre state="loading" anchors={{ link: 1, chip: 1 }} />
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
  const parts: ReadonlyArray<ConstellationPart> = [
    {
      n: 1,
      name: "PreviewCardTrigger",
      depth: 0,
      note: "A link to their profile where no row or card link surrounds the name",
    },
    {
      n: 2,
      name: "Entity",
      depth: 1,
      note: "The avatar, then the name, 8px apart",
      specimen: <EntityValue entity={securityTeam} />,
    },
    {
      n: 3,
      name: "EntityMedia",
      depth: 2,
      note: "24px initials or picture; round for a person, square for a team",
    },
    { n: 4, name: "EntityName", depth: 2, note: "Their name; truncates before the avatar shrinks" },
    {
      n: 5,
      name: "Chip",
      depth: 1,
      note: "In a sentence: 20px, the name on the text's baseline; a badge for a team",
      specimen: <EntityChip entity={securityTeam} />,
    },
    { n: 6, name: "ChipMedia", depth: 2, note: "A 16px avatar" },
    { n: 7, name: "ChipName", depth: 2, note: "Their name in 12px" },
    {
      n: 8,
      name: "PreviewCardContent",
      depth: 1,
      note: "Their avatar and name, then role or member count, then team; no contact details",
      specimen: <HoverCardSpecimen entity={securityTeam} />,
    },
    { n: 9, name: "Profile", depth: 1, note: "Their own page" },
  ]

  const groups: ReadonlyArray<ConstellationGroup> = [
    {
      title: "Fact",
      rank: 2,
      summary: "Who it is: an avatar and a name",
      reveal: "always",
      links: [
        { part: 1, anchor: 1 },
        { part: 2, anchor: 1 },
        { part: 3, anchor: 1 },
        { part: 4, anchor: 1 },
        { part: 5, anchor: 5 },
        { part: 6, anchor: 5 },
        { part: 7, anchor: 5 },
      ],
    },
    {
      title: "Enrich",
      rank: 4,
      summary: "Their role and team",
      reveal: "revealed",
      gesture: "Hover after 300ms, or focus",
      links: [
        { part: 8, anchor: 1 },
        { part: 8, anchor: 5 },
      ],
    },
    {
      title: "Elsewhere",
      rank: 5,
      summary: "Their profile",
      reveal: "revealed",
      gesture: "Click or Enter",
      links: [{ part: 9, anchor: 1 }],
    },
  ]

  return {
    parts,
    groups,
    centre: (
      <div className="w-96 bg-background">
        <EntityCentre state={state} anchors={{ link: 1, chip: 5 }} />
      </div>
    ),
  }
}

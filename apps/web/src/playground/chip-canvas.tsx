import { sampleLabels } from "@workspace/fixtures/labels.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Card, CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { Chip, ChipAction, ChipMore, ChipName } from "@/components/chip.tsx"
import { cn } from "@/lib/cn.ts"
import { clipSpecimen } from "../experiments/clip-specimen.tsx"
import { DisplayChip, DisplaySpecimen } from "../lockups/chip/display-options.tsx"
import {
  LabelChips,
  LabelList,
  LabelListError,
  LabelListLockup,
} from "../lockups/chip/label-list.tsx"
import { defaultShown } from "../lockups/chip/row-properties.ts"
import { previewCardSpecimen } from "../lockups/lockup-styles.ts"
import {
  Constellation,
  type ConstellationGroup,
  type ConstellationPart,
  type Drawing,
} from "./constellation.tsx"
import type { CanvasOptions } from "./playground-search.ts"
import { StatesSection } from "./states-section.tsx"

/** The chip lockup canvas: the policy records list, or its States view. */
export function ChipCanvas({ options }: { options: CanvasOptions }): React.ReactElement {
  return (
    <main className="p-4 sm:p-6">
      <h1 className="sr-only">Policy records</h1>
      {options.view === "states" ? (
        <StatesView state={options.state} />
      ) : (
        <LabelListLockup state={options.state} />
      )}
    </main>
  )
}

const security = sampleLabels.security

const securityCard = (
  <Card className={previewCardSpecimen}>
    <CardSubject>
      <CardName>{security.name}</CardName>
      <CardDescription>{security.description}</CardDescription>
    </CardSubject>
  </Card>
)

const moreCard = (
  <Card className={previewCardSpecimen}>
    <CardSubject>
      <CardName>1 more label</CardName>
    </CardSubject>
    <span className="flex flex-wrap gap-related">
      <Chip>
        <ChipName>{sampleLabels.identity.name}</ChipName>
      </Chip>
    </span>
  </Card>
)

const longLabel = `${sampleLabels.compliance.name} and retention review`

const narrowSpecimens = [
  { label: "320px: the ID hides; the first chip, then +N for the rest", width: "w-80" },
  { label: "240px: names and the first chip truncate", width: "w-60" },
] as const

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
              : "Each row draws a bar where its chips will be, at their loaded width"
          }
        >
          <LabelListLockup state={state} />
        </StatesSection>
      )
    case "loaded":
    case "partial":
    case "no-permission":
      return (
        <div className="flex flex-col gap-12">
          <StatesSection
            title="Interaction states"
            description="A chip at rest, then with its hover card open; the chip itself does not change"
          >
            <div className="flex flex-wrap items-start gap-8">
              <Specimen label="At rest">
                <Chip>
                  <ChipName>{security.name}</ChipName>
                </Chip>
              </Specimen>
              <Specimen label="Hover card open, after 300ms">
                <Chip>
                  <ChipName>{security.name}</ChipName>
                </Chip>
                {securityCard}
              </Specimen>
              <Specimen label="One, two and four labels">
                <span className="flex flex-col items-start gap-related">
                  <LabelChips labels={[sampleLabels.procurement]} />
                  <LabelChips labels={[sampleLabels.compliance, sampleLabels.audit]} />
                  <LabelChips
                    labels={[
                      sampleLabels.incident,
                      sampleLabels.security,
                      sampleLabels.audit,
                      sampleLabels.compliance,
                    ]}
                  />
                </span>
              </Specimen>
            </div>
          </StatesSection>
          <StatesSection
            title="Relabelling"
            description="While the user edits a record's labels, each chip ends in a remove button; row chips at rest never draw one"
          >
            <div className="flex flex-wrap items-start gap-8">
              <Specimen label="Each chip with its remove button">
                <span className="flex flex-wrap items-center gap-related pointer-coarse:gap-y-hit-coarse-gap">
                  {[sampleLabels.incident, sampleLabels.security, sampleLabels.audit].map(
                    (label) => (
                      <Chip key={label.name}>
                        <ChipName>{label.name}</ChipName>
                        <ChipAction label={`Remove ${label.name}`} />
                      </Chip>
                    )
                  )}
                </span>
              </Specimen>
              <Specimen label="Remove button hovered, tooltip open after 300ms">
                <span className="flex flex-col items-start gap-1">
                  <span className="ml-12 rounded-sm bg-foreground px-1.5 py-0.5 text-background text-xs">
                    Remove {sampleLabels.security.name}
                  </span>
                  <Chip>
                    <ChipName>{sampleLabels.security.name}</ChipName>
                    <ChipAction
                      label={`Remove ${sampleLabels.security.name}`}
                      className="bg-foreground/7 text-foreground"
                    />
                  </Chip>
                </span>
              </Specimen>
              <Specimen label="Remove button focused from the keyboard">
                <Chip>
                  <ChipName>{sampleLabels.security.name}</ChipName>
                  <ChipAction
                    label={`Remove ${sampleLabels.security.name}`}
                    className="outline-2 outline-ring -outline-offset-2"
                  />
                </Chip>
              </Specimen>
              <Specimen label="Remove button disabled: no hover change">
                <Chip>
                  <ChipName>{sampleLabels.security.name}</ChipName>
                  <ChipAction label={`Remove ${sampleLabels.security.name}`} disabled />
                </Chip>
              </Specimen>
              <Specimen label="A long label truncates before its remove button" className="w-40">
                <Chip>
                  <ChipName>{longLabel}</ChipName>
                  <ChipAction label={`Remove ${longLabel}`} />
                </Chip>
              </Specimen>
            </div>
          </StatesSection>
          <StatesSection
            title="Display options"
            description="The Display popover holds one toggle chip per row property: an eye and an Ink edge while rows show it, a struck-through eye and Muted Ink while they do not"
          >
            <div className="flex flex-wrap items-start gap-8">
              <Specimen label="Default: ID and Labels shown, Owner hidden">
                <DisplaySpecimen shown={defaultShown} />
              </Specimen>
              <Specimen label="Owner hovered: its word turns Ink on a 7% tint">
                <DisplaySpecimen
                  shown={defaultShown}
                  chipClassName={{ owner: "bg-foreground/7 aria-[pressed=false]:text-foreground" }}
                />
              </Specimen>
              <Specimen label="ID hovered: pressed, on the same 7% tint">
                <DisplaySpecimen shown={defaultShown} chipClassName={{ id: "bg-foreground/7" }} />
              </Specimen>
              <Specimen label="Labels focused from the keyboard">
                <DisplaySpecimen
                  shown={defaultShown}
                  chipClassName={{ labels: "outline-2 outline-offset-2 outline-ring" }}
                />
              </Specimen>
              <Specimen
                label="Every property shown: the owner sits before the labels"
                className="w-full"
              >
                <div className="w-full">
                  <LabelList state={state} shown={["id", "owner", "labels"]} />
                </div>
              </Specimen>
              <Specimen label="Every property hidden: each row shows its name" className="w-full">
                <div className="w-full">
                  <LabelList state={state} shown={[]} />
                </div>
              </Specimen>
            </div>
          </StatesSection>
          <StatesSection
            title="Narrow widths"
            description="Below 768px each row keeps its first chip and counts the rest in one +N chip"
          >
            <div className="flex flex-wrap items-start gap-8">
              {narrowSpecimens.map((specimen) => (
                <Specimen
                  key={specimen.label}
                  label={specimen.label}
                  className={cn(specimen.width, "max-w-full")}
                >
                  <div className="w-full">
                    <LabelListLockup state={state} />
                  </div>
                </Specimen>
              ))}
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

/** The chip lockup drawn as its constellation: the list at rest with its parts around it. */
export function ChipConstellation({ state }: { state: FixtureState }): React.ReactElement {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const drawing = chipDrawing(state)
  return (
    <Constellation
      key={state}
      label="Chip constellation"
      stage={stage}
      onStageChange={setStage}
      parts={drawing.parts.map(clipSpecimen)}
      groups={drawing.groups}
      centre={drawing.centre}
    />
  )
}

function chipDrawing(state: FixtureState): Drawing {
  switch (state) {
    case "error":
      return {
        parts: [
          {
            n: 1,
            name: "ErrorMessage",
            depth: 0,
            note: "Replaces the list",
            specimen: <LabelListError />,
          },
        ],
        groups: [],
        centre: (
          <div data-anchor={1}>
            <LabelListError />
          </div>
        ),
      }
    case "loading":
      return {
        parts: [
          {
            n: 1,
            name: "ListRowLoading",
            depth: 0,
            note: "The ID, the name and the labels fact each draw a bar at their loaded width",
          },
        ],
        groups: [],
        centre: <LabelListLockup state="loading" anchors={{ list: 1 }} />,
      }
    case "loaded":
    case "partial":
    case "no-permission":
      return listDrawing(state)
  }
}

function listDrawing(state: "loaded" | "partial" | "no-permission"): Drawing {
  const missingWord = state === "partial" ? "Unavailable" : "Hidden"
  const parts: ReadonlyArray<ConstellationPart> = [
    {
      n: 1,
      name: "ListRowFact",
      depth: 0,
      note: "The record's labels: one rank 2 fact at the row's end",
    },
    {
      n: 2,
      name: "Chip",
      depth: 1,
      note: "One label: a 24px box with a 1px edge, 8px from the next",
      specimen: (
        <Chip>
          <ChipName>{security.name}</ChipName>
        </Chip>
      ),
    },
    {
      n: 3,
      name: "ChipName",
      depth: 2,
      note: "The label's word; it truncates when the row is narrow",
      specimen: <ChipName>{security.name}</ChipName>,
    },
    {
      n: 4,
      name: "ChipMore",
      depth: 1,
      note: "Stands for every label after the second, or after the first below 768px; read as 1 more label: Identity",
      specimen: (
        <ChipMore values={[sampleLabels.identity.name]} noun={{ one: "label", other: "labels" }} />
      ),
    },
    {
      n: 5,
      name: "PreviewCard",
      depth: 2,
      note: "The label and what it marks",
      specimen: securityCard,
    },
    {
      n: 6,
      name: "PreviewCard (ChipMore)",
      depth: 2,
      note: "The labels the row does not draw, each as a chip with no hover card",
      specimen: moreCard,
    },
    {
      n: 7,
      name: "Display",
      depth: 0,
      note: "A button above the list that opens the Display popover",
    },
    {
      n: 8,
      name: "Popover",
      depth: 1,
      note: "Properties: one badge toggle chip per property",
      specimen: <DisplaySpecimen shown={defaultShown} />,
    },
    {
      n: 9,
      name: "Chip (Toggle)",
      depth: 2,
      note: "Pressed while rows show the property: an eye and an Ink edge; otherwise a struck-through eye in Muted Ink",
      specimen: <DisplayChip value="owner" name="Owner" pressed />,
    },
    ...(state === "loaded"
      ? []
      : [
          {
            n: 10,
            name: "ListRowFact (missing)",
            depth: 0,
            note: `${missingWord}: ${state === "partial" ? "the labels failed to load" : "the caller may not see the labels"}`,
          },
        ]),
  ]

  const groups: ReadonlyArray<ConstellationGroup> = [
    {
      title: "Fact",
      rank: 2,
      summary: "Two labels, then +N, at the end of every row",
      reveal: "always",
      links: [
        { part: 1, anchor: 1 },
        { part: 2, anchor: 2 },
        { part: 3, anchor: 2 },
        { part: 4, anchor: 4 },
        ...(state === "loaded" ? [] : [{ part: 10, anchor: 10 }]),
      ],
    },
    {
      title: "Enrich",
      rank: 4,
      summary: "More about the one label the chip names",
      reveal: "revealed",
      gesture: "Hover, after 300ms",
      links: [
        { part: 5, anchor: 2 },
        { part: 6, anchor: 4 },
      ],
    },
    {
      title: "Arrange",
      rank: null,
      summary: "Chooses which properties every row shows; the rows change as each chip is pressed",
      reveal: "revealed",
      gesture: "Press, Enter or Space",
      links: [
        { part: 7, anchor: 7 },
        { part: 8, anchor: 7 },
        { part: 9, anchor: 7 },
      ],
    },
  ]

  return {
    parts,
    groups,
    centre: <ConstellationCentre state={state} />,
  }
}

function ConstellationCentre({ state }: { state: "loaded" | "partial" | "no-permission" }) {
  return (
    <LabelListLockup
      state={state}
      anchors={{ display: 7, fact: 1, chip: 2, more: 4, missing: 10 }}
      className="w-208 bg-background"
    />
  )
}

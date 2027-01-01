import { Flag03Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { recordPriorities, sampleRecordDetails } from "@workspace/fixtures/record-details.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import { Card } from "@workspace/registry/components/card.tsx"
import * as React from "react"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import { cn } from "@/lib/cn.ts"
import {
  Constellation,
  type ConstellationGroup,
  type ConstellationPart,
} from "../../playground/constellation.tsx"
import type { CanvasOptions } from "../../playground/playground-search.ts"
import { StatesSection } from "../../playground/states-section.tsx"
import { clipSpecimen } from "../shared/clip-specimen.tsx"
import { ChipProfileCard, EntityChip } from "../shared/entity-people.tsx"
import { cardSurface, previewCardSpecimen } from "../shared/lockup.styles.ts"
import { PeopleGroup, PeopleList } from "../shared/people.tsx"
import { ownerProfile } from "../shared/profile-people.ts"
import { menuItem, menuSurface } from "../shared/table.styles.ts"
import {
  DetailsError,
  DetailsLoading,
  DetailsLockup,
  DetailsPanel,
  DrawingAnchors,
  DueContent,
  PolicyContent,
  PriorityContent,
  ReviewersContent,
  WorkspaceCard,
  WorkspaceContent,
} from "./details-panel.tsx"

/** The details panel lockup canvas: a record's details panel, or its States view. */
export function DetailsPanelCanvas({ options }: { options: CanvasOptions }): React.ReactElement {
  return (
    <main className="p-4 sm:p-6">
      <h1 className="sr-only">Record details</h1>
      {options.view === "states" ? (
        <StatesView state={options.state} />
      ) : (
        <DetailsLockup state={options.state} />
      )}
    </main>
  )
}

const interactionSpecimens = [
  { label: "At rest", props: {} },
  { label: "Hovered: dark tint at 4%", props: { className: "before:bg-foreground/4" } },
  { label: "Open: dark tint at 7%", props: { "data-popup-open": "" } },
  {
    label: "Focused: the outline 4px past each side",
    props: { className: "before:outline-2 before:outline-foreground before:outline-solid" },
  },
] as const

const narrowSpecimens = [
  { label: "320px: the panel at its usual width", width: "w-80" },
  { label: "240px: labels truncate before their icons", width: "w-60" },
] as const

function StatesView({ state }: { state: FixtureState }) {
  switch (state) {
    case "error":
    case "loading":
      return (
        <StatesSection title={state === "error" ? "Error" : "Loading"}>
          <DetailsLockup state={state} />
        </StatesSection>
      )
    case "loaded":
    case "partial":
    case "no-permission":
      return (
        <div className="flex flex-col gap-12">
          <StatesSection title="Interaction states">
            <div className="flex flex-wrap items-start gap-8">
              {interactionSpecimens.map((specimen) => (
                <Specimen key={specimen.label} label={specimen.label}>
                  <InlineItem size="md" render={<button type="button" />} {...specimen.props}>
                    <PriorityContent priority={sampleRecordDetails.priority} />
                  </InlineItem>
                </Specimen>
              ))}
              <Specimen label="Sizes: sm, then md">{sizes}</Specimen>
            </div>
          </StatesSection>
          <StatesSection title="Narrow widths">
            <div className="flex flex-wrap items-start gap-8">
              {narrowSpecimens.map((specimen) => (
                <Specimen
                  key={specimen.label}
                  label={specimen.label}
                  className={cn(specimen.width, "max-w-full")}
                >
                  <DetailsPanel state={state} />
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

type Drawing = {
  parts: ReadonlyArray<ConstellationPart>
  groups: ReadonlyArray<ConstellationGroup>
  centre: React.ReactNode
}

/** The details panel lockup drawn as its constellation: the details panel at rest with its parts around it. */
export function DetailsPanelConstellation({ state }: { state: FixtureState }): React.ReactElement {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const drawing = detailsDrawing(state)
  return (
    <Constellation
      key={state}
      label="Details panel constellation"
      stage={stage}
      onStageChange={setStage}
      parts={drawing.parts.map(clipSpecimen)}
      groups={drawing.groups}
      centre={drawing.centre}
    />
  )
}

function detailsDrawing(state: FixtureState): Drawing {
  switch (state) {
    case "error":
      return {
        parts: [
          {
            n: 1,
            name: "ErrorMessage",
            depth: 0,
            note: "Replaces the details panel",
            specimen: <DetailsError />,
          },
        ],
        groups: [],
        centre: (
          <div data-anchor={1}>
            <DetailsError />
          </div>
        ),
      }
    case "loading":
      return {
        parts: [
          {
            n: 1,
            name: "DetailsPanel",
            depth: 0,
            note: "Each property's name, then a placeholder item: a circle and a bar",
          },
        ],
        groups: [],
        centre: (
          <div data-anchor={1}>
            <DetailsLoading />
          </div>
        ),
      }
    case "loaded":
    case "partial":
    case "no-permission":
      return panelDrawing(state)
  }
}

const layoutContents = [
  <DueContent key="due" />,
  <WorkspaceContent key="workspace" />,
  <PolicyContent key="policy" />,
  <ReviewersContent key="reviewers" />,
]

const sizes = (
  <span className="flex flex-col items-start gap-3">
    {(["sm", "md"] as const).map((size) => (
      <span key={size} className="flex flex-col items-start gap-1">
        {layoutContents.map((content) => (
          <InlineItem key={content.key} size={size}>
            {content}
          </InlineItem>
        ))}
      </span>
    ))}
  </span>
)

function panelDrawing(state: "loaded" | "partial" | "no-permission"): Drawing {
  const hasReviewers = state !== "partial"
  const canEdit = state !== "no-permission"
  const parts: ReadonlyArray<ConstellationPart> = [
    {
      n: 1,
      name: "DetailsPanel",
      depth: 0,
      note: "One property name and one inline item per fact",
    },
    {
      n: 2,
      name: "InlineItem",
      depth: 1,
      note: "One fact on one line, at least 24px high, 44px on a coarse pointer, label 12px at sm or 14px at md: [icon] [label], [icon] [label] [icon], [label] [icon], [icon stack] [label]; sm, then md",
      specimen: sizes,
    },
    {
      n: 3,
      name: "InlineItemMedia",
      depth: 2,
      note: "A muted icon, 14px, or 16px at md, before or after the label by the order of the parts",
      specimen: (
        <InlineItemMedia>
          <HugeiconsIcon icon={Flag03Icon} />
        </InlineItemMedia>
      ),
    },
    ...(hasReviewers
      ? [
          {
            n: 4,
            name: "AvatarGroup",
            depth: 2,
            note: "Avatars overlapping by half, 20px, or 24px at md; they spread on hover or focus, and the label states the count",
            specimen: <PeopleGroup people={sampleRecordDetails.reviewers} />,
          },
        ]
      : []),
    {
      n: 5,
      name: "InlineItemLabel",
      depth: 2,
      note: "The fact in words; truncates before the media",
      specimen: <InlineItemLabel>{sampleRecordDetails.dueAt}</InlineItemLabel>,
    },
    ...(canEdit
      ? [
          {
            n: 6,
            name: "Menu",
            depth: 2,
            note: "Priority's picker; the current value is ticked",
            specimen: (
              <div className={menuSurface}>
                {recordPriorities.map((option) => (
                  <div key={option} className={cn(menuItem, "gap-related")}>
                    <span className="flex size-4 items-center justify-center">
                      {option === sampleRecordDetails.priority ? (
                        <HugeiconsIcon icon={Tick02Icon} className="size-4" />
                      ) : null}
                    </span>
                    {option}
                  </div>
                ))}
              </div>
            ),
          },
        ]
      : []),
    ...(hasReviewers
      ? [
          {
            n: 7,
            name: "Popover",
            depth: 2,
            note: "The reviewers' names, on hover after 300ms or on press",
            specimen: (
              <div className={cardSurface}>
                <p className="mb-2 font-medium">Reviewers</p>
                <PeopleList people={sampleRecordDetails.reviewers} />
              </div>
            ),
          },
        ]
      : []),
    {
      n: 8,
      name: "PreviewCard",
      depth: 2,
      note: "Who may open the workspace, on hover after 300ms",
      specimen: (
        <Card className={previewCardSpecimen}>
          <WorkspaceCard />
        </Card>
      ),
    },
    ...(canEdit
      ? []
      : [
          {
            n: 9,
            name: "EntityChip",
            depth: 1,
            note: "The owner in the sentence saying who may change the priority: a 20px chip that opens their profile card",
            specimen: <EntityChip profile={ownerProfile} />,
          },
          {
            n: 10,
            name: "ProfileCard",
            depth: 2,
            note: "The owner's profile card in a popover, on hover after 300ms or on press",
            specimen: <ChipProfileCard profile={ownerProfile} />,
          },
        ]),
  ]

  const groups: ReadonlyArray<ConstellationGroup> = [
    {
      title: "Fact",
      rank: 2,
      summary: "Icons and a label on one line, drawn the same whether or not it opens anything",
      reveal: "always",
      links: [
        { part: 2, anchor: 2 },
        { part: 3, anchor: 3 },
        ...(hasReviewers ? [{ part: 4, anchor: 4 }] : []),
        { part: 5, anchor: 5 },
        ...(canEdit ? [] : [{ part: 9, anchor: 9 }]),
      ],
    },
    ...(canEdit
      ? [
          {
            title: "Change",
            rank: null,
            summary: "An inline item rendered as a menu trigger opens a picker",
            reveal: "revealed" as const,
            gesture: "Press, Enter or Space",
            links: [{ part: 6, anchor: 6 }],
          },
        ]
      : []),
    {
      title: "Enrich",
      rank: 4,
      summary: "More about the one value the item names",
      reveal: "revealed",
      gesture: hasReviewers
        ? "Hover; press for reviewers"
        : canEdit
          ? "Hover"
          : "Hover; press for the owner",
      links: [
        ...(hasReviewers ? [{ part: 7, anchor: 7 }] : []),
        { part: 8, anchor: 8 },
        ...(canEdit ? [] : [{ part: 10, anchor: 9 }]),
      ],
    },
  ]

  return {
    parts,
    groups,
    centre: (
      <div data-anchor={1} className="bg-background">
        <DrawingAnchors
          anchors={{
            policy: 2,
            media: 3,
            stack: hasReviewers ? 4 : undefined,
            label: 5,
            priority: canEdit ? 6 : undefined,
            reviewers: hasReviewers ? 7 : undefined,
            workspace: 8,
            owner: canEdit ? undefined : 9,
          }}
        >
          <DetailsPanel state={state} />
        </DrawingAnchors>
      </div>
    ),
  }
}

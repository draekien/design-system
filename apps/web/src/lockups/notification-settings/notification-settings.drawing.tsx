import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Card } from "@/components/card.tsx"
import { Switch } from "@/components/switch.tsx"
import {
  Constellation,
  type ConstellationGroup,
  type ConstellationPart,
} from "../../playground/constellation.tsx"
import { clipSpecimen } from "../shared/clip-specimen.tsx"
import { mira } from "../shared/entity.data.ts"
import { EntityCard } from "../shared/entity-people.tsx"
import { previewCardSpecimen } from "../shared/lockup.styles.ts"
import { NotificationSettingsLockup } from "./notification-settings.tsx"

type Anchors = React.ComponentProps<typeof NotificationSettingsLockup>["anchors"]

type Drawing = {
  parts: ReadonlyArray<ConstellationPart>
  groups: ReadonlyArray<ConstellationGroup>
  anchors: Anchors
}

/** The notification settings card drawn as its constellation: the card at rest with its parts around it. */
export function NotificationSettingsConstellation({
  state,
}: {
  state: FixtureState
}): React.ReactElement {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const drawing = settingsDrawing(state)
  return (
    <Constellation
      key={state}
      label="Notification settings constellation"
      stage={stage}
      onStageChange={setStage}
      parts={drawing.parts.map(clipSpecimen)}
      groups={drawing.groups}
      centre={
        <div className="w-80 bg-background">
          <NotificationSettingsLockup state={state} anchors={drawing.anchors} />
        </div>
      }
    />
  )
}

type Draft = Omit<ConstellationPart, "n"> & { key: string }

function numbered(drafts: ReadonlyArray<Draft | false>): {
  parts: ReadonlyArray<ConstellationPart>
  n: (key: string) => number
} {
  const kept = drafts.filter((draft): draft is Draft => draft !== false)
  const parts = kept.map(({ key: _, ...part }, index) => ({ ...part, n: index + 1 }))
  return {
    parts,
    n: (key) => {
      const index = kept.findIndex((draft) => draft.key === key)
      if (index === -1) {
        throw new Error(`No part ${key}`)
      }
      return index + 1
    },
  }
}

const card: Draft = {
  key: "card",
  name: "Card",
  depth: 0,
  note: "12px padding, a 10px radius, a hairline border; one record's settings",
}

const subject: Draft = {
  key: "subject",
  name: "CardSubject",
  depth: 1,
  note: "Rank 1: the record's ID and name",
}

const fieldset: Draft = {
  key: "group",
  name: "fieldset",
  depth: 1,
  note: "The heading Email me when, in the muted text colour; each label finishes its sentence",
}

const label: Draft = {
  key: "label",
  name: "Field.Label",
  depth: 2,
  note: "Rank 1 of a setting: what turning it on does; a 44px row whose whole label toggles the switch",
}

function settingsDrawing(state: FixtureState): Drawing {
  switch (state) {
    case "error": {
      const { parts, n } = numbered([
        card,
        subject,
        {
          key: "alert",
          name: "Load error",
          depth: 1,
          note: "Says what failed to load and why, then Retry; screen readers hear it at once",
        },
      ])
      return {
        parts,
        groups: [
          {
            title: "Subject",
            rank: 1,
            summary: "The record the settings belong to",
            reveal: "always",
            links: [{ part: n("subject"), anchor: n("subject") }],
          },
          {
            title: "Fact",
            rank: 2,
            summary: "What failed to load, and Retry",
            reveal: "always",
            links: [{ part: n("alert"), anchor: n("alert") }],
          },
        ],
        anchors: { card: n("card"), subject: n("subject"), alert: n("alert") },
      }
    }
    case "loading": {
      const { parts, n } = numbered([
        {
          ...card,
          note: "Holds its loaded height: every label and reason shows while values load",
        },
        subject,
        fieldset,
        label,
        {
          key: "bar",
          name: "Loading bar",
          depth: 3,
          note: "A bar the width of a switch and its word holds each switch's place",
        },
      ])
      return {
        parts,
        groups: [
          {
            title: "Subject",
            rank: 1,
            summary: "The record, and what each setting does",
            reveal: "always",
            links: [
              { part: n("subject"), anchor: n("subject") },
              { part: n("group"), anchor: n("group") },
              { part: n("label"), anchor: n("label") },
            ],
          },
          {
            title: "Fact",
            rank: 2,
            summary: "Each setting's value, still loading",
            reveal: "always",
            links: [{ part: n("bar"), anchor: n("bar") }],
          },
        ],
        anchors: {
          card: n("card"),
          subject: n("subject"),
          group: n("group"),
          label: n("label"),
          control: n("bar"),
        },
      }
    }
    case "loaded":
    case "partial":
    case "no-permission":
      return restDrawing(state)
  }
}

function restDrawing(state: "loaded" | "partial" | "no-permission"): Drawing {
  const canChange = state !== "no-permission"
  const { parts, n } = numbered([
    card,
    subject,
    fieldset,
    label,
    {
      key: "control",
      name: "Switch",
      depth: 3,
      note: canChange
        ? "Rank 2: On or Off beside the track, at the row's right end"
        : "Read-only at full opacity with a lock before its word; no hover or motion",
      specimen: <Switch aria-label="Switch specimen" defaultChecked readOnly={!canChange} />,
    },
    canChange && {
      key: "pending",
      name: "Switch pending",
      depth: 3,
      note: "The thumb draws a spinner while the save runs; presses are ignored",
      specimen: <Switch aria-label="Pending switch specimen" checked pending />,
    },
    {
      key: "reason",
      name: "Field.Description",
      depth: 2,
      note: "Why a locked setting cannot change, under its label in the muted text colour",
    },
    state === "partial" && {
      key: "missing",
      name: "CardMissing",
      depth: 2,
      note: "Unavailable, where the switch whose value failed to load would be",
    },
    state !== "loaded" && {
      key: "note",
      name: "Note",
      depth: 1,
      note:
        state === "partial"
          ? "Says which setting failed to load, then Retry; it describes the group"
          : "Names the owner, Mira Okafor, as a chip that opens her hover card; it describes the group",
    },
    state === "no-permission" && {
      key: "ownerCard",
      name: "PreviewCard",
      depth: 2,
      note: "The owner's role and team, on hover after 300ms or on focus",
      specimen: (
        <Card className={previewCardSpecimen}>
          <EntityCard entity={mira} />
        </Card>
      ),
    },
    canChange && {
      key: "toast",
      name: "Toast",
      depth: 0,
      note: "After a failed save the switch goes back, and an error toast in the bottom-right corner says what failed and why, with Try again",
    },
  ])

  const facts = [
    { part: n("control"), anchor: n("control") },
    { part: n("reason"), anchor: n("reason") },
    ...(state === "partial" ? [{ part: n("missing"), anchor: n("missing") }] : []),
    ...(state === "loaded" ? [] : [{ part: n("note"), anchor: n("note") }]),
  ]

  const groups: ReadonlyArray<ConstellationGroup> = [
    {
      title: "Subject",
      rank: 1,
      summary: "The record, and what each setting does",
      reveal: "always",
      links: [
        { part: n("subject"), anchor: n("subject") },
        { part: n("group"), anchor: n("group") },
        { part: n("label"), anchor: n("label") },
      ],
    },
    {
      title: "Fact",
      rank: 2,
      summary: "Whether each setting is on, and why one cannot change or load",
      reveal: "always",
      links: facts,
    },
    ...(canChange
      ? [
          {
            title: "Save",
            rank: 3,
            summary: "The save running, and what failed",
            reveal: "revealed" as const,
            gesture: "Press",
            links: [
              { part: n("pending"), anchor: n("control") },
              { part: n("toast"), anchor: n("control") },
            ],
          },
        ]
      : [
          {
            title: "Owner",
            rank: 3,
            summary: "Who the owner is, from the chip in the note",
            reveal: "revealed" as const,
            gesture: "Hover",
            links: [{ part: n("ownerCard"), anchor: n("note") }],
          },
        ]),
  ]

  return {
    parts,
    groups,
    anchors: {
      card: n("card"),
      subject: n("subject"),
      group: n("group"),
      label: n("label"),
      control: n("control"),
      reason: n("reason"),
      note: state === "loaded" ? undefined : n("note"),
      missing: state === "partial" ? n("missing") : undefined,
    },
  }
}

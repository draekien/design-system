import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Switch } from "@/components/switch.tsx"
import { clipSpecimen } from "../../experiments/clip-specimen.tsx"
import {
  Constellation,
  type ConstellationGroup,
  type ConstellationPart,
} from "../../playground/constellation.tsx"
import { NotificationSettingsLockup } from "./notification-settings.tsx"

type Drawing = {
  parts: ReadonlyArray<ConstellationPart>
  groups: ReadonlyArray<ConstellationGroup>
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
          <NotificationSettingsLockup
            state={state}
            anchors={{ card: 1, subject: 2, group: 3, label: 4, control: 5, reason: 6 }}
          />
        </div>
      }
    />
  )
}

function settingsDrawing(state: FixtureState): Drawing {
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
            note: "Every label shows; a bar the width of a switch and its word holds each switch's place",
          },
        ],
        groups: [],
      }
    case "loaded":
    case "partial":
    case "no-permission":
      return restDrawing(state)
  }
}

function restDrawing(state: "loaded" | "partial" | "no-permission"): Drawing {
  const canChange = state !== "no-permission"
  const parts: ReadonlyArray<ConstellationPart> = [
    {
      n: 1,
      name: "Card",
      depth: 0,
      note: "12px padding, a 10px radius, a hairline border; one record's settings",
    },
    { n: 2, name: "CardSubject", depth: 1, note: "Rank 1: the record's ID and name" },
    {
      n: 3,
      name: "fieldset",
      depth: 1,
      note: "The heading Email me when in Muted Ink; each label finishes its sentence",
    },
    {
      n: 4,
      name: "Field.Label",
      depth: 2,
      note: "Rank 1 of a setting: what turning it on does; a 44px row whose whole label toggles the switch",
    },
    {
      n: 5,
      name: "Switch",
      depth: 3,
      note: canChange
        ? "Rank 2: On or Off beside the track, at the row's right end"
        : "Read-only at full opacity; no hover or motion",
      specimen: <Switch aria-label="Switch specimen" defaultChecked readOnly={!canChange} />,
    },
    {
      n: 6,
      name: "Field.Description",
      depth: 2,
      note: "Why a locked setting cannot change, under its label in Muted Ink",
    },
    ...(canChange
      ? [
          {
            n: 7,
            name: "Switch pending",
            depth: 3,
            note: "The thumb turns into a spinner while the save runs; presses are ignored",
            specimen: <Switch aria-label="Pending switch specimen" checked pending />,
          },
          {
            n: 8,
            name: "Field.Error",
            depth: 2,
            note: "After a failed save: the switch goes back with a red edge, and this line says what failed and how to retry",
            specimen: (
              <span className="text-destructive text-label">
                Couldn't save because the connection dropped.
              </span>
            ),
          },
        ]
      : []),
  ]

  const groups: ReadonlyArray<ConstellationGroup> = [
    {
      title: "Subject",
      rank: 1,
      summary: "The record, and what each setting does",
      reveal: "always",
      links: [
        { part: 2, anchor: 2 },
        { part: 3, anchor: 3 },
        { part: 4, anchor: 4 },
      ],
    },
    {
      title: "Fact",
      rank: 2,
      summary: "Whether each setting is on, and why a locked one cannot change",
      reveal: "always",
      links: [
        { part: 5, anchor: 5 },
        { part: 6, anchor: 6 },
      ],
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
              { part: 7, anchor: 5 },
              { part: 8, anchor: 4 },
            ],
          },
        ]
      : []),
  ]

  return { parts, groups }
}

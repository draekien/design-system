import { Tick02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { type SampleLabel, sampleLabels } from "@workspace/fixtures/labels.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Chip, ChipAction, ChipName } from "@/components/chip.tsx"
import { cn } from "@/lib/cn.ts"
import { clipSpecimen } from "../experiments/clip-specimen.tsx"
import { LabelPicker, LabelPickerLockup } from "../lockups/label-picker/label-picker.tsx"
import { fieldEdge, hintText, recordLabels } from "../lockups/label-picker/label-picker-data.ts"
import { Constellation, type ConstellationPart, type Drawing } from "./constellation.tsx"
import type { CanvasOptions } from "./playground-search.ts"
import { StatesSection } from "./states-section.tsx"

/** The label picker lockup canvas: Quarterly access review's Labels field, or its States view. */
export function LabelPickerCanvas({ options }: { options: CanvasOptions }): React.ReactElement {
  return (
    <main className="p-4 sm:p-6">
      <h1 className="sr-only">Quarterly access review labels</h1>
      {options.view === "states" ? (
        <StatesView state={options.state} />
      ) : (
        <LabelPickerLockup state={options.state} />
      )}
    </main>
  )
}

function FieldDrawing({
  labels,
  removable,
  focused = false,
  typed,
  focusedChip,
}: {
  labels: ReadonlyArray<SampleLabel>
  removable: boolean
  focused?: boolean
  typed?: string
  focusedChip?: string
}) {
  return (
    <span
      className={cn(fieldEdge, "w-full", focused && "outline-2 outline-ring -outline-offset-1")}
    >
      {labels.map((label) => (
        <Chip
          key={label.name}
          shape="square"
          className={cn(focusedChip === label.name && "outline-2 outline-ring outline-offset-0")}
        >
          <ChipName>{label.name}</ChipName>
          <ChipAction
            label={`Remove ${label.name}`}
            tabIndex={-1}
            className={removable ? undefined : "invisible"}
          />
        </Chip>
      ))}
      <span
        className={cn(
          "min-w-24 flex-1 px-1 text-xs",
          typed === undefined && "text-muted-foreground"
        )}
      >
        {typed ?? "Add label…"}
      </span>
    </span>
  )
}

const fieldLabel = <span className="text-muted-foreground text-sm">Labels</span>

const hint = <p className="text-muted-foreground text-xs">{hintText}</p>

function ListDrawing({ labels }: { labels: ReadonlyArray<SampleLabel> }) {
  return (
    <div className="ml-1 flex w-max min-w-40 max-w-64 flex-col rounded-lg border bg-background p-1 text-sm shadow-popover">
      {labels.length === 0 ? (
        <p className="px-2 py-1.5 text-muted-foreground">No label matches what you typed.</p>
      ) : (
        labels.map((label, index) => (
          <div
            key={label.name}
            className={cn(
              "flex min-h-8 items-center gap-related rounded-sm px-2",
              index === 0 && "bg-muted"
            )}
          >
            <span className="flex size-4 items-center justify-center">
              {recordLabels.includes(label) ? (
                <HugeiconsIcon icon={Tick02Icon} className="size-4" />
              ) : null}
            </span>
            {label.name}
            {index === 0 && recordLabels.includes(label) ? (
              <span className="ml-auto text-muted-foreground text-xs">Remove</span>
            ) : null}
          </div>
        ))
      )}
    </div>
  )
}

function OpenFieldDrawing({
  list,
  children,
}: {
  list: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="grid w-full gap-1">
      {children}
      <div className="col-start-1 row-start-2 pt-1">{hint}</div>
      <div className="relative col-start-1 row-start-2">{list}</div>
    </div>
  )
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
    <div className={cn("flex w-80 max-w-full flex-col items-start gap-related", className)}>
      <p className="text-muted-foreground text-xs">{label}</p>
      {children}
    </div>
  )
}

const narrowSpecimens = [
  { label: "320px: the input wraps under the chips", width: "w-80" },
  { label: "240px: the chips wrap onto two lines", width: "w-60" },
] as const

function StatesView({ state }: { state: FixtureState }) {
  if (state !== "loaded") {
    return (
      <StatesSection title={stateTitle[state]} description={stateDescription[state]}>
        <LabelPickerLockup state={state} />
      </StatesSection>
    )
  }
  return (
    <div className="flex flex-col gap-12">
      <StatesSection
        title="Interaction states"
        description="The field at rest, with the pointer over it, while typing, and with a chip reached by the left arrow"
      >
        <div className="flex flex-wrap items-start gap-8">
          <Specimen label="At rest: the edge and Add label…">
            {fieldLabel}
            <FieldDrawing labels={recordLabels} removable={false} />
          </Specimen>
          <Specimen label="Pointer over the field: each remove button shows">
            {fieldLabel}
            <FieldDrawing labels={recordLabels} removable />
          </Specimen>
          <Specimen label="Typing comp: the list filters and highlights the first match">
            {fieldLabel}
            <OpenFieldDrawing list={<ListDrawing labels={[sampleLabels.compliance]} />}>
              <FieldDrawing labels={recordLabels} removable focused typed="comp" />
            </OpenFieldDrawing>
          </Specimen>
          <Specimen label="Down arrow: the highlighted tick says Remove">
            {fieldLabel}
            <OpenFieldDrawing list={<ListDrawing labels={Object.values(sampleLabels)} />}>
              <FieldDrawing labels={recordLabels} removable focused />
            </OpenFieldDrawing>
          </Specimen>
          <Specimen label="Left arrow from the input: the last chip takes focus">
            {fieldLabel}
            <FieldDrawing labels={recordLabels} removable focusedChip="Identity" />
            {hint}
          </Specimen>
          <Specimen label="Typing a name no label has">
            {fieldLabel}
            <OpenFieldDrawing list={<ListDrawing labels={[]} />}>
              <FieldDrawing labels={recordLabels} removable focused typed="xyz" />
            </OpenFieldDrawing>
          </Specimen>
          <Specimen label="No labels">
            <LabelPicker labels={[]} />
          </Specimen>
        </div>
      </StatesSection>
      <StatesSection
        title="Narrow widths"
        description="The chips wrap; on a touch screen wrapped lines sit 20px apart so no two remove buttons' hit areas overlap"
      >
        <div className="flex flex-wrap items-start gap-8">
          {narrowSpecimens.map((specimen) => (
            <Specimen key={specimen.label} label={specimen.label} className={specimen.width}>
              <LabelPicker labels={recordLabels} />
            </Specimen>
          ))}
        </div>
      </StatesSection>
    </div>
  )
}

const stateTitle: Readonly<Record<Exclude<FixtureState, "loaded">, string>> = {
  loading: "Loading",
  partial: "Partial",
  error: "Error",
  "no-permission": "No permission",
}

const stateDescription: Readonly<Record<Exclude<FixtureState, "loaded">, string>> = {
  loading: "The field draws a bar where each chip will be, at its loaded width",
  partial:
    "The record's labels load and can be removed; the label list failed, so a line says no label can be added, with Retry",
  error: "The field says Unavailable, what failed and Retry",
  "no-permission":
    "Two labels and +1 show with no input or remove button, and a sentence says who can change them and whom to ask",
}

/** The label picker drawn as its constellation: the field at rest with its parts around it. */
export function LabelPickerConstellation({ state }: { state: FixtureState }): React.ReactElement {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const drawing = labelPickerDrawing(state)
  return (
    <Constellation
      key={state}
      label="Label picker constellation"
      stage={stage}
      onStageChange={setStage}
      parts={drawing.parts.map(clipSpecimen)}
      groups={drawing.groups}
      centre={drawing.centre}
    />
  )
}

function labelPickerDrawing(state: FixtureState): Drawing {
  if (state !== "loaded") {
    return {
      parts: [
        {
          n: 1,
          name: stateTitle[state],
          depth: 0,
          note: stateDescription[state],
        },
      ],
      groups: [],
      centre: (
        <div data-anchor={1} className="w-96 bg-background">
          <LabelPickerLockup state={state} />
        </div>
      ),
    }
  }
  const security = sampleLabels.security
  const parts: ReadonlyArray<ConstellationPart> = [
    {
      n: 1,
      name: "Label",
      depth: 0,
      note: "Labels: names the field and the input",
    },
    {
      n: 2,
      name: "Combobox.InputGroup",
      depth: 0,
      note: "The field: a 3:1 edge, 10px corners and 4px around the chips",
    },
    {
      n: 3,
      name: "Chip (Combobox.Chip)",
      depth: 1,
      note: "One label as a square chip, 8px from the next",
      specimen: (
        <Chip shape="square">
          <ChipName>{security.name}</ChipName>
        </Chip>
      ),
    },
    {
      n: 4,
      name: "ChipName",
      depth: 2,
      note: "The label's word",
      specimen: <ChipName>{security.name}</ChipName>,
    },
    {
      n: 5,
      name: "ChipAction (Combobox.ChipRemove)",
      depth: 2,
      note: "Remove Security, in a tooltip; its space is kept at rest",
      specimen: (
        <Chip shape="square">
          <ChipName>{security.name}</ChipName>
          <ChipAction label={`Remove ${security.name}`} tabIndex={-1} />
        </Chip>
      ),
    },
    {
      n: 6,
      name: "Combobox.Input",
      depth: 1,
      note: "Add label…: typing filters the list and highlights the first match",
    },
    {
      n: 7,
      name: "Hint",
      depth: 0,
      note: "Says Backspace removes the last label; the input's description",
      specimen: hint,
    },
    {
      n: 8,
      name: "Combobox.Popup",
      depth: 0,
      note: "Every label, the record's ticked; picking one adds or removes it",
      specimen: <ListDrawing labels={Object.values(sampleLabels)} />,
    },
  ]
  return {
    parts,
    groups: [
      {
        title: "Fact",
        rank: 2,
        summary: "The record's labels, and the input inside the field that adds one",
        reveal: "always",
        links: [
          { part: 1, anchor: 1 },
          { part: 2, anchor: 2 },
          { part: 3, anchor: 3 },
          { part: 4, anchor: 3 },
          { part: 6, anchor: 6 },
        ],
      },
      {
        title: "Add and change",
        rank: 3,
        summary: "The list",
        reveal: "revealed",
        gesture: "Focus the input, then type or press the down arrow",
        links: [{ part: 8, anchor: 6 }],
      },
      {
        title: "Remove",
        rank: 4,
        summary: "The remove buttons, and the hint naming the keys that remove",
        reveal: "revealed",
        gesture: "Pointer over the field, or focus inside it; the hint shows on focus only",
        links: [
          { part: 5, anchor: 3 },
          { part: 7, anchor: 6 },
        ],
      },
    ],
    centre: (
      <div className="w-96 bg-background">
        <LabelPicker labels={recordLabels} anchors={{ label: 1, field: 2, chip: 3, input: 6 }} />
      </div>
    ),
  }
}

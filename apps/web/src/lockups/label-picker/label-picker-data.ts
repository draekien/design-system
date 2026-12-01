import { type SampleLabel, sampleRecordLabels } from "@workspace/fixtures/labels.ts"

export const recordId = "REC-104"

export const recordLabels: ReadonlyArray<SampleLabel> = sampleRecordLabels[recordId]

export const hintText = "Backspace removes the last label. Left arrow moves to the labels."

export const fieldEdge =
  "flex min-h-8.5 flex-wrap items-center gap-related rounded-lg border border-control-border p-1 pointer-coarse:gap-y-hit-coarse-gap"

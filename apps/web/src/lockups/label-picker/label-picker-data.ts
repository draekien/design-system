import { type SampleLabel, sampleRecordLabels } from "@workspace/fixtures/labels.ts"

export const recordId = "REC-104"

export const recordLabels: ReadonlyArray<SampleLabel> = sampleRecordLabels[recordId]

export const hintText = "Backspace removes the last label. Left arrow moves to the labels."

export const hintFooter = "-mx-1 mt-1 border-t px-3 pt-2 pb-1 text-muted-foreground text-xs"

export const fieldEdge =
  "flex min-h-8.5 items-center gap-related overflow-x-auto overflow-y-hidden scroll-px-1 rounded-lg border border-control-border p-1 [scrollbar-width:none] pointer-coarse:min-h-hit-coarse pointer-coarse:gap-hit-coarse-gap pointer-coarse:py-2.5"

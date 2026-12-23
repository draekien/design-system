import { type SampleLabel, sampleRecordLabels } from "@workspace/fixtures/labels.ts"

export const recordId = "REC-104"

export const recordLabels: ReadonlyArray<SampleLabel> = sampleRecordLabels[recordId]

export const hintText = "Backspace removes the last label. Left arrow moves to the labels."

export const hintFooter =
  "-mx-1 mt-1 border-t px-3 pt-2 pb-1 text-muted-foreground text-xs pointer-coarse:hidden"

export const fieldEdge =
  "flex min-h-8.5 rounded-lg border border-control-border pointer-coarse:min-h-hit-coarse"

export const fieldRow =
  "flex min-w-0 flex-1 items-center gap-related overflow-x-auto overflow-y-hidden scroll-px-8 motion-safe:scroll-smooth p-1 supports-[animation-timeline:scroll()]:scroll-fade-x supports-[animation-timeline:scroll()]:scroll-fade-8 [scrollbar-width:none] pointer-coarse:gap-hit-coarse-gap pointer-coarse:py-2.5"

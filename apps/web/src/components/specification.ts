import type * as React from "react"

export type NonEmpty<T> = readonly [T, ...Array<T>]

/** A value the page prints, with the class or style in the component's source that sets it. */
export type SourcedValue = { value: string; from: string | null }

export type AnatomyDetail = SourcedValue & { label: string }

export type AnatomyPartDoc = {
  name: string
  details: NonEmpty<AnatomyDetail>
}

/** A component's hand-written Specifications tab; a section with no list is left out. */
export type Specification = {
  anatomy?: { Drawing: React.ComponentType; parts: NonEmpty<AnatomyPartDoc> }
  /** Heads the first column of the Color table; `Variant` when left out. */
  colorColumn?: string
  /** One table for each kind of variant, headed by `by`, such as `Color`. */
  variants?: NonEmpty<{
    by: string
    rows: NonEmpty<{ name: string; use: string; Specimen: React.ComponentType }>
  }>
  configurations?: NonEmpty<{ setting: string; values: string; unavailable: string | null }>
  color?: NonEmpty<{
    name: string
    container: string | null
    label: string | null
    border: string | null
  }>
  states?: NonEmpty<{ name: string; change: string | null; Specimen: React.ComponentType }>
  measurements?: {
    columns: NonEmpty<string>
    rows: NonEmpty<{ name: string; cells: ReadonlyArray<SourcedValue | null> }>
  }
}

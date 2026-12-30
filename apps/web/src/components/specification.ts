import type * as React from "react"

export type NonEmpty<T> = readonly [T, ...Array<T>]

/** A value the page prints, with the class or style in the component's source that sets it. */
export type SourcedValue = { value: string; from: string | null }

/** A pixel value the page prints, with the class or style that sets it. */
export function px(value: number, from: string | null): SourcedValue {
  return { value: `${value}px`, from }
}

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
  /** Renames the Color table's columns for a component whose parts are not a container and a label. */
  colorParts?: { container?: string; label?: string; border?: string }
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
  /** Draws each state in a wider cell, for a component that fills its container. */
  wideStates?: boolean
  states?: NonEmpty<{ name: string; change: string | null; Specimen: React.ComponentType }>
  measurements?: {
    /** Heads the first column of the Measurements table; `Size` when left out. */
    heading?: string
    columns: NonEmpty<string>
    rows: NonEmpty<{ name: string; cells: ReadonlyArray<SourcedValue | null> }>
  }
}

/** A state the page draws, with the classes in the component's source that change its look. */
export type SourcedState = NonNullable<Specification["states"]>[number] & {
  from: ReadonlyArray<string>
}

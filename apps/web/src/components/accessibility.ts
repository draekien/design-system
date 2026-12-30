import type * as React from "react"
import type { NonEmpty } from "./specification.ts"

/** Two colours a reader has to tell apart, named by token. */
export type ContrastPair = {
  term: "Label" | "Text" | "Mark" | "Fill" | "Edge" | "Ring"
  foreground: string
  background: string
}

/** A live example of one point about interaction or style. */
export type AccessibilityExample = {
  Specimen: React.ComponentType
  text: string | null
  measures: ReadonlyArray<ContrastPair>
}

export type AccessibilityTopic = {
  title: string
  body: string
  examples: ReadonlyArray<AccessibilityExample>
}

/** An example with the role and the name or text assistive technology gets from it. */
export type LabelledExample = {
  /** An ARIA role, or `text` for content with no role, whose `name` is the text that is read. */
  role: React.AriaRole
  name: string
  Specimen: React.ComponentType
}

/** A component's hand-written Accessibility tab; one with nothing to press has no `keyboard`. */
export type Accessibility = {
  cases: NonEmpty<string>
  topics: NonEmpty<AccessibilityTopic>
  keyboard?: {
    keys: NonEmpty<{ keys: string; action: string }>
    notes: ReadonlyArray<string>
  }
  labelling: { body: string; examples: NonEmpty<LabelledExample> }
}

const sections = [
  { id: "use-cases", label: "Use cases" },
  { id: "interaction-style", label: "Interaction & style" },
  { id: "keyboard-navigation", label: "Keyboard navigation" },
  { id: "labelling-elements", label: "Labeling elements" },
] as const

export type AccessibilitySectionId = (typeof sections)[number]["id"]

/** The sections an Accessibility tab draws, in page order, as "On this page" entries. */
export function accessibilityNav({
  keyboard,
}: Accessibility): ReadonlyArray<(typeof sections)[number]> {
  return sections.filter(({ id }) => id !== "keyboard-navigation" || keyboard !== undefined)
}

import type * as React from "react"
import type { NonEmpty } from "./specification.ts"

/** Two colours a reader has to tell apart, named by token. */
export type ContrastPair = {
  term: "Label" | "Edge" | "Ring"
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
  /** A failure the component has today, with the issue that tracks its fix. */
  warning: { text: string; issue: number } | null
}

/** An example with the role and accessible name assistive technology gets from it. */
export type LabelledExample = {
  role: "button" | "link"
  name: string
  Specimen: React.ComponentType
}

/** A component's hand-written Accessibility tab. */
export type Accessibility = {
  cases: NonEmpty<string>
  topics: NonEmpty<AccessibilityTopic>
  keyboard: {
    keys: NonEmpty<{ keys: string; action: string }>
    notes: ReadonlyArray<string>
  }
  labelling: { body: string; examples: NonEmpty<LabelledExample> }
}

export const accessibilityNav = [
  { id: "use-cases", label: "Use cases" },
  { id: "interaction-style", label: "Interaction & style" },
  { id: "keyboard-navigation", label: "Keyboard navigation" },
  { id: "labelling-elements", label: "Labelling elements" },
] as const

export type AccessibilitySectionId = (typeof accessibilityNav)[number]["id"]

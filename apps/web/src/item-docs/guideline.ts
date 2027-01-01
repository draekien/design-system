import type * as React from "react"

export type Verdict = "do" | "dont" | "caution"

export const verdictWord: Readonly<Record<Verdict, string>> = {
  do: "Do",
  dont: "Don't",
  caution: "Caution",
}

export type GuidelineExample = {
  verdict: Verdict
  caption: string
  Specimen: React.ComponentType
}

export type GuidelineOption = { name: string; use: string; Specimen: React.ComponentType }

export type Guideline = {
  id: string
  title: string
  body: string | null
  /** A page named after the body, closing its sentence. */
  link?: { label: string; to: "/playground/getting-started" }
  options: ReadonlyArray<GuidelineOption>
  examples: ReadonlyArray<GuidelineExample>
}

/** A component's Guidelines tab: one topic per section, in page order. */
export type Guidelines = ReadonlyArray<Guideline>

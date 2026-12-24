import type * as React from "react"

const contentSections = ["specifications", "guidelines", "accessibility"] as const

type ContentSection = (typeof contentSections)[number]

export type ComponentSection = ContentSection | "code"

export type SectionContent = Readonly<
  Partial<Record<string, Partial<Record<ContentSection, React.ComponentType>>>>
>

export const sectionLabel: Readonly<Record<ComponentSection, string>> = {
  specifications: "Specifications",
  guidelines: "Guidelines",
  accessibility: "Accessibility",
  code: "Code",
}

/** What each component has written for its Specifications, Guidelines and Accessibility tabs, by item name. */
export const sectionContent: SectionContent = {}

/** The tabs a component's page has after Overview: each section it has content for, then Code. */
export function componentSections(
  name: string,
  content: SectionContent = sectionContent
): ReadonlyArray<ComponentSection> {
  return [...contentSections.filter((section) => content[name]?.[section] !== undefined), "code"]
}

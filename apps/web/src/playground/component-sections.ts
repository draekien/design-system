const contentSections = ["specifications", "guidelines", "accessibility"] as const

export type ContentSection = (typeof contentSections)[number]

export type ComponentSection = ContentSection | "code" | "changelog"

export type SectionPresence = Readonly<Partial<Record<string, ReadonlyArray<ContentSection>>>>

export const sectionLabel: Readonly<Record<ComponentSection, string>> = {
  specifications: "Specifications",
  guidelines: "Guidelines",
  accessibility: "Accessibility",
  code: "Code",
  changelog: "Changelog",
}

/** The content tabs each component has written, by item name. */
export const sectionPresence: SectionPresence = {
  button: ["specifications", "guidelines", "accessibility"],
  list: ["specifications", "guidelines", "accessibility"],
  table: ["specifications", "guidelines", "accessibility"],
  avatar: ["specifications", "guidelines", "accessibility"],
  "inline-item": ["specifications", "guidelines", "accessibility"],
  entity: ["specifications", "guidelines", "accessibility"],
  figure: ["specifications", "guidelines", "accessibility"],
  meter: ["specifications", "guidelines", "accessibility"],
  "relative-time": ["specifications", "guidelines", "accessibility"],
  popover: ["specifications", "guidelines", "accessibility"],
  "preview-card": ["specifications", "guidelines", "accessibility"],
  tooltip: ["specifications", "guidelines", "accessibility"],
  card: ["specifications", "guidelines", "accessibility"],
  checkbox: ["specifications", "guidelines", "accessibility"],
  chip: ["specifications", "guidelines", "accessibility"],
  spinner: ["specifications", "guidelines", "accessibility"],
  kbd: ["specifications", "guidelines", "accessibility"],
  label: ["specifications", "guidelines", "accessibility"],
  separator: ["specifications", "guidelines", "accessibility"],
  tabs: ["specifications", "guidelines", "accessibility"],
  switch: ["specifications", "guidelines", "accessibility"],
  toggle: ["specifications", "guidelines", "accessibility"],
  menu: ["specifications", "guidelines", "accessibility"],
  "toggle-group": ["specifications", "guidelines", "accessibility"],
  toast: ["specifications", "guidelines", "accessibility"],
  "selection-bar": ["specifications", "guidelines", "accessibility"],
}

/** The tabs a component's page has after Overview: each section it has content for, then Code and Changelog. */
export function componentSections(
  name: string,
  presence: SectionPresence = sectionPresence
): ReadonlyArray<ComponentSection> {
  return [
    ...contentSections.filter((section) => presence[name]?.includes(section)),
    "code",
    "changelog",
  ]
}

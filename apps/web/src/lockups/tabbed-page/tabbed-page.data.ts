export const viewNames = {
  overview: "Overview",
  guidelines: "Guidelines",
  usage: "Usage",
  changelog: "Changelog",
} as const

export type View = keyof typeof viewNames

export const guidelines = [
  "Give each surface one primary button.",
  "Start the label with a verb, such as Save invoice.",
  "Use a link to go to another page.",
] as const

export const usedOn = ["Invoice list", "Supplier page", "Payment approval"] as const

export const changelogNow = "2027-01-01T09:00:00Z"

export const changes = [
  { id: "disk", text: "A press spreads a disk from the pointer.", at: "2026-12-30T09:00:00Z" },
  { id: "bar", text: "A loading button draws a bar.", at: "2026-12-25T09:00:00Z" },
  { id: "link", text: "ButtonLink draws a link as a button.", at: "2026-12-11T09:00:00Z" },
  { id: "size", text: "Buttons are 44px high for touch.", at: "2026-11-20T09:00:00Z" },
] as const

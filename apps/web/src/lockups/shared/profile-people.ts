import { type SamplePerson, sampleRecordDetails } from "@workspace/fixtures/record-details.ts"

/** One person as their profile card shows them; no field holds real data. */
export type ProfilePerson = Readonly<{
  person: SamplePerson
  email: string
  team: string
  openRecords: number
  cover: string | null
  photo: string | null
}>

export const pictureBase = `${
  // biome-ignore lint/suspicious/noUndeclaredEnvVars: Vite derives BASE_URL from base, which turbo hashes through SITE_BASE_PATH
  import.meta.env.BASE_URL
}lockups/profile-card/`

export const ownerProfile: ProfilePerson = {
  person: sampleRecordDetails.owner,
  email: "mira.okafor@example.com",
  team: "Security",
  openRecords: 4,
  cover: `${pictureBase}cover-hills.svg`,
  photo: `${pictureBase}portrait.svg`,
}

export const assigneeProfile: ProfilePerson = {
  person: sampleRecordDetails.assignee,
  email: "jonas.lindqvist@example.com",
  team: "Compliance",
  openRecords: 7,
  cover: `${pictureBase}cover-grid.svg`,
  photo: null,
}

export const unreachableProfile: ProfilePerson = {
  ...assigneeProfile,
  cover: `${pictureBase}unreachable.svg`,
}

export const worstProfile: ProfilePerson = {
  person: {
    id: "usr_1030",
    name: "Maximilian Wolfeschlegelsteinhausen-Bergerdorff",
    initials: "MW",
    kind: "person",
    summary: "Governance, Risk and Compliance programme lead, Asia Pacific",
    profileUrl: "https://example.com/people/mw",
  },
  email: "maximilian.wolfeschlegelsteinhausen-bergerdorff@example.com",
  team: "Governance, Risk and Compliance leadership",
  openRecords: 1284,
  cover: null,
  photo: null,
}

function requireWatcher(name: string): SamplePerson {
  const watcher = sampleRecordDetails.watchers.find((person) => person.name === name)
  if (watcher === undefined) {
    throw new Error(`The record details fixture has no watcher named ${name}.`)
  }
  return watcher
}

export const shinyProfile: ProfilePerson = {
  person: requireWatcher("Kenji Takahashi"),
  email: "kenji.takahashi@example.com",
  team: "Support",
  openRecords: 2,
  cover: null,
  photo: null,
}

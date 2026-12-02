import { type SamplePerson, sampleRecordDetails } from "@workspace/fixtures/record-details.ts"

/** A person, team or organisation as the Entity lockup names them; no field holds real data. */
export type EntityPerson = Readonly<{
  person: SamplePerson
  team: string | null
  photo: string | null
}>

function requireTeam(): SamplePerson {
  const team = sampleRecordDetails.watchers.find((watcher) => watcher.kind === "team")
  if (team === undefined) {
    throw new Error("The record details fixture has no team among its watchers.")
  }
  return team
}

export const mira: EntityPerson = {
  person: sampleRecordDetails.owner,
  team: "Security team",
  photo: null,
}

export const securityTeam: EntityPerson = { person: requireTeam(), team: null, photo: null }

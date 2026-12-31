import {
  sampleRecordDetails as details,
  type SamplePerson,
} from "@workspace/fixtures/record-details.ts"

/** The people the lockup's details panel names. */
export const people: ReadonlyArray<{
  role: string
  person: SamplePerson
  team: string
  open: number
}> = [
  { role: "Owner", person: details.owner, team: "Security", open: 4 },
  { role: "Assignee", person: details.assignee, team: "Compliance", open: 7 },
]

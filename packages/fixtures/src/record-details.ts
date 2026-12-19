/** A sample record's priority, from most to least urgent. */
export const recordPriorities = ["Urgent", "High", "Medium", "Low"] as const

export type RecordPriority = (typeof recordPriorities)[number]

/** A synthetic person or team; no field holds real data. */
export type SamplePerson = {
  /** A stable id, passed as `seed` so their generated avatar and cover stay the same everywhere. */
  id: string
  name: string
  initials: string
  /** `"team"` for a team or organisation, drawn square; `"person"` for one person, drawn round. */
  kind: "person" | "team"
  /** One line about them, for example their team, as a hover card shows it. */
  summary: string
  profileUrl: string
}

/** The facts a record's details panel shows; no field holds real data. */
export type SampleRecordDetails = {
  /** The `id` of the record in `sampleRecords`. */
  recordId: string
  priority: RecordPriority
  owner: SamplePerson
  assignee: SamplePerson
  reviewers: ReadonlyArray<SamplePerson>
  watchers: ReadonlyArray<SamplePerson>
  workspace: string
  workspaceUrl: string
  /** Who may open the workspace, or `null` when everyone in the organisation may. */
  workspaceRestrictedTo: string | null
  policyTitle: string
  policyUrl: string
  /** The absolute due date, for example `"22 Oct 2026"`. */
  dueAt: string
}

function person(id: string, name: string, initials: string, summary: string): SamplePerson {
  return {
    id,
    name,
    initials,
    kind: "person",
    summary,
    profileUrl: `https://example.com/people/${initials.toLowerCase()}`,
  }
}

const mira = person("usr_1000", "Mira Okafor", "MO", "Security lead")
const jonas = person("usr_1015", "Jonas Lindqvist", "JL", "Compliance")
const aisha = person("usr_1014", "Aisha Rahman", "AR", "Procurement")
const sofia = person("usr_1003", "Sofia Duarte", "SD", "Platform")

/** The details of REC-104, "Quarterly access review". */
export const sampleRecordDetails: SampleRecordDetails = {
  recordId: "REC-104",
  priority: "High",
  owner: mira,
  assignee: jonas,
  reviewers: [jonas, aisha, sofia],
  watchers: [
    mira,
    {
      id: "team_1000",
      name: "Security team",
      initials: "ST",
      kind: "team",
      summary: "6 members",
      profileUrl: "https://example.com/teams/security",
    },
    aisha,
    sofia,
    person("usr_1027", "Kenji Takahashi", "KT", "Support"),
    person("usr_1085", "Nadia Benali", "NB", "Finance"),
  ],
  workspace: "Billing",
  workspaceUrl: "https://example.com/workspaces/billing",
  workspaceRestrictedTo: "the Security team",
  policyTitle: "Access policy",
  policyUrl: "https://example.com/access-policy",
  dueAt: "22 Oct 2026",
}

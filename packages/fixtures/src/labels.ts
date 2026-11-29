/** A synthetic label a record can carry; no field holds real data. */
export type SampleLabel = {
  name: string
  /** One line on what the label marks, for its hover card. */
  description: string
}

/** The labels the sample records carry. */
export const sampleLabels = {
  security: { name: "Security", description: "Access, secrets and the controls around them" },
  audit: { name: "Audit", description: "Evidence an external auditor asks for" },
  identity: { name: "Identity", description: "Accounts, roles and sign-in" },
  compliance: { name: "Compliance", description: "Obligations from a law or a contract" },
  procurement: { name: "Procurement", description: "Buying from and renewing with vendors" },
  incident: { name: "Incident", description: "Follow-up work after an outage" },
} as const satisfies Readonly<Record<string, SampleLabel>>

/** The labels on each sample record, by record ID, in the order the record lists them. */
export const sampleRecordLabels: Readonly<Record<string, ReadonlyArray<SampleLabel>>> = {
  "REC-104": [sampleLabels.security, sampleLabels.audit, sampleLabels.identity],
  "REC-103": [sampleLabels.compliance, sampleLabels.audit],
  "REC-102": [sampleLabels.procurement],
  "REC-101": [
    sampleLabels.incident,
    sampleLabels.security,
    sampleLabels.audit,
    sampleLabels.compliance,
  ],
}

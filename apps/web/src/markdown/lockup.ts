import type { LockupDocs } from "../components/item-docs.ts"
import { comparisonTableLockupDocs } from "../lockups/comparison-table/comparison-table.docs.ts"
import { comparisonTableRules } from "../lockups/comparison-table/comparison-table-rules.ts"
import { detailsPanelLockupDocs } from "../lockups/details-panel/details-panel.docs.ts"
import { detailsPanelRules } from "../lockups/details-panel/details-panel-rules.ts"
import { labelPickerDocs } from "../lockups/label-picker/label-picker.docs.ts"
import { labelPickerRules } from "../lockups/label-picker/label-picker-rules.ts"
import type { Lockup } from "../lockups/lockups.ts"
import { metricCardDocs } from "../lockups/metric-card/metric-card.docs.ts"
import { notificationSettingsDocs } from "../lockups/notification-settings/notification-settings.docs.ts"
import { notificationSettingsRules } from "../lockups/notification-settings/notification-settings-rules.ts"
import { peoplePanelLockupDocs } from "../lockups/people-panel/people-panel.docs.ts"
import { peoplePanelRules } from "../lockups/people-panel/people-panel-rules.ts"
import { profileCardDocs } from "../lockups/profile-card/profile-card.docs.ts"
import {
  metricCardRules,
  profileCardRules,
  recordCardRules,
  summaryCardRules,
} from "../lockups/record-card/card-rules.ts"
import { recordCardDocs } from "../lockups/record-card/record-card.docs.ts"
import { recordLabelsLockupDocs } from "../lockups/record-labels/record-labels.docs.ts"
import { recordLabelsRules } from "../lockups/record-labels/record-labels-rules.ts"
import { recordsDataset } from "../lockups/record-list/datasets.tsx"
import { listCode } from "../lockups/record-list/list-code.ts"
import { recordListLockupDocs } from "../lockups/record-list/record-list.docs.ts"
import { recordListRules } from "../lockups/record-list/record-list-rules.ts"
import { summaryCardDocs } from "../lockups/summary-card/summary-card.docs.ts"
import { groupRules, servesLabel, visitsLabel } from "../playground/rule-groups.ts"
import type { Rule } from "../playground/rule-notes.tsx"
import { composition, examples, usage } from "./docs.ts"
import { document, list, table } from "./format.ts"
import { lockupFile, type SourceFile, sourceSection } from "./lockup-source.ts"

const content: Readonly<
  Record<
    string,
    { docs: LockupDocs; rules: ReadonlyArray<Rule<string>>; main: () => SourceFile } | undefined
  >
> = {
  "comparison-table": {
    docs: comparisonTableLockupDocs,
    rules: comparisonTableRules,
    main: () => lockupFile("lockups/comparison-table/table-lockup.tsx"),
  },
  "details-panel": {
    docs: detailsPanelLockupDocs,
    rules: detailsPanelRules,
    main: () => lockupFile("lockups/details-panel/details-panel.tsx"),
  },
  "label-picker": {
    docs: labelPickerDocs,
    rules: labelPickerRules,
    main: () => lockupFile("lockups/label-picker/label-picker.tsx"),
  },
  "metric-card": {
    docs: metricCardDocs,
    rules: metricCardRules,
    main: () => lockupFile("lockups/metric-card/metric-card.tsx"),
  },
  "notification-settings": {
    docs: notificationSettingsDocs,
    rules: notificationSettingsRules,
    main: () => lockupFile("lockups/notification-settings/notification-settings.tsx"),
  },
  "people-panel": {
    docs: peoplePanelLockupDocs,
    rules: peoplePanelRules,
    main: () => lockupFile("lockups/people-panel/people-panel.tsx"),
  },
  "profile-card": {
    docs: profileCardDocs,
    rules: profileCardRules,
    main: () => lockupFile("lockups/profile-card/profile-card.tsx"),
  },
  "record-card": {
    docs: recordCardDocs,
    rules: recordCardRules,
    main: () => lockupFile("lockups/record-card/record-card.tsx"),
  },
  "record-labels": {
    docs: recordLabelsLockupDocs,
    rules: recordLabelsRules,
    main: () => lockupFile("lockups/record-labels/label-list.tsx"),
  },
  "record-list": {
    docs: recordListLockupDocs,
    rules: recordListRules,
    main: () => ({
      path: `lockups/record-list/${recordsDataset.noun}.tsx`,
      code: listCode(recordsDataset, new Set()),
    }),
  },
  "summary-card": {
    docs: summaryCardDocs,
    rules: summaryCardRules,
    main: () => lockupFile("lockups/summary-card/summary-card.tsx"),
  },
}

export function lockupPage({ name, title, description, story }: Lockup): string {
  const written = content[name]
  if (written === undefined) {
    throw new Error(`No docs and rules for the ${name} lockup in markdown/lockup.ts.`)
  }
  const { docs, rules, main } = written
  return document(
    `# ${title}`,
    description,
    "## Story",
    list([
      `Who: ${story.who}`,
      `Situation: ${story.situation}`,
      `Primary action: ${story.primaryAction.action}`,
      `Never needs: ${story.neverNeeds.join("; ")}`,
    ]),
    table(
      ["Goal", "Brought by"],
      story.goals.map(({ goal, visits }) => [goal, visitsLabel[visits]])
    ),
    usage(docs.usage),
    "## Composition",
    composition(docs.composition),
    examples(docs.examples),
    sourceSection(
      main(),
      docs.examples.map((example) => ({
        path: `lockups/${name}/${example.name}.tsx`,
        code: example.source,
      }))
    ),
    "## Rules",
    ...groupRules(rules, story).flatMap((group) => [
      `### ${servesLabel(group.serves)}`,
      list(group.rules.map(({ rule }) => rule)),
    ])
  )
}

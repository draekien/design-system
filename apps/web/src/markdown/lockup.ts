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
import type { Rule } from "../playground/rule-notes.tsx"
import { composition, examples, usage } from "./docs.ts"
import { document } from "./format.ts"
import { lockupMain } from "./lockup-mains.ts"
import { type MainSource, sourceFile, sourceSection } from "./lockup-source.ts"
import { rulesSection, storySection } from "./story.ts"

const content: Readonly<
  Record<
    string,
    | {
        docs: LockupDocs
        rules: ReadonlyArray<Rule<string>>
      }
    | undefined
  >
> = {
  "comparison-table": {
    docs: comparisonTableLockupDocs,
    rules: comparisonTableRules,
  },
  "details-panel": {
    docs: detailsPanelLockupDocs,
    rules: detailsPanelRules,
  },
  "label-picker": {
    docs: labelPickerDocs,
    rules: labelPickerRules,
  },
  "metric-card": {
    docs: metricCardDocs,
    rules: metricCardRules,
  },
  "notification-settings": {
    docs: notificationSettingsDocs,
    rules: notificationSettingsRules,
  },
  "people-panel": {
    docs: peoplePanelLockupDocs,
    rules: peoplePanelRules,
  },
  "profile-card": {
    docs: profileCardDocs,
    rules: profileCardRules,
  },
  "record-card": {
    docs: recordCardDocs,
    rules: recordCardRules,
  },
  "record-labels": {
    docs: recordLabelsLockupDocs,
    rules: recordLabelsRules,
  },
  "record-list": {
    docs: recordListLockupDocs,
    rules: recordListRules,
  },
  "summary-card": {
    docs: summaryCardDocs,
    rules: summaryCardRules,
  },
}

function mainSource(name: string): MainSource {
  const path = lockupMain(name)
  return path === null ? { path, code: listCode(recordsDataset, new Set()) } : sourceFile(path)
}

export function lockupPage({ name, title, description, story }: Lockup): string {
  const written = content[name]
  if (written === undefined) {
    throw new Error(`No docs and rules for the ${name} lockup in markdown/lockup.ts.`)
  }
  const { docs, rules } = written
  return document(
    `# ${title}`,
    description,
    storySection(story),
    usage(docs.usage),
    "## Composition",
    composition(docs.composition),
    examples(docs.examples),
    sourceSection(
      mainSource(name),
      docs.examples.map((example) => ({
        path: `lockups/${name}/${example.name}.tsx`,
        code: example.source,
      }))
    ),
    rulesSection(rules, story)
  )
}

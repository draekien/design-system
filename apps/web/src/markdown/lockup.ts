import type { LockupDocs } from "../item-docs/item-docs.ts"
import { comparisonTableLockupDocs } from "../lockups/comparison-table/comparison-table.docs.ts"
import { comparisonTableRules } from "../lockups/comparison-table/comparison-table.rules.ts"
import { detailsPanelLockupDocs } from "../lockups/details-panel/details-panel.docs.ts"
import { detailsPanelRules } from "../lockups/details-panel/details-panel.rules.ts"
import { labelPickerDocs } from "../lockups/label-picker/label-picker.docs.ts"
import { labelPickerRules } from "../lockups/label-picker/label-picker.rules.ts"
import type { Lockup } from "../lockups/lockups.ts"
import { metricCardDocs } from "../lockups/metric-card/metric-card.docs.ts"
import { metricCardRules } from "../lockups/metric-card/metric-card.rules.ts"
import { notificationSettingsDocs } from "../lockups/notification-settings/notification-settings.docs.ts"
import { notificationSettingsRules } from "../lockups/notification-settings/notification-settings.rules.ts"
import { peoplePanelLockupDocs } from "../lockups/people-panel/people-panel.docs.ts"
import { peoplePanelRules } from "../lockups/people-panel/people-panel.rules.ts"
import { profileCardDocs } from "../lockups/profile-card/profile-card.docs.ts"
import { profileCardRules } from "../lockups/profile-card/profile-card.rules.ts"
import { recordCardDocs } from "../lockups/record-card/record-card.docs.ts"
import { recordCardRules } from "../lockups/record-card/record-card.rules.ts"
import { recordLabelsLockupDocs } from "../lockups/record-labels/record-labels.docs.ts"
import { recordLabelsRules } from "../lockups/record-labels/record-labels.rules.ts"
import { listCode } from "../lockups/record-list/list-code.ts"
import { recordListLockupDocs } from "../lockups/record-list/record-list.docs.ts"
import { recordListRules } from "../lockups/record-list/record-list.rules.ts"
import { recordsDataset } from "../lockups/shared/datasets.tsx"
import { summaryCardDocs } from "../lockups/summary-card/summary-card.docs.ts"
import { summaryCardRules } from "../lockups/summary-card/summary-card.rules.ts"
import { tabbedPageDocs } from "../lockups/tabbed-page/tabbed-page.docs.ts"
import { tabbedPageRules } from "../lockups/tabbed-page/tabbed-page.rules.ts"
import type { Rule } from "../playground/rule-notes.tsx"
import { composition, examples, usage } from "./docs.ts"
import { document } from "./format.ts"
import { lockupMain } from "./lockup-mains.ts"
import { type MainSource, sourceFile, sourceSection } from "./lockup-source.ts"
import { rulesSection } from "./rules.ts"

const content: Readonly<
  Record<
    string,
    | {
        docs: LockupDocs
        rules: ReadonlyArray<Rule>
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
  "tabbed-page": {
    docs: tabbedPageDocs,
    rules: tabbedPageRules,
  },
}

function mainSource(name: string): MainSource {
  const path = lockupMain(name)
  return path === null ? { path, code: listCode(recordsDataset, new Set()) } : sourceFile(path)
}

export function lockupPage({ name, title, description }: Lockup): string {
  const written = content[name]
  if (written === undefined) {
    throw new Error(`No docs and rules for the ${name} lockup in markdown/lockup.ts.`)
  }
  const { docs, rules } = written
  return document(
    `# ${title}`,
    description,
    usage(docs.usage),
    "## Composition",
    composition(docs.composition),
    examples(docs.examples),
    sourceSection(
      mainSource(name),
      docs.examples.map((example) => ({
        path: `lockups/${name}/${name}.${example.name.slice(name.length + 1)}.example.tsx`,
        code: example.source,
      }))
    ),
    rulesSection(rules)
  )
}

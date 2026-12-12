import type * as React from "react"
import { requireSource } from "../components/item-docs.ts"
import {
  metricCardLockup,
  notificationSettingsLockup,
  profileCardLockup,
  recordCardLockup,
  summaryCardLockup,
} from "../lockups/lockups.ts"
import { metricCardDocs } from "../lockups/metric-card/metric-card.docs.ts"
import { MetricCardConstellation } from "../lockups/metric-card/metric-card-drawing.tsx"
import { notificationSettingsDocs } from "../lockups/notification-settings/notification-settings.docs.ts"
import { NotificationSettingsConstellation } from "../lockups/notification-settings/notification-settings-drawing.tsx"
import { notificationSettingsRules } from "../lockups/notification-settings/notification-settings-rules.ts"
import { profileCardDocs } from "../lockups/profile-card/profile-card.docs.ts"
import { ProfileCardConstellation } from "../lockups/profile-card/profile-card-drawing.tsx"
import {
  metricCardRules,
  profileCardRules,
  recordCardRules,
  summaryCardRules,
} from "../lockups/record-card/card-rules.ts"
import { recordCardDocs } from "../lockups/record-card/record-card.docs.ts"
import { RecordCardConstellation } from "../lockups/record-card/record-card-drawing.tsx"
import { summaryCardDocs } from "../lockups/summary-card/summary-card.docs.ts"
import { SummaryCardConstellation } from "../lockups/summary-card/summary-card-drawing.tsx"
import type { CardKind } from "./card-canvas.tsx"
import { LockupPage } from "./lockup-page.tsx"
import type { PlaygroundSearch } from "./playground-search.ts"

const sources = import.meta.glob<string>(
  [
    "../lockups/record-card/record-card.tsx",
    "../lockups/summary-card/summary-card.tsx",
    "../lockups/metric-card/metric-card.tsx",
    "../lockups/profile-card/profile-card.tsx",
    "../lockups/notification-settings/notification-settings.tsx",
    "./card-canvas.tsx",
  ],
  { query: "?raw", import: "default", eager: true }
)

const statesCode = {
  code: requireSource(sources, "./card-canvas.tsx"),
  fileName: "card-canvas.tsx",
}

const pages = {
  record: {
    lockup: recordCardLockup,
    canvas: "/canvas/lockups/record-card",
    Constellation: RecordCardConstellation,
    docs: recordCardDocs,
    rules: recordCardRules,
  },
  summary: {
    lockup: summaryCardLockup,
    canvas: "/canvas/lockups/summary-card",
    Constellation: SummaryCardConstellation,
    docs: summaryCardDocs,
    rules: summaryCardRules,
  },
  metric: {
    lockup: metricCardLockup,
    canvas: "/canvas/lockups/metric-card",
    Constellation: MetricCardConstellation,
    docs: metricCardDocs,
    rules: metricCardRules,
  },
  profile: {
    lockup: profileCardLockup,
    canvas: "/canvas/lockups/profile-card",
    Constellation: ProfileCardConstellation,
    docs: profileCardDocs,
    rules: profileCardRules,
  },
  notification: {
    lockup: notificationSettingsLockup,
    canvas: "/canvas/lockups/notification-settings",
    Constellation: NotificationSettingsConstellation,
    docs: notificationSettingsDocs,
    rules: notificationSettingsRules,
  },
} as const

/** A card lockup's playground page. */
export function CardPage({
  card,
  search,
  onSearchChange,
}: {
  card: CardKind
  search: PlaygroundSearch
  onSearchChange: (patch: Partial<PlaygroundSearch>) => void
}): React.ReactElement {
  const page = pages[card]
  return (
    <LockupPage
      lockup={page.lockup}
      canvas={page.canvas}
      search={search}
      lockupCode={{
        code: requireSource(sources, `../lockups/${page.lockup.name}/${page.lockup.name}.tsx`),
        fileName: `${page.lockup.name}.tsx`,
      }}
      statesCode={statesCode}
      constellation={<page.Constellation state={search.state} />}
      docs={page.docs}
      rules={page.rules}
      controls={null}
      onSearchChange={onSearchChange}
    />
  )
}

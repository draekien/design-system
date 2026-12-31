import type * as React from "react"
import { RelativeTime } from "@/components/relative-time.tsx"

export function RelativeTimeLocale(): React.ReactElement {
  return (
    <div className="flex flex-col gap-2 text-sm">
      <span>
        Paid{" "}
        <RelativeTime dateTime="2026-10-15T09:12:00Z" now="2026-10-15T11:12:00Z" locale="en-AU" />
      </span>
      <span lang="de">
        Bezahlt{" "}
        <RelativeTime dateTime="2026-10-15T09:12:00Z" now="2026-10-15T11:12:00Z" locale="de" />
      </span>
      <span lang="ja">
        支払済み{" "}
        <RelativeTime dateTime="2026-10-15T09:12:00Z" now="2026-10-15T11:12:00Z" locale="ja" />
      </span>
    </div>
  )
}

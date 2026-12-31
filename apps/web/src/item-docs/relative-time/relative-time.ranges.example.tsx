import type * as React from "react"
import { RelativeTime } from "@/components/relative-time.tsx"

const now = "2026-10-15T11:12:00Z"

export function RelativeTimeRanges(): React.ReactElement {
  return (
    <div className="flex flex-col gap-2 text-sm">
      <span>
        Updated <RelativeTime dateTime="2026-10-15T11:02:00Z" now={now} />
      </span>
      <span>
        Paid <RelativeTime dateTime="2026-10-13T11:12:00Z" now={now} />
      </span>
      <span>
        Renewed <RelativeTime dateTime="2026-09-17T11:12:00Z" now={now} />
      </span>
      <span>
        Due <RelativeTime dateTime="2026-10-22T11:12:00Z" now={now} />
      </span>
    </div>
  )
}

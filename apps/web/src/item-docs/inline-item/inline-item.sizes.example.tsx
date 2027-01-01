import {
  ArrowUpRight01Icon,
  Calendar03Icon,
  Clock01Icon,
  File02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"

export function InlineItemSizes(): React.ReactElement {
  return (
    <div className="flex flex-col gap-section">
      <p className="flex flex-wrap gap-x-section text-muted-foreground">
        <InlineItem size="sm">
          <InlineItemMedia>
            <HugeiconsIcon icon={UserGroupIcon} />
          </InlineItemMedia>
          <InlineItemLabel>Platform</InlineItemLabel>
        </InlineItem>
        <InlineItem size="sm">
          <InlineItemMedia>
            <HugeiconsIcon icon={Clock01Icon} />
          </InlineItemMedia>
          <InlineItemLabel>Updated 2 hours ago</InlineItemLabel>
        </InlineItem>
      </p>
      <dl className="grid grid-cols-[max-content_minmax(0,1fr)] items-center gap-x-related gap-y-run [&_dd]:flex [&_dd]:min-w-0 [&_dt]:text-muted-foreground [&_dt]:text-xs">
        <dt>Due</dt>
        <dd>
          <InlineItem size="md">
            <InlineItemMedia>
              <HugeiconsIcon icon={Calendar03Icon} />
            </InlineItemMedia>
            <InlineItemLabel>15 Nov 2026</InlineItemLabel>
          </InlineItem>
        </dd>
        <dt>Policy</dt>
        <dd>
          <InlineItem
            size="md"
            render={
              <a
                href="https://example.com/policies/data-retention"
                target="_blank"
                rel="noreferrer"
              />
            }
          >
            <InlineItemMedia>
              <HugeiconsIcon icon={File02Icon} />
            </InlineItemMedia>
            <InlineItemLabel>Data retention policy</InlineItemLabel>
            <InlineItemMedia label=", opens in a new tab">
              <HugeiconsIcon icon={ArrowUpRight01Icon} />
            </InlineItemMedia>
          </InlineItem>
        </dd>
      </dl>
    </div>
  )
}

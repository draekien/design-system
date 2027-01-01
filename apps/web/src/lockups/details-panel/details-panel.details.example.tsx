import {
  ArrowUpRight01Icon,
  Calendar03Icon,
  File02Icon,
  Folder01Icon,
  SquareLock02Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

export function DetailsExample(): React.ReactElement {
  const titleId = React.useId()
  return (
    <section
      aria-labelledby={titleId}
      className="flex w-80 max-w-full flex-col gap-section rounded-lg border bg-card p-3 text-card-foreground"
    >
      <h2 id={titleId} className="font-medium text-sm">
        Rotate audit log keys
      </h2>
      <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-related gap-y-run [&_dd]:flex [&_dd]:min-w-0 [&_dt]:text-muted-foreground [&_dt]:text-xs">
        <dt>Workspace</dt>
        <dd>
          <PreviewCard>
            <InlineItem
              size="md"
              render={<PreviewCardTrigger render={<a href="#workspace-legal" />} />}
            >
              <InlineItemMedia>
                <HugeiconsIcon icon={Folder01Icon} />
              </InlineItemMedia>
              <InlineItemLabel>Legal</InlineItemLabel>
              <InlineItemMedia label=", restricted">
                <HugeiconsIcon icon={SquareLock02Icon} />
              </InlineItemMedia>
            </InlineItem>
            <PreviewCardContent>
              <CardSubject>
                <CardName>Legal workspace</CardName>
                <CardDescription>Restricted: only the Legal team can open it.</CardDescription>
              </CardSubject>
            </PreviewCardContent>
          </PreviewCard>
        </dd>
        <dt>Policy</dt>
        <dd>
          <InlineItem
            size="md"
            render={
              <a
                href="https://example.com/policies/key-rotation"
                target="_blank"
                rel="noreferrer"
              />
            }
          >
            <InlineItemMedia>
              <HugeiconsIcon icon={File02Icon} />
            </InlineItemMedia>
            <InlineItemLabel>Key rotation policy</InlineItemLabel>
            <InlineItemMedia label=", opens in a new tab">
              <HugeiconsIcon icon={ArrowUpRight01Icon} />
            </InlineItemMedia>
          </InlineItem>
        </dd>
        <dt>Due</dt>
        <dd>
          <InlineItem size="md">
            <InlineItemMedia>
              <HugeiconsIcon icon={Calendar03Icon} />
            </InlineItemMedia>
            <InlineItemLabel>15 Nov 2026</InlineItemLabel>
          </InlineItem>
        </dd>
      </dl>
    </section>
  )
}

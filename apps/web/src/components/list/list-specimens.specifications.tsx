import { File01Icon, Link01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  ListRow,
  ListRowAction,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowPeek,
  ListRowSelect,
} from "@/components/list.tsx"
import { RelativeTime } from "@/components/relative-time.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import {
  Frame,
  Money,
  Peek,
  RecordLink,
  Select,
  State,
  StateMedia,
} from "./list-parts.specifications.tsx"

export function Cell({ children }: { children: React.ReactNode }): React.ReactElement {
  return <Frame className="w-72 max-w-full">{children}</Frame>
}

export function IconMedia(): React.ReactElement {
  return (
    <Cell>
      <ListRow>
        <RecordLink
          name="Harbour Print"
          media={
            <ListRowMedia variant="icon" label="Invoice">
              <HugeiconsIcon icon={File01Icon} />
            </ListRowMedia>
          }
        />
      </ListRow>
    </Cell>
  )
}

export function DefaultMedia(): React.ReactElement {
  return (
    <Cell>
      <ListRow>
        <RecordLink name="Harbour Print" media={<StateMedia name="In review" fill="half" />} />
      </ListRow>
    </Cell>
  )
}

export function Missing({ missing }: { missing: "unavailable" | "hidden" }): React.ReactElement {
  return (
    <Cell>
      <ListRow>
        <RecordLink code="INV-2042" name="Northside">
          <ListRowFact missing={missing} />
        </RecordLink>
      </ListRow>
    </Cell>
  )
}

export function Narrow({ narrow }: { narrow: "keep" | "abbreviate" | "hide" }): React.ReactElement {
  return (
    <Cell>
      <ListRow>
        <RecordLink name="Harbour Print">
          <ListRowFact narrow={narrow}>
            <RelativeTime dateTime="2026-10-01T09:00:00Z" now="2026-10-15T09:00:00Z" />
          </ListRowFact>
        </RecordLink>
      </ListRow>
    </Cell>
  )
}

export function StateRow({
  className,
  selected,
  peeked,
}: {
  className?: string
  selected?: boolean
  peeked?: boolean
}): React.ReactElement {
  return (
    <Frame>
      <ListRow selected={selected} peeked={peeked} className={className}>
        <Select checked={selected} />
        <RecordLink name="Harbour Print">
          <ListRowFact>
            <Money value={840} />
          </ListRowFact>
        </RecordLink>
        <Peek expanded={peeked} />
      </ListRow>
    </Frame>
  )
}

export function ListAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <ListRow
        render={<div data-anatomy-box />}
        className="border bg-background hover:bg-background max-sm:px-1"
      >
        <AnatomyPart n={2} side="up" className="h-6! w-6 justify-center">
          <ListRowSelect label="Select" checked />
        </AnatomyPart>
        <ListRowLink render={<span />} className="flex-none sm:gap-6">
          <AnatomyPart n={3} side="down">
            <ListRowMedia className="mr-1 sm:mr-4">
              <State name="In review" fill="half" />
            </ListRowMedia>
          </AnatomyPart>
          <AnatomyPart n={4} side="up">
            <ListRowId className="max-sm:min-w-0 max-sm:pr-0">2041</ListRowId>
          </AnatomyPart>
          <AnatomyPart n={5} side="down">
            <ListRowName className="max-sm:min-w-0">Harbour</ListRowName>
          </AnatomyPart>
          <AnatomyPart n={6} side="up" className="sm:ms-6">
            <ListRowFact>
              <Money value={840} />
            </ListRowFact>
          </AnatomyPart>
        </ListRowLink>
        <AnatomyPart n={7} side="down" className="ms-1 sm:ms-6">
          <ListRowPeek label="Peek" className="visible ml-0" />
        </AnatomyPart>
        <AnatomyPart n={8} side="up" className="ms-1 sm:ms-6">
          <ListRowAction label="Copy link" className="ms-0 opacity-100">
            <HugeiconsIcon icon={Link01Icon} />
          </ListRowAction>
        </AnatomyPart>
      </ListRow>
    </AnatomyContainer>
  )
}

import { PencilEdit02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  ListRow,
  ListRowAction,
  ListRowFact,
  ListRowLink,
  ListRowLoading,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { RelativeTime } from "@/components/relative-time.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/table.tsx"
import { invoices, revealed } from "./list-data.specifications.tsx"
import { Group } from "./list-groups.specifications.tsx"
import { Frame, Money, RecordLink, StateMedia } from "./list-parts.specifications.tsx"

export function Invoices(): React.ReactElement {
  return (
    <Frame>
      {invoices.map((invoice) => (
        <ListRow key={invoice.id}>
          <RecordLink name={invoice.name}>
            <ListRowFact>{invoice.state}</ListRowFact>
            <ListRowFact>
              <Money value={invoice.due} />
            </ListRowFact>
          </RecordLink>
        </ListRow>
      ))}
    </Frame>
  )
}

export function ComparedList(): React.ReactElement {
  return (
    <Frame>
      {invoices.map((invoice) => (
        <ListRow key={invoice.id}>
          <RecordLink name={invoice.name}>
            <ListRowFact>
              <Money value={invoice.due} />
            </ListRowFact>
            <ListRowFact>
              <Money value={invoice.paid} />
            </ListRowFact>
          </RecordLink>
        </ListRow>
      ))}
    </Frame>
  )
}

export function ComparedTable(): React.ReactElement {
  return (
    <div className="w-full min-w-0">
      <Table layout="comparison">
        <TableCaption className="sr-only">Invoice amounts</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead align="end">Due</TableHead>
            <TableHead align="end">Paid</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableHead>{invoice.name}</TableHead>
              <TableCell align="end">
                <Money value={invoice.due} />
              </TableCell>
              <TableCell align="end">
                <Money value={invoice.paid} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export function MixedOrder(): React.ReactElement {
  return (
    <Frame>
      <ListRow>
        <RecordLink name="Harbour Print">
          <ListRowFact>Overdue</ListRowFact>
          <ListRowFact>
            <Money value={840} />
          </ListRowFact>
        </RecordLink>
      </ListRow>
      <ListRow>
        <RecordLink name="Northside">
          <ListRowFact>
            <Money value={90} />
          </ListRowFact>
          <ListRowFact>Sent</ListRowFact>
        </RecordLink>
      </ListRow>
    </Frame>
  )
}

export function OneStatePicture(): React.ReactElement {
  return (
    <Frame>
      <ListRow>
        <RecordLink name="Harbour Print" media={<StateMedia name="Overdue" fill="half" />}>
          <ListRowFact>
            <Money value={840} />
          </ListRowFact>
        </RecordLink>
      </ListRow>
    </Frame>
  )
}

export function EveryField(): React.ReactElement {
  return (
    <Frame>
      <ListRow>
        <RecordLink name="Harbour Print Company Pty Ltd">
          <ListRowFact>Priya Shah</ListRowFact>
          <ListRowFact>Net 30</ListRowFact>
          <ListRowFact>AUD</ListRowFact>
        </RecordLink>
      </ListRow>
    </Frame>
  )
}

export function DatedRow({ narrow }: { narrow: "keep" | "hide" }): React.ReactElement {
  return (
    <Frame className="max-w-72">
      <ListRow>
        <RecordLink name="Harbour Print Company Pty Ltd">
          <ListRowFact>
            <Money value={12_840} />
          </ListRowFact>
          <ListRowFact narrow={narrow}>
            <RelativeTime dateTime="2026-10-01T09:00:00Z" now="2026-10-15T09:00:00Z" />
          </ListRowFact>
        </RecordLink>
      </ListRow>
    </Frame>
  )
}

export function ActionRow({
  name = "Harbour Print",
  className,
  children,
}: {
  name?: string
  className?: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <Frame className={className}>
      <ListRow className={revealed}>
        <RecordLink name={name}>
          <ListRowFact>
            <Money value={840} />
          </ListRowFact>
        </RecordLink>
        {children}
      </ListRow>
    </Frame>
  )
}

export function EditAction(): React.ReactElement {
  return (
    <ListRowAction label="Edit">
      <HugeiconsIcon icon={PencilEdit02Icon} />
    </ListRowAction>
  )
}

export function ByState({ empty = false }: { empty?: boolean }): React.ReactElement {
  return (
    <Frame label="Invoices by state">
      <Group name="Overdue" fill="half" records={[["INV-2041", "Harbour Print"]]} />
      {empty ? <Group name="Draft" fill="none" records={[]} /> : null}
      <Group name="Paid" fill="full" expanded={false} records={[["INV-2038", "Lumen"]]} />
    </Frame>
  )
}

export function LoadingRows(): React.ReactElement {
  return (
    <Frame label="Invoices, loading" busy>
      {["Harbour Print", "Northside"].map((name) => (
        <ListRowLoading key={name}>
          <ListRowLink>
            <ListRowSubject>
              <ListRowName>{name}</ListRowName>
            </ListRowSubject>
            <ListRowFact>
              <Money value={840} />
            </ListRowFact>
          </ListRowLink>
        </ListRowLoading>
      ))}
    </Frame>
  )
}

export function HiddenFacts(): React.ReactElement {
  return (
    <div className="flex w-full min-w-0 flex-col gap-related">
      <Frame>
        {invoices.map((invoice) => (
          <ListRow key={invoice.id}>
            <RecordLink name={invoice.name}>
              <ListRowFact missing="hidden" />
            </RecordLink>
          </ListRow>
        ))}
      </Frame>
      <p className="px-2 text-muted-foreground text-xs">
        Your role hides amounts. Ask Mira Okafor for access.
      </p>
    </div>
  )
}

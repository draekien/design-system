import type * as React from "react"
import { Figure } from "@/components/figure.tsx"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowLink,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/table.tsx"
import { type ListInstance, useList, useListRow } from "@/hooks/use-list.ts"
import { amounts, aud } from "./figure-data.ts"

type Entry = { label: string; value: number }

export function Figures({
  entries,
  format,
}: {
  entries: ReadonlyArray<Entry>
  format?: Intl.NumberFormatOptions
}): React.ReactElement {
  return (
    <div className="flex w-full max-w-60 flex-col gap-2">
      {entries.map(({ label, value }) => (
        <div key={label} className="flex items-center gap-4">
          <span className="truncate">{label}</span>
          <Figure value={value} format={format} locale="en-AU" />
        </div>
      ))}
    </div>
  )
}

export function Ragged(): React.ReactElement {
  return (
    <div className="flex w-full max-w-60 flex-col gap-2">
      {[
        { name: "Contoso", amount: "$12,840.50" },
        { name: "Northwind Traders", amount: "$960.00" },
        { name: "Fabrikam Studio", amount: "$1,250.75" },
      ].map(({ name, amount }) => (
        <div key={name} className="flex items-center gap-2">
          <span>{name}</span>
          <span>{amount}</span>
        </div>
      ))}
    </div>
  )
}

export function AmountTable({ align }: { align: "start" | "end" }): React.ReactElement {
  return (
    <div className="w-full max-w-64">
      <Table layout="comparison">
        <TableCaption className="sr-only">Invoice amounts</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead align={align}>Amount (AUD)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {amounts.map(({ label, value }) => (
            <TableRow key={label}>
              <TableHead>{label}</TableHead>
              <TableCell align={align}>
                <Figure value={value} format={{ minimumFractionDigits: 2 }} locale="en-AU" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

const balances = [
  { id: "harbour", name: "Harbour Print", value: 12_840.5 },
  { id: "northside", name: "Northside", value: 13_400 },
] as const

export function BalanceList({ narrow }: { narrow: "keep" | "abbreviate" }): React.ReactElement {
  const list = useList()
  return (
    <div className="w-full max-w-64">
      <List aria-label={`Balances, ${narrow}`} {...list.getListProps()}>
        {balances.map((balance) => (
          <BalanceRow key={balance.id} list={list} balance={balance} narrow={narrow} />
        ))}
      </List>
    </div>
  )
}

function BalanceRow({
  list,
  balance,
  narrow,
}: {
  list: ListInstance
  balance: (typeof balances)[number]
  narrow: "keep" | "abbreviate"
}): React.ReactElement {
  const row = useListRow(list, balance.id)
  return (
    <ListRow {...row.rowProps}>
      <ListRowLink href={`#${balance.id}`} {...row.linkProps}>
        <ListRowSubject>
          <ListRowName>{balance.name}</ListRowName>
        </ListRowSubject>
        <ListRowFact narrow={narrow}>
          <Figure value={balance.value} format={aud} locale="en-AU" />
        </ListRowFact>
      </ListRowLink>
    </ListRow>
  )
}

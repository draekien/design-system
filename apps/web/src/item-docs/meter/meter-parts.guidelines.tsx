import type * as React from "react"
import { Figure } from "@/components/figure.tsx"
import { Meter } from "@/components/meter.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/table.tsx"
import { percent } from "./meter-data.ts"

export function Labelled({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className="flex flex-wrap items-center justify-center gap-related">
      <span>{label}</span>
      {children}
    </div>
  )
}

const shares = [
  { id: "INV-2041", paid: 0.6 },
  { id: "INV-2042", paid: 0.15 },
  { id: "INV-2043", paid: 0.9 },
] as const

export function PaidTable({ as }: { as: "meter" | "figure" }): React.ReactElement {
  return (
    <div className="w-full max-w-64">
      <Table layout="comparison">
        <TableCaption className="sr-only">Share paid, drawn as {as}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead align="end">Paid</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shares.map(({ id, paid }) => (
            <TableRow key={id}>
              <TableHead>{id}</TableHead>
              <TableCell align="end">
                {as === "meter" ? (
                  <Meter value={paid} max={1} format={percent} aria-label="Paid" />
                ) : (
                  <Figure value={paid} format={percent} />
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

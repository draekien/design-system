import * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"
import {
  SelectionBarAction,
  SelectionBarMenuItem,
  SelectionBarMenuSeparator,
} from "@/components/selection-bar.tsx"
import { useHoldAction } from "@/hooks/use-hold-action.ts"
import { DemoBar, MenuItems } from "./selection-bar-parts.specifications.tsx"

function Records({ invoices }: { invoices: ReadonlyArray<string> }): React.ReactElement {
  return (
    <ul className="flex flex-col gap-related px-3 py-2">
      {invoices.map((invoice) => (
        <li key={invoice} className="flex items-center gap-related">
          <Checkbox aria-label={invoice} checked readOnly />
          <span aria-hidden="true">{invoice}</span>
        </li>
      ))}
    </ul>
  )
}

export function SelectedRecords(): React.ReactElement {
  return (
    <div className="flex w-full min-w-0 flex-col gap-related">
      <Records invoices={["INV-2041", "INV-2040", "INV-2039"]} />
      <DemoBar />
    </div>
  )
}

export function CoveredRecords({ spaced }: { spaced: boolean }): React.ReactElement {
  return (
    <div className="relative w-full min-w-0 overflow-clip rounded-lg border">
      <div className={spaced ? "pb-14" : undefined}>
        <Records invoices={["INV-2041", "INV-2040", "INV-2039"]} />
      </div>
      <DemoBar className="absolute bottom-1" />
    </div>
  )
}

export function HoldToVoid(): React.ReactElement {
  const hold = useHoldAction({ verb: "void", question: "Void 3 invoices?", onHold: () => {} })
  return (
    <DemoBar
      actions={
        <SelectionBarAction {...hold} confirmation={{ ...hold.confirmation, isHinting: true }}>
          Void invoices
        </SelectionBarAction>
      }
      menu={false}
    />
  )
}

export function MenuOrder({
  items,
  divided,
}: {
  items: ReadonlyArray<string>
  divided: boolean
}): React.ReactElement {
  return (
    <MenuItems>
      {items.map((item) => (
        <React.Fragment key={item}>
          {divided && item === "Void" ? <SelectionBarMenuSeparator /> : null}
          <SelectionBarMenuItem color={item === "Void" ? "destructive" : "neutral"}>
            {item}
          </SelectionBarMenuItem>
        </React.Fragment>
      ))}
    </MenuItems>
  )
}

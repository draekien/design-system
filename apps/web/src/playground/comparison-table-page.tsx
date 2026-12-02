import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../components/item-docs.ts"
import { comparisonTableLockupDocs } from "../lockups/comparison-table/comparison-table.docs.ts"
import { comparisonTableRules } from "../lockups/comparison-table/comparison-table-rules.ts"
import { type TablePart, tableParts } from "../lockups/comparison-table/table-parts.ts"
import { comparisonTableLockup } from "../lockups/lockups.ts"
import { ComparisonTableConstellation } from "./comparison-table-canvas.tsx"
import { DataSourceControls, type PartOption, PartsControls } from "./data-controls.tsx"
import { LockupPage } from "./lockup-page.tsx"
import { ControlGroup } from "./playground-controls.tsx"
import { hiddenParts, type PlaygroundSearch, toggledParts } from "./playground-search.ts"

const route = getRouteApi("/playground/lockups/comparison-table")

const sources = import.meta.glob<string>(
  ["../lockups/comparison-table/table-lockup.tsx", "./comparison-table-canvas.tsx"],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const lockupCode = {
  code: requireSource(sources, "../lockups/comparison-table/table-lockup.tsx"),
  fileName: "table-lockup.tsx",
}

const partOptions: ReadonlyArray<PartOption<TablePart>> = [
  { part: "select", label: "TableRowSelect" },
  { part: "child-rows", label: "TableRowExpand" },
  { part: "invoice", label: "Invoice · TableCell" },
  { part: "lines", label: "Lines · TableCell" },
  { part: "paid", label: "Paid % · TableCell" },
  { part: "due", label: "Due · TableCell" },
  { part: "customer-card", label: "PreviewCard" },
]

const statesCode = {
  code: requireSource(sources, "./comparison-table-canvas.tsx"),
  fileName: "comparison-table-canvas.tsx",
}

export function ComparisonTablePage({ search }: { search: PlaygroundSearch }): React.ReactElement {
  const navigate = route.useNavigate()

  function handleSearchChange(patch: Partial<PlaygroundSearch>) {
    void navigate({
      search: (previous) => ({ ...previous, ...patch }),
      replace: true,
      resetScroll: false,
    })
  }

  return (
    <LockupPage
      lockup={comparisonTableLockup}
      canvas="/canvas/lockups/comparison-table"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<ComparisonTableConstellation state={search.state} />}
      docs={comparisonTableLockupDocs}
      rules={comparisonTableRules}
      controls={<CanvasControls search={search} onSearchChange={handleSearchChange} />}
      onSearchChange={handleSearchChange}
    />
  )
}

function CanvasControls({
  search,
  onSearchChange,
}: {
  search: PlaygroundSearch
  onSearchChange: (patch: Partial<PlaygroundSearch>) => void
}) {
  const hidden = hiddenParts(search.hide, tableParts)

  function handleTogglePart(part: TablePart) {
    onSearchChange({ hide: [...toggledParts(tableParts, hidden, part)] })
  }

  return (
    <>
      <ControlGroup
        label="Data"
        hint={
          search.data === "random"
            ? "The same seed always generates the same invoices and lines, so a copied link shows what you see."
            : "Four sample invoices and their lines."
        }
      >
        <DataSourceControls search={search} onSearchChange={onSearchChange} />
      </ControlGroup>
      <ControlGroup
        label="Parts"
        hint="TableRowLink, the customer and the amount are required. The lockup and States view follow these choices; the code shows every part."
      >
        <PartsControls parts={partOptions} hidden={hidden} onToggle={handleTogglePart} />
      </ControlGroup>
    </>
  )
}

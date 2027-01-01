import * as React from "react"
import { Toggle } from "@/components/toggle.tsx"

const projects = [
  { name: "Vendor onboarding", isArchived: false },
  { name: "Access review", isArchived: false },
  { name: "Office move", isArchived: true },
] as const

export function ToggleFilter(): React.ReactElement {
  const [showArchived, setShowArchived] = React.useState(false)
  const shown = projects.filter((project) => showArchived || !project.isArchived)

  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-related text-body">
      <Toggle pressed={showArchived} onPressedChange={setShowArchived}>
        Show archived
      </Toggle>
      <ul className="flex min-h-[calc(var(--spacing-row)*3)] w-full flex-col gap-run">
        {shown.map(({ name, isArchived }) => (
          <li key={name} className="flex min-h-row items-center justify-between gap-related">
            {name}
            {isArchived ? <span className="text-muted-foreground">Archived</span> : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

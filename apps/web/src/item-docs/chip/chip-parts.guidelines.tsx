import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import { Shield01Icon, ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Card, CardFact, CardFacts, CardName, CardSubject } from "@/components/card.tsx"
import { Chip, ChipAction, ChipMedia, ChipName, ChipSegment } from "@/components/chip.tsx"
import { cn } from "@/lib/cn.ts"
import { OperatorSymbol } from "./chip-parts.specifications.tsx"

export function ChipRun({
  names,
  shape,
  children,
}: {
  names: ReadonlyArray<string>
  shape?: "pill" | "badge"
  children?: React.ReactNode
}): React.ReactElement {
  return (
    <span className="flex min-w-0 flex-wrap items-center justify-center gap-related">
      {names.map((name) => (
        <Chip key={name} shape={shape}>
          <ChipName>{name}</ChipName>
        </Chip>
      ))}
      {children}
    </span>
  )
}

export function IconOnlyChip(): React.ReactElement {
  return (
    <Chip>
      <ChipMedia>
        <HugeiconsIcon icon={Shield01Icon} />
      </ChipMedia>
    </Chip>
  )
}

export function InvoiceCard({ removable }: { removable: boolean }): React.ReactElement {
  return (
    <Card className="w-full max-w-72">
      <CardSubject>
        <CardName>INV-2041</CardName>
      </CardSubject>
      <CardFacts layout="labelled">
        <CardFact label="Labels">
          <span className="flex flex-wrap items-center gap-related pointer-coarse:gap-y-hit-coarse-gap">
            {["Finance", "Audit"].map((name) => (
              <Chip key={name}>
                <ChipName>{name}</ChipName>
                {removable ? <ChipAction label={`Remove ${name}`} /> : null}
              </Chip>
            ))}
          </span>
        </CardFact>
      </CardFacts>
    </Card>
  )
}

export function PropertyToggles({
  icons,
}: {
  icons: "change" | "fixed" | "none"
}): React.ReactElement {
  const [shown, setShown] = React.useState<ReadonlyArray<string>>(["owner"])
  return (
    <ToggleGroup
      multiple
      value={shown}
      onValueChange={setShown}
      aria-label="Properties"
      className="flex flex-wrap items-center justify-center gap-related pointer-coarse:gap-y-hit-coarse-gap"
    >
      {["Owner", "Labels"].map((name) => (
        <Chip key={name} shape="badge" render={<Toggle value={name.toLowerCase()} />}>
          {icons === "none" ? null : (
            <ChipMedia>
              <HugeiconsIcon
                icon={
                  icons === "fixed" || shown.includes(name.toLowerCase())
                    ? ViewIcon
                    : ViewOffSlashIcon
                }
                strokeWidth={1.75}
              />
            </ChipMedia>
          )}
          <ChipName>{name}</ChipName>
        </Chip>
      ))}
    </ToggleGroup>
  )
}

export function LabelFilter({
  property,
  value,
  className,
}: {
  property: boolean
  value: string
  className?: string
}): React.ReactElement {
  return (
    <Chip
      shape="badge"
      role="group"
      aria-label={property ? "Label filter" : "Filter"}
      className={cn(
        !property &&
          "has-data-[slot=chip-segment]:ps-0 [&>[data-slot=chip-segment]:first-child]:border-s-0",
        className
      )}
    >
      {property ? <ChipName>Label</ChipName> : null}
      <ChipSegment label="includes any of">
        <OperatorSymbol />
      </ChipSegment>
      <ChipSegment>
        <ChipName>{value}</ChipName>
      </ChipSegment>
      <ChipAction label="Clear filter" />
    </Chip>
  )
}

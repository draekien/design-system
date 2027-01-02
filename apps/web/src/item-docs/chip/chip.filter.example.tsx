import * as React from "react"
import { flushSync } from "react-dom"
import { Button } from "@/components/button.tsx"
import { Chip, ChipAction, ChipName, ChipSegment } from "@/components/chip.tsx"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItemLabel,
  MenuItemMedia,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components/menu.tsx"

const operators = [
  { name: "includes any of", path: "M3 2.5V6a3 3 0 0 0 6 0V2.5" },
  { name: "includes all of", path: "M3 9.5V6a3 3 0 0 1 6 0v3.5" },
  { name: "does not include", path: "M9.5 3H6.5a3 3 0 0 0 0 6h3M3.5 6h6M8.5 1.5l-4 9" },
] as const

function OperatorSymbol({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d={path} />
    </svg>
  )
}
const labels = ["Security", "Audit", "Identity", "Compliance"] as const
const initialValues = ["Security", "Audit"] as const

export function ChipFilter(): React.ReactElement {
  const [operator, setOperator] = React.useState<(typeof operators)[number]>(operators[0])
  const [values, setValues] = React.useState<ReadonlyArray<string>>(initialValues)
  const [active, setActive] = React.useState(true)
  const barRef = React.useRef<HTMLDivElement>(null)
  const lastUnticked = React.useRef<string>(initialValues[0])

  function focusFirst(selector: string) {
    barRef.current?.querySelector<HTMLElement>(selector)?.focus()
  }

  function handleClear() {
    flushSync(() => setActive(false))
    focusFirst("button")
  }

  function handleToggle(label: string, checked: boolean) {
    const next = checked ? [...values, label] : values.filter((value) => value !== label)
    if (next.length === 0) {
      lastUnticked.current = label
    }
    setValues(next)
  }

  function handleLabelsOpenChange(open: boolean) {
    if (!open && values.length === 0) {
      setValues([lastUnticked.current])
      handleClear()
    }
  }

  function handleOperatorChange(value: unknown) {
    const next = operators.find((option) => option.name === value)
    if (next !== undefined) {
      setOperator(next)
    }
  }

  function handleRestore() {
    flushSync(() => setActive(true))
    focusFirst("[data-slot=chip-segment]")
  }

  return (
    <div
      ref={barRef}
      className="flex flex-wrap items-center gap-related text-sm pointer-coarse:gap-y-hit-coarse-gap"
    >
      <span role="status" className="text-muted-foreground text-xs empty:sr-only">
        {!active && "Label filter cleared"}
      </span>
      {!active ? (
        <Button variant="inline" onClick={handleRestore} className="text-xs">
          Add filter
        </Button>
      ) : (
        <Chip shape="badge" role="group" aria-label="Label filter">
          <ChipName>Label</ChipName>
          <Menu>
            <MenuTrigger render={<ChipSegment label={operator.name} />}>
              <OperatorSymbol path={operator.path} />
            </MenuTrigger>
            <MenuContent aria-label="Operator">
              <MenuRadioGroup
                aria-label="Operator"
                value={operator.name}
                onValueChange={handleOperatorChange}
              >
                {operators.map(({ name, path }) => (
                  <MenuRadioItem key={name} value={name} closeOnClick>
                    <MenuItemMedia className="text-muted-foreground [&_svg]:size-3.5">
                      <OperatorSymbol path={path} />
                    </MenuItemMedia>
                    <MenuItemLabel>{name}</MenuItemLabel>
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuContent>
          </Menu>
          <Menu onOpenChange={handleLabelsOpenChange}>
            <MenuTrigger render={<ChipSegment />}>
              <ChipName>
                {values.length < 2 ? (
                  (values[0] ?? "No labels")
                ) : (
                  <>
                    {values.length} labels
                    <span className="sr-only">: {values.join(", ")}</span>
                  </>
                )}
              </ChipName>
            </MenuTrigger>
            <MenuContent aria-label="Labels">
              {labels.map((label) => (
                <MenuCheckboxItem
                  key={label}
                  checked={values.includes(label)}
                  onCheckedChange={(checked) => handleToggle(label, checked)}
                >
                  {label}
                </MenuCheckboxItem>
              ))}
            </MenuContent>
          </Menu>
          <ChipAction label="Clear filter" onClick={handleClear} />
        </Chip>
      )}
    </div>
  )
}

import { Menu } from "@base-ui/react/menu"
import { Tick02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { flushSync } from "react-dom"
import { Chip, ChipAction, ChipName, ChipSegment } from "@/components/chip.tsx"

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

const popup =
  "flex w-48 flex-col gap-run rounded-lg border bg-background p-1 shadow-popover outline-hidden"
const item =
  "flex min-h-8 w-full cursor-default items-center gap-related rounded-sm px-2 text-left text-sm outline-hidden data-highlighted:bg-muted pointer-coarse:min-h-hit-coarse"

function Tick({
  indicator: Indicator,
}: {
  indicator: React.ComponentType<{ children: React.ReactNode }>
}) {
  return (
    <span className="flex size-4 items-center justify-center">
      <Indicator>
        <HugeiconsIcon icon={Tick02Icon} className="size-4" />
      </Indicator>
    </span>
  )
}

export function ChipFilter(): React.ReactElement {
  const [operator, setOperator] = React.useState<(typeof operators)[number]>(operators[0])
  const [values, setValues] = React.useState<ReadonlyArray<string>>(initialValues)
  const [active, setActive] = React.useState(true)
  const barRef = React.useRef<HTMLDivElement>(null)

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
      handleClear()
      return
    }
    setValues(next)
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
        <button
          type="button"
          onClick={handleRestore}
          className="min-h-hit-min cursor-pointer rounded-sm text-xs underline pointer-coarse:min-h-hit-coarse underline-offset-2 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
        >
          Add Label filter
        </button>
      ) : (
        <Chip shape="square" role="group" aria-label="Label filter">
          <ChipName>Label</ChipName>
          <Menu.Root>
            <Menu.Trigger render={<ChipSegment label={operator.name} />}>
              <OperatorSymbol path={operator.path} />
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner side="bottom" align="start" sideOffset={4} className="z-popover">
                <Menu.Popup aria-label="Operator" className={popup}>
                  <Menu.RadioGroup value={operator.name} onValueChange={handleOperatorChange}>
                    {operators.map(({ name, path }) => (
                      <Menu.RadioItem key={name} value={name} closeOnClick className={item}>
                        <Tick indicator={Menu.RadioItemIndicator} />
                        <span className="flex size-4 items-center justify-center text-muted-foreground">
                          <OperatorSymbol path={path} />
                        </span>
                        {name}
                      </Menu.RadioItem>
                    ))}
                  </Menu.RadioGroup>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
          <Menu.Root>
            <Menu.Trigger render={<ChipSegment />}>
              <ChipName>
                {values.length === 1 ? (
                  values[0]
                ) : (
                  <>
                    {values.length} labels
                    <span className="sr-only">: {values.join(", ")}</span>
                  </>
                )}
              </ChipName>
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner side="bottom" align="start" sideOffset={4} className="z-popover">
                <Menu.Popup aria-label="Labels" className={popup}>
                  {labels.map((label) => (
                    <Menu.CheckboxItem
                      key={label}
                      checked={values.includes(label)}
                      onCheckedChange={(checked) => handleToggle(label, checked)}
                      closeOnClick={false}
                      className={item}
                    >
                      <Tick indicator={Menu.CheckboxItemIndicator} />
                      {label}
                    </Menu.CheckboxItem>
                  ))}
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
          <ChipAction label="Clear Label filter" onClick={handleClear} />
        </Chip>
      )}
    </div>
  )
}

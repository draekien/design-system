import type * as React from "react"
import { Switch, type SwitchProps } from "@/components/switch.tsx"
import { AnatomyPart } from "../../playground/anatomy.tsx"

const zoom = 3

export function Pair({ name, ...props }: SwitchProps & { name: string }): React.ReactElement {
  return (
    <div className="flex flex-wrap items-center justify-center gap-related">
      <Switch aria-label={`${name}, off`} {...props} />
      <Switch aria-label={`${name}, on`} defaultChecked {...props} />
    </div>
  )
}

function Outline({
  n,
  side,
  area,
}: {
  n: number
  side: "up" | "down"
  area: Readonly<{ right: number; top: number; width: number; height: number }>
}): React.ReactElement {
  return (
    <span
      className="absolute flex"
      style={{
        right: area.right * zoom,
        top: area.top * zoom,
        width: area.width * zoom,
        height: area.height * zoom,
      }}
    >
      <AnatomyPart n={n} side={side} className="h-full w-full sm:h-full">
        <span className="size-full" />
      </AnatomyPart>
    </span>
  )
}

export function SwitchAnatomy(): React.ReactElement {
  return (
    <span className="relative inline-flex">
      <span inert className="flex" style={{ zoom }}>
        <Switch aria-label="Anatomy example" checked readOnly />
      </span>
      <Outline n={1} side="up" area={{ right: 61, top: 1, width: 14, height: 14 }} />
      <Outline n={2} side="down" area={{ right: 36, top: 0, width: 17, height: 16 }} />
      <Outline n={3} side="up" area={{ right: 0, top: 0, width: 28, height: 16 }} />
      <Outline n={4} side="down" area={{ right: 3, top: 3, width: 10, height: 10 }} />
    </span>
  )
}

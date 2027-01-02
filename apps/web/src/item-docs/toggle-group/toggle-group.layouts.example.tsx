import type * as React from "react"
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from "@/components/toggle-group.tsx"

const layouts = ["separated", "joined"] as const

const looks: ReadonlyArray<
  Readonly<{ name: string; props: Pick<ToggleGroupProps, "variant" | "size"> }>
> = [
  { name: "outline, md", props: {} },
  { name: "outline, sm", props: { size: "sm" } },
  { name: "ghost, md", props: { variant: "ghost" } },
  { name: "ghost, sm", props: { variant: "ghost", size: "sm" } },
]

export function ToggleGroupLayouts(): React.ReactElement {
  return (
    <div className="flex flex-col gap-section">
      {layouts.map((layout) => (
        <fieldset
          key={layout}
          className="flex min-w-0 flex-col gap-related pointer-coarse:gap-hit-coarse-gap"
        >
          <legend className="mb-2 text-label text-muted-foreground">{layout}</legend>
          {looks.map(({ name, props }) => (
            <div
              key={name}
              className="flex flex-col items-start gap-related sm:flex-row sm:items-center"
            >
              <span className="w-24 text-label text-muted-foreground">{name}</span>
              <ToggleGroup
                multiple
                layout={layout}
                aria-label={`Text formatting, ${layout}, ${name}`}
                defaultValue={["bold"]}
                {...props}
              >
                <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
                <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
                <ToggleGroup aria-label={`Alignment, ${layout}, ${name}`}>
                  <ToggleGroupItem value="left">Left</ToggleGroupItem>
                  <ToggleGroupItem value="right">Right</ToggleGroupItem>
                </ToggleGroup>
              </ToggleGroup>
            </div>
          ))}
        </fieldset>
      ))}
    </div>
  )
}

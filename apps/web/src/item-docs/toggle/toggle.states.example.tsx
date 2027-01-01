import { PinIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { ButtonMedia } from "@/components/button.tsx"
import { Toggle, type ToggleProps } from "@/components/toggle.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

const variants = ["outline", "ghost"] as const

const sizes = ["md", "sm"] as const

const states: ReadonlyArray<
  Readonly<{ state: string; props: Pick<ToggleProps, "defaultPressed" | "disabled"> }>
> = [
  { state: "Off", props: {} },
  { state: "On", props: { defaultPressed: true } },
  { state: "Disabled", props: { disabled: true } },
  { state: "Disabled, on", props: { disabled: true, defaultPressed: true } },
]

export function ToggleStates(): React.ReactElement {
  return (
    <div className="flex flex-col gap-section">
      {variants.map((variant) => (
        <fieldset key={variant} className="flex min-w-0 flex-col gap-related">
          <legend className="mb-2 text-label text-muted-foreground">{variant}</legend>
          {states.map(({ state, props }) => (
            <div
              key={state}
              className="flex flex-wrap items-center gap-related pointer-coarse:gap-hit-coarse-gap"
            >
              <span className="w-24 text-label text-muted-foreground">{state}</span>
              {sizes.map((size) => (
                <Toggle key={size} variant={variant} size={size} {...props}>
                  Pin
                </Toggle>
              ))}
              {sizes.map((size) => (
                <Tooltip key={`icon-${size}`}>
                  <TooltipTrigger
                    render={<Toggle variant={variant} size={size} aria-label="Pin" {...props} />}
                  >
                    <ButtonMedia>
                      <HugeiconsIcon icon={PinIcon} />
                    </ButtonMedia>
                  </TooltipTrigger>
                  <TooltipContent>Pin</TooltipContent>
                </Tooltip>
              ))}
            </div>
          ))}
        </fieldset>
      ))}
    </div>
  )
}

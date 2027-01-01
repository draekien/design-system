import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import type * as React from "react"
import { ButtonMedia } from "@/components/button.tsx"
import { Toggle } from "@/components/toggle.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

const actions: ReadonlyArray<Readonly<{ label: string; icon: IconSvgElement; on: boolean }>> = [
  { label: "Bold", icon: TextBoldIcon, on: true },
  { label: "Italic", icon: TextItalicIcon, on: false },
  { label: "Underline", icon: TextUnderlineIcon, on: false },
]

export function ToggleToolbar(): React.ReactElement {
  return (
    <div className="flex items-center gap-related pointer-coarse:gap-hit-coarse-gap">
      {actions.map(({ label, icon, on }) => (
        <Tooltip key={label}>
          <TooltipTrigger
            render={<Toggle variant="ghost" aria-label={label} defaultPressed={on} />}
          >
            <ButtonMedia>
              <HugeiconsIcon icon={icon} />
            </ButtonMedia>
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

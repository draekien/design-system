import {
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import type * as React from "react"

import { ToggleGroup, ToggleGroupItem, ToggleGroupItemMedia } from "@/components/toggle-group.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

type Action = Readonly<{ value: string; label: string; icon: IconSvgElement }>

const marks: ReadonlyArray<Action> = [
  { value: "bold", label: "Bold", icon: TextBoldIcon },
  { value: "italic", label: "Italic", icon: TextItalicIcon },
  { value: "underline", label: "Underline", icon: TextUnderlineIcon },
]

const alignments: ReadonlyArray<Action> = [
  { value: "left", label: "Align left", icon: TextAlignLeftIcon },
  { value: "center", label: "Align center", icon: TextAlignCenterIcon },
  { value: "right", label: "Align right", icon: TextAlignRightIcon },
]

function IconItem({ value, label, icon }: Action): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger render={<ToggleGroupItem value={value} aria-label={label} />}>
        <ToggleGroupItemMedia>
          <HugeiconsIcon icon={icon} />
        </ToggleGroupItemMedia>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export function ToggleGroupFormatting(): React.ReactElement {
  return (
    <ToggleGroup multiple variant="ghost" aria-label="Text formatting" defaultValue={["bold"]}>
      {marks.map((action) => (
        <IconItem key={action.value} {...action} />
      ))}
      <ToggleGroup aria-label="Alignment" defaultValue={["left"]}>
        {alignments.map((action) => (
          <IconItem key={action.value} {...action} />
        ))}
      </ToggleGroup>
    </ToggleGroup>
  )
}

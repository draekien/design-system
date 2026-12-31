import type * as React from "react"
import { Popover, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/popover.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { InPlacePopover } from "./popover-open.specifications.tsx"

export function PopoverAnatomy(): React.ReactElement {
  return (
    <div className="relative flex h-32 w-60 max-w-full items-start">
      <Popover open>
        <AnatomyPart n={1} side="up" className="h-6 sm:h-6">
          <PopoverTrigger className="min-h-6 text-sm">2 watchers</PopoverTrigger>
        </AnatomyPart>
        <InPlacePopover
          side="bottom"
          render={(props) => (
            <AnatomyContainer n={2}>
              <div {...props} data-anatomy-box />
            </AnatomyContainer>
          )}
        >
          <AnatomyPart n={3} side="up" className="h-5 sm:h-5">
            <PopoverTitle>Watchers · 2</PopoverTitle>
          </AnatomyPart>
          <AnatomyPart n={4} side="down" className="h-4 sm:h-4">
            <PopoverDescription>Told when the record changes.</PopoverDescription>
          </AnatomyPart>
        </InPlacePopover>
      </Popover>
    </div>
  )
}

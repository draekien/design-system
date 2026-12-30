import type * as React from "react"
import { Meter, type MeterProps } from "@/components/meter.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"

export function Paid({
  value = 0.65,
  ...props
}: Partial<Omit<MeterProps, "aria-label">>): React.ReactElement {
  return <Meter value={value} max={1} format={{ style: "percent" }} aria-label="Paid" {...props} />
}

export function MeterAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <span data-anatomy-box className="inline-flex rounded-md border px-10 py-3 sm:px-4">
        <span className="relative inline-flex">
          <Paid className="sm:*:data-[abbreviation=long]:h-4 sm:*:data-[abbreviation=long]:w-48 sm:[&>:nth-child(2)]:text-2xl" />
          <AnatomyPart
            n={2}
            side="up"
            className="absolute top-1/2 left-0 h-1.5 w-16 -translate-y-1/2 sm:h-4 sm:w-48"
          >
            {null}
          </AnatomyPart>
          <AnatomyPart
            n={3}
            side="down"
            className="absolute top-1/2 left-0 h-1.5 w-[2.6rem] -translate-y-1/2 sm:h-4 sm:w-[7.8rem]"
          >
            {null}
          </AnatomyPart>
          <AnatomyPart
            n={4}
            side="up"
            className="absolute top-1/2 right-0 h-4 w-[5ch] -translate-y-1/2 text-xs sm:h-8 sm:text-2xl"
          >
            {null}
          </AnatomyPart>
        </span>
      </span>
    </AnatomyContainer>
  )
}

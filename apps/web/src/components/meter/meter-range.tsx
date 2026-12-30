import type * as React from "react"
import { Meter } from "@/components/meter.tsx"

export function MeterRange(): React.ReactElement {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <div className="flex items-center gap-related">
        <span>Storage of 50 GB</span>
        <Meter
          value={42}
          min={0}
          max={50}
          format={{ style: "unit", unit: "gigabyte" }}
          aria-label="Storage of 50 GB"
        />
      </div>
      <div className="flex items-center gap-related">
        <span>Seats of 25</span>
        <Meter value={18} min={0} max={25} format={{ style: "decimal" }} aria-label="Seats of 25" />
      </div>
    </div>
  )
}

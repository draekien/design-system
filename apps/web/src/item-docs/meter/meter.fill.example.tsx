import type * as React from "react"
import { Meter } from "@/components/meter.tsx"

export function MeterFill(): React.ReactElement {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <div className="flex items-center gap-related">
        <span>Northwind Traders paid</span>
        <Meter
          value={0}
          max={1}
          format={{ style: "percent" }}
          aria-label="Northwind Traders paid"
        />
      </div>
      <div className="flex items-center gap-related">
        <span>Contoso Pty Ltd paid</span>
        <Meter
          value={0.65}
          max={1}
          format={{ style: "percent" }}
          aria-label="Contoso Pty Ltd paid"
        />
      </div>
      <div className="flex items-center gap-related">
        <span>Fabrikam Industries paid</span>
        <Meter
          value={1}
          max={1}
          format={{ style: "percent" }}
          aria-label="Fabrikam Industries paid"
        />
      </div>
    </div>
  )
}

import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Meter } from "@/components/meter.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { meterAccessibility } from "./meter.accessibility.tsx"
import { barDroppedClass } from "./meter.specifications.tsx"
import { Paid } from "./meter-parts.specifications.tsx"

describe("meter accessibility tab", () => {
  it("draws three sections, with no keyboard table", () => {
    render(<AccessibilitySections accessibility={meterAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "labelling-elements",
    ])
    expect(screen.getByText(/^Text .*needs 4\.5:1$/)).toBeDefined()
  })
})

describe("what the meter accessibility tab states", () => {
  it("takes no focus", async () => {
    render(<Paid />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })

  it("gives the value to the meter and hides the written copy", () => {
    render(<Paid />)

    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe("65%")
    expect(screen.getByText("65%").getAttribute("aria-hidden")).toBe("true")
  })

  it("adds words with getAriaValueText", () => {
    render(
      <Meter
        value={18}
        max={25}
        format={{ style: "decimal" }}
        getAriaValueText={(value) => `${value} of 25 seats`}
        aria-label="Seats assigned"
      />
    )

    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe("18 of 25 seats")
  })

  it("reads and draws a value past the range as its end", () => {
    render(<Paid value={1.24} />)

    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuetext")).toBe("100%")
    expect(meter.getAttribute("aria-valuenow")).toBe("1")
    expect(screen.getByText("100%")).toBeDefined()
  })

  it("keeps the name and the value when the bar is dropped", () => {
    render(<Paid className={barDroppedClass} />)

    expect(screen.getByRole("meter", { name: "Paid" })).toBeDefined()
    expect(screen.getByText("65%")).toBeDefined()
  })
})

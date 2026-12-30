import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { RelativeTime } from "@/components/relative-time.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { relativeTimeAccessibility } from "./relative-time.accessibility.tsx"
import { moments, now } from "./relative-time-data.ts"

describe("relative time accessibility tab", () => {
  it("draws three sections, with no keyboard table", () => {
    render(<AccessibilitySections accessibility={relativeTimeAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "labelling-elements",
    ])
  })
})

describe("what the relative time accessibility tab states", () => {
  it("takes no focus", async () => {
    render(<RelativeTime dateTime={moments.twoHours} now={now} />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })

  it("gives the exact date only as a datetime attribute", () => {
    const { container } = render(<RelativeTime dateTime={moments.twoHours} now={now} />)
    const time = container.querySelector("time")

    expect(time?.getAttribute("datetime")).toBe(moments.twoHours)
    expect(time?.getAttribute("title")).toBeNull()
    expect(time?.getAttribute("aria-label")).toBeNull()
    expect(time?.textContent).toBe("2 hours ago2h ago")
  })

  it("hides only the narrow form from screen readers", () => {
    render(<RelativeTime dateTime={moments.twoWeeks} now={now} />)

    expect(screen.getByText("2w ago").getAttribute("aria-hidden")).toBe("true")
    expect(screen.getByText("2 weeks ago").hasAttribute("aria-hidden")).toBe(false)
  })

  it("has no live region to announce a change", () => {
    const { container, rerender } = render(<RelativeTime dateTime={moments.twoHours} now={now} />)

    rerender(<RelativeTime dateTime={moments.twoHours} now={moments.inTwoDays} />)

    expect(container.querySelector("[aria-live], [role=status]")).toBeNull()
  })

  it("sets no color and never wraps", () => {
    const { container } = render(<RelativeTime dateTime={moments.twoHours} now={now} />)

    expect(container.querySelector("time")?.className).toBe("whitespace-nowrap tabular-nums")
  })
})

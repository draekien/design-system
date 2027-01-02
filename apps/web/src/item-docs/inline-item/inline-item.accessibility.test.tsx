import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { InlineItem, InlineItemLabel } from "@/components/inline-item.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { inlineItemAccessibility } from "./inline-item.accessibility.tsx"
import { InlineItemAsTrigger } from "./inline-item.as-trigger.example.tsx"
import { DotRow, Due, NewTabLink, Reviewers, State } from "./inline-item-parts.specifications.tsx"

function dotsOf(container: HTMLElement): ReadonlyArray<Element> {
  return [...container.querySelectorAll("[data-slot=inline-item-media] > span")]
}

describe("inline item accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={inlineItemAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
  })
})

describe("what the inline item accessibility tab states", () => {
  it("gives a plain item no role and no focus", async () => {
    const { container } = render(<Due size="sm" />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
    expect(container.querySelector("[data-size]")?.getAttribute("role")).toBeNull()
  })

  it("hides icons, dots and avatars from screen readers", () => {
    const { container } = render(
      <>
        <Due size="sm" />
        <State fill="half" name="In review" />
        <Reviewers />
      </>
    )

    expect(container.querySelector("svg")?.closest('[aria-hidden="true"]')).not.toBeNull()
    expect(dotsOf(container)[0]?.closest('[aria-hidden="true"]')).not.toBeNull()
    for (const avatar of container.querySelectorAll("[data-slot=avatar]")) {
      expect(avatar.getAttribute("aria-hidden")).toBe("true")
    }
  })

  it("draws a dashed ring only for the empty dot", () => {
    const { container } = render(
      <>
        <State fill="none" name="Draft" />
        <State fill="half" name="In review" />
        <State fill="full" name="Approved" />
      </>
    )
    const dots = dotsOf(container)

    expect(dots.map((dot) => dot.classList.contains("border-dashed"))).toEqual([true, false, false])
    expect(dots[2]?.classList.contains("bg-current")).toBe(true)
  })

  it("keeps a dot's hidden name in the text", () => {
    render(<DotRow fill="half" state="In review" record="INV-2041" />)

    expect(screen.getByText("In review").dataset.abbreviation).toBe("long")
    expect(screen.getByRole("link").textContent).toContain("In review")
  })

  it("focuses a link item on Tab", async () => {
    render(<NewTabLink />)

    await userEvent.tab()

    expect(document.activeElement).toBe(screen.getByRole("link"))
  })

  it("follows a link item on Enter", async () => {
    const handleFollow = vi.fn((event: React.MouseEvent) => event.preventDefault())
    render(
      <InlineItem render={<a href="#legal" />} onClick={handleFollow}>
        <InlineItemLabel>Legal</InlineItemLabel>
      </InlineItem>
    )

    await userEvent.tab()
    await userEvent.keyboard("{Enter}")

    expect(handleFollow).toHaveBeenCalledTimes(1)
  })

  it.each(["{Enter}", " "])("opens a menu from a trigger item on %j", async (key) => {
    const Picker = inlineItemAccessibility.labelling.examples[3]?.Specimen
    if (Picker === undefined) {
      throw new Error("The trigger example is missing.")
    }
    render(<Picker />)
    const trigger = screen.getByRole("button", { name: "Change priority, now High" })

    await userEvent.tab()
    expect(document.activeElement).toBe(trigger)
    await userEvent.keyboard(key)

    expect(trigger.getAttribute("aria-expanded")).toBe("true")
  })
})

describe("the inline item that opens a picker", () => {
  it("names its choices", async () => {
    const user = userEvent.setup()
    render(<InlineItemAsTrigger />)

    await user.click(screen.getByRole("button", { name: /^Change priority/ }))

    expect(await screen.findByRole("group", { name: "Priority" })).toBeDefined()
  })
})

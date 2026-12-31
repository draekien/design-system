import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { Bullet, BulletLabel } from "@/components/bullet.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { bulletAccessibility } from "./bullet.accessibility.tsx"
import { Due, NewTabLink, Reviewers } from "./bullet-parts.specifications.tsx"

describe("bullet accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={bulletAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
  })
})

describe("what the bullet accessibility tab states", () => {
  it("gives a plain bullet no role and no focus", async () => {
    const { container } = render(<Due />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
    expect(container.querySelector("[data-size]")?.getAttribute("role")).toBeNull()
  })

  it("hides icons and avatars from screen readers", () => {
    const { container } = render(
      <>
        <Due />
        <Reviewers />
      </>
    )

    expect(container.querySelector("svg")?.closest('[aria-hidden="true"]')).not.toBeNull()
    for (const avatar of container.querySelectorAll("[data-slot=avatar]")) {
      expect(avatar.getAttribute("aria-hidden")).toBe("true")
    }
  })

  it("focuses a link bullet on Tab", async () => {
    render(<NewTabLink />)

    await userEvent.tab()

    expect(document.activeElement).toBe(screen.getByRole("link"))
  })

  it("follows a link bullet on Enter", async () => {
    const handleFollow = vi.fn((event: React.MouseEvent) => event.preventDefault())
    render(
      <Bullet render={<a href="#legal" />} onClick={handleFollow}>
        <BulletLabel>Legal</BulletLabel>
      </Bullet>
    )

    await userEvent.tab()
    await userEvent.keyboard("{Enter}")

    expect(handleFollow).toHaveBeenCalledTimes(1)
  })

  it.each(["{Enter}", " "])("opens a menu from a trigger bullet on %j", async (key) => {
    const Picker = bulletAccessibility.labelling.examples[3]?.Specimen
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

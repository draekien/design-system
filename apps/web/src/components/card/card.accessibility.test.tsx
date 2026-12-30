import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Card,
  CardAction,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardLink,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { registrySource } from "../section-testing.ts"
import { cardAccessibility } from "./card.accessibility.tsx"

const source = registrySource("components/card.tsx")

function Record({ onRun = () => {} }: { onRun?: () => void }): React.ReactElement {
  return (
    <Card>
      <CardSubject>
        <CardName>
          <CardLink href="#INV-2041">Annual license</CardLink>
        </CardName>
        <CardDescription more="Covers 40 seats.">Bluegum Health</CardDescription>
      </CardSubject>
      <CardAside>
        <CardAction onClick={onRun}>Edit</CardAction>
      </CardAside>
    </Card>
  )
}

describe("card accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={cardAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
  })
})

describe("what the card accessibility tab states", () => {
  it("draws the name as a level 3 heading that render can change", () => {
    render(
      <Card>
        <CardName>Third</CardName>
        <CardName render={<h2 aria-label="Second" />}>Second</CardName>
      </Card>
    )

    expect(screen.getByRole("heading", { level: 3 }).textContent).toBe("Third")
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Second")
  })

  it.each(["row", "bullets"] as const)(
    "keeps a %s fact's property name for screen readers only",
    (layout) => {
      render(
        <Card>
          <CardFacts layout={layout}>
            <CardFact label="Owner">Priya Shah</CardFact>
          </CardFacts>
        </Card>
      )

      expect(screen.getByText("Owner").className).toBe("sr-only")
    }
  )

  it("tabs in source order, then follows the link and runs an action by key", async () => {
    const handleRun = vi.fn()
    render(<Record onRun={handleRun} />)
    const link = screen.getByRole("link", { name: "Annual license" })
    const handleFollow = vi.fn((event: Event) => event.preventDefault())
    link.addEventListener("click", handleFollow)

    await userEvent.tab()
    expect(document.activeElement).toBe(link)
    await userEvent.keyboard("{Enter}")
    expect(handleFollow).toHaveBeenCalledTimes(1)
    await userEvent.tab()
    expect(document.activeElement?.textContent).toBe("more")
    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Edit" }))
    await userEvent.keyboard("{Enter}")
    await userEvent.keyboard(" ")
    expect(handleRun).toHaveBeenCalledTimes(2)
  })

  it.each(["{Enter}", " "])("opens and closes the description on %j", async (key) => {
    render(<Record />)
    const more = screen.getByRole("button", { name: "more" })
    const described = document.getElementById(more.getAttribute("aria-describedby") ?? "")

    expect(described?.textContent).toBe("Annual license")
    more.focus()
    await userEvent.keyboard(key)
    expect(more.getAttribute("aria-expanded")).toBe("true")
    expect(more.textContent).toBe("less")
    await userEvent.keyboard(key)
    expect(more.getAttribute("aria-expanded")).toBe("false")
  })

  it("keeps the width-reserving copy of the actions out of reach", () => {
    const { container } = render(
      <Card>
        <CardAside actions={<CardAction>Edit</CardAction>} />
      </Card>
    )

    expect(container.querySelector("[inert]")?.getAttribute("aria-hidden")).toBe("true")
    expect(screen.getAllByRole("button", { name: "Edit" })).toHaveLength(1)
  })

  it("takes no focus on a card with no link, action or more", async () => {
    render(
      <Card>
        <CardSubject>
          <CardName>Annual license</CardName>
          <CardDescription>Bluegum Health</CardDescription>
        </CardSubject>
      </Card>
    )

    await userEvent.tab()
    expect(document.activeElement).toBe(document.body)
  })

  it.each([
    "has-[[data-slot=card-link]:focus-visible]:inset-ring-ring/40",
    "has-[[data-slot=card-link]:focus-visible]:[--card-tint:var(--color-state-hover)]",
    "after:absolute after:inset-0 after:rounded-lg",
    "focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2",
    "pointer-coarse:after:absolute pointer-coarse:after:-inset-hit-outset",
    "group-focus-within/card:opacity-100",
    "pointer-coarse:opacity-100",
    "motion-reduce:transition-none",
    "(pointer: fine) and (prefers-reduced-motion: no-preference)",
  ])("has the styles it describes: %s", (classes) => {
    expect(source).toContain(classes)
  })
})

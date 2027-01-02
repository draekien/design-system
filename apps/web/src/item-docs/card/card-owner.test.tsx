import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it } from "vitest"
import { CardAsideActions } from "./card.aside-actions.example.tsx"
import { CardIndexTab } from "./card.index-tab.example.tsx"
import { CardLabelled } from "./card.labelled.example.tsx"
import { CardRecord } from "./card.record.example.tsx"
import { CardTray } from "./card.tray.example.tsx"
import { CardTypeset } from "./card.typeset.example.tsx"

const mira = { owner: "Mira Okafor", role: "Security lead", team: "Security team" }

const examples: ReadonlyArray<{
  name: string
  Example: () => React.ReactElement
  owner: string
  role: string
  team: string
}> = [
  { name: "CardRecord", Example: CardRecord, ...mira },
  { name: "CardAsideActions", Example: CardAsideActions, ...mira },
  {
    name: "CardLabelled",
    Example: CardLabelled,
    owner: "Jonas Lindqvist",
    role: "Compliance",
    team: "Platform team",
  },
  { name: "CardTray", Example: CardTray, ...mira },
  { name: "CardTypeset", Example: CardTypeset, ...mira },
  { name: "CardIndexTab", Example: CardIndexTab, ...mira },
]

describe.each(examples)("$name", ({ Example, owner, role, team }) => {
  it("opens the owner's hover card with their role and team on hover", async () => {
    const user = userEvent.setup()
    render(<Example />)

    await user.hover(screen.getByText(owner))

    expect(await screen.findByText(role)).toBeDefined()
    expect(screen.getByText(team)).toBeDefined()
  })

  it("skips the owner when tabbing through the card", async () => {
    const user = userEvent.setup()
    render(<Example />)

    const stops: Array<string> = []
    await user.tab()
    while (document.activeElement !== document.body) {
      stops.push(document.activeElement?.textContent ?? "")
      await user.tab()
    }

    expect(stops.length).toBeGreaterThan(0)
    expect(stops.filter((text) => text.includes(owner))).toEqual([])
  })
})

describe("the card's actions menu", () => {
  it("names its icon-only trigger in a tooltip", async () => {
    const user = userEvent.setup()
    render(<CardAsideActions />)

    await user.hover(screen.getByRole("button", { name: "Show actions" }))

    expect(await screen.findByText("Show actions")).toBeDefined()
  })
})

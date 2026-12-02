import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it } from "vitest"
import { CardAsideActions } from "./card-aside-actions.tsx"
import { CardLabelled } from "./card-labelled.tsx"
import { CardRecord } from "./card-record.tsx"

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

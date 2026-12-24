import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { CardName, CardSubject } from "@workspace/registry/components/card.tsx"
import { describe, expect, it, vi } from "vitest"
import {
  CardMenu,
  CardMenuItem,
  PopoverCard,
  PopoverCardContent,
  PopoverCardLockup,
  PopoverCardTrigger,
} from "./popover-card.tsx"
import { people } from "./popover-card-data.ts"

function renderCard(onReassign = vi.fn()) {
  render(
    <PopoverCard>
      <PopoverCardTrigger>Mira Okafor</PopoverCardTrigger>
      <PopoverCardContent>
        <CardMenu label="Manage Mira Okafor">
          <CardMenuItem onClick={onReassign}>Reassign records</CardMenuItem>
        </CardMenu>
        <CardSubject>
          <CardName>Mira Okafor</CardName>
        </CardSubject>
      </PopoverCardContent>
    </PopoverCard>
  )
  return onReassign
}

describe("PopoverCard", () => {
  it("opens on press, not on hover", async () => {
    const user = userEvent.setup()
    renderCard()

    await user.hover(screen.getByRole("button", { name: "Mira Okafor" }))
    expect(screen.queryByRole("heading", { name: "Mira Okafor" })).toBeNull()

    await user.click(screen.getByRole("button", { name: "Mira Okafor" }))
    expect(await screen.findByRole("heading", { name: "Mira Okafor" })).toBeTruthy()
  })

  it("draws its menu in place of the card, and Esc goes back before it closes", async () => {
    const user = userEvent.setup()
    renderCard()
    await user.click(screen.getByRole("button", { name: "Mira Okafor" }))

    await user.click(await screen.findByRole("button", { name: "Manage Mira Okafor" }))

    expect(screen.getByRole("button", { name: "Reassign records" })).toBeTruthy()
    expect(screen.queryByRole("heading", { name: "Mira Okafor" })).toBeNull()

    await user.keyboard("{Escape}")
    expect(screen.getByRole("heading", { name: "Mira Okafor" })).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Reassign records" })).toBeNull()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Manage Mira Okafor" }))
  })

  it("keeps the actions open while the live card's Email tooltip is open", async () => {
    const user = userEvent.setup()
    const [{ person }] = people
    render(<PopoverCardLockup state="loaded" />)
    await user.click(screen.getByRole("button", { name: new RegExp(person.name) }))
    const email = await screen.findByRole("button", { name: `Email ${person.name}` })

    await user.hover(email)

    await vi.waitFor(() => expect(email.hasAttribute("data-popup-open")).toBe(true))
  })

  it("runs a chosen item and closes", async () => {
    const user = userEvent.setup()
    const onReassign = renderCard()
    await user.click(screen.getByRole("button", { name: "Mira Okafor" }))
    await user.click(await screen.findByRole("button", { name: "Manage Mira Okafor" }))

    await user.click(screen.getByRole("button", { name: "Reassign records" }))

    expect(onReassign).toHaveBeenCalledOnce()
    expect(screen.queryByRole("heading", { name: "Mira Okafor" })).toBeNull()
  })

  it("states an action's result beside the people it acted on", async () => {
    const user = userEvent.setup()
    const [{ person }] = people
    render(<PopoverCardLockup state="loaded" />)
    await user.click(screen.getByRole("button", { name: person.name }))
    await user.click(await screen.findByRole("button", { name: `Manage ${person.name}` }))

    await user.click(screen.getByRole("button", { name: `Remove ${person.name}` }))

    expect(screen.getByRole("status").textContent).toBe(`${person.name} removed from the record`)
  })

  it.each([
    {
      item: (name: string) => `Remove ${name}`,
      done: (name: string) => `${name} removed from the record`,
      undone: (name: string) => `${name} added back to the record`,
    },
    {
      item: () => "Reassign records",
      done: (name: string, open: number) => `${open} records reassigned from ${name}`,
      undone: (name: string, open: number) => `${open} records returned to ${name}`,
    },
  ])("offers Undo on $done and states the reversal", async ({ item, done, undone }) => {
    const user = userEvent.setup()
    const [{ person, open }] = people
    render(<PopoverCardLockup state="loaded" />)
    await user.click(screen.getByRole("button", { name: person.name }))
    await user.click(await screen.findByRole("button", { name: `Manage ${person.name}` }))
    await user.click(screen.getByRole("button", { name: item(person.name) }))
    expect(screen.getByRole("status").textContent).toBe(done(person.name, open))

    await user.click(screen.getByRole("button", { name: "Undo" }))

    expect(screen.getByRole("status").textContent).toBe(undone(person.name, open))
    expect(document.activeElement).toBe(screen.getByRole("status"))
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull()
  })

  it("keeps Undo while another person's card is opened", async () => {
    const user = userEvent.setup()
    const [{ person }, other] = people
    if (other === undefined) {
      throw new Error("The fixture names one person.")
    }
    render(<PopoverCardLockup state="loaded" />)
    await user.click(screen.getByRole("button", { name: person.name }))
    await user.click(await screen.findByRole("button", { name: `Manage ${person.name}` }))
    await user.click(screen.getByRole("button", { name: `Remove ${person.name}` }))

    await user.click(screen.getByRole("button", { name: other.person.name }))
    await user.keyboard("{Escape}")

    expect(screen.getByRole("button", { name: "Undo" })).toBeTruthy()
  })
})

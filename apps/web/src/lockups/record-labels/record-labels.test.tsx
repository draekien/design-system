import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { LabelListLockup } from "./record-labels.tsx"

async function openDisplayOptions() {
  const user = userEvent.setup()
  render(<LabelListLockup state="loaded" />)
  await user.click(screen.getByRole("button", { name: "Display" }))
  const group = screen.getByRole("group", { name: "Properties" })
  return { user, group }
}

function rows() {
  return within(screen.getByRole("list", { name: "Policy records" }))
}

describe("LabelListLockup display options", () => {
  it("shows the ID and the labels on each row, and hides the owner, until the caller changes it", async () => {
    const { group } = await openDisplayOptions()

    expect(within(group).getByRole("button", { name: "ID", pressed: true })).toBeDefined()
    expect(within(group).getByRole("button", { name: "Owner", pressed: false })).toBeDefined()
    expect(within(group).getByRole("button", { name: "Labels", pressed: true })).toBeDefined()
    expect(rows().getByText("REC-104")).toBeDefined()
    expect(rows().queryByText("Mira Okafor")).toBeNull()
  })

  it("adds each record's owner to its row when Owner is pressed", async () => {
    const { user, group } = await openDisplayOptions()

    await user.click(within(group).getByRole("button", { name: "Owner" }))

    expect(within(group).getByRole("button", { name: "Owner", pressed: true })).toBeDefined()
    expect(rows().getByText("Mira Okafor")).toBeDefined()
    expect(rows().getByText("Jonas Lindqvist")).toBeDefined()
  })

  it("removes the labels and the ID from every row when they are pressed again", async () => {
    const { user, group } = await openDisplayOptions()

    await user.click(within(group).getByRole("button", { name: "Labels" }))
    await user.click(within(group).getByRole("button", { name: "ID" }))

    expect(rows().queryByText("Procurement")).toBeNull()
    expect(rows().queryByText("REC-104")).toBeNull()
    expect(rows().getByText("Quarterly access review")).toBeDefined()
  })

  it("moves between the chips with the arrow keys and toggles the focused chip with Space", async () => {
    const { user, group } = await openDisplayOptions()

    within(group).getByRole("button", { name: "ID" }).focus()
    await user.keyboard("{ArrowRight} ")

    expect(within(group).getByRole("button", { name: "Owner", pressed: true })).toBeDefined()
    expect(document.activeElement).toBe(within(group).getByRole("button", { name: "Owner" }))
  })

  it("keeps the Display button when the list fails to load", async () => {
    const router = createRouter({
      routeTree: createRootRoute({ component: () => <LabelListLockup state="error" /> }),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    })
    render(<RouterProvider router={router} />)

    expect(await screen.findByRole("alert")).toBeDefined()
    expect(screen.getByRole("button", { name: "Display" })).toBeDefined()
  })
})

import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { fixtureStateSearch } from "@workspace/fixtures/state.ts"
import { describe, expect, it } from "vitest"
import { TableLockup } from "./table-lockup.tsx"

function renderTable(url: string) {
  const rootRoute = createRootRoute()
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    validateSearch: fixtureStateSearch,
    component: function TestTable() {
      const { state } = indexRoute.useSearch()
      return <TableLockup state={state} />
    },
  })
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: [url] }),
  })
  render(<RouterProvider router={router} />)
  return router
}

describe("TableLockup", () => {
  it("counts a reminder for each selected sent invoice, not paid or draft ones", async () => {
    const user = userEvent.setup()
    renderTable("/")
    const [sent] = await screen.findAllByRole("row", { name: /Northwind Freight/ })
    const [paid] = screen.getAllByRole("row", { name: /Harbour & Vine/ })
    const [draft] = screen.getAllByRole("row", { name: /Kestrel Analytics/ })
    if (sent === undefined || paid === undefined || draft === undefined) {
      throw new Error("No invoice rows.")
    }

    paid.focus()
    await user.keyboard("x")
    draft.focus()
    await user.keyboard("x")
    expect(
      screen
        .getByRole("button", { name: /^Send reminder 0 ?reminders$/ })
        .getAttribute("aria-disabled")
    ).toBe("true")

    sent.focus()
    await user.keyboard("x")
    await user.click(screen.getByRole("button", { name: /^Send reminder 1 ?reminder$/ }))

    expect(
      await screen.findByText("Reminder sent for 1 invoice", {}, { timeout: 3000 })
    ).toBeDefined()
  })

  it("retries an opened invoice's lines in place, keeping the invoice open", async () => {
    const user = userEvent.setup()
    const router = renderTable("/?state=partial")
    const [row] = await screen.findAllByRole("row", { name: /Northwind Freight/ })
    if (row === undefined) {
      throw new Error("No invoice row.")
    }

    row.focus()
    await user.keyboard("{Enter}")
    const page = await screen.findByRole("article")
    await user.click(within(page).getByRole("button", { name: "Retry lines" }))

    expect(document.activeElement).toBe(within(page).getByRole("button", { name: /^Lines/ }))
    expect(within(page).queryByText(/could not load/)).toBeNull()
    expect(router.state.location.search).toEqual({ state: "partial" })
  })

  it("retries an expanded invoice's lines in its row, keeping focus on the invoice", async () => {
    const user = userEvent.setup()
    renderTable("/?state=partial")
    const [row] = await screen.findAllByRole("row", { name: /Northwind Freight/ })
    if (row === undefined) {
      throw new Error("No invoice row.")
    }

    row.focus()
    await user.keyboard("{ArrowRight}")
    await user.click(await screen.findByRole("button", { name: "Retry lines" }))

    expect(document.activeElement).toBe(row)
    expect(screen.queryByText(/could not load/)).toBeNull()
  })

  it("keeps focus on the invoice page when a retried invoice has no lines", async () => {
    const user = userEvent.setup()
    renderTable("/?state=partial")
    const [row] = await screen.findAllByRole("row", { name: /Harbour & Vine/ })
    if (row === undefined) {
      throw new Error("No invoice row.")
    }

    row.focus()
    await user.keyboard("{Enter}")
    const page = await screen.findByRole("article")
    await user.click(within(page).getByRole("button", { name: "Retry lines" }))

    expect(document.activeElement).toBe(within(page).getByText("This invoice has no lines."))
  })
})

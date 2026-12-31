import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { fixtureStateSearch } from "@workspace/fixtures/state.ts"
import { describe, expect, it } from "vitest"
import { TableLockup } from "./comparison-table.tsx"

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

async function selectSentInvoice(user: ReturnType<typeof userEvent.setup>) {
  renderTable("/")
  const [row] = await screen.findAllByRole("row", { name: /Northwind Freight/ })
  if (row === undefined) {
    throw new Error("No invoice row.")
  }
  row.focus()
  await user.keyboard("x")
  return screen.getByRole("region", { name: "Selected invoices" })
}

async function holdSendReminder(user: ReturnType<typeof userEvent.setup>) {
  const send = screen.getByRole("button", { name: /^Send reminder/ })
  send.style.setProperty("--transition-duration-hold", "1ms")
  send.focus()
  await user.keyboard("{Enter>}")
  await screen.findByText(/^Sending a reminder/, undefined, { timeout: 3000 })
  await user.keyboard("{/Enter}")
}

async function chooseFromSelectionMenu(
  user: ReturnType<typeof userEvent.setup>,
  bar: HTMLElement,
  name: string
) {
  await user.click(within(bar).getByRole("button", { name: "Show actions" }))
  await user.click(await screen.findByRole("menuitem", { name }))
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
    expect(screen.getByRole("button", { name: /^Send reminder 1 ?reminder$/ })).toBeDefined()
    await holdSendReminder(user)

    expect(
      await screen.findByText("Reminder sent for 1 invoice", {}, { timeout: 3000 })
    ).toBeDefined()
  })

  it("sends no reminder when Esc cancels the hold, and keeps the selection", async () => {
    const user = userEvent.setup()
    const bar = await selectSentInvoice(user)
    within(bar)
      .getByRole("button", { name: /^Send reminder/ })
      .focus()

    await user.keyboard("{Enter>}")
    expect(within(bar).getByRole("button", { name: /^Hold to send 1 ?reminder$/ })).toBeDefined()
    await user.keyboard("{Escape}{/Enter}")

    expect(within(bar).getByRole("button", { name: /^Send reminder 1 ?reminder$/ })).toBeDefined()
    expect(screen.queryByText(/^Sending a reminder/)).toBeNull()
    expect(screen.getByRole("region", { name: "Selected invoices" })).toBeDefined()
  })

  it("offers Undo on a recorded payment, with focus, and states the reversal", async () => {
    const user = userEvent.setup()
    const bar = await selectSentInvoice(user)

    await chooseFromSelectionMenu(user, bar, "Record payment")

    expect(screen.getByText("Recorded payment for 1 invoice")).toBeDefined()
    const undo = screen.getByRole("button", { name: "Undo" })
    await waitFor(() => expect(document.activeElement).toBe(undo))
    expect(fireEvent.keyDown(undo, { key: "Enter", repeat: true })).toBe(false)

    await user.click(undo)

    const reversal = screen.getByText("Removed the payment from 1 invoice")
    expect(document.activeElement).toBe(reversal)
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull()
  })

  it("holds the other bar actions while a reminder sends, so none is overwritten", async () => {
    const user = userEvent.setup()
    const bar = await selectSentInvoice(user)
    await holdSendReminder(user)

    const actions = within(bar).getByRole("button", { name: "Show actions" })
    await user.click(actions)

    expect(actions.getAttribute("aria-disabled")).toBe("true")
    expect(screen.queryByRole("menuitem", { name: "Record payment" })).toBeNull()
  })

  it("says the reminder was not sent when Clear stops it", async () => {
    const user = userEvent.setup()
    const bar = await selectSentInvoice(user)
    await holdSendReminder(user)

    await user.click(within(bar).getByRole("button", { name: "Clear" }))

    expect(screen.getByText("Reminder not sent for 1 invoice")).toBeDefined()
  })

  it("keeps a selection made while the reminder sends", async () => {
    const user = userEvent.setup()
    await selectSentInvoice(user)
    await holdSendReminder(user)

    const [other] = screen.getAllByRole("row", { name: /Kestrel Analytics/ })
    other?.focus()
    await user.keyboard("x")
    await screen.findByText("Reminder sent for 1 invoice", undefined, { timeout: 3000 })

    expect(screen.getByRole("region", { name: "Selected invoices" }).textContent).toContain(
      "2 selected"
    )
  })

  it("keeps Undo when the selection changes", async () => {
    const user = userEvent.setup()
    const bar = await selectSentInvoice(user)
    await chooseFromSelectionMenu(user, bar, "Record payment")

    const [other] = screen.getAllByRole("row", { name: /Kestrel Analytics/ })
    other?.focus()
    await user.keyboard("x")

    expect(screen.getByRole("button", { name: "Undo" })).toBeDefined()
  })

  it("voids only after the dialog is confirmed, and offers no Undo", async () => {
    const user = userEvent.setup()
    const bar = await selectSentInvoice(user)

    await chooseFromSelectionMenu(user, bar, "Void 1 invoice")
    await user.click(await screen.findByRole("button", { name: "Cancel" }))
    expect(screen.queryByText("Voided 1 invoice")).toBeNull()

    await chooseFromSelectionMenu(user, bar, "Void 1 invoice")
    await user.click(await screen.findByRole("button", { name: "Void 1 invoice" }))

    expect(await screen.findByText("Voided 1 invoice")).toBeDefined()
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull()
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

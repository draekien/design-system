import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { RecordCardStates } from "./record-card.tsx"

async function chooseDelete(user: ReturnType<typeof userEvent.setup>) {
  const [trigger] = screen.getAllByRole("button", { name: "Show actions" })
  if (trigger === undefined) {
    throw new Error("No actions menu.")
  }
  await user.click(trigger)
  await user.click(await screen.findByRole("menuitem", { name: "Delete" }))
  return trigger
}

describe("RecordCardStates", () => {
  it("deletes a record only after the dialog stating it cannot be restored", async () => {
    const user = userEvent.setup()
    render(<RecordCardStates state="loaded" />)

    await chooseDelete(user)
    expect(await screen.findByRole("alertdialog", { name: "Delete REC-100004231?" })).toBeDefined()
    await user.click(screen.getByRole("button", { name: "Cancel" }))
    expect(screen.queryByText("Deleted REC-100004231")).toBeNull()

    const trigger = await chooseDelete(user)
    await user.click(await screen.findByRole("button", { name: "Delete record" }))

    const result = await screen.findByText("Deleted REC-100004231")
    expect(trigger.closest("li")?.contains(result)).toBe(true)
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })
})

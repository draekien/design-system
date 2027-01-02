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

describe("the record card's other actions", () => {
  it.each([
    ["Duplicate", "Duplicated REC-100004231", "Removed the duplicate of REC-100004231"],
    ["Pin", "Pinned REC-100004231", "Unpinned REC-100004231"],
    ["Archive", "Archived REC-100004231", "Restored REC-100004231"],
  ])("states what %s did on its card and undoes it", async (action, done, undone) => {
    const user = userEvent.setup()
    render(<RecordCardStates state="loaded" />)
    const [trigger] = screen.getAllByRole("button", { name: "Show actions" })
    if (trigger === undefined) {
      throw new Error("No actions menu.")
    }

    await user.click(trigger)
    await user.click(await screen.findByRole("menuitem", { name: action }))

    expect(trigger.closest("li")?.contains(await screen.findByText(done))).toBe(true)
    await user.click(screen.getByRole("button", { name: "Undo" }))
    expect(await screen.findByText(undone)).toBeDefined()
  })

  it.each([
    ["Edit", "Editing REC-100004231"],
    ["Share", "Shared REC-100004231"],
  ])("states what the %s button did", async (action, done) => {
    const user = userEvent.setup()
    render(<RecordCardStates state="loaded" />)
    const [button] = screen.getAllByRole("button", { name: action })
    if (button === undefined) {
      throw new Error(`No ${action} button.`)
    }

    await user.click(button)

    expect(button.closest("li")?.contains(await screen.findByText(done))).toBe(true)
  })
})

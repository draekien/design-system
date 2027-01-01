import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { isNamedAsTagged } from "../section-testing.ts"
import { tabsAccessibility } from "./tabs.accessibility.tsx"
import { TabsContents } from "./tabs.contents.example.tsx"

const tabs = () => within(screen.getByRole("tablist", { name: "Harbour Print" }))

describe("tabs accessibility tab", () => {
  it.each(tabsAccessibility.labelling.examples)("names the $role $name as tagged", (example) => {
    render(<example.Specimen />)

    expect(isNamedAsTagged(example)).toBe(true)
  })

  it("gives the list one tab stop, then the open view", async () => {
    render(<TabsContents />)

    await userEvent.tab()
    expect(document.activeElement).toBe(tabs().getByRole("tab", { selected: true }))
    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("tabpanel", { name: "Invoices 12" }))
  })

  it("opens the first and last tab with Home and End", async () => {
    render(<TabsContents />)

    await userEvent.tab()
    await userEvent.keyboard("{End}")
    expect(tabs().getByRole("tab", { selected: true })).toBe(
      tabs().getByRole("tab", { name: "Contacts 3" })
    )
    await userEvent.keyboard("{Home}")
    expect(tabs().getByRole("tab", { selected: true })).toBe(
      tabs().getByRole("tab", { name: "Invoices 12" })
    )
  })
})

import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { recordsDataset } from "../shared/datasets.tsx"
import { ListLockup } from "./record-list.tsx"

const items = recordsDataset.items({ data: "sample", seed: 1, count: 4 })

describe("ListLockup", () => {
  it("reads each row's status before its ID", () => {
    render(<ListLockup dataset={recordsDataset} state="loaded" items={items} hidden={new Set()} />)

    const row = screen.getByRole("link", { name: /Quarterly access review/ })

    expect(row.textContent).toMatch(/In review.*REC-104.*Quarterly access review/)
  })

  it("draws no checkboxes and no select hint when selection is hidden", () => {
    render(
      <ListLockup
        dataset={recordsDataset}
        state="loaded"
        items={items}
        hidden={new Set(["select"])}
      />
    )

    expect(screen.queryByRole("checkbox")).toBeNull()
    expect(screen.queryByText("select")).toBeNull()
  })

  it("selects every record with Control+A and announces the count", () => {
    render(<ListLockup dataset={recordsDataset} state="loaded" items={items} hidden={new Set()} />)

    fireEvent.keyDown(screen.getByRole("link", { name: /Quarterly access review/ }), {
      key: "a",
      ctrlKey: true,
    })

    expect(screen.getByRole("status").textContent).toBe("4 selected")
  })

  it("leaves Control+A to the browser when selection is hidden", () => {
    render(
      <ListLockup
        dataset={recordsDataset}
        state="loaded"
        items={items}
        hidden={new Set(["select"])}
      />
    )

    const link = screen.getByRole("link", { name: /Quarterly access review/ })

    expect(fireEvent.keyDown(link, { key: "a", ctrlKey: true })).toBe(true)
  })
})

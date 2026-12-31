import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableGroupRow,
  TableHead,
  TableHeader,
  TableRow,
  TableRowExpand,
  TableRowLink,
  TableRowLoading,
  TableRowSelect,
  TableSelectAll,
  TableSortButton,
} from "@/components/table.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"
import { usePeek } from "@/hooks/use-peek.ts"
import { useSelection, useSelectionCheckbox, useSelectionClear } from "@/hooks/use-selection.ts"
import { useSort, useSortHeader } from "@/hooks/use-sort.ts"
import {
  type Treegrid,
  useTreegrid,
  useTreegridGroupRow,
  useTreegridRow,
  useTreegridSortButton,
} from "@/hooks/use-treegrid.ts"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { tableAccessibility } from "./table.accessibility.tsx"
import { InvoiceTable } from "./table-parts.guidelines.tsx"

const ids = ["A", "B"]

function Row({ grid, id }: { grid: Treegrid; id: string }): React.ReactElement {
  const row = useTreegridRow(grid, id, { expandable: id === "A" })
  return (
    <>
      <TableRow {...row.rowProps}>
        <TableCell>
          <TableRowSelect label="Select" {...row.selectProps} />
        </TableCell>
        <TableCell>{id === "A" ? <TableRowExpand {...row.expandProps} /> : null}</TableCell>
        <TableHead>
          <TableRowLink href={`#${id}`}>{id}</TableRowLink>
        </TableHead>
      </TableRow>
      {row.rowProps.expanded ? <Child grid={grid} /> : null}
    </>
  )
}

function Child({ grid }: { grid: Treegrid }): React.ReactElement {
  const row = useTreegridRow(grid, "A1", { selectable: false })
  return (
    <TableRow {...row.rowProps} level={2}>
      <TableCell />
      <TableCell />
      <TableHead>A1</TableHead>
    </TableRow>
  )
}

function Grid(): React.ReactElement {
  const selection = useSelection()
  const expansion = useExpansion()
  const peek = usePeek()
  const grid = useTreegrid({ selection, expansion, peek, selectableValues: ids })
  const checkbox = useSelectionCheckbox(selection, ids)
  const { onKeyDown } = useSelectionClear({ onClear: selection.clear })
  const sortProps = useTreegridSortButton(grid)
  const secondSortProps = useTreegridSortButton(grid)
  return (
    <Table {...grid.getTableProps()}>
      <TableCaption>Grid</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>
            <TableSelectAll label="Select all" onKeyDown={onKeyDown} {...checkbox} />
          </TableHead>
          <TableHead>
            <TableSortButton {...sortProps}>First</TableSortButton>
          </TableHead>
          <TableHead>
            <TableSortButton {...secondSortProps}>Second</TableSortButton>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ids.map((id) => (
          <Row key={id} grid={grid} id={id} />
        ))}
      </TableBody>
    </Table>
  )
}

function GroupRow({ grid }: { grid: Treegrid }): React.ReactElement {
  const row = useTreegridGroupRow(grid, "sent", ids)
  return (
    <TableGroupRow {...row.rowProps}>
      <TableHead>Sent</TableHead>
    </TableGroupRow>
  )
}

function GroupGrid(): React.ReactElement {
  const expansion = useExpansion()
  const grid = useTreegrid({ expansion })
  return (
    <Table {...grid.getTableProps()}>
      <TableCaption>Groups</TableCaption>
      <TableBody>
        <GroupRow grid={grid} />
      </TableBody>
    </Table>
  )
}

function SortHead(): React.ReactElement {
  const header = useSortHeader(useSort(), "amount")
  return (
    <Table>
      <TableCaption>Sort</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead {...header.headerProps}>
            <TableSortButton direction={header.direction} {...header.buttonProps}>
              Amount
            </TableSortButton>
          </TableHead>
        </TableRow>
      </TableHeader>
    </Table>
  )
}

function row(name: string): HTMLElement {
  return screen.getByRole("row", { name })
}

describe("table accessibility tab", () => {
  it("draws the four sections with measured ratios", () => {
    render(<AccessibilitySections accessibility={tableAccessibility} />)

    expect(
      screen
        .getAllByRole("region")
        .map((region) => region.id)
        .filter((id) => id !== "")
    ).toEqual(["use-cases", "interaction-style", "keyboard-navigation", "labelling-elements"])
    expect(screen.getByText(/^Ring .* needs 3:1$/)).toBeDefined()
  })
})

describe("what the table accessibility tab states", () => {
  it("has one row tab stop, moves with arrows, Home and End, and reaches the sort buttons", async () => {
    render(<Grid />)
    const first = screen.getByRole("button", { name: "First" })
    expect(first.tabIndex).toBe(-1)
    row("A").focus()
    await userEvent.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(row("B"))
    await userEvent.keyboard("{Home}")
    expect(document.activeElement).toBe(row("A"))
    await userEvent.keyboard("{End}")
    expect(document.activeElement).toBe(row("B"))
    await userEvent.keyboard("{Home}{ArrowUp}")
    expect(document.activeElement).toBe(first)
    await userEvent.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Second" }))
    await userEvent.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(first)
    await userEvent.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(row("A"))
  })

  it("expands, moves to the child and parent, and collapses", async () => {
    render(<Grid />)
    row("A").focus()

    await userEvent.keyboard("{ArrowRight}")
    expect(row("A").getAttribute("aria-expanded")).toBe("true")
    await userEvent.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(row("A1"))
    await userEvent.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(row("A"))
    await userEvent.keyboard("{ArrowLeft}")
    expect(row("A").getAttribute("aria-expanded")).toBe("false")
  })

  it("selects with X, Shift+Space and Ctrl+A, and Esc closes the preview first", async () => {
    render(<Grid />)
    row("A").focus()

    await userEvent.keyboard("x")
    expect(row("A").getAttribute("aria-selected")).toBe("true")
    await userEvent.keyboard("{Shift>} {/Shift}")
    expect(row("A").getAttribute("aria-selected")).toBe("false")
    await userEvent.keyboard("{Control>}a{/Control}")
    expect(row("B").getAttribute("aria-selected")).toBe("true")
    await userEvent.keyboard(" ")
    expect(row("A").hasAttribute("data-peeked")).toBe(true)
    await userEvent.keyboard("{Escape}")
    expect(row("A").hasAttribute("data-peeked")).toBe(false)
    expect(row("B").getAttribute("aria-selected")).toBe("true")
    await userEvent.keyboard("{Escape}")
    expect(row("B").getAttribute("aria-selected")).toBe("false")
  })

  it("opens the row's link on Enter", async () => {
    render(<Grid />)
    const handleClick = vi.fn((event: Event) => event.preventDefault())
    screen.getByRole("link", { name: "A" }).addEventListener("click", handleClick)
    row("A").focus()

    await userEvent.keyboard("{Enter}")

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it("makes each control a tab stop in a plain table", async () => {
    render(
      <Table>
        <TableCaption>Plain</TableCaption>
        <TableBody>
          <TableRow>
            <TableCell>
              <TableRowSelect label="Select" />
            </TableCell>
            <TableHead>
              <TableRowLink href="#a">A</TableRowLink>
            </TableHead>
          </TableRow>
        </TableBody>
      </Table>
    )

    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("checkbox"))
    await userEvent.keyboard(" ")
    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("true")
    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "A" }))
  })

  it("hides a card's column names and loading rows from screen readers", () => {
    const { container } = render(<InvoiceTable layout="content" count={1} />)
    const label = container.querySelector("tbody td span")
    expect(label?.textContent).toBe("Due")
    expect(label?.getAttribute("aria-hidden")).toBe("true")

    render(
      <Table>
        <TableBody>
          <TableRowLoading data-testid="loading">
            <TableCell>x</TableCell>
          </TableRowLoading>
        </TableBody>
      </Table>
    )
    expect(screen.getByTestId("loading").getAttribute("aria-hidden")).toBe("true")
  })

  it("expands and collapses a group row with Enter and Space", async () => {
    render(<GroupGrid />)
    row("Sent").focus()

    await userEvent.keyboard("{Enter}")
    expect(row("Sent").getAttribute("aria-expanded")).toBe("true")
    await userEvent.keyboard(" ")
    expect(row("Sent").getAttribute("aria-expanded")).toBe("false")
  })

  it("scrolls the table with Shift and the arrow keys", async () => {
    render(<Grid />)
    const container = screen.getByRole("treegrid").parentElement
    const scrollBy = vi.fn()
    Object.assign(container ?? {}, { scrollBy })
    row("A").focus()

    await userEvent.keyboard("{Shift>}{ArrowRight}{ArrowLeft}{/Shift}")

    expect(scrollBy.mock.calls).toEqual([[{ left: 40 }], [{ left: -40 }]])
  })

  it("leaves plain ← and → to the browser on a row with nothing to expand or leave", () => {
    render(<Grid />)
    const leaf = row("B")
    leaf.focus()

    expect(fireEvent.keyDown(leaf, { key: "ArrowRight" })).toBe(true)
    expect(fireEvent.keyDown(leaf, { key: "ArrowLeft" })).toBe(true)
  })

  it("sorts with Enter and Space and states the order on the column header", async () => {
    render(<SortHead />)
    const header = screen.getByRole("columnheader", { name: "Amount" })

    await userEvent.tab()
    await userEvent.keyboard("{Enter}")
    expect(header.getAttribute("aria-sort")).toBe("ascending")
    await userEvent.keyboard(" ")
    expect(header.getAttribute("aria-sort")).toBe("descending")
  })

  it("describes a chevron by its row's name", () => {
    render(<Grid />)
    const chevron = screen.getByRole("button", { name: "Expand" })
    const described = chevron.getAttribute("aria-describedby") ?? ""
    expect(document.getElementById(described)?.textContent).toBe("A")
  })

  it("stops the loading pulse and the chevron transition under reduced motion", () => {
    const { container } = render(<Grid />)
    expect(container.querySelector("[data-slot=table-row-expand] svg")?.classList).toContain(
      "motion-safe:transition-transform"
    )
    const loading = render(
      <Table>
        <TableBody>
          <TableRowLoading>
            <TableCell>x</TableCell>
          </TableRowLoading>
        </TableBody>
      </Table>
    )
    expect(loading.container.querySelector("td span")?.classList).toContain(
      "motion-safe:animate-pulse"
    )
  })
})

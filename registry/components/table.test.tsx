import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableColumn,
  TableColumnGroup,
  TableFooter,
  TableGroupRow,
  TableHead,
  TableHeader,
  TableRow,
  TableRowAction,
  TableRowExpand,
  TableRowLink,
  TableRowLoading,
  TableRowMessage,
  TableRowSelect,
  TableSelectAll,
  TableSortButton,
} from "@/components/table.tsx"

const invoices = [
  { id: "INV-104", customer: "Acme Pty Ltd" },
  { id: "INV-105", customer: "Birch & Co" },
]

describe("Table", () => {
  it("renders a static table with every table element when it sets no state", () => {
    render(
      <Table>
        <TableCaption>Plans</TableCaption>
        <TableColumnGroup>
          <TableColumn span={2} />
        </TableColumnGroup>
        <TableHeader>
          <TableRow>
            <TableHead>Plan</TableHead>
            <TableHead align="end">Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead>Team</TableHead>
            <TableCell align="end">$20</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableHead>Total</TableHead>
            <TableCell align="end">$20</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    )

    const table = screen.getByRole("table", { name: "Plans" })
    expect(screen.queryByRole("treegrid")).toBeNull()
    expect(screen.getByRole("columnheader", { name: "Price" }).getAttribute("scope")).toBe("col")
    expect(screen.getByRole("rowheader", { name: "Team" }).getAttribute("scope")).toBe("row")
    expect(screen.getByRole("rowheader", { name: "Total" }).closest("tfoot")).not.toBeNull()
    expect(
      within(table)
        .getAllByRole("row")
        .every((tr) => tr.tabIndex === -1)
    ).toBe(true)
  })

  it("draws the state its props pass on the rows of a treegrid, and none it leaves unset", () => {
    render(
      <Table role="treegrid" aria-label="Invoices">
        <TableBody>
          <TableGroupRow expanded selected={false}>
            <TableHead>
              <TableRowExpand label="Collapse" shortcut="ArrowLeft" />
              Sent
            </TableHead>
          </TableGroupRow>
          <TableRow level={2} selected peeked>
            <TableHead>Acme Pty Ltd</TableHead>
            <TableCell>$4,200.00</TableCell>
          </TableRow>
          <TableRow level={2}>
            <TableHead>Birch &amp; Co</TableHead>
          </TableRow>
        </TableBody>
      </Table>
    )

    const group = screen.getByRole("row", { name: /Sent/ })
    const acme = screen.getByRole("row", { name: "Acme Pty Ltd" })
    const birch = screen.getByRole("row", { name: "Birch & Co" })
    expect(group.getAttribute("aria-expanded")).toBe("true")
    expect(group.getAttribute("aria-selected")).toBe("false")
    expect(group.getAttribute("aria-level")).toBe("1")
    expect(
      within(group).getByRole("button", { name: "Collapse" }).getAttribute("aria-keyshortcuts")
    ).toBe("ArrowLeft")
    expect(acme.getAttribute("aria-selected")).toBe("true")
    expect(acme.getAttribute("aria-level")).toBe("2")
    expect(acme.hasAttribute("data-peeked")).toBe(true)
    expect(within(acme).getByRole("gridcell", { name: "$4,200.00" })).toBeDefined()
    expect(birch.hasAttribute("aria-selected")).toBe(false)
    expect(birch.hasAttribute("aria-expanded")).toBe(false)
    expect(birch.hasAttribute("data-peeked")).toBe(false)
  })

  it("makes a record's checkbox and link tab stops in a body row of a plain table", async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>
              <TableRowSelect label="Select" checked={false} onCheckedChange={onCheckedChange} />
            </TableCell>
            <TableHead>
              <TableRowLink href="/invoices/INV-104">Acme Pty Ltd</TableRowLink>
            </TableHead>
          </TableRow>
        </TableBody>
      </Table>
    )

    await user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole("checkbox", { name: "Select Acme Pty Ltd" })
    )
    await user.keyboard(" ")
    expect(onCheckedChange).toHaveBeenCalledOnce()
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Acme Pty Ltd" }))
    expect(screen.getByRole("link", { name: "Acme Pty Ltd" }).getAttribute("href")).toBe(
      "/invoices/INV-104"
    )
    expect(screen.queryByRole("treegrid")).toBeNull()
    expect(screen.getByRole("row").hasAttribute("aria-level")).toBe(false)
  })

  it("draws a sort button that runs its press and shows the column's order", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead aria-sort="descending" align="end">
              <TableSortButton direction="descending" onClick={onClick}>
                Amount
              </TableSortButton>
            </TableHead>
          </TableRow>
        </TableHeader>
      </Table>
    )

    const button = screen.getByRole("button", { name: "Amount" })
    await user.click(button)
    expect(onClick).toHaveBeenCalledOnce()
    expect(button.getAttribute("type")).toBe("button")
    expect(screen.getByRole("columnheader", { name: "Amount" }).getAttribute("aria-sort")).toBe(
      "descending"
    )
  })

  it("hides a loading row from screen readers and draws no values in it", () => {
    render(
      <Table>
        <TableBody>
          <TableRowLoading>
            <TableCell>
              <TableRowSelect label="Select" shortcut="X" />
            </TableCell>
            <TableHead>
              <TableRowLink href="/invoices">Customer</TableRowLink>
            </TableHead>
            <TableCell align="end">Amount</TableCell>
          </TableRowLoading>
        </TableBody>
      </Table>
    )

    expect(screen.queryByRole("row")).toBeNull()
    expect(screen.queryByText("Customer")).toBeNull()
    expect(screen.queryByText("Amount")).toBeNull()
  })
})

const bell = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3L4 11Z" />
  </svg>
)

describe("TableRowAction", () => {
  it("takes disabled from its render element, not from its own props", () => {
    expect(
      // @ts-expect-error a render element carries its own disabled
      <TableRowAction label="Send reminder" disabled render={<button type="button" />} />
    ).toBeDefined()
  })

  it("disables the button and ignores clicks when disabled", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableHead>Acme Pty Ltd</TableHead>
            <TableCell>
              <TableRowAction label="Send reminder" disabled onClick={onClick}>
                {bell}
              </TableRowAction>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )
    const button = screen.getByRole("button", { name: "Send reminder Acme Pty Ltd" })

    await user.click(button)
    expect(button).toHaveProperty("disabled", true)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("is a tab stop in a table useTreegrid does not wire", async () => {
    const user = userEvent.setup()
    render(
      <Table>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableHead>{invoice.customer}</TableHead>
              <TableCell>
                <TableRowAction label="Send reminder">{bell}</TableRowAction>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )

    await user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Send reminder Acme Pty Ltd" })
    )
  })

  it("draws a control only in the loaded row, not in the loading row", () => {
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableHead>Acme Pty Ltd</TableHead>
            <TableCell>
              <TableRowAction label="Send reminder">{bell}</TableRowAction>
            </TableCell>
          </TableRow>
          <TableRowLoading>
            <TableHead>Birch &amp; Co</TableHead>
            <TableCell>
              <TableRowAction label="Send reminder">{bell}</TableRowAction>
            </TableCell>
          </TableRowLoading>
        </TableBody>
      </Table>
    )

    expect(screen.getAllByRole("button", { hidden: true })).toEqual([
      screen.getByRole("button", { name: "Send reminder Acme Pty Ltd" }),
    ])
  })
})

describe("Table layouts and columns", () => {
  const cards = (layout: "comparison" | "content") => (
    <Table layout={layout}>
      <TableBody>
        <TableRow>
          <TableHead>variant</TableHead>
          <TableCell label="Default">primary</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )

  it("draws a cell's label, hidden from screen readers, only in a content table", () => {
    const { rerender } = render(cards("comparison"))
    expect(screen.queryByText("Default")).toBeNull()

    rerender(cards("content"))

    expect(screen.getByText("Default").getAttribute("aria-hidden")).toBe("true")
    expect(screen.getByRole("cell", { name: "primary" })).toBeDefined()
  })

  it("holds a pinned cell at its offset from the side it names", () => {
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableHead pinned={{ side: "start", offset: 0 }}>Acme</TableHead>
            <TableCell pinned={{ side: "end", offset: 48 }}>$20</TableCell>
            <TableCell>Sent</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    const name = screen.getByRole("rowheader", { name: "Acme" })
    const amount = screen.getByRole("cell", { name: "$20" })
    expect([name.style.position, name.style.insetInlineStart]).toEqual(["sticky", "0px"])
    expect([amount.style.position, amount.style.insetInlineEnd]).toEqual(["sticky", "48px"])
    expect(screen.getByRole("cell", { name: "Sent" }).style.position).toBe("")
  })

  it("names the select-all checkbox by its label and reports a press", async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <TableSelectAll label="Select all" indeterminate onCheckedChange={onCheckedChange} />
            </TableHead>
          </TableRow>
        </TableHeader>
      </Table>
    )

    const checkbox = screen.getByRole("checkbox", { name: "Select all" })
    expect(checkbox.getAttribute("aria-checked")).toBe("mixed")
    await user.click(checkbox)

    expect(onCheckedChange).toHaveBeenCalledOnce()
  })

  it("draws a message across every column it spans", () => {
    render(
      <Table>
        <TableBody>
          <TableRowMessage colSpan={3}>No invoices yet.</TableRowMessage>
        </TableBody>
      </Table>
    )

    expect(screen.getByRole("cell", { name: "No invoices yet." }).getAttribute("colspan")).toBe("3")
  })

  it("draws the chevron's 2px ring outline on keyboard focus", () => {
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>
              <TableRowExpand label="Expand" />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    const { classList } = screen.getByRole("button", { name: "Expand" })
    expect(classList).toContain("focus-visible:outline-solid")
    expect(classList).toContain("focus-visible:outline-2")
    expect(classList).toContain("outline-ring")
  })

  it("shows a content table's hidden header while a control in it has focus", () => {
    render(
      <Table layout="content">
        <TableHeader>
          <TableRow>
            <TableHead>Prop</TableHead>
          </TableRow>
        </TableHeader>
      </Table>
    )

    expect(screen.getByRole("rowgroup").className).toContain("@max-stack:focus-within:not-sr-only")
  })
})

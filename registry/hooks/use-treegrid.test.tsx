import { Menu } from "@base-ui/react/menu"
import { fireEvent, render, screen, within } from "@testing-library/react"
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
  TableRowAction,
  TableRowExpand,
  TableRowLink,
  TableRowSelect,
  TableSortButton,
} from "@/components/table.tsx"
import { type Expansion, useExpansion, useIsExpanded } from "@/hooks/use-expansion.ts"
import { usePeek } from "@/hooks/use-peek.ts"
import { useSelection } from "@/hooks/use-selection.ts"
import { type SortState, useSort, useSortHeader } from "@/hooks/use-sort.ts"
import {
  type Treegrid,
  type TreegridKeys,
  useTreegrid,
  useTreegridGroupRow,
  useTreegridRow,
  useTreegridSortButton,
} from "@/hooks/use-treegrid.ts"

type Invoice = { id: string; customer: string; amount: string; lines: ReadonlyArray<string> }

const acme: Invoice = {
  id: "INV-104",
  customer: "Acme Pty Ltd",
  amount: "$4,200.00",
  lines: ["Design", "Build"],
}
const birch: Invoice = { id: "INV-105", customer: "Birch & Co", amount: "$1,300.00", lines: [] }
const invoices: ReadonlyArray<Invoice> = [acme, birch]

const invoiceIds = invoices.map((invoice) => invoice.id)

type State = "selection" | "peek" | "expansion"

type InvoiceTableProps = {
  onOpen?: (id: string) => void
  onPeekValueChange?: (value: string | null) => void
  onSelectedValuesChange?: (values: ReadonlyArray<string>) => void
  onSortChange?: (sort: { column: string; direction: "ascending" | "descending" }) => void
  onRowRender?: (value: string) => void
  without?: ReadonlyArray<State>
  keys?: Partial<TreegridKeys>
  defaultExpandedValues?: ReadonlyArray<string>
  selectableValues?: ReadonlyArray<string> | undefined
}

type RowContext = {
  grid: Treegrid
  expansion: Expansion
  onOpen: (id: string) => void
  onRowRender: (value: string) => void
}

function SortHead({
  grid,
  sort,
  column,
  children,
}: {
  grid: Treegrid
  sort: SortState
  column: string
  children: string
}) {
  const header = useSortHeader(sort, column)
  return (
    <TableHead {...header.headerProps}>
      <TableSortButton
        direction={header.direction}
        {...header.buttonProps}
        {...useTreegridSortButton(grid)}
      >
        {children}
      </TableSortButton>
    </TableHead>
  )
}

function LineRow({ context, value, line }: { context: RowContext; value: string; line: string }) {
  context.onRowRender(value)
  return (
    <TableRow {...useTreegridRow(context.grid, value, { selectable: false }).rowProps} level={3}>
      <TableCell />
      <TableHead>{line}</TableHead>
      <TableCell />
    </TableRow>
  )
}

function InvoiceRow({ context, invoice }: { context: RowContext; invoice: Invoice }) {
  const { grid, expansion, onOpen } = context
  context.onRowRender(invoice.id)
  const expandable = invoice.lines.length > 0
  const row = useTreegridRow(grid, invoice.id, { expandable })
  const expanded = useIsExpanded(expansion, invoice.id)
  return (
    <>
      <TableRow {...row.rowProps} level={2}>
        <TableCell>
          <TableRowSelect label="Select" {...row.selectProps} />
        </TableCell>
        <TableHead>
          {expandable ? <TableRowExpand {...row.expandProps} /> : null}
          <TableRowLink
            href={`/invoices/${invoice.id}`}
            onClick={(event) => {
              event.preventDefault()
              onOpen(invoice.id)
            }}
          >
            {invoice.customer}
          </TableRowLink>
        </TableHead>
        <TableCell align="end">{invoice.amount}</TableCell>
      </TableRow>
      {expanded
        ? invoice.lines.map((line) => (
            <LineRow key={line} context={context} value={`${invoice.id}:${line}`} line={line} />
          ))
        : null}
    </>
  )
}

function SentGroup({ context, children }: { context: RowContext; children: React.ReactNode }) {
  const { grid, expansion } = context
  context.onRowRender("sent")
  const row = useTreegridGroupRow(grid, "sent", invoiceIds)
  const expanded = useIsExpanded(expansion, "sent")
  return (
    <>
      <TableGroupRow {...row.rowProps}>
        <TableCell>
          <TableRowSelect label="Select" {...row.selectProps} />
        </TableCell>
        <TableHead>
          <TableRowExpand {...row.expandProps} />
          Sent
        </TableHead>
        <TableCell align="end">$5,500.00</TableCell>
      </TableGroupRow>
      {expanded ? children : null}
    </>
  )
}

function InvoiceTable({
  onOpen = vi.fn(),
  onPeekValueChange,
  onSelectedValuesChange,
  onSortChange,
  onRowRender = vi.fn(),
  without = [],
  keys,
  defaultExpandedValues = ["sent"],
  selectableValues,
}: InvoiceTableProps) {
  const selection = useSelection({ onSelectedValuesChange })
  const peek = usePeek({ onPeekValueChange })
  const expansion = useExpansion({ defaultExpandedValues })
  const sort = useSort({ defaultSort: { column: "amount", direction: "descending" }, onSortChange })
  const grid = useTreegrid({
    selection: without.includes("selection") ? undefined : selection,
    peek: without.includes("peek") ? undefined : peek,
    expansion: without.includes("expansion") ? undefined : expansion,
    keys,
    selectableValues,
  })
  const context: RowContext = { grid, expansion, onOpen, onRowRender }
  return (
    <Table {...grid.getTableProps()}>
      <TableCaption>Invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>
            <span className="sr-only">Select</span>
          </TableHead>
          <SortHead grid={grid} sort={sort} column="customer">
            Customer
          </SortHead>
          <SortHead grid={grid} sort={sort} column="amount">
            Amount
          </SortHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <SentGroup context={context}>
          {invoices.map((invoice) => (
            <InvoiceRow key={invoice.id} context={context} invoice={invoice} />
          ))}
        </SentGroup>
      </TableBody>
    </Table>
  )
}

function row(name: string) {
  return screen.getByRole("row", { name: new RegExp(name) })
}

describe("useTreegrid focus", () => {
  it("makes the table a treegrid named by its caption with one tab stop on its rows", async () => {
    const user = userEvent.setup()
    render(<InvoiceTable />)

    expect(screen.getByRole("treegrid", { name: "Invoices" })).toBeDefined()
    await user.tab()
    expect(document.activeElement).toBe(row("Sent"))
    expect(row("Acme").getAttribute("aria-level")).toBe("2")
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(row("Acme"))
    expect(row("Sent").tabIndex).toBe(-1)
    expect(row("Acme").tabIndex).toBe(0)
  })

  it("expands with → and moves into the children, and collapses with ← then moves to the parent", async () => {
    const user = userEvent.setup()
    render(<InvoiceTable />)

    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(row("Acme").getAttribute("aria-expanded")).toBe("false")
    expect(row("Birch").hasAttribute("aria-expanded")).toBe(false)
    await user.keyboard("{ArrowRight}")
    expect(row("Acme").getAttribute("aria-expanded")).toBe("true")
    await user.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(row("Design"))
    await user.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(row("Acme"))
    await user.keyboard("{ArrowLeft}")
    expect(screen.queryByRole("row", { name: /Design/ })).toBeNull()
    await user.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(row("Sent"))
    await user.keyboard("{Enter}")
    expect(screen.queryByRole("row", { name: /Acme/ })).toBeNull()
  })

  it("moves ← from a row that cannot expand to its parent, even when its value is expanded", async () => {
    const user = userEvent.setup()
    render(<InvoiceTable defaultExpandedValues={["sent", birch.id]} />)

    await user.tab()
    await user.keyboard("{End}")
    expect(document.activeElement).toBe(row("Birch"))
    await user.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(row("Sent"))
  })

  it("makes each sortable header a tab stop while the body has no row to focus", async () => {
    const user = userEvent.setup()
    function Headers() {
      const sort = useSort({ defaultSort: { column: "amount", direction: "ascending" } })
      const grid = useTreegrid()
      return (
        <Table {...grid.getTableProps()}>
          <TableCaption>Invoices</TableCaption>
          <TableHeader>
            <TableRow>
              <SortHead grid={grid} sort={sort} column="customer">
                Customer
              </SortHead>
              <SortHead grid={grid} sort={sort} column="amount">
                Amount
              </SortHead>
            </TableRow>
          </TableHeader>
          <TableBody />
        </Table>
      )
    }
    render(<Headers />)

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Customer" }))
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Amount" }))
  })

  it("moves the tab stop to the headers when every row is removed, and back to a row when one is replaced", async () => {
    const user = userEvent.setup()
    function CustomerRow({ grid, customer }: { grid: Treegrid; customer: string }) {
      return (
        <TableRow {...useTreegridRow(grid, customer).rowProps}>
          <TableHead>{customer}</TableHead>
        </TableRow>
      )
    }
    function Invoices({ rows }: { rows: ReadonlyArray<string> }) {
      const sort = useSort({ defaultSort: { column: "customer", direction: "ascending" } })
      const grid = useTreegrid()
      return (
        <Table {...grid.getTableProps()}>
          <TableCaption>Invoices</TableCaption>
          <TableHeader>
            <TableRow>
              <SortHead grid={grid} sort={sort} column="customer">
                Customer
              </SortHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((customer) => (
              <CustomerRow key={customer} grid={grid} customer={customer} />
            ))}
          </TableBody>
        </Table>
      )
    }
    const { rerender } = render(<Invoices rows={["Acme"]} />)

    rerender(<Invoices rows={[]} />)
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Customer" }))

    rerender(<Invoices rows={["Acme", "Birch"]} />)
    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(row("Birch"))
    rerender(<Invoices rows={["Acme", "Cobalt"]} />)
    await user.tab()
    expect(document.activeElement).toBe(row("Acme"))
  })

  it("binds the keys passed in place of the defaults, keeps a default passed as undefined, and turns peek off with []", async () => {
    const user = userEvent.setup()
    const onPeekValueChange = vi.fn()
    render(
      <InvoiceTable
        keys={{ next: ["j"], peek: [], select: undefined }}
        onPeekValueChange={onPeekValueChange}
      />
    )

    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(row("Sent"))
    await user.keyboard("j j")
    expect(document.activeElement).toBe(row("Birch"))
    expect(onPeekValueChange).not.toHaveBeenCalled()
    await user.keyboard("x")
    expect(row("Birch").getAttribute("aria-selected")).toBe("true")
    expect(row("Birch").getAttribute("aria-keyshortcuts")).toBe(
      "X Shift+Space Enter ArrowUp j Home End Shift+ArrowLeft Shift+ArrowRight Escape"
    )
  })

  it("keeps Space and the arrow keys from scrolling the page from the focused row, but not from a control inside it", () => {
    render(<InvoiceTable keys={{ peek: [], next: [] }} />)

    expect(fireEvent.keyDown(row("Birch"), { key: " " })).toBe(false)
    expect(fireEvent.keyDown(row("Birch"), { key: "ArrowDown" })).toBe(false)
    expect(fireEvent.keyDown(row("Birch"), { key: "a" })).toBe(true)
    expect(fireEvent.keyDown(within(row("Birch")).getByRole("link"), { key: " " })).toBe(true)
  })
})

describe("useTreegrid rows", () => {
  it("opens the row's link with Enter, and its parent's link from a child row", async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    render(<InvoiceTable onOpen={onOpen} />)

    await user.tab()
    await user.keyboard("{ArrowDown}{Enter}")
    expect(onOpen).toHaveBeenLastCalledWith("INV-104")
    await user.keyboard("{ArrowRight}{ArrowDown}{Enter}")
    expect(onOpen).toHaveBeenCalledTimes(2)
    expect(onOpen).toHaveBeenLastCalledWith("INV-104")
  })

  it("opens the row's link from a click anywhere on the row except its checkbox", async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    render(<InvoiceTable onOpen={onOpen} />)

    await user.click(within(row("Acme")).getByText("$4,200.00"))
    expect(onOpen).toHaveBeenLastCalledWith("INV-104")
    await user.click(within(row("Acme")).getByRole("checkbox"))
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it("opens the parent's link from a click on a child row without its own link", async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    render(<InvoiceTable onOpen={onOpen} />)

    await user.tab()
    await user.keyboard("{ArrowDown}{ArrowRight}")
    await user.click(within(row("Design")).getByText("Design"))
    expect(onOpen).toHaveBeenCalledTimes(1)
    expect(onOpen).toHaveBeenLastCalledWith("INV-104")
  })

  it("toggles a row from its expand button and makes the row the tab stop", async () => {
    const user = userEvent.setup()
    render(<InvoiceTable />)

    await user.click(within(row("Acme")).getByRole("button", { name: "Expand" }))
    expect(row("Acme").getAttribute("aria-expanded")).toBe("true")
    expect(row("Acme").tabIndex).toBe(0)
  })

  it("names the expand button and the checkbox after the keys the grid binds, following a remap", async () => {
    const user = userEvent.setup()
    const { unmount } = render(<InvoiceTable />)

    const expand = within(row("Acme")).getByRole("button", { name: "Expand" })
    expect(expand.getAttribute("aria-keyshortcuts")).toBe("ArrowRight")
    expect(within(row("Acme")).getByRole("checkbox").getAttribute("aria-keyshortcuts")).toBe("X")
    await user.click(expand)
    expect(
      within(row("Acme"))
        .getByRole("button", { name: "Collapse" })
        .getAttribute("aria-keyshortcuts")
    ).toBe("ArrowLeft")
    unmount()

    render(<InvoiceTable keys={{ select: ["S"], expand: ["L"] }} />)
    expect(within(row("Acme")).getByRole("checkbox").getAttribute("aria-keyshortcuts")).toBe("S")
    expect(
      within(row("Acme")).getByRole("button", { name: "Expand" }).getAttribute("aria-keyshortcuts")
    ).toBe("L")
  })

  it("announces on each row only the keys that row has", async () => {
    const user = userEvent.setup()
    render(<InvoiceTable />)
    await user.click(within(row("Acme")).getByRole("button", { name: "Expand" }))

    expect(row("Sent").getAttribute("aria-keyshortcuts")).toBe(
      "X Shift+Space Enter Space ArrowUp ArrowDown Home End ArrowLeft ArrowRight Shift+ArrowLeft Shift+ArrowRight Escape"
    )
    expect(row("Acme").getAttribute("aria-keyshortcuts")).toBe(
      "Space X Shift+Space Enter ArrowUp ArrowDown Home End ArrowLeft ArrowRight Shift+ArrowLeft Shift+ArrowRight Escape"
    )
    expect(row("Design").getAttribute("aria-keyshortcuts")).toBe(
      "Space Enter ArrowUp ArrowDown Home End Shift+ArrowLeft Shift+ArrowRight Escape"
    )
  })
})

describe("useTreegrid peek and selection", () => {
  it("peeks with Space, follows focus while peek is open, and closes peek before clearing selection on Esc", async () => {
    const user = userEvent.setup()
    const onPeekValueChange = vi.fn()
    const onSelectedValuesChange = vi.fn()
    render(
      <InvoiceTable
        onPeekValueChange={onPeekValueChange}
        onSelectedValuesChange={onSelectedValuesChange}
      />
    )

    await user.tab()
    await user.keyboard("{ArrowDown} ")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("INV-104")
    expect(row("Acme").hasAttribute("data-peeked")).toBe(true)
    await user.keyboard("{ArrowDown}")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("INV-105")
    await user.keyboard("x")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["INV-105"])
    await user.keyboard("{Escape}")
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
    await user.keyboard("{Escape}")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith([])
  })

  it("peeks the parent record from a child row with Space", async () => {
    const user = userEvent.setup()
    const onPeekValueChange = vi.fn()
    render(<InvoiceTable onPeekValueChange={onPeekValueChange} />)

    await user.tab()
    await user.keyboard("{ArrowDown}{ArrowRight}{ArrowDown} ")
    expect(document.activeElement).toBe(row("Design"))
    expect(onPeekValueChange).toHaveBeenLastCalledWith("INV-104")
  })

  it("closes peek and moves the tab stop to a group when a row inside it collapses", async () => {
    const user = userEvent.setup()
    const onPeekValueChange = vi.fn()
    render(<InvoiceTable onPeekValueChange={onPeekValueChange} />)

    await user.tab()
    await user.keyboard("{ArrowDown} ")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("INV-104")

    await user.click(within(row("Sent")).getByRole("button", { name: "Collapse" }))
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
    expect(screen.queryByRole("row", { name: /Acme/ })).toBeNull()
    expect(row("Sent").tabIndex).toBe(0)
  })

  it("selects a row with X or Shift+Space, every row in a group from its header, and never a row without a checkbox", async () => {
    const user = userEvent.setup()
    const onSelectedValuesChange = vi.fn()
    render(<InvoiceTable onSelectedValuesChange={onSelectedValuesChange} />)

    expect(screen.getByRole("treegrid").getAttribute("aria-multiselectable")).toBe("true")
    expect(row("Acme").getAttribute("aria-selected")).toBe("false")
    await user.tab()
    await user.keyboard("{ArrowDown}x")
    expect(row("Acme").getAttribute("aria-selected")).toBe("true")
    expect(within(row("Sent")).getByRole("checkbox").getAttribute("aria-checked")).toBe("mixed")
    await user.keyboard("{ArrowUp}{Shift>} {/Shift}")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["INV-104", "INV-105"])
    expect(row("Sent").getAttribute("aria-selected")).toBe("true")
    await user.keyboard("{ArrowDown}{ArrowRight}{ArrowDown}x")
    expect(onSelectedValuesChange).toHaveBeenCalledTimes(2)
    expect(row("Design").hasAttribute("aria-selected")).toBe(false)
  })
})

describe("useTreegrid states", () => {
  it("renders again only the row whose selection changes", async () => {
    const user = userEvent.setup()
    const onRowRender = vi.fn()
    render(<InvoiceTable onRowRender={onRowRender} />)
    onRowRender.mockClear()

    await user.click(within(row("Birch")).getByRole("checkbox"))

    expect(new Set(onRowRender.mock.calls.flat())).toEqual(new Set(["INV-105", "sent"]))
  })

  it("renders again only the rows the tab stop moves between", async () => {
    const user = userEvent.setup()
    const onRowRender = vi.fn()
    render(<InvoiceTable onRowRender={onRowRender} />)
    await user.tab()
    await user.keyboard("{ArrowDown}")
    onRowRender.mockClear()

    await user.keyboard("{ArrowDown}")

    expect(new Set(onRowRender.mock.calls.flat())).toEqual(new Set(["INV-104", "INV-105"]))
  })

  it("leaves selection's keys, shortcuts and state off a table without a selection", async () => {
    const user = userEvent.setup()
    const onSelectedValuesChange = vi.fn()
    render(<InvoiceTable without={["selection"]} onSelectedValuesChange={onSelectedValuesChange} />)

    expect(screen.getByRole("treegrid").hasAttribute("aria-multiselectable")).toBe(false)
    expect(row("Acme").hasAttribute("aria-selected")).toBe(false)
    expect(row("Acme").getAttribute("aria-keyshortcuts")?.split(" ")).not.toContain("X")
    await user.tab()
    await user.keyboard("{ArrowDown}x")
    expect(onSelectedValuesChange).not.toHaveBeenCalled()
  })

  it("leaves peek's key, shortcut and state off a table without a peek", async () => {
    const user = userEvent.setup()
    const onPeekValueChange = vi.fn()
    render(<InvoiceTable without={["peek"]} onPeekValueChange={onPeekValueChange} />)

    expect(row("Acme").getAttribute("aria-keyshortcuts")?.split(" ")).not.toContain("Space")
    await user.tab()
    await user.keyboard("{ArrowDown} ")
    expect(onPeekValueChange).not.toHaveBeenCalled()
    expect(row("Acme").hasAttribute("data-peeked")).toBe(false)
  })

  it("leaves expansion's keys and state off a table without an expansion", async () => {
    const user = userEvent.setup()
    render(<InvoiceTable without={["expansion"]} />)

    expect(row("Sent").hasAttribute("aria-expanded")).toBe(false)
    expect(row("Acme").hasAttribute("aria-expanded")).toBe(false)
    expect(
      within(row("Sent")).getByRole("button", { name: "Expand" }).hasAttribute("aria-keyshortcuts")
    ).toBe(false)
    await user.tab()
    await user.keyboard("{ArrowDown}{ArrowRight}")
    expect(screen.queryByRole("row", { name: /Design/ })).toBeNull()
    await user.keyboard("{ArrowUp}{Enter}")
    expect(row("Acme")).toBeDefined()
  })
})

describe("useTreegrid sorting", () => {
  it("sorts from a header button, and moves between the rows and the headers by keyboard", async () => {
    const user = userEvent.setup()
    const onSortChange = vi.fn()
    render(<InvoiceTable onSortChange={onSortChange} />)

    const amount = screen.getByRole("columnheader", { name: "Amount" })
    expect(amount.getAttribute("aria-sort")).toBe("descending")
    expect(screen.getByRole("columnheader", { name: "Customer" }).hasAttribute("aria-sort")).toBe(
      false
    )
    await user.tab()
    await user.keyboard("{ArrowUp}")
    expect(document.activeElement).toBe(within(amount).getByRole("button"))
    await user.keyboard("{Enter}")
    expect(onSortChange).toHaveBeenLastCalledWith({ column: "amount", direction: "ascending" })
    expect(amount.getAttribute("aria-sort")).toBe("ascending")
    await user.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Customer" }))
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(row("Sent"))
  })

  it("moves ↓ from a header to the first row, not to the row focused before", async () => {
    const user = userEvent.setup()
    render(<InvoiceTable />)

    await user.tab()
    await user.keyboard("{End}")
    expect(document.activeElement).toBe(row("Birch"))
    within(screen.getByRole("columnheader", { name: "Amount" }))
      .getByRole("button")
      .focus()
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(row("Sent"))
  })
})

const bell = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3L4 11Z" />
  </svg>
)

function ActionRow({
  grid,
  invoice,
  onOpen,
  action,
}: {
  grid: Treegrid
  invoice: Invoice
  onOpen: (id: string) => void
  action: React.ReactNode
}) {
  return (
    <TableRow {...useTreegridRow(grid, invoice.id).rowProps}>
      <TableHead>
        <TableRowLink
          href={`/invoices/${invoice.id}`}
          onClick={(event) => {
            event.preventDefault()
            onOpen(invoice.id)
          }}
        >
          {invoice.customer}
        </TableRowLink>
      </TableHead>
      <TableCell>{action}</TableCell>
    </TableRow>
  )
}

function ActionTable({
  onOpen,
  onRemind,
}: {
  onOpen: (id: string) => void
  onRemind: (id: string) => void
}) {
  const grid = useTreegrid()
  return (
    <>
      <Table {...grid.getTableProps()}>
        <TableCaption>Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <ActionRow
              key={invoice.id}
              grid={grid}
              invoice={invoice}
              onOpen={onOpen}
              action={
                <TableRowAction label="Send reminder" onClick={() => onRemind(invoice.id)}>
                  {bell}
                </TableRowAction>
              }
            />
          ))}
        </TableBody>
      </Table>
      <button type="button">After the table</button>
    </>
  )
}

describe("useTreegrid actions", () => {
  it("makes a clicked action's row the tab stop, so Shift+Tab returns to that row", async () => {
    const user = userEvent.setup()
    render(<ActionTable onOpen={vi.fn()} onRemind={vi.fn()} />)

    await user.click(screen.getByRole("button", { name: "Send reminder Birch & Co" }))
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(row("Birch & Co"))
  })

  it("runs on a click, named after its label and the row, without opening the row", async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    const onRemind = vi.fn()
    render(<ActionTable onOpen={onOpen} onRemind={onRemind} />)

    await user.click(screen.getByRole("button", { name: "Send reminder Birch & Co" }))
    expect(onRemind).toHaveBeenCalledWith("INV-105")
    expect(onOpen).not.toHaveBeenCalled()
  })

  it("moves Tab from the focused row to its action, then out of the table", async () => {
    const user = userEvent.setup()
    render(<ActionTable onOpen={vi.fn()} onRemind={vi.fn()} />)

    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(row("Birch & Co"))

    await user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Send reminder Birch & Co" })
    )

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the table" }))
  })

  it("keeps an action rendered as a menu trigger out of the tab order, and runs its item without opening the row", async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    const onRemind = vi.fn()
    function MenuTable() {
      const grid = useTreegrid()
      return (
        <>
          <Table {...grid.getTableProps()}>
            <TableBody>
              <ActionRow
                grid={grid}
                invoice={acme}
                onOpen={onOpen}
                action={
                  <Menu.Root>
                    <Menu.Trigger
                      render={<TableRowAction label="More actions">{bell}</TableRowAction>}
                    />
                    <Menu.Portal>
                      <Menu.Positioner>
                        <Menu.Popup>
                          <Menu.Item onClick={onRemind}>Send reminder</Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.Root>
                }
              />
            </TableBody>
          </Table>
          <button type="button">After the table</button>
        </>
      )
    }
    render(<MenuTable />)

    await user.tab()
    await user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "More actions Acme Pty Ltd" })
    )
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the table" }))

    await user.click(screen.getByRole("button", { name: "More actions Acme Pty Ltd" }))
    await user.click(await screen.findByRole("menuitem", { name: "Send reminder" }))
    expect(onRemind).toHaveBeenCalledOnce()
    expect(onOpen).not.toHaveBeenCalled()
  })
})

describe("useTreegrid select all and sideways keys", () => {
  it("selects every selectable value with Control+A or Meta+A, including rows not drawn, and never deselects", async () => {
    const user = userEvent.setup()
    const onSelectedValuesChange = vi.fn()
    render(
      <InvoiceTable
        defaultExpandedValues={[]}
        selectableValues={invoiceIds}
        onSelectedValuesChange={onSelectedValuesChange}
      />
    )

    await user.tab()
    await user.keyboard("{ArrowDown}{Control>}a{/Control}")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["INV-104", "INV-105"])
    await user.keyboard("{Meta>}a{/Meta}")
    expect(onSelectedValuesChange).toHaveBeenCalledTimes(1)
    expect(row("Sent").getAttribute("aria-keyshortcuts")).toContain("Control+A Meta+A")
  })

  it("leaves Control+A to the browser without selectableValues or selection", () => {
    const { unmount } = render(<InvoiceTable />)
    expect(fireEvent.keyDown(row("Acme"), { key: "a", ctrlKey: true })).toBe(true)
    unmount()

    render(<InvoiceTable without={["selection"]} selectableValues={invoiceIds} />)
    expect(fireEvent.keyDown(row("Acme"), { key: "a", ctrlKey: true })).toBe(true)
  })

  it("leaves ← and → to the browser only where they neither expand, collapse nor move", async () => {
    const user = userEvent.setup()
    render(<InvoiceTable />)

    expect(fireEvent.keyDown(row("Birch"), { key: "ArrowRight" })).toBe(true)
    expect(fireEvent.keyDown(row("Birch"), { key: "ArrowLeft" })).toBe(false)
    expect(fireEvent.keyDown(row("Acme"), { key: "ArrowRight" })).toBe(false)
    await user.click(within(row("Sent")).getByRole("button", { name: "Collapse" }))
    expect(fireEvent.keyDown(row("Sent"), { key: "ArrowLeft" })).toBe(true)
  })

  it("scrolls the table 40px with Shift+→ and Shift+← from any row", () => {
    render(<InvoiceTable />)
    const scrollBy = vi.fn()
    const container = row("Acme").closest('[data-slot="table-container"]')
    Object.assign(container ?? {}, { scrollBy })

    expect(fireEvent.keyDown(row("Acme"), { key: "ArrowRight", shiftKey: true })).toBe(false)
    expect(scrollBy).toHaveBeenLastCalledWith({ left: 40 })
    fireEvent.keyDown(row("Acme"), { key: "ArrowLeft", shiftKey: true })
    expect(scrollBy).toHaveBeenLastCalledWith({ left: -40 })
  })
})

import { Menu } from "@base-ui/react/menu"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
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
  TableRowSelect,
  type TableSort,
  useTable,
} from "@/components/table.tsx"

const invoices = [
  { id: "INV-104", customer: "Acme Pty Ltd", amount: "$4,200.00", lines: ["Design", "Build"] },
  { id: "INV-105", customer: "Birch & Co", amount: "$1,300.00", lines: [] },
]

function InvoiceTable({
  onOpen = vi.fn(),
  onPeekValueChange,
  onSelectedValuesChange,
  onSortChange,
}: {
  onOpen?: (id: string) => void
  onPeekValueChange?: (value: string | null) => void
  onSelectedValuesChange?: (values: ReadonlyArray<string>) => void
  onSortChange?: (sort: TableSort) => void
}) {
  const [expandedValues, setExpandedValues] = React.useState<ReadonlyArray<string>>(["sent"])
  return (
    <Table
      defaultSort={{ column: "amount", direction: "descending" }}
      onSortChange={onSortChange}
      expandedValues={expandedValues}
      onExpandedValuesChange={setExpandedValues}
      onSelectedValuesChange={onSelectedValuesChange}
      onPeekValueChange={onPeekValueChange}
    >
      <TableCaption>Invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>
            <span className="sr-only">Select</span>
          </TableHead>
          <TableHead column="customer">Customer</TableHead>
          <TableHead column="amount" align="end">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableGroupRow value="sent" values={invoices.map((invoice) => invoice.id)}>
          <TableCell>
            <TableRowSelect label="Select" shortcut="X" />
          </TableCell>
          <TableHead>
            <TableRowExpand />
            Sent
          </TableHead>
          <TableCell align="end">$5,500.00</TableCell>
        </TableGroupRow>
        {expandedValues.includes("sent")
          ? invoices.map((invoice) => (
              <React.Fragment key={invoice.id}>
                <TableRow value={invoice.id} level={2}>
                  <TableCell>
                    <TableRowSelect label="Select" shortcut="X" />
                  </TableCell>
                  <TableHead>
                    {invoice.lines.length > 0 ? <TableRowExpand /> : null}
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
                {expandedValues.includes(invoice.id)
                  ? invoice.lines.map((line) => (
                      <TableRow key={line} value={`${invoice.id}:${line}`} level={3}>
                        <TableCell />
                        <TableHead>{line}</TableHead>
                        <TableCell align="end" />
                      </TableRow>
                    ))
                  : null}
              </React.Fragment>
            ))
          : null}
      </TableBody>
    </Table>
  )
}

function row(name: string) {
  return screen.getByRole("row", { name: new RegExp(name) })
}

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

  it("becomes a treegrid named by its caption with one tab stop on its rows", async () => {
    const user = userEvent.setup()
    render(<InvoiceTable />)

    expect(screen.getByRole("treegrid", { name: "Invoices" })).toBeDefined()
    await user.tab()
    expect(document.activeElement).toBe(row("Sent"))
    expect(row("Sent").getAttribute("aria-level")).toBe("1")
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
    await user.keyboard("{ArrowDown}")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("INV-105")
    await user.keyboard("x")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["INV-105"])
    await user.keyboard("{Escape}")
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
    await user.keyboard("{Escape}")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith([])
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
    await user.keyboard("{ArrowDown}{ArrowRight}{ArrowDown}x")
    expect(onSelectedValuesChange).toHaveBeenCalledTimes(2)
    expect(row("Design").hasAttribute("aria-selected")).toBe(false)
  })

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

  it("makes each sortable header a tab stop while the body has no row to focus", async () => {
    const user = userEvent.setup()
    render(
      <Table defaultSort={{ column: "amount", direction: "ascending" }}>
        <TableCaption>Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead column="customer">Customer</TableHead>
            <TableHead column="amount">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody />
      </Table>
    )

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Customer" }))
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Amount" }))
  })

  it("moves the tab stop to the headers when every row is removed, back to a row when one is replaced, and ignores Space without peek", async () => {
    const user = userEvent.setup()
    function Invoices({ rows }: { rows: ReadonlyArray<string> }) {
      return (
        <Table defaultSort={{ column: "customer", direction: "ascending" }}>
          <TableCaption>Invoices</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead column="customer">Customer</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((customer) => (
              <TableRow key={customer} value={customer}>
                <TableHead>{customer}</TableHead>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )
    }
    const { rerender } = render(<Invoices rows={["Acme"]} />)

    await user.tab()
    await user.keyboard(" ")
    expect(row("Acme").hasAttribute("data-peeked")).toBe(false)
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

  it("keeps the header tab stop when only a footer row has a value", async () => {
    const user = userEvent.setup()
    render(
      <Table defaultSort={{ column: "customer", direction: "ascending" }}>
        <TableCaption>Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead column="customer">Customer</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody />
        <TableFooter>
          <TableRow value="total">
            <TableHead>Total</TableHead>
          </TableRow>
        </TableFooter>
      </Table>
    )

    await user.tab()

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Customer" }))
  })

  it("re-renders a useTable selector's component only when its result changes", async () => {
    const user = userEvent.setup()
    const values = ["INV-0", "INV-1", "INV-2", "INV-3"]
    const renders: Array<string> = []
    function Marker({ value }: { value: string }) {
      const isActive = useTable((table) => table.activeValue === value)
      renders.push(value)
      return <span>{isActive ? "Active" : ""}</span>
    }
    function Watcher() {
      const table = useTable()
      renders.push(`all:${table.activeValue}`)
      return null
    }
    render(
      <Table defaultSelectedValues={[]}>
        <TableCaption>Invoices</TableCaption>
        <TableBody>
          {values.map((value) => (
            <TableRow key={value} value={value}>
              <TableHead>{value}</TableHead>
              <TableCell>
                <Marker value={value} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>
              <Watcher />
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    )
    await user.tab()
    renders.length = 0

    await user.keyboard("{ArrowDown}")

    expect(within(row("INV-1")).getByText("Active")).toBeDefined()
    expect(renders.sort((a, b) => a.localeCompare(b))).toEqual(["all:INV-1", "INV-0", "INV-1"])
  })

  it("re-renders only the two rows whose tab stop moves on ↓, and none of their cells", async () => {
    const user = userEvent.setup()
    const values = Array.from({ length: 200 }, (_, index) => `INV-${index}`)
    const rowRenders = new Set<string>()
    let cellRenders = 0
    render(
      <Table defaultSelectedValues={[]}>
        <TableCaption>Invoices</TableCaption>
        <TableBody>
          {values.map((value) => (
            <TableRow
              key={value}
              value={value}
              render={(props) => {
                rowRenders.add(value)
                return <tr {...props} />
              }}
            >
              <TableHead>{value}</TableHead>
              {["Customer", "Issued", "Due", "Status", "Amount"].map((column) => (
                <TableCell
                  key={column}
                  render={(props) => {
                    cellRenders += 1
                    return <td {...props} />
                  }}
                >
                  {column}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
    await user.tab()
    rowRenders.clear()
    cellRenders = 0

    await user.keyboard("{ArrowDown}")

    expect(document.activeElement).toBe(screen.getByRole("row", { name: "INV-1" }))
    expect([...rowRenders].sort((a, b) => a.localeCompare(b))).toEqual(["INV-0", "INV-1"])
    expect(cellRenders).toBe(0)
  })

  it("hides a loading row from screen readers and draws no values in it", () => {
    render(
      <Table defaultSelectedValues={[]}>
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

function ActionTable({
  isInteractive,
  onOpen,
  onRemind,
}: {
  isInteractive: boolean
  onOpen: (id: string) => void
  onRemind: (id: string) => void
}) {
  return (
    <>
      <Table onSelectedValuesChange={isInteractive ? vi.fn() : undefined}>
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
            <TableRow key={invoice.id} value={invoice.id}>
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
              <TableCell>
                <TableRowAction label="Send reminder" onClick={() => onRemind(invoice.id)}>
                  {bell}
                </TableRowAction>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <button type="button">After the table</button>
    </>
  )
}

describe("TableRowAction", () => {
  it("makes a clicked action's row the tab stop, so Shift+Tab returns to that row", async () => {
    const user = userEvent.setup()
    render(<ActionTable isInteractive onOpen={vi.fn()} onRemind={vi.fn()} />)

    await user.click(screen.getByRole("button", { name: "Send reminder Birch & Co" }))
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(row("Birch & Co"))
  })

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
          <TableRow value="INV-104">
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

  it("runs on a click, named after its label and the row, without opening the row", async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    const onRemind = vi.fn()
    render(<ActionTable isInteractive onOpen={onOpen} onRemind={onRemind} />)

    await user.click(screen.getByRole("button", { name: "Send reminder Birch & Co" }))
    expect(onRemind).toHaveBeenCalledWith("INV-105")
    expect(onOpen).not.toHaveBeenCalled()
  })

  it("moves Tab from the focused row to its action, then out of the table", async () => {
    const user = userEvent.setup()
    render(<ActionTable isInteractive onOpen={vi.fn()} onRemind={vi.fn()} />)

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

  it("stays out of the tab order when rendered as a menu trigger", async () => {
    const user = userEvent.setup()
    render(
      <>
        <Table onSelectedValuesChange={vi.fn()}>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id} value={invoice.id}>
                <TableHead>{invoice.customer}</TableHead>
                <TableCell>
                  <Menu.Root>
                    <Menu.Trigger
                      render={<TableRowAction label="More actions">{bell}</TableRowAction>}
                    />
                  </Menu.Root>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <button type="button">After the table</button>
      </>
    )

    await user.tab()
    await user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "More actions Acme Pty Ltd" })
    )
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the table" }))
  })

  it("runs a menu item without opening the row", async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    const onRemind = vi.fn()
    render(
      <Table onSelectedValuesChange={vi.fn()}>
        <TableBody>
          <TableRow value="INV-104">
            <TableHead>
              <TableRowLink
                href="/invoices/INV-104"
                onClick={(event) => {
                  event.preventDefault()
                  onOpen()
                }}
              >
                Acme Pty Ltd
              </TableRowLink>
            </TableHead>
            <TableCell>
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
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    await user.click(screen.getByRole("button", { name: "More actions Acme Pty Ltd" }))
    await user.click(await screen.findByRole("menuitem", { name: "Send reminder" }))
    expect(onRemind).toHaveBeenCalledOnce()
    expect(onOpen).not.toHaveBeenCalled()
  })

  it("is a tab stop in a table that sets no state", async () => {
    const user = userEvent.setup()
    render(<ActionTable isInteractive={false} onOpen={vi.fn()} onRemind={vi.fn()} />)

    await user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Send reminder Acme Pty Ltd" })
    )
  })

  it("draws a control only in the loaded row, not in the loading row", () => {
    render(
      <Table>
        <TableBody>
          <TableRow value="INV-104">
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

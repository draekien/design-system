import { Menu } from "@base-ui/react/menu"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  List,
  ListGroup,
  ListGroupAdd,
  ListGroupCount,
  ListGroupHeader,
  ListGroupName,
  ListGroupRows,
  ListGroupTrigger,
  ListPeek,
  ListRow,
  ListRowAction,
  ListRowLink,
  ListRowName,
  ListRowPeek,
  ListRowSelect,
  ListRowSubject,
} from "@/components/list.tsx"
import { type UseListOptions, useList } from "@/hooks/use-list.ts"

const records = [
  { id: "REC-104", title: "Quarterly access review" },
  { id: "REC-103", title: "Retention policy update" },
  { id: "REC-102", title: "Vendor contract renewal" },
]

const bell = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3L4 11Z" />
  </svg>
)

type RecordsProps = UseListOptions & {
  withSelect?: boolean
  withPeekButton?: boolean
  withAction?: boolean
  withPeekCard?: boolean
  onRun?: (value: string) => void
  asMenuTrigger?: boolean
}

function Records({
  withSelect = false,
  withPeekButton = false,
  withAction = false,
  withPeekCard = false,
  asMenuTrigger = false,
  onRun,
  ...options
}: RecordsProps) {
  const list = useList(options)
  const peeked = records.find((record) => record.id === list.peek.peekValue)
  return (
    <>
      <List aria-label="Records" {...list.getListProps()}>
        {records.map((record) => (
          <ListRow key={record.id} {...list.getRowProps(record.id)}>
            {withSelect ? (
              <ListRowSelect
                label="Select"
                shortcut="X"
                {...list.selection.getCheckboxProps([record.id])}
              />
            ) : null}
            <ListRowLink href={`/records/${record.id}`} {...list.getRowLinkProps(record.id)}>
              <ListRowSubject>
                <ListRowName>{record.title}</ListRowName>
              </ListRowSubject>
            </ListRowLink>
            {withPeekButton ? (
              <ListRowPeek label="Peek" shortcut="Space" {...list.getPeekTriggerProps(record.id)} />
            ) : null}
            {withAction ? (
              <ListRowAction label="Send reminder" onClick={() => onRun?.(record.id)}>
                {bell}
              </ListRowAction>
            ) : null}
            {asMenuTrigger ? (
              <Menu.Root>
                <Menu.Trigger render={<ListRowAction label="More actions">{bell}</ListRowAction>} />
              </Menu.Root>
            ) : null}
          </ListRow>
        ))}
        {withPeekCard ? (
          <ListPeek aria-label="Peek" {...list.getPeekProps()}>
            <p>{peeked?.title}</p>
            <a href={`/records/${peeked?.id}`}>Open {peeked?.id}</a>
          </ListPeek>
        ) : null}
      </List>
      <button type="button">After the list</button>
    </>
  )
}

function renderRecords(props: RecordsProps = {}) {
  const onPeekValueChange = vi.fn()
  const onSelectedValuesChange = vi.fn()
  const onRun = vi.fn()
  render(
    <Records
      onPeekValueChange={onPeekValueChange}
      onSelectedValuesChange={onSelectedValuesChange}
      onRun={onRun}
      {...props}
    />
  )
  return { onPeekValueChange, onSelectedValuesChange, onRun }
}

const groups = [
  { value: "in-review", name: "In review", records: [records[0]] },
  { value: "approved", name: "Approved", records: [records[1], records[2]] },
]

function Groups({
  onAdd,
  addDisabled = false,
  ...options
}: UseListOptions & { onAdd: (value: string) => void; addDisabled?: boolean }) {
  const list = useList(options)
  const peeked = records.find((record) => record.id === list.peek.peekValue)
  return (
    <>
      <List aria-label="Records" {...list.getListProps()}>
        {groups.map((group) => {
          const values = group.records.flatMap((record) =>
            record === undefined ? [] : [record.id]
          )
          return (
            <ListGroup key={group.value} {...list.getGroupProps(group.value)}>
              <ListGroupHeader>
                <ListRowSelect
                  label="Select"
                  shortcut="X"
                  {...list.selection.getCheckboxProps(values)}
                />
                <ListGroupTrigger {...list.getGroupTriggerProps(group.value, values)}>
                  <ListGroupName>{group.name}</ListGroupName>
                  <ListGroupCount>{group.records.length}</ListGroupCount>
                </ListGroupTrigger>
                <ListGroupAdd
                  label="Add"
                  disabled={addDisabled}
                  onClick={() => onAdd(group.value)}
                />
              </ListGroupHeader>
              <ListGroupRows>
                {group.records.flatMap((record) =>
                  record === undefined
                    ? []
                    : [
                        <ListRow key={record.id} {...list.getRowProps(record.id)}>
                          <ListRowSelect
                            label="Select"
                            shortcut="X"
                            {...list.selection.getCheckboxProps([record.id])}
                          />
                          <ListRowLink
                            href={`/records/${record.id}`}
                            {...list.getRowLinkProps(record.id)}
                          >
                            <ListRowSubject>
                              <ListRowName>{record.title}</ListRowName>
                            </ListRowSubject>
                          </ListRowLink>
                        </ListRow>,
                      ]
                )}
              </ListGroupRows>
            </ListGroup>
          )
        })}
        <ListPeek aria-label="Peek" {...list.getPeekProps()}>
          <p>{peeked?.title}</p>
        </ListPeek>
      </List>
      <button type="button">After the list</button>
    </>
  )
}

function renderGroups(
  defaultExpandedValues: ReadonlyArray<string> = ["in-review", "approved"],
  addDisabled = false
) {
  const onAdd = vi.fn()
  const onSelectedValuesChange = vi.fn()
  const onPeekValueChange = vi.fn()
  render(
    <Groups
      defaultExpandedValues={defaultExpandedValues}
      onAdd={onAdd}
      addDisabled={addDisabled}
      onSelectedValuesChange={onSelectedValuesChange}
      onPeekValueChange={onPeekValueChange}
    />
  )
  return { onAdd, onSelectedValuesChange, onPeekValueChange }
}

function link(title: string) {
  return screen.getByRole("link", { name: new RegExp(title) })
}

function checkbox(title: string) {
  return screen.getByRole("checkbox", { name: `Select ${title}` })
}

function groupButton(name: string) {
  return screen.getByRole("button", { name: (label) => label.startsWith(name) })
}

function actionButton(title: string) {
  return screen.getByRole("button", { name: `Send reminder ${title}` })
}

function peekCard() {
  return screen.queryByRole("dialog", { name: "Peek" })
}

function afterTheList() {
  return screen.getByRole("button", { name: "After the list" })
}

describe("useList focus", () => {
  it("makes the first row the list's one tab stop", async () => {
    const user = userEvent.setup()
    renderRecords({ withSelect: true })

    await user.tab()
    expect(document.activeElement).toBe(link("Quarterly access review"))

    await user.tab()
    expect(document.activeElement).toBe(afterTheList())
  })

  it("moves focus with the arrow keys, Home and End, and stops at the last row", async () => {
    const user = userEvent.setup()
    renderRecords()
    await user.tab()

    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(link("Retention policy update"))

    await user.keyboard("{End}{ArrowDown}")
    expect(document.activeElement).toBe(link("Vendor contract renewal"))

    await user.keyboard("{Home}{ArrowUp}")
    expect(document.activeElement).toBe(link("Quarterly access review"))
  })

  it("returns Tab focus to the row that last had focus", async () => {
    const user = userEvent.setup()
    renderRecords()
    await user.tab()
    await user.keyboard("{ArrowDown}")

    await user.tab()
    await user.tab({ shift: true })

    expect(document.activeElement).toBe(link("Retention policy update"))
  })

  it("binds the keys passed in place of the defaults, and none for an empty list", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderRecords({
      withSelect: true,
      keys: { next: ["j"], select: [] },
    })
    await user.tab()

    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(link("Quarterly access review"))

    await user.keyboard("jx")
    expect(document.activeElement).toBe(link("Retention policy update"))
    expect(onSelectedValuesChange).not.toHaveBeenCalled()
    expect(link("Retention policy update").getAttribute("aria-keyshortcuts")).toBe(
      "Space ArrowUp j Home End Escape"
    )
  })

  it("keeps an action's default keys when the key passed for it is undefined", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderRecords({
      withSelect: true,
      keys: { select: undefined },
    })
    await user.tab()

    await user.keyboard("{ArrowDown}x")

    expect(document.activeElement).toBe(link("Retention policy update"))
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-103"])
  })
})

describe("useList peek", () => {
  it("toggles peek with Space, moves an open peek with focus and closes it with Escape", async () => {
    const user = userEvent.setup()
    const { onPeekValueChange } = renderRecords()
    await user.tab()

    await user.keyboard(" ")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-104")
    expect(link("Quarterly access review").getAttribute("aria-expanded")).toBe("true")

    await user.keyboard("{ArrowDown}")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-103")

    await user.keyboard("{Escape}")
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
    expect(link("Retention policy update").getAttribute("aria-expanded")).toBe("false")
  })

  it("does not open peek when focus moves while peek is closed", async () => {
    const user = userEvent.setup()
    const { onPeekValueChange } = renderRecords()
    await user.tab()

    await user.keyboard("{ArrowDown}")

    expect(onPeekValueChange).not.toHaveBeenCalled()
  })

  it("toggles peek from the row's peek button and moves focus to that row", async () => {
    const user = userEvent.setup()
    const { onPeekValueChange } = renderRecords({ withPeekButton: true })
    const peek = screen.getByRole("button", { name: "Peek Retention policy update" })

    await user.click(peek)
    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-103")
    expect(peek.getAttribute("aria-expanded")).toBe("true")
    expect(document.activeElement).toBe(link("Retention policy update"))

    await user.click(peek)
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
    expect(peek.getAttribute("aria-expanded")).toBe("false")
  })

  it("moves peek to another row when that row's peek button is pressed", async () => {
    const user = userEvent.setup()
    const { onPeekValueChange } = renderRecords({ withPeekButton: true })

    await user.click(screen.getByRole("button", { name: "Peek Quarterly access review" }))
    await user.click(screen.getByRole("button", { name: "Peek Vendor contract renewal" }))

    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-102")
  })

  it("opens a card for the focused row on Space, keeps focus on the row and follows it", async () => {
    const user = userEvent.setup()
    renderRecords({ withPeekButton: true, withPeekCard: true })
    await user.tab()
    expect(peekCard()).toBeNull()

    await user.keyboard(" ")
    expect(
      within(await screen.findByRole("dialog", { name: "Peek" })).getByText(
        "Quarterly access review"
      )
    ).toBeDefined()
    expect(document.activeElement).toBe(link("Quarterly access review"))

    await user.keyboard("{ArrowDown}")
    expect(peekCard()?.textContent).toContain("Retention policy update")
    expect(document.activeElement).toBe(link("Retention policy update"))
  })

  it("moves Tab from the peeked row into the card, and Escape there closes it and refocuses the row", async () => {
    const user = userEvent.setup()
    renderRecords({ withPeekButton: true, withPeekCard: true })
    await user.tab()
    await user.keyboard(" ")
    const card = await screen.findByRole("dialog", { name: "Peek" })

    await user.tab()
    expect(card.contains(document.activeElement)).toBe(true)

    await user.keyboard("{Escape}")
    expect(peekCard()).toBeNull()
    expect(document.activeElement).toBe(link("Quarterly access review"))
  })

  it("leaves Tab to the page when peek is closed", async () => {
    const user = userEvent.setup()
    renderRecords({ withPeekButton: true, withPeekCard: true })
    await user.tab()

    await user.tab()
    expect(document.activeElement).toBe(afterTheList())
  })

  it("closes with Escape and with Space on the peeked row", async () => {
    const user = userEvent.setup()
    renderRecords({ withPeekButton: true, withPeekCard: true })
    await user.tab()

    await user.keyboard(" ")
    await screen.findByRole("dialog", { name: "Peek" })
    await user.keyboard("{Escape}")
    expect(link("Quarterly access review").getAttribute("aria-expanded")).toBe("false")

    await user.keyboard(" ")
    await screen.findByRole("dialog", { name: "Peek" })
    await user.keyboard(" ")
    expect(link("Quarterly access review").getAttribute("aria-expanded")).toBe("false")
  })

  it("closes on a press outside the list but not on the peeked row's peek button", async () => {
    const user = userEvent.setup()
    renderRecords({ withPeekButton: true, withPeekCard: true })
    const peek = screen.getByRole("button", { name: "Peek Retention policy update" })

    await user.click(peek)
    await screen.findByRole("dialog", { name: "Peek" })
    await user.click(peek)
    expect(peek.getAttribute("aria-expanded")).toBe("false")

    await user.click(peek)
    await screen.findByRole("dialog", { name: "Peek" })
    await user.click(afterTheList())
    expect(peek.getAttribute("aria-expanded")).toBe("false")
  })
})

describe("useList selection", () => {
  it("toggles selection with X, and Escape clears it only once peek is closed", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderRecords({ withSelect: true })
    await user.tab()

    await user.keyboard("x{ArrowDown}x")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-104", "REC-103"])
    expect(checkbox("Retention policy update").getAttribute("aria-checked")).toBe("true")

    await user.keyboard(" {Escape}")
    expect(onSelectedValuesChange).toHaveBeenCalledTimes(2)

    await user.keyboard("{Escape}")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith([])
    expect(checkbox("Retention policy update").getAttribute("aria-checked")).toBe("false")
  })

  it("toggles selection with Shift+Space without toggling peek", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange, onPeekValueChange } = renderRecords({ withSelect: true })
    await user.tab()

    await user.keyboard("{Shift>} {/Shift}")

    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-104"])
    expect(onPeekValueChange).not.toHaveBeenCalled()
  })

  it("deselects a row when X is pressed on it again", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderRecords({
      withSelect: true,
      defaultSelectedValues: ["REC-104", "REC-103"],
    })
    await user.tab()

    await user.keyboard("x")

    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-103"])
  })

  it("selects a row when its checkbox is clicked and announces the row as selected", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderRecords({ withSelect: true })

    await user.click(checkbox("Vendor contract renewal"))

    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-102"])
    expect(screen.getByRole("link", { name: /Vendor contract renewal, selected/ })).toBeDefined()
  })

  it("ignores row keys pressed with a modifier", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderRecords({ withSelect: true })
    await user.tab()

    await user.keyboard("{Control>}x{/Control}")

    expect(onSelectedValuesChange).not.toHaveBeenCalled()
  })

  it("does not select a row that has no checkbox", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderRecords({ withPeekButton: true })
    await user.tab()

    await user.keyboard("x")

    expect(onSelectedValuesChange).not.toHaveBeenCalled()
    expect(screen.queryByRole("link", { name: /, selected/ })).toBeNull()
  })
})

describe("useList groups", () => {
  it("moves through group headers and rows as one tab stop", async () => {
    const user = userEvent.setup()
    renderGroups()

    await user.tab()
    expect(document.activeElement).toBe(groupButton("In review"))

    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(link("Quarterly access review"))

    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(groupButton("Approved"))

    await user.tab()
    await user.tab()
    expect(document.activeElement).toBe(afterTheList())
  })

  it("collapses with ← and Enter, keeps its name and count, and expands with →", async () => {
    const user = userEvent.setup()
    renderGroups()

    groupButton("Approved").focus()
    await user.keyboard("{ArrowLeft}")

    expect(groupButton("Approved").getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByRole("link", { name: "Retention policy update" })).toBeNull()
    expect(groupButton("Approved").textContent).toContain("2")

    await user.keyboard("{ArrowRight}")
    expect(link("Retention policy update")).toBeTruthy()

    await user.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(link("Retention policy update"))

    groupButton("Approved").focus()
    await user.keyboard("{Enter}")
    expect(screen.queryByRole("link", { name: "Retention policy update" })).toBeNull()
  })

  it("toggles on a click anywhere on its trigger", async () => {
    const user = userEvent.setup()
    renderGroups([])

    expect(screen.queryByRole("link", { name: "Quarterly access review" })).toBeNull()

    await user.click(screen.getByText("In review"))

    expect(link("Quarterly access review")).toBeTruthy()
  })

  it("moves focus from a row to its group header with ←", async () => {
    const user = userEvent.setup()
    renderGroups()

    link("Vendor contract renewal").focus()
    await user.keyboard("{ArrowLeft}")

    expect(document.activeElement).toBe(groupButton("Approved"))
    expect(link("Vendor contract renewal")).toBeTruthy()
  })

  it("selects every row in the group with X and shows mixed while only some are", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderGroups()

    link("Retention policy update").focus()
    await user.keyboard("x")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-103"])
    expect(
      screen.getByRole("checkbox", { name: "Select Approved" }).getAttribute("aria-checked")
    ).toBe("mixed")

    groupButton("Approved").focus()
    await user.keyboard("x")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-103", "REC-102"])

    await user.keyboard("x")
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith([])
  })

  it("moves to the add button with Tab and adds to the group", async () => {
    const user = userEvent.setup()
    const { onAdd } = renderGroups()

    groupButton("Approved").focus()
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add Approved" }))

    await user.keyboard("{Enter}")
    expect(onAdd).toHaveBeenCalledWith("approved")
  })

  it("leaves Tab to the page when the header's add button is disabled", async () => {
    const user = userEvent.setup()
    renderGroups(undefined, true)

    groupButton("Approved").focus()
    await user.tab()

    expect(document.activeElement).toBe(afterTheList())
  })

  it("closes peek when the peeked row's group collapses", async () => {
    const user = userEvent.setup()
    const { onPeekValueChange } = renderGroups()

    link("Quarterly access review").focus()
    await user.keyboard(" ")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-104")

    await user.keyboard("{ArrowLeft}{ArrowLeft}")
    expect(groupButton("In review").getAttribute("aria-expanded")).toBe("false")
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
  })

  it("closes peek when the peeked row's group has an empty value and collapses", async () => {
    const user = userEvent.setup()
    const onPeekValueChange = vi.fn()
    function Unassigned() {
      const list = useList({ defaultExpandedValues: [""], onPeekValueChange })
      return (
        <List aria-label="Records" {...list.getListProps()}>
          <ListGroup {...list.getGroupProps("")}>
            <ListGroupHeader>
              <ListGroupTrigger {...list.getGroupTriggerProps("", ["REC-104"])}>
                <ListGroupName>Unassigned</ListGroupName>
              </ListGroupTrigger>
            </ListGroupHeader>
            <ListGroupRows>
              <ListRow {...list.getRowProps("REC-104")}>
                <ListRowLink href="/records/REC-104" {...list.getRowLinkProps("REC-104")}>
                  <ListRowSubject>
                    <ListRowName>Quarterly access review</ListRowName>
                  </ListRowSubject>
                </ListRowLink>
              </ListRow>
            </ListGroupRows>
          </ListGroup>
        </List>
      )
    }
    render(<Unassigned />)

    link("Quarterly access review").focus()
    await user.keyboard(" ")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-104")

    await user.click(groupButton("Unassigned"))
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
  })

  it("keeps the collapsed group's header as the tab stop when its focused row hides", async () => {
    const user = userEvent.setup()
    renderGroups()

    link("Retention policy update").focus()
    await user.click(screen.getByText("Approved"))
    afterTheList().focus()
    await user.tab({ shift: true })

    expect(document.activeElement).toBe(groupButton("Approved"))
  })

  it("moves Tab from a header to its add button while peek is open", async () => {
    const user = userEvent.setup()
    renderGroups()

    link("Quarterly access review").focus()
    await user.keyboard(" {ArrowDown}")
    expect(document.activeElement).toBe(groupButton("Approved"))

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add Approved" }))
  })
})

describe("useList actions", () => {
  it("makes a clicked action's row the tab stop, so Shift+Tab returns to that row", async () => {
    const user = userEvent.setup()
    renderRecords({ withPeekButton: true, withAction: true })

    await user.click(actionButton("Vendor contract renewal"))
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(link("Vendor contract renewal"))
  })

  it("keeps the list one tab stop: Tab moves from the focused row to its action, then out", async () => {
    const user = userEvent.setup()
    renderRecords({ withPeekButton: true, withAction: true })

    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(link("Retention policy update"))

    await user.tab()
    expect(document.activeElement).toBe(actionButton("Retention policy update"))

    await user.tab()
    expect(document.activeElement).toBe(afterTheList())

    await user.tab({ shift: true })
    expect(document.activeElement).toBe(link("Retention policy update"))
  })

  it("moves Tab from the action into an open peek card", async () => {
    const user = userEvent.setup()
    renderRecords({ withPeekButton: true, withAction: true, withPeekCard: true })
    await user.tab()
    await user.keyboard(" ")
    const card = await screen.findByRole("dialog", { name: "Peek" })

    await user.tab()
    expect(document.activeElement).toBe(actionButton("Quarterly access review"))

    await user.tab()
    expect(card.contains(document.activeElement)).toBe(true)
  })

  it("keeps an action rendered as a menu trigger out of the tab order", async () => {
    const user = userEvent.setup()
    renderRecords({ asMenuTrigger: true })

    await user.tab()
    await user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "More actions Quarterly access review" })
    )
    await user.tab()
    expect(document.activeElement).toBe(afterTheList())
  })
})

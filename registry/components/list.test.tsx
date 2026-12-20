import { Menu } from "@base-ui/react/menu"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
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
  ListRowDescription,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowLoading,
  ListRowMedia,
  ListRowName,
  ListRowPeek,
  ListRowSelect,
  ListRowSubject,
  useList,
} from "@/components/list.tsx"
import { Status, StatusMedia, StatusName } from "@/components/status.tsx"

const records = [
  { id: "REC-104", title: "Quarterly access review" },
  { id: "REC-103", title: "Retention policy update" },
  { id: "REC-102", title: "Vendor contract renewal" },
]

function renderList(defaultSelectedValues: ReadonlyArray<string> = []) {
  const onPeekValueChange = vi.fn()
  const onSelectedValuesChange = vi.fn()
  render(
    <>
      <List
        aria-label="Records"
        defaultSelectedValues={defaultSelectedValues}
        onPeekValueChange={onPeekValueChange}
        onSelectedValuesChange={onSelectedValuesChange}
      >
        {records.map((record) => (
          <ListRow key={record.id} value={record.id}>
            <ListRowSelect label="Select" shortcut="X" />
            <ListRowLink href={`/records/${record.id}`}>
              <ListRowSubject>
                <ListRowName>{record.title}</ListRowName>
              </ListRowSubject>
            </ListRowLink>
          </ListRow>
        ))}
      </List>
      <button type="button">After the list</button>
    </>
  )
  return { onPeekValueChange, onSelectedValuesChange }
}

function renderPeekList() {
  const onPeekValueChange = vi.fn()
  const onSelectedValuesChange = vi.fn()
  render(
    <List
      aria-label="Records"
      onPeekValueChange={onPeekValueChange}
      onSelectedValuesChange={onSelectedValuesChange}
    >
      {records.map((record) => (
        <ListRow key={record.id} value={record.id}>
          <ListRowLink href={`/records/${record.id}`}>
            <ListRowSubject>
              <ListRowName>{record.title}</ListRowName>
            </ListRowSubject>
          </ListRowLink>
          <ListRowPeek label="Peek" shortcut="Space" />
        </ListRow>
      ))}
    </List>
  )
  return { onPeekValueChange, onSelectedValuesChange }
}

function PeekedTitle() {
  const { peekValue } = useList()
  return (
    <>
      <p>{records.find((record) => record.id === peekValue)?.title}</p>
      <a href={`/records/${peekValue}`}>Open {peekValue}</a>
    </>
  )
}

function renderFloatingPeekList() {
  render(
    <>
      <List aria-label="Records">
        {records.map((record) => (
          <ListRow key={record.id} value={record.id}>
            <ListRowLink href={`/records/${record.id}`}>
              <ListRowSubject>
                <ListRowName>{record.title}</ListRowName>
              </ListRowSubject>
            </ListRowLink>
            <ListRowPeek label="Peek" shortcut="Space" />
          </ListRow>
        ))}
        <ListPeek aria-label="Peek">
          <PeekedTitle />
        </ListPeek>
      </List>
      <button type="button">After the list</button>
    </>
  )
}

function peekCard() {
  return screen.queryByRole("dialog", { name: "Peek" })
}

function link(title: string) {
  return screen.getByRole("link", { name: new RegExp(title) })
}

function checkbox(title: string) {
  return screen.getByRole("checkbox", { name: `Select ${title}` })
}

describe("List", () => {
  it("makes the first row the list's one tab stop", async () => {
    const user = userEvent.setup()
    renderList()

    await user.tab()
    expect(document.activeElement).toBe(link("Quarterly access review"))

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the list" }))
  })

  it("moves focus with the arrow keys, Home and End, and stops at the last row", async () => {
    const user = userEvent.setup()
    renderList()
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
    renderList()
    await user.tab()
    await user.keyboard("{ArrowDown}")

    await user.tab()
    await user.tab({ shift: true })

    expect(document.activeElement).toBe(link("Retention policy update"))
  })

  it("toggles peek with Space, moves an open peek with focus and closes it with Escape", async () => {
    const user = userEvent.setup()
    const { onPeekValueChange } = renderList()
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
    const { onPeekValueChange } = renderList()
    await user.tab()

    await user.keyboard("{ArrowDown}")

    expect(onPeekValueChange).not.toHaveBeenCalled()
  })

  it("toggles selection with X, and Escape clears it only once peek is closed", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderList()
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

  it("deselects a row when X is pressed on it again", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderList(["REC-104", "REC-103"])
    await user.tab()

    await user.keyboard("x")

    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-103"])
  })

  it("selects a row when its checkbox is clicked and announces the row as selected", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderList()

    await user.click(checkbox("Vendor contract renewal"))

    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-102"])
    expect(screen.getByRole("link", { name: /Vendor contract renewal, selected/ })).toBeDefined()
  })

  it("ignores row keys pressed with a modifier", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderList()
    await user.tab()

    await user.keyboard("{Control>}x{/Control}")

    expect(onSelectedValuesChange).not.toHaveBeenCalled()
  })

  it("does not select a row that has no checkbox", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderPeekList()
    await user.tab()

    await user.keyboard("x")

    expect(onSelectedValuesChange).not.toHaveBeenCalled()
    expect(screen.queryByRole("link", { name: /, selected/ })).toBeNull()
  })

  it("toggles peek from the row's peek button and moves focus to that row", async () => {
    const user = userEvent.setup()
    const { onPeekValueChange } = renderPeekList()
    const peek = screen.getByRole("button", { name: "Peek Retention policy update" })

    await user.click(peek)
    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-103")
    expect(peek.getAttribute("aria-expanded")).toBe("true")
    expect(document.activeElement).toBe(link("Retention policy update"))

    await user.click(peek)
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
    expect(peek.getAttribute("aria-expanded")).toBe("false")
  })

  it("names the peek button's key and shows its label and key in its tooltip", async () => {
    renderPeekList()
    const peek = screen.getByRole("button", { name: "Peek Retention policy update" })

    await userEvent.hover(peek)

    expect(peek.getAttribute("aria-keyshortcuts")).toBe("Space")
    const tooltip = await screen.findByText("Peek", { selector: "div" })
    expect(tooltip.textContent).toBe("PeekSpace")
  })

  it("moves peek to another row when that row's peek button is pressed", async () => {
    const user = userEvent.setup()
    const { onPeekValueChange } = renderPeekList()

    await user.click(screen.getByRole("button", { name: "Peek Quarterly access review" }))
    await user.click(screen.getByRole("button", { name: "Peek Vendor contract renewal" }))

    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-102")
  })

  it("hides loading rows, their links, checkboxes and sample text from assistive technology", () => {
    render(
      <List aria-label="Records, loading" aria-busy="true">
        <ListRowLoading>
          <ListRowSelect label="Select" shortcut="X" />
          <ListRowLink href="/records/REC-104">
            <ListRowSubject>
              <ListRowName>Quarterly access review</ListRowName>
              <ListRowDescription>Confirm who can open finance records</ListRowDescription>
            </ListRowSubject>
          </ListRowLink>
        </ListRowLoading>
      </List>
    )

    expect(screen.queryByRole("link")).toBeNull()
    expect(screen.queryByRole("checkbox")).toBeNull()
    expect(screen.queryByRole("listitem")).toBeNull()
  })

  it("throws a named error when a row is rendered outside a list", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)

    expect(() => render(<ListRow value="REC-104" />)).toThrow(
      "ListRow must be rendered inside a List."
    )
  })
})

function withoutSpaces(text: string) {
  return text.replace(/\s/g, "")
}

function renderRow(link: React.ReactNode) {
  render(
    <List aria-label="Records">
      <ListRow value="REC-104">{link}</ListRow>
    </List>
  )
}

describe("ListPeek", () => {
  it("opens a card for the focused row on Space, keeps focus on the row and follows it", async () => {
    const user = userEvent.setup()
    renderFloatingPeekList()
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
    renderFloatingPeekList()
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
    renderFloatingPeekList()
    await user.tab()

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the list" }))
  })

  it("closes with Escape and with Space on the peeked row", async () => {
    const user = userEvent.setup()
    renderFloatingPeekList()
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
    renderFloatingPeekList()
    const peek = screen.getByRole("button", { name: "Peek Retention policy update" })

    await user.click(peek)
    await screen.findByRole("dialog", { name: "Peek" })
    await user.click(peek)
    expect(peek.getAttribute("aria-expanded")).toBe("false")

    await user.click(peek)
    await screen.findByRole("dialog", { name: "Peek" })
    await user.click(screen.getByRole("button", { name: "After the list" }))
    expect(peek.getAttribute("aria-expanded")).toBe("false")
  })
})

describe("ListRow", () => {
  it("names the link with every rank 1 part and each fact, in order", () => {
    renderRow(
      <ListRowLink href="/records/REC-104">
        <ListRowSubject>
          <ListRowMedia>
            <Status>
              <StatusMedia fill="half" />
              <StatusName>In review</StatusName>
            </Status>
          </ListRowMedia>
          <ListRowId>REC-104</ListRowId>
          <ListRowName>Quarterly access review</ListRowName>
          <ListRowDescription>Confirm who can open finance records</ListRowDescription>
        </ListRowSubject>
        <ListRowFact>Mara Okafor</ListRowFact>
      </ListRowLink>
    )

    const expected = withoutSpaces(
      "In review REC-104 Quarterly access review Confirm who can open finance records Mara Okafor"
    )
    expect(
      screen.getByRole("link", { name: (name) => withoutSpaces(name) === expected })
    ).toBeTruthy()
  })

  it.each([
    ["unavailable", "Unavailable"],
    ["hidden", "Hidden"],
  ] as const)("names a %s fact with the word %s", (missing, word) => {
    renderRow(
      <ListRowLink href="/records/REC-104">
        <ListRowSubject>
          <ListRowName>Quarterly access review</ListRowName>
        </ListRowSubject>
        <ListRowFact missing={missing} />
      </ListRowLink>
    )

    const expected = withoutSpaces(`Quarterly access review ${word}`)
    expect(
      screen.getByRole("link", { name: (name) => withoutSpaces(name) === expected })
    ).toBeTruthy()
  })

  it("names the link with the label of icon media", () => {
    renderRow(
      <ListRowLink href="/records/REC-104">
        <ListRowSubject>
          <ListRowMedia variant="icon" label="Review">
            <svg />
          </ListRowMedia>
          <ListRowName>Quarterly access review</ListRowName>
        </ListRowSubject>
      </ListRowLink>
    )

    const expected = withoutSpaces("Review Quarterly access review")
    expect(
      screen.getByRole("link", { name: (name) => withoutSpaces(name) === expected })
    ).toBeTruthy()
  })

  it("opens the item's page through the router link passed to render", async () => {
    const user = userEvent.setup()
    const handleNavigate = vi.fn((event: React.MouseEvent) => event.preventDefault())
    renderRow(
      <ListRowLink render={<a href="/records/REC-104" onClick={handleNavigate} />}>
        <ListRowSubject>
          <ListRowName>Quarterly access review</ListRowName>
        </ListRowSubject>
      </ListRowLink>
    )

    await user.click(screen.getByRole("link", { name: "Quarterly access review" }))

    expect(handleNavigate).toHaveBeenCalledOnce()
  })

  it("throws a named error when a part is rendered outside a row", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)

    expect(() => render(<ListRowName>Quarterly access review</ListRowName>)).toThrow(
      "ListRowName must be rendered inside a ListRow or ListRowLoading."
    )
  })
})

const groups = [
  { value: "in-review", name: "In review", records: [records[0]] },
  { value: "approved", name: "Approved", records: [records[1], records[2]] },
]

function renderGroupedList(
  defaultExpandedValues: ReadonlyArray<string> = ["in-review", "approved"]
) {
  const onAdd = vi.fn()
  const onSelectedValuesChange = vi.fn()
  const onPeekValueChange = vi.fn()
  render(
    <>
      <List
        aria-label="Records"
        defaultExpandedValues={defaultExpandedValues}
        onSelectedValuesChange={onSelectedValuesChange}
        onPeekValueChange={onPeekValueChange}
      >
        {groups.map((group) => (
          <ListGroup
            key={group.value}
            value={group.value}
            values={group.records.flatMap((record) => (record === undefined ? [] : [record.id]))}
          >
            <ListGroupHeader>
              <ListRowSelect label="Select" shortcut="X" />
              <ListGroupTrigger>
                <ListGroupName>{group.name}</ListGroupName>
                <ListGroupCount>{group.records.length}</ListGroupCount>
              </ListGroupTrigger>
              <ListGroupAdd label="Add" onClick={() => onAdd(group.value)} />
            </ListGroupHeader>
            <ListGroupRows>
              {group.records.flatMap((record) =>
                record === undefined
                  ? []
                  : [
                      <ListRow key={record.id} value={record.id}>
                        <ListRowSelect label="Select" shortcut="X" />
                        <ListRowLink href={`/records/${record.id}`}>
                          <ListRowSubject>
                            <ListRowName>{record.title}</ListRowName>
                          </ListRowSubject>
                        </ListRowLink>
                      </ListRow>,
                    ]
              )}
            </ListGroupRows>
          </ListGroup>
        ))}
        <ListPeek aria-label="Peek">
          <PeekedTitle />
        </ListPeek>
      </List>
      <button type="button">After the list</button>
    </>
  )
  return { onAdd, onSelectedValuesChange, onPeekValueChange }
}

function groupButton(name: string) {
  return screen.getByRole("button", { name: (label) => label.startsWith(name) })
}

describe("ListGroup", () => {
  it("moves through group headers and rows as one tab stop", async () => {
    const user = userEvent.setup()
    renderGroupedList()

    await user.tab()
    expect(document.activeElement).toBe(groupButton("In review"))

    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(
      screen.getByRole("link", { name: "Quarterly access review" })
    )

    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(groupButton("Approved"))

    await user.tab()
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the list" }))
  })

  it("collapses with ← and Enter, keeps its name and count, and expands with →", async () => {
    const user = userEvent.setup()
    renderGroupedList()

    groupButton("Approved").focus()
    await user.keyboard("{ArrowLeft}")

    expect(groupButton("Approved").getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByRole("link", { name: "Retention policy update" })).toBeNull()
    expect(groupButton("Approved").textContent).toContain("2")

    await user.keyboard("{ArrowRight}")
    expect(screen.getByRole("link", { name: "Retention policy update" })).toBeTruthy()

    await user.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(
      screen.getByRole("link", { name: "Retention policy update" })
    )

    groupButton("Approved").focus()
    await user.keyboard("{Enter}")
    expect(screen.queryByRole("link", { name: "Retention policy update" })).toBeNull()
  })

  it("toggles on a click anywhere on its trigger", async () => {
    const user = userEvent.setup()
    renderGroupedList([])

    expect(screen.queryByRole("link", { name: "Quarterly access review" })).toBeNull()

    await user.click(screen.getByText("In review"))

    expect(screen.getByRole("link", { name: "Quarterly access review" })).toBeTruthy()
  })

  it("moves focus from a row to its group header with ←", async () => {
    const user = userEvent.setup()
    renderGroupedList()

    screen.getByRole("link", { name: "Vendor contract renewal" }).focus()
    await user.keyboard("{ArrowLeft}")

    expect(document.activeElement).toBe(groupButton("Approved"))
    expect(screen.getByRole("link", { name: "Vendor contract renewal" })).toBeTruthy()
  })

  it("selects every row in the group with X and shows mixed while only some are", async () => {
    const user = userEvent.setup()
    const { onSelectedValuesChange } = renderGroupedList()

    screen.getByRole("link", { name: "Retention policy update" }).focus()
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
    const { onAdd } = renderGroupedList()

    groupButton("Approved").focus()
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add Approved" }))

    await user.keyboard("{Enter}")
    expect(onAdd).toHaveBeenCalledWith("approved")
  })

  it("closes peek when the peeked row's group collapses", async () => {
    const user = userEvent.setup()
    const { onPeekValueChange } = renderGroupedList()

    screen.getByRole("link", { name: "Quarterly access review" }).focus()
    await user.keyboard(" ")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-104")

    await user.keyboard("{ArrowLeft}{ArrowLeft}")
    expect(groupButton("In review").getAttribute("aria-expanded")).toBe("false")
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
  })

  it("closes peek when the peeked row's group has an empty value and collapses", async () => {
    const user = userEvent.setup()
    const onPeekValueChange = vi.fn()
    render(
      <List aria-label="Records" defaultExpandedValues={[""]} onPeekValueChange={onPeekValueChange}>
        <ListGroup value="" values={["REC-104"]}>
          <ListGroupHeader>
            <ListGroupTrigger>
              <ListGroupName>Unassigned</ListGroupName>
            </ListGroupTrigger>
          </ListGroupHeader>
          <ListGroupRows>
            <ListRow value="REC-104">
              <ListRowLink href="/records/REC-104">
                <ListRowSubject>
                  <ListRowName>Quarterly access review</ListRowName>
                </ListRowSubject>
              </ListRowLink>
            </ListRow>
          </ListGroupRows>
        </ListGroup>
      </List>
    )

    screen.getByRole("link", { name: "Quarterly access review" }).focus()
    await user.keyboard(" ")
    expect(onPeekValueChange).toHaveBeenLastCalledWith("REC-104")

    await user.click(groupButton("Unassigned"))
    expect(onPeekValueChange).toHaveBeenLastCalledWith(null)
  })

  it("moves Tab from a header to its add button while peek is open", async () => {
    const user = userEvent.setup()
    renderGroupedList()

    screen.getByRole("link", { name: "Quarterly access review" }).focus()
    await user.keyboard(" {ArrowDown}")
    expect(document.activeElement).toBe(groupButton("Approved"))

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add Approved" }))
  })
})

const bell = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3L4 11Z" />
  </svg>
)

function renderActionList({ onRun = vi.fn(), withPeek = false } = {}) {
  render(
    <>
      <List aria-label="Records">
        {records.map((record) => (
          <ListRow key={record.id} value={record.id}>
            <ListRowLink href={`/records/${record.id}`}>
              <ListRowSubject>
                <ListRowName>{record.title}</ListRowName>
              </ListRowSubject>
            </ListRowLink>
            <ListRowPeek label="Peek" shortcut="Space" />
            <ListRowAction label="Send reminder" onClick={() => onRun(record.id)}>
              {bell}
            </ListRowAction>
          </ListRow>
        ))}
        {withPeek ? (
          <ListPeek aria-label="Peek">
            <PeekedTitle />
          </ListPeek>
        ) : null}
      </List>
      <button type="button">After the list</button>
    </>
  )
  return { onRun }
}

function actionButton(title: string) {
  return screen.getByRole("button", { name: `Send reminder ${title}` })
}

function renderOneRow(action: React.ReactNode) {
  render(
    <List aria-label="Records">
      <ListRow value="REC-104">
        <ListRowLink href="/records/REC-104">
          <ListRowSubject>
            <ListRowName>Quarterly access review</ListRowName>
          </ListRowSubject>
        </ListRowLink>
        {action}
      </ListRow>
    </List>
  )
}

describe("ListRowAction", () => {
  it("makes a clicked action's row the tab stop, so Shift+Tab returns to that row", async () => {
    const user = userEvent.setup()
    renderActionList()

    await user.click(actionButton("Vendor contract renewal"))
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(link("Vendor contract renewal"))
  })

  it("takes disabled from its render element, not from its own props", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderOneRow(
      <ListRowAction
        label="Send reminder"
        render={<button type="button" disabled />}
        onClick={onClick}
      >
        {bell}
      </ListRowAction>
    )
    expect(
      // @ts-expect-error a render element carries its own disabled
      <ListRowAction label="Send reminder" disabled render={<button type="button" />} />
    ).toBeDefined()
    const button = screen.getByRole("button", { name: "Send reminder Quarterly access review" })

    await user.click(button)
    expect(button).toHaveProperty("disabled", true)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("disables the button and ignores clicks when disabled", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderOneRow(
      <ListRowAction label="Send reminder" disabled onClick={onClick}>
        {bell}
      </ListRowAction>
    )
    const button = screen.getByRole("button", { name: "Send reminder Quarterly access review" })

    await user.click(button)
    expect(button).toHaveProperty("disabled", true)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("names the button after its label and the row, and runs it on a click", async () => {
    const user = userEvent.setup()
    const { onRun } = renderActionList()

    await user.click(actionButton("Retention policy update"))
    expect(onRun).toHaveBeenCalledWith("REC-103")
  })

  it("keeps the list one tab stop: Tab moves from the focused row to its action, then out", async () => {
    const user = userEvent.setup()
    renderActionList()

    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(link("Retention policy update"))

    await user.tab()
    expect(document.activeElement).toBe(actionButton("Retention policy update"))

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the list" }))

    await user.tab({ shift: true })
    expect(document.activeElement).toBe(link("Retention policy update"))
  })

  it("moves Tab from the action into an open peek card", async () => {
    const user = userEvent.setup()
    renderActionList({ withPeek: true })
    await user.tab()
    await user.keyboard(" ")
    const card = await screen.findByRole("dialog", { name: "Peek" })

    await user.tab()
    expect(document.activeElement).toBe(actionButton("Quarterly access review"))

    await user.tab()
    expect(card.contains(document.activeElement)).toBe(true)
  })

  it("stays out of the tab order when rendered as a menu trigger", async () => {
    const user = userEvent.setup()
    render(
      <>
        <List aria-label="Records">
          {records.map((record) => (
            <ListRow key={record.id} value={record.id}>
              <ListRowLink href={`/records/${record.id}`}>
                <ListRowSubject>
                  <ListRowName>{record.title}</ListRowName>
                </ListRowSubject>
              </ListRowLink>
              <Menu.Root>
                <Menu.Trigger render={<ListRowAction label="More actions">{bell}</ListRowAction>} />
              </Menu.Root>
            </ListRow>
          ))}
        </List>
        <button type="button">After the list</button>
      </>
    )

    await user.tab()
    await user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "More actions Quarterly access review" })
    )
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the list" }))
  })

  it("opens a menu when rendered as a menu trigger", async () => {
    const user = userEvent.setup()
    renderOneRow(
      <Menu.Root>
        <Menu.Trigger render={<ListRowAction label="Actions">{bell}</ListRowAction>} />
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Archive</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    )
    const trigger = screen.getByRole("button", { name: "Actions Quarterly access review" })

    await user.click(trigger)
    expect(await screen.findByRole("menuitem", { name: "Archive" })).toBeDefined()
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
  })

  it("renders a link through render", () => {
    renderOneRow(
      <ListRowAction label="Open in new tab" render={<a href="/records/REC-104" />}>
        {bell}
      </ListRowAction>
    )

    expect(
      screen
        .getByRole("link", { name: "Open in new tab Quarterly access review" })
        .getAttribute("href")
    ).toBe("/records/REC-104")
  })

  it("re-renders no row's action when ↓ moves the tab stop", async () => {
    const user = userEvent.setup()
    const values = Array.from({ length: 200 }, (_, index) => `REC-${index}`)
    let actionRenders = 0
    render(
      <List aria-label="Records">
        {values.map((value) => (
          <ListRow key={value} value={value}>
            <ListRowLink href={`/records/${value}`}>
              <ListRowSubject>
                <ListRowName>{value}</ListRowName>
              </ListRowSubject>
            </ListRowLink>
            <ListRowAction
              label="Send reminder"
              render={(props) => {
                actionRenders += 1
                return <button type="button" {...props} />
              }}
            >
              {bell}
            </ListRowAction>
          </ListRow>
        ))}
      </List>
    )
    await user.tab()
    actionRenders = 0

    await user.keyboard("{ArrowDown}")

    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-1" }))
    expect(actionRenders).toBe(0)
  })

  it("draws no control in a loading row", async () => {
    const user = userEvent.setup()
    render(
      <>
        <List aria-label="Records, loading" aria-busy="true">
          <ListRowLoading>
            <ListRowLink href="/records/REC-104">
              <ListRowSubject>
                <ListRowName>Quarterly access review</ListRowName>
              </ListRowSubject>
            </ListRowLink>
            <ListRowAction label="Send reminder">{bell}</ListRowAction>
          </ListRowLoading>
        </List>
        <button type="button">After the list</button>
      </>
    )

    expect(screen.queryByText("Send reminder")).toBeNull()
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the list" }))
  })

  it("throws a named error in a group header", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)

    expect(() =>
      render(
        <List aria-label="Records">
          <ListGroup value="approved">
            <ListGroupHeader>
              <ListRowAction label="Send reminder">{bell}</ListRowAction>
            </ListGroupHeader>
          </ListGroup>
        </List>
      )
    ).toThrow("ListRowAction must be rendered inside a ListRow or ListRowLoading.")
  })
})

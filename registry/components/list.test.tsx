import { Menu } from "@base-ui/react/menu"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import {
  List,
  ListGroup,
  ListGroupAdd,
  ListGroupHeader,
  ListGroupName,
  ListGroupRows,
  ListGroupTrigger,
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
} from "@/components/list.tsx"

const bell = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3L4 11Z" />
  </svg>
)

function withoutSpaces(text: string) {
  return text.replace(/\s/g, "")
}

function renderRow(children: React.ReactNode, rowProps: React.ComponentProps<typeof ListRow> = {}) {
  render(
    <List aria-label="Records">
      <ListRow {...rowProps}>{children}</ListRow>
    </List>
  )
}

const recordLink = (
  <ListRowLink href="/records/REC-104">
    <ListRowSubject>
      <ListRowName>Quarterly access review</ListRowName>
    </ListRowSubject>
  </ListRowLink>
)

describe("List", () => {
  it("draws a row's selection and peek from the props it is given", () => {
    const onCheckedChange = vi.fn()
    renderRow(
      <>
        <ListRowSelect label="Select" checked onCheckedChange={onCheckedChange} />
        {recordLink}
        <ListRowPeek label="Peek" aria-expanded />
      </>,
      { selected: true, peeked: true }
    )

    expect(
      screen
        .getByRole("checkbox", { name: "Select Quarterly access review" })
        .getAttribute("aria-checked")
    ).toBe("true")
    expect(screen.getByRole("link", { name: /Quarterly access review, selected/ })).toBeDefined()
    expect(
      screen
        .getByRole("button", { name: "Peek Quarterly access review" })
        .getAttribute("aria-expanded")
    ).toBe("true")
  })

  it("runs the checkbox's onCheckedChange when it is clicked", async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    renderRow(
      <>
        <ListRowSelect label="Select" checked={false} onCheckedChange={onCheckedChange} />
        {recordLink}
      </>
    )

    await user.click(screen.getByRole("checkbox", { name: "Select Quarterly access review" }))

    expect(onCheckedChange).toHaveBeenCalledOnce()
  })

  it("names the peek button's key and shows its label and key in its tooltip", async () => {
    renderRow(
      <>
        {recordLink}
        <ListRowPeek label="Peek" shortcut="Space" />
      </>
    )
    const peek = screen.getByRole("button", { name: "Peek Quarterly access review" })

    await userEvent.hover(peek)

    expect(peek.getAttribute("aria-keyshortcuts")).toBe("Space")
    const tooltip = await screen.findByText("Peek", { selector: "div" })
    expect(tooltip.textContent).toBe("PeekSpace")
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
})

describe("ListRow", () => {
  it("names the link with every rank 1 part and each fact, in order", () => {
    renderRow(
      <ListRowLink href="/records/REC-104">
        <ListRowSubject>
          <ListRowMedia>
            <InlineItem>
              <InlineItemMedia>
                <span />
              </InlineItemMedia>
              <InlineItemLabel>In review</InlineItemLabel>
            </InlineItem>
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

describe("ListGroup", () => {
  it("draws its rows only while expanded, and keeps its name while collapsed", () => {
    const { rerender } = render(
      <List aria-label="Records">
        <ListGroup expanded={false}>
          <ListGroupHeader>
            <ListGroupTrigger aria-expanded={false}>
              <ListGroupName>Approved</ListGroupName>
            </ListGroupTrigger>
          </ListGroupHeader>
          <ListGroupRows>
            <ListRow>{recordLink}</ListRow>
          </ListGroupRows>
        </ListGroup>
      </List>
    )
    expect(screen.queryByRole("link")).toBeNull()
    expect(screen.getByRole("button", { name: "Approved" })).toBeDefined()

    rerender(
      <List aria-label="Records">
        <ListGroup expanded>
          <ListGroupRows>
            <ListRow>{recordLink}</ListRow>
          </ListGroupRows>
        </ListGroup>
      </List>
    )
    expect(screen.getByRole("link", { name: "Quarterly access review" })).toBeDefined()
  })

  it("draws the add button's outline on keyboard focus", () => {
    render(
      <List aria-label="Records">
        <ListGroup expanded>
          <ListGroupHeader>
            <ListGroupTrigger aria-expanded>
              <ListGroupName>Approved</ListGroupName>
            </ListGroupTrigger>
            <ListGroupAdd label="Add" />
          </ListGroupHeader>
        </ListGroup>
      </List>
    )

    expect(screen.getByRole("button", { name: "Add Approved" }).classList).toContain(
      "focus-visible:outline-solid"
    )
  })
})

function renderOneRow(action: React.ReactNode) {
  renderRow(
    <>
      {recordLink}
      {action}
    </>
  )
}

describe("ListRowAction", () => {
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
    const onClick = vi.fn()
    renderOneRow(
      <ListRowAction label="Send reminder" onClick={onClick}>
        {bell}
      </ListRowAction>
    )

    await user.click(screen.getByRole("button", { name: "Send reminder Quarterly access review" }))
    expect(onClick).toHaveBeenCalledOnce()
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

  it("draws no control in a loading row", async () => {
    const user = userEvent.setup()
    render(
      <>
        <List aria-label="Records, loading" aria-busy="true">
          <ListRowLoading>
            {recordLink}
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
          <ListGroup>
            <ListGroupHeader>
              <ListRowAction label="Send reminder">{bell}</ListRowAction>
            </ListGroupHeader>
          </ListGroup>
        </List>
      )
    ).toThrow("ListRowAction must be rendered inside a ListRow or ListRowLoading.")
  })
})

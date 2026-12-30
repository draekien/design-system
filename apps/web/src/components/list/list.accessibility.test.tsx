import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it } from "vitest"
import {
  List,
  ListGroup,
  ListGroupAdd,
  ListGroupHeader,
  ListGroupName,
  ListGroupRows,
  ListGroupTrigger,
  ListPeek,
  ListRow,
  ListRowAction,
  ListRowFact,
  ListRowLink,
  ListRowLoading,
  ListRowName,
  ListRowPeek,
  ListRowSelect,
  ListRowSubject,
} from "@/components/list.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"
import {
  type ListInstance,
  useList,
  useListGroup,
  useListPeek,
  useListRow,
} from "@/hooks/use-list.ts"
import { usePeek, usePeekValue } from "@/hooks/use-peek.ts"
import { type Selection, useSelection, useSelectionCheckbox } from "@/hooks/use-selection.ts"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { listAccessibility } from "./list.accessibility.tsx"

function Row({
  list,
  selection,
  name,
  action = false,
}: {
  list: ListInstance
  selection: Selection
  name: string
  action?: boolean
}): React.ReactElement {
  const row = useListRow(list, name)
  return (
    <ListRow {...row.rowProps}>
      <ListRowSelect label="Select" {...useSelectionCheckbox(selection, [name])} />
      <ListRowLink href={`#${name}`} {...row.linkProps}>
        <ListRowSubject>
          <ListRowName>{name}</ListRowName>
        </ListRowSubject>
      </ListRowLink>
      <ListRowPeek label="Peek" {...row.peekTriggerProps} />
      {action ? <ListRowAction label="Copy link">c</ListRowAction> : null}
    </ListRow>
  )
}

function Records(): React.ReactElement {
  const selection = useSelection()
  const peek = usePeek()
  const expansion = useExpansion({ defaultExpandedValues: ["Overdue"] })
  const list = useList({ selection, peek, expansion })
  const group = useListGroup(list, "Overdue", ["Northside", "Lumen"])
  const peekProps = useListPeek(list)
  const peeked = usePeekValue(peek)
  return (
    <>
      <List aria-label="Invoices" {...list.getListProps()}>
        <Row list={list} selection={selection} name="Harbour" action />
        <ListGroup {...group.groupProps}>
          <ListGroupHeader>
            <ListRowSelect
              label="Select group"
              {...useSelectionCheckbox(selection, ["Northside", "Lumen"])}
            />
            <ListGroupTrigger {...group.triggerProps}>
              <ListGroupName>Overdue</ListGroupName>
            </ListGroupTrigger>
            <ListGroupAdd label="Add" />
          </ListGroupHeader>
          <ListGroupRows>
            <Row list={list} selection={selection} name="Northside" />
            <Row list={list} selection={selection} name="Lumen" />
          </ListGroupRows>
        </ListGroup>
        <ListPeek aria-label="Invoice preview" {...peekProps}>
          <a href="#page">Open {peeked}</a>
        </ListPeek>
      </List>
      <button type="button">After</button>
    </>
  )
}

function focused(): string {
  const element = document.activeElement
  const labels = element?.getAttribute("aria-labelledby")
  return labels == null
    ? (element?.textContent ?? "")
    : labels
        .split(" ")
        .map((id) => document.getElementById(id)?.textContent)
        .join(" ")
}

function link(name: string): HTMLElement {
  return screen.getByRole("link", { name: new RegExp(`^${name}`) })
}

async function start() {
  const user = userEvent.setup()
  render(<Records />)
  await user.tab()
  return user
}

describe("list accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={listAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
  })
})

describe("what the list accessibility tab states", () => {
  it("is one tab stop and moves with the arrows, Home and End without wrapping", async () => {
    const user = await start()

    expect(focused()).toBe("Harbour")
    await user.keyboard("{ArrowUp}")
    expect(focused()).toBe("Harbour")
    await user.keyboard("{ArrowDown}")
    expect(focused()).toBe("Overdue")
    await user.keyboard("{End}")
    expect(focused()).toBe("Lumen")
    await user.keyboard("{ArrowDown}")
    expect(focused()).toBe("Lumen")
    await user.keyboard("{Home}")
    expect(focused()).toBe("Harbour")
  })

  it("moves to the header with ←, and collapses, expands and enters a group", async () => {
    const user = await start()

    await user.keyboard("{End}{ArrowLeft}")
    expect(focused()).toBe("Overdue")
    const header = screen.getByRole("button", { name: "Overdue" })
    await user.keyboard("{ArrowLeft}")
    expect(header.getAttribute("aria-expanded")).toBe("false")
    await user.keyboard("{ArrowRight}")
    expect(header.getAttribute("aria-expanded")).toBe("true")
    await user.keyboard("{ArrowRight}")
    expect(focused()).toBe("Northside")
    await user.keyboard("{ArrowLeft}{Enter}")
    expect(header.getAttribute("aria-expanded")).toBe("false")
    await user.keyboard(" ")
    expect(header.getAttribute("aria-expanded")).toBe("true")
  })

  it.each(["x", "{Shift>} {/Shift}"])("selects the row and says so on %j", async (keys) => {
    const user = await start()

    await user.keyboard(keys)

    expect(link("Harbour, selected")).toBeDefined()
    expect(
      screen.getByRole("checkbox", { name: "Select Harbour" }).getAttribute("aria-checked")
    ).toBe("true")
  })

  it("selects a group from its header and does not bind Ctrl+A or ⌘+A", async () => {
    const user = await start()

    await user.keyboard("{Control>}a{/Control}{Meta>}a{/Meta}")
    expect(screen.queryByRole("link", { name: /selected/ })).toBeNull()
    await user.keyboard("{ArrowDown}x")
    expect(screen.getAllByRole("link", { name: /selected/ })).toHaveLength(2)
  })

  it("peeks on Space, follows rows, and Esc closes peek before clearing", async () => {
    const user = await start()

    await user.keyboard("x ")
    expect(link("Harbour").getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByRole("dialog", { name: "Invoice preview" }).textContent).toBe("Open Harbour")
    await user.keyboard("{ArrowDown}")
    expect(screen.getByRole("dialog").textContent).toBe("Open Harbour")
    await user.keyboard("{ArrowDown}")
    expect(screen.getByRole("dialog").textContent).toBe("Open Northside")
    await user.keyboard("{Escape}")
    expect(screen.queryByRole("dialog")).toBeNull()
    expect(screen.getAllByRole("link", { name: /selected/ })).toHaveLength(1)
    await user.keyboard("{Escape}")
    expect(screen.queryByRole("link", { name: /selected/ })).toBeNull()
  })

  it("tabs from a row to its action, then into an open peek", async () => {
    const user = await start()

    await user.keyboard(" ")
    await user.tab()
    expect(focused()).toBe("Copy link Harbour")
    await user.tab()
    expect(focused()).toBe("Open Harbour")
  })

  it("tabs from a header to its add button", async () => {
    const user = await start()

    await user.keyboard("{ArrowDown}")
    await user.tab()

    expect(focused()).toBe("Add Overdue")
  })

  it("hides loading rows from screen readers", () => {
    render(
      <List aria-label="Invoices, loading" aria-busy="true">
        <ListRowLoading>
          <ListRowLink>
            <ListRowSubject>
              <ListRowName>Harbour</ListRowName>
            </ListRowSubject>
          </ListRowLink>
        </ListRowLoading>
      </List>
    )

    expect(screen.queryByRole("listitem")).toBeNull()
  })

  it("keeps the peek button and action out of the tab order when no hook is wired", async () => {
    const user = userEvent.setup()
    render(
      <>
        <List aria-label="Invoices">
          <ListRow>
            <ListRowLink href="#harbour">
              <ListRowSubject>
                <ListRowName>Harbour</ListRowName>
              </ListRowSubject>
            </ListRowLink>
            <ListRowPeek label="Peek" />
            <ListRowAction label="Copy link">c</ListRowAction>
          </ListRow>
        </List>
        <button type="button">After</button>
      </>
    )

    await user.tab()
    await user.tab()

    expect(focused()).toBe("After")
  })

  it("leaves each link a tab stop with no arrow keys when no hook is wired", async () => {
    const user = userEvent.setup()
    render(
      <List aria-label="Invoices">
        {["Harbour", "Northside"].map((name) => (
          <ListRow key={name}>
            <ListRowLink href={`#${name}`}>
              <ListRowSubject>
                <ListRowName>{name}</ListRowName>
              </ListRowSubject>
              <ListRowFact missing="hidden" />
            </ListRowLink>
          </ListRow>
        ))}
      </List>
    )

    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(focused()).toBe("HarbourHidden")
    await user.tab()
    expect(focused()).toBe("NorthsideHidden")
  })
})

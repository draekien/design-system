import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { ButtonAddon } from "@/components/button.tsx"
import {
  Card,
  CardAction,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardFooter,
  CardId,
  CardLink,
  CardMissing,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { ChipAction, ChipMedia, ChipName, ChipSegment } from "@/components/chip.tsx"
import { Entity, EntityDescription, EntityName } from "@/components/entity.tsx"
import { Figure } from "@/components/figure.tsx"
import {
  InlineItem,
  InlineItemAddon,
  InlineItemLabel,
  InlineItemMedia,
} from "@/components/inline-item.tsx"
import {
  List,
  ListGroup,
  ListGroupAdd,
  ListGroupHeader,
  ListGroupName,
  ListGroupRows,
  ListGroupTrigger,
  ListRow,
  ListRowLink,
  ListRowName,
  ListRowPeek,
  ListRowSubject,
} from "@/components/list.tsx"
import { RelativeTime } from "@/components/relative-time.tsx"
import { Spinner } from "@/components/spinner.tsx"
import {
  Table,
  TableBody,
  TableCell,
  TableGroupRow,
  TableHead,
  TableRowExpand,
} from "@/components/table.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"
import { type ListInstance, useList, useListGroup, useListRow } from "@/hooks/use-list.ts"
import { usePeek } from "@/hooks/use-peek.ts"
import {
  type Treegrid,
  type TreegridExpandProps,
  useTreegrid,
  useTreegridGroupRow,
} from "@/hooks/use-treegrid.ts"

function SentGroupRow({
  grid,
  renderExpand,
}: {
  grid: Treegrid
  renderExpand: (props: TreegridExpandProps) => React.ReactNode
}) {
  const row = useTreegridGroupRow(grid, "sent", ["inv-1"])
  return (
    <TableGroupRow {...row.rowProps}>
      <TableHead>
        {renderExpand(row.expandProps)}
        Sent
      </TableHead>
      <TableCell>$5,500.00</TableCell>
    </TableGroupRow>
  )
}

function link(props: React.ComponentProps<"a">): React.ReactElement {
  return <a {...props} href="/records/42" />
}

describe("render", () => {
  it.each<[string, React.ReactElement, string]>([
    [
      "InlineItemLabel",
      <InlineItemLabel key="InlineItemLabel" render={link}>
        High
      </InlineItemLabel>,
      "High",
    ],
    [
      "InlineItemMedia",
      <InlineItemMedia key="InlineItemMedia" render={link} label=", restricted">
        <svg />
      </InlineItemMedia>,
      ", restricted",
    ],
    [
      "Entity",
      <Entity key="Entity" render={link}>
        Ada Lovelace
      </Entity>,
      "Ada Lovelace",
    ],
    [
      "EntityName",
      <EntityName key="EntityName" render={link}>
        Ada Lovelace
      </EntityName>,
      "Ada Lovelace",
    ],
    [
      "EntityDescription",
      <EntityDescription key="EntityDescription" render={link}>
        Finance
      </EntityDescription>,
      "Finance",
    ],
    [
      "InlineItem",
      <InlineItem key="InlineItem" render={link}>
        In review
      </InlineItem>,
      "In review",
    ],
    [
      "InlineItemAddon",
      <InlineItemAddon key="InlineItemAddon" render={link}>
        since 3 Oct
      </InlineItemAddon>,
      "since 3 Oct",
    ],
    [
      "ChipName",
      <ChipName key="ChipName" render={link}>
        Security
      </ChipName>,
      "Security",
    ],
    ["Figure", <Figure key="Figure" render={link} value={1200} />, "1,200"],
    [
      "RelativeTime",
      <RelativeTime
        key="RelativeTime"
        render={link}
        dateTime="2026-12-20T10:00:00Z"
        now="2026-12-20T12:00:00Z"
      />,
      "2 hours ago",
    ],
    [
      "CardId",
      <CardId key="CardId" render={link}>
        INV-42
      </CardId>,
      "INV-42",
    ],
    [
      "CardLink",
      <CardLink key="CardLink" render={link}>
        Invoice 42
      </CardLink>,
      "Invoice 42",
    ],
    [
      "CardMissing",
      <CardMissing key="CardMissing" render={link}>
        Hidden
      </CardMissing>,
      "Hidden",
    ],
  ])("renders %s as the element it is given", (_part, element, name) => {
    render(element)

    expect(screen.getByRole("link", { name }).getAttribute("href")).toBe("/records/42")
  })

  it.each<[string, React.ReactElement]>([
    [
      "CardSubject",
      <CardSubject key="CardSubject" render={<section aria-label="Part" />}>
        Invoice 42
      </CardSubject>,
    ],
    [
      "CardAside",
      <CardAside key="CardAside" render={<section aria-label="Part" />}>
        Overdue
      </CardAside>,
    ],
    [
      "CardDescription",
      <CardDescription key="CardDescription" render={<section aria-label="Part" />}>
        Paid in full
      </CardDescription>,
    ],
    [
      "CardFacts",
      <CardFacts key="CardFacts" render={<section aria-label="Part" />}>
        <CardFact label="Owner">Ada</CardFact>
      </CardFacts>,
    ],
    [
      "CardFact",
      <CardFacts key="CardFact">
        <CardFact render={<section aria-label="Part" />} label="Owner">
          Ada
        </CardFact>
      </CardFacts>,
    ],
    [
      "CardFooter",
      <CardFooter key="CardFooter" render={<section aria-label="Part" />}>
        Changed today
      </CardFooter>,
    ],
  ])("renders %s as the element it is given", (_part, element) => {
    render(<Card>{element}</Card>)

    expect(screen.getByRole("region", { name: "Part" })).toBeTruthy()
  })

  it("renders CardName at the heading level it is given", () => {
    render(
      <Card>
        <CardName render={(props) => <h2 {...props} />}>Invoice 42</CardName>
      </Card>
    )

    expect(screen.getByRole("heading", { level: 2, name: "Invoice 42" })).toBeTruthy()
  })

  it("renders ButtonAddon as the element it is given", () => {
    render(
      <ButtonAddon render={<span role="status" />}>
        <Figure value={12000} />
      </ButtonAddon>
    )

    expect(screen.getByRole("status").textContent).toContain("12,000")
  })

  it.each<[string, React.ReactElement]>([
    ["Spinner", <Spinner key="spinner" render={<span role="img" />} />],
    ["InlineItemMedia", <InlineItemMedia key="media" render={<span role="img" />} />],
    ["ChipMedia", <ChipMedia key="chip" render={<span role="img" />} />],
  ])("keeps %s hidden from screen readers when rendered as another element", (_part, element) => {
    render(element)

    expect(screen.queryByRole("img")).toBeNull()
    expect(screen.getByRole("img", { hidden: true })).toBeTruthy()
  })

  it("keeps the action of a CardAction, ChipAction and ChipSegment rendered as a link", async () => {
    const onAction = vi.fn()
    render(
      <Card>
        <CardAction render={<a href="/edit" />} onClick={onAction}>
          Edit
        </CardAction>
        <ChipAction render={<a href="/remove" />} label="Remove Security" onClick={onAction} />
        <ChipSegment render={<a href="/operator" />} label="includes any of" onClick={onAction}>
          ∪
        </ChipSegment>
      </Card>
    )

    await userEvent.click(screen.getByRole("link", { name: "Edit" }))
    await userEvent.click(screen.getByRole("link", { name: "Remove Security" }))
    await userEvent.click(screen.getByRole("link", { name: "includes any of" }))

    expect(onAction).toHaveBeenCalledTimes(3)
  })

  it("keeps the list's peek, expand and add actions on parts rendered as other elements", async () => {
    const onPeekValueChange = vi.fn()
    const onExpandedValuesChange = vi.fn()
    const onAdd = vi.fn()
    function Records() {
      const peek = usePeek({ onPeekValueChange })
      const expansion = useExpansion({ onExpandedValuesChange })
      const list = useList({ peek, expansion })
      const group = useListGroup(list, "approved", ["r1"])
      return (
        <List aria-label="Records" {...list.getListProps()}>
          <ListGroup {...group.groupProps}>
            <ListGroupHeader>
              <ListGroupTrigger render={<a href="#approved" />} {...group.triggerProps}>
                <ListGroupName>Approved</ListGroupName>
              </ListGroupTrigger>
              <ListGroupAdd label="Add" render={<a href="#add" />} onClick={onAdd} />
            </ListGroupHeader>
            <ListGroupRows>
              <Record list={list} />
            </ListGroupRows>
          </ListGroup>
        </List>
      )
    }
    function Record({ list }: { list: ListInstance }) {
      const row = useListRow(list, "r1")
      return (
        <ListRow {...row.rowProps}>
          <ListRowLink href="/records/r1" {...row.linkProps}>
            <ListRowSubject>
              <ListRowName>Quarterly audit</ListRowName>
            </ListRowSubject>
          </ListRowLink>
          <ListRowPeek label="Peek" render={<a href="#peek" />} {...row.peekTriggerProps} />
        </ListRow>
      )
    }
    render(<Records />)

    await userEvent.click(screen.getByRole("link", { name: "Approved" }))
    await userEvent.click(screen.getByRole("link", { name: "Add Approved" }))
    await userEvent.click(screen.getByRole("link", { name: "Peek Quarterly audit" }))

    expect(onExpandedValuesChange).toHaveBeenCalledWith(["approved"])
    expect(onAdd).toHaveBeenCalledOnce()
    expect(onPeekValueChange).toHaveBeenCalledWith("r1")
  })

  it("keeps the table's expand action on a TableRowExpand rendered as another element", async () => {
    const onExpandedValuesChange = vi.fn()
    function Groups() {
      const expansion = useExpansion({ onExpandedValuesChange })
      const grid = useTreegrid({ expansion })
      return (
        <Table {...grid.getTableProps()}>
          <TableBody>
            <SentGroupRow
              grid={grid}
              renderExpand={(expand) => <TableRowExpand {...expand} render={<a href="#sent" />} />}
            />
          </TableBody>
        </Table>
      )
    }
    render(<Groups />)

    await userEvent.click(screen.getByRole("link", { name: "Expand" }))

    expect(onExpandedValuesChange).toHaveBeenCalledWith(["sent"])
  })

  it("keeps a disabled TableRowExpand from expanding its row", async () => {
    const onExpandedValuesChange = vi.fn()
    function Groups() {
      const expansion = useExpansion({ onExpandedValuesChange })
      const grid = useTreegrid({ expansion })
      return (
        <Table {...grid.getTableProps()}>
          <TableBody>
            <SentGroupRow
              grid={grid}
              renderExpand={(expand) => <TableRowExpand {...expand} disabled />}
            />
          </TableBody>
        </Table>
      )
    }
    render(<Groups />)

    await userEvent.click(screen.getByRole("button", { name: "Expand" }))

    expect(onExpandedValuesChange).not.toHaveBeenCalled()
  })
})

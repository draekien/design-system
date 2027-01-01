import { describe, expect, it } from "vitest"
import { recordsDataset } from "../shared/datasets.tsx"
import { listCode, listStatesCode } from "./list-code.ts"

describe("listCode", () => {
  it("wires the list through useList and each group, row and peek through its own hook", () => {
    const code = listCode(recordsDataset, new Set())

    expect(code).toContain("const list = useList({\n    selection,\n    peek,\n    expansion,")
    expect(code).toContain(
      "selectableValues: groups.flatMap((group) => group.records.map((record) => record.id)),"
    )
    expect(code).toContain("const row = useListRow(list, record.id)")
    expect(code).toContain("{...row.linkProps}")
    expect(code).toContain('<ListPeek aria-label="Peek" {...useListPeek(list)}>')
  })

  it("renders the peeked record in a ListPeek inside the list", () => {
    const code = listCode(recordsDataset, new Set())

    expect(code).toContain("  ListPeek,\n")
    expect(code).toContain(
      '<Link to="/records/$id" params={{ id: peekValue }}>\n          Open {peekValue}'
    )
  })

  it("renders each group's header and rows inside a ListGroup", () => {
    const code = listCode(recordsDataset, new Set())

    expect(code).toContain("const values = group.records.map((record) => record.id)")
    expect(code).toContain("useListGroup(list, group.value, values)")
    expect(code).toContain("<ListGroupTrigger {...triggerProps}>")
    expect(code).toContain("<ListGroupCount>{group.records.length}</ListGroupCount>")
    expect(code).toContain('<ListGroupAdd label="Add" onClick={() => onAdd(group.value)} />')
    expect(code).toContain("{group.records.map((record) => (")
    expect(code).toContain('from "@/components/inline-item"')
  })

  it("puts the row's status before its ID", () => {
    const code = listCode(recordsDataset, new Set())

    expect(code.indexOf("<ListRowMedia>")).toBeLessThan(code.indexOf("<ListRowId"))
  })

  it("puts the loading row's status before its ID", () => {
    const code = listStatesCode(recordsDataset, new Set(), "loading")

    expect(code.indexOf("<ListRowMedia />")).toBeLessThan(code.indexOf("<ListRowId"))
  })

  it("drops the checkboxes and the selection when selection is hidden", () => {
    const code = listCode(recordsDataset, new Set(["select"]))

    expect(code).not.toContain("ListRowSelect")
    expect(code).not.toContain("useSelection")
    expect(code).not.toContain("selectableValues")
  })
})

describe("listStatesCode", () => {
  it("imports List and every row part from list alone", () => {
    const code = listStatesCode(recordsDataset, new Set(), "loaded")

    expect(code).toContain("  List,\n")
    expect(code).toContain("  ListRowName,\n")
    expect(code.match(/ from "@\/components\/list"/g)).toHaveLength(1)
    expect(code).not.toContain("@/components/list-row")
  })

  it("renders the loading row with empty parts and no record data", () => {
    const code = listStatesCode(recordsDataset, new Set(), "loading")

    expect(code).toContain('<List aria-label="Records, loading" aria-busy="true">')
    expect(code).toContain("<ListRowLoading>")
    expect(code).toContain("<ListRowName />")
    expect(code).toContain("<ListRowDescription />")
    expect(code).not.toContain("record.")
    expect(code).toContain("ListRowLoading,")
    expect(code).not.toMatch(/\bListRow,/)
  })

  it("renders selected and peeked rows by passing the state to the row", () => {
    const code = listStatesCode(recordsDataset, new Set(), "loaded")

    expect(code).toContain("<ListRow selected={state.selected} peeked={state.peeked}>")
    expect(code).toContain("{row({ selected: true })}")
    expect(code).toContain("{row({ peeked: true })}")
    expect(code).toContain('<div className="w-[34rem]">')
  })

  it("drops a hidden part from the row and its import", () => {
    const code = listStatesCode(recordsDataset, new Set(["select", "owner"]), "partial")

    expect(code).not.toContain("ListRowSelect")
    expect(code).not.toContain("Entity")
  })

  it("renders each fact missing in the state with its missing variant and no content import", () => {
    const code = listStatesCode(recordsDataset, new Set(), "no-permission")

    expect(code).toContain('<ListRowFact narrow="abbreviate" missing="hidden" />')
    expect(code).not.toContain("Entity")
  })

  it("renders the description from the item's summary and drops it when hidden", () => {
    expect(listStatesCode(recordsDataset, new Set(), "loaded")).toContain(
      "<ListRowDescription>{record.summary}</ListRowDescription>"
    )
    expect(listStatesCode(recordsDataset, new Set(["description"]), "loaded")).not.toContain(
      "ListRowDescription"
    )
  })
})

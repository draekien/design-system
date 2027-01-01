import { File01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { buttonClass } from "@/components/button.tsx"
import {
  ListRow,
  ListRowAction,
  ListRowDescription,
  ListRowFact,
  ListRowId,
  ListRowMedia,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { listMeasurements, listSpecification, listStates } from "./list.specifications.tsx"
import { Group } from "./list-groups.specifications.tsx"
import { Frame, Peek, Select } from "./list-parts.specifications.tsx"

const source = registrySource("components/list.tsx")

function renderEveryPart(): HTMLElement {
  return render(
    <Frame>
      <ListRow>
        <Select />
        <ListRowSubject>
          <ListRowMedia variant="icon" label="Invoice">
            <HugeiconsIcon icon={File01Icon} />
          </ListRowMedia>
          <ListRowId>INV-2041</ListRowId>
          <ListRowName>Harbour Print</ListRowName>
          <ListRowDescription>Stationery</ListRowDescription>
        </ListRowSubject>
        <ListRowFact>Paid</ListRowFact>
        <Peek />
        <ListRowAction label="Copy link">x</ListRowAction>
      </ListRow>
      <Group name="Paid" fill="full" add records={[["INV-2042", "Northside"]]} />
    </Frame>
  ).container
}

describe("list specifications", () => {
  it("lists only classes the registry source has", () => {
    const action = buttonClass({ variant: "ghost", size: "sm" })
    expect(missingClasses(sourcedClasses(listSpecification), `${source} ${action}`)).toEqual([])
  })

  it("lists only row fills a row has", () => {
    const row = renderEveryPart().querySelector("[data-slot=list-row]")
    const fills = listSpecification.color?.filter(({ name }) => /^(Hovered|Selected)/.test(name))
    expect(fills).toHaveLength(3)
    for (const { container } of fills ?? []) {
      expect(row?.classList).toContain(container)
    }
  })

  it.each(listMeasurements)("lists only measurement classes the $name has", ({ slot, cells }) => {
    const container = renderEveryPart()
    const element = container.querySelector(`[data-slot=${slot}]`)
    for (const cell of cells) {
      if (cell !== null) {
        expect(element?.classList).toContain(cell.from)
      }
    }
  })

  it("lists only state classes the source has", () => {
    for (const state of listStates) {
      for (const from of state.from) {
        expect(source).toContain(from)
      }
    }
  })

  it("draws every value the variant props take", () => {
    expect(
      listSpecification.variants?.map(({ by, rows }) => [by, rows.map((row) => row.name)])
    ).toEqual([
      ["Media", ['variant="default"', 'variant="icon"']],
      ["Missing", ['missing="unavailable"', 'missing="hidden"']],
      ["Narrow", ['narrow="keep"', 'narrow="abbreviate"', 'narrow="hide"']],
    ])
    expect(source).toContain('type ListRowNarrow = "keep" | "abbreviate" | "hide"')
    expect(source).toContain('{ unavailable: "Unavailable", hidden: "Hidden" }')
    expect(source).toContain('variant?: "default"')
    expect(source).toContain('variant: "icon"')
  })
})

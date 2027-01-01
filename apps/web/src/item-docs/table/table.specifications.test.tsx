import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { buttonClass } from "@/components/button.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import {
  tableDensityRows,
  tableLayoutRows,
  tableMeasurements,
  tableSpecification,
  tableStates,
} from "./table.specifications.tsx"
import { ScrolledTable, SelectableTable } from "./table-parts.guidelines.tsx"

const source = registrySource("components/table.tsx")

function classesDrawn(container: HTMLElement): ReadonlySet<string> {
  return new Set(
    Array.from(container.querySelectorAll("*"), (element) =>
      (element.getAttribute("class") ?? "").split(" ")
    ).flat()
  )
}

describe("table specifications", () => {
  it("lists only classes the source has", () => {
    const action = buttonClass({ variant: "ghost", size: "sm" })
    expect(missingClasses(sourcedClasses(tableSpecification), `${source} ${action}`)).toEqual([])
  })

  it("lists only state classes the source has", () => {
    const froms = tableStates.flatMap(({ from }) => [...from])
    expect(missingClasses(froms, source)).toEqual([])
  })

  it("draws each layout the prop takes", () => {
    const drawn = tableLayoutRows.map(({ name, Specimen }) => {
      const { container, unmount } = render(<Specimen />)
      const layout = container.querySelector("table")?.getAttribute("data-layout")
      unmount()
      return [name, `layout="${layout}"`]
    })
    expect(drawn).toEqual([
      ['layout="comparison"', 'layout="comparison"'],
      ['layout="content"', 'layout="content"'],
    ])
  })

  it.each([
    [0, "h-row-compact"],
    [1, "h-row"],
    [2, "h-row-spacious"],
  ] as const)("draws density row %i at %s", (index, height) => {
    const Specimen = tableDensityRows[index]?.Specimen
    if (Specimen === undefined) {
      throw new Error("missing density row")
    }
    const { container } = render(<Specimen />)
    expect(container.querySelector("tbody tr")?.classList.contains(height)).toBe(true)
  })

  it("lists only measurement classes that a rendered part has", () => {
    const Drawing = tableSpecification.anatomy?.Drawing
    if (Drawing === undefined) {
      throw new Error("missing anatomy")
    }
    const specimens = [
      ...tableStates.map(({ Specimen }) => Specimen),
      ...tableDensityRows.map(({ Specimen }) => Specimen),
      ...tableLayoutRows.map(({ Specimen }) => Specimen),
      () => <ScrolledTable pinned />,
      () => <SelectableTable layout="content" />,
    ]
    const drawn = new Set(
      specimens.flatMap((Specimen) => {
        const { container, unmount } = render(<Specimen />)
        const classes = [...classesDrawn(container)]
        unmount()
        return classes
      })
    )
    const listed = tableMeasurements.flatMap(({ cells }) =>
      cells.flatMap((cell) => cell?.from?.split(" ") ?? [])
    )
    expect(listed.filter((name) => !drawn.has(name))).toEqual([])
  })
})

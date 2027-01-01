import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import {
  chipColors,
  chipMeasurements,
  chipSpecification,
  chipStates,
} from "./chip.specifications.tsx"
import {
  FilterChip,
  IconChip,
  PersonChip,
  RemovableChip,
  ToggleChip,
  ValueChip,
} from "./chip-parts.specifications.tsx"

const source = registrySource("components/chip.tsx", "components/inline-item.tsx")

const unprefixed = source.replace(/[^\s"'`]*:(?=[a-z-])/g, "")

function classesIn(Specimen: React.ComponentType): ReadonlyArray<string> {
  const { container, unmount } = render(<Specimen />)
  const classes = Array.from(container.querySelectorAll("[data-slot]")).flatMap((element) =>
    (element.getAttribute("class") ?? "").split(" ")
  )
  unmount()
  return classes
}

const measured: Readonly<Record<(typeof chipMeasurements)[number]["name"], React.ComponentType>> = {
  Chip: () => <ValueChip />,
  "With ChipMedia": IconChip,
  "Pill with Avatar": PersonChip,
  "With ChipAction": () => <RemovableChip />,
  Toggle: () => <ToggleChip />,
  ChipSegment: () => <FilterChip />,
  ChipAction: () => <RemovableChip />,
}

const coloured: Readonly<Record<(typeof chipColors)[number]["name"], React.ComponentType>> = {
  Chip: () => <ValueChip />,
  "Toggle on": () => <ToggleChip pressed />,
  "Toggle off": () => <ToggleChip />,
  "Filter property and operator": () => <FilterChip />,
  "Filter value": () => <FilterChip />,
  ChipMedia: IconChip,
  ChipSegment: () => <FilterChip />,
  ChipAction: () => <RemovableChip />,
  "ChipSegment or toggle off, hovered": () => <FilterChip />,
  "ChipAction, hovered": () => <RemovableChip />,
}

describe("chip specifications", () => {
  it("lists only measurement and anatomy classes the source has", () => {
    const { anatomy, measurements } = chipSpecification

    expect(missingClasses(sourcedClasses({ anatomy, measurements }), source)).toEqual([])
  })

  it("lists only color classes the source has, with or without a variant prefix", () => {
    const { color } = chipSpecification

    expect(missingClasses(sourcedClasses({ color }), unprefixed)).toEqual([])
  })

  it.each(chipColors)("lists only color classes the drawn $name has", (row) => {
    const classes = classesIn(coloured[row.name]).map((name) => name.replace(/^.*:/, ""))

    for (const name of [row.container, row.label, row.border]) {
      if (name !== null && name !== "inherits") {
        expect(classes).toContain(name)
      }
    }
  })

  it.each(chipMeasurements)("lists only measurement classes the drawn $name has", (row) => {
    const classes = classesIn(measured[row.name])

    for (const cell of row.cells) {
      if (cell !== null) {
        expect(classes).toContain(cell.from)
      }
    }
  })

  it("lists only state classes the source has", () => {
    expect(
      missingClasses(
        chipStates.flatMap(({ from }) => from),
        source
      )
    ).toEqual([])
  })

  it("lists both values of the shape prop, each drawn with its corners", () => {
    const shapes = chipSpecification.variants?.find(({ by }) => by === "Shape")?.rows ?? []

    expect(shapes.map(({ name }) => name)).toEqual(['shape="pill"', 'shape="badge"'])
    expect(shapes.map(({ Specimen }) => classesIn(Specimen))).toEqual([
      expect.arrayContaining(["rounded-full"]),
      expect.arrayContaining(["rounded-sm"]),
    ])
  })
})
